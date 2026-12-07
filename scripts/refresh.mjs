#!/usr/bin/env node
/**
 * MailOps Progress Dashboard — auto-refresh engine (no dependencies, Node 20+).
 * Runs on GitHub Actions (cron every 6h) and writes site/data/status.json.
 * Render auto-deploys the static site whenever this file changes.
 * All checks fail-soft: a missing key or network error becomes status "unknown"/"setup".
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const cfg = JSON.parse(readFileSync(new URL("../config/fleet.json", import.meta.url), "utf8"));
const now = () => new Date().toISOString();
const env = process.env;
const TOKEN = env.MAILOPS_TOKEN || "";
const authHeaders = TOKEN ? { Authorization: `Bearer ${TOKEN}`, "User-Agent": "mailops-progress-dashboard" } : { "User-Agent": "mailops-progress-dashboard" };

async function j(url, opts = {}) {
  const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}
// DNS-over-HTTPS (Google). Returns array of answers or [].
async function doh(name, type) {
  try {
    const data = await j(`https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`);
    return (data.Answer || []).map((a) => ({ type: a.type, data: String(a.data).replace(/^"|"$/g, "") }));
  } catch { return []; }
}
const revIp = (ip) => ip.split(".").reverse().join(".");

async function checkDomain(d) {
  const out = { domain: d.domain, brand: d.brand || "", checks: {} };
  const [mx, txt, dmarc, link] = await Promise.all([
    doh(d.domain, "MX"), doh(d.domain, "TXT"), doh(`_dmarc.${d.domain}`, "TXT"), doh(`link.${d.domain}`, "CNAME"),
  ]);
  out.checks.mx = { status: mx.length ? (mx.some((a) => /google\.com/.test(a.data)) ? "google-mx" : "ok") : "missing", detail: mx.map((a) => a.data).slice(0, 4) };
  const spf = txt.map((a) => a.data).find((t) => t.startsWith("v=spf1"));
  out.checks.spf = { status: spf ? (spf.includes("include:_spf.google.com") ? "google-spf" : "ok") : "missing", detail: spf || "" };
  const sel = d.dkimSelector ? await doh(`${d.dkimSelector}._domainkey.${d.domain}`, "TXT") : [];
  out.checks.dkim = d.dkimSelector
    ? { status: sel.some((a) => a.data.includes("v=DKIM1") || a.data.includes("p=")) ? "ok" : "missing", detail: d.dkimSelector }
    : { status: "manual", detail: "set dkimSelector in config/fleet.json (Brand Hub DNS card shows it)" };
  out.checks.dmarc = { status: dmarc.some((a) => a.data.startsWith("v=DMARC1")) ? "ok" : "missing", detail: (dmarc[0] || {}).data || "" };
  out.checks.linkHost = { status: link.length ? "ok" : (cfg.ingestCnameTarget ? "missing" : "unknown"), detail: (link[0] || {}).data || (cfg.ingestCnameTarget ? `expect CNAME ${cfg.ingestCnameTarget}` : "set ingestCnameTarget in config") };
  return out;
}
async function checkServer(s, zones) {
  const out = { name: s.name, ip: s.ip, status: s.status, checks: {} };
  if (!s.ip) { out.checks.note = { status: "planned", detail: s.notes || "buy server, then run docs/KUMO-SERVER-PREFLIGHT.md" }; return out; }
  const [ptr, fwd] = await Promise.all([doh(`${revIp(s.ip)}.in-addr.arpa`, "PTR"), s.ptr ? doh(s.ptr, "A") : Promise.resolve([])]);
  out.checks.ptr = { status: ptr.length ? (s.ptr && ptr.some((a) => a.data.replace(/\.$/, "") === s.ptr) ? "ok" : "set") : "missing", detail: ptr.map((a) => a.data).join(", ") || "no PTR set" };
  out.checks.fcrdns = { status: s.ptr ? (fwd.some((a) => a.data === s.ip) ? "ok" : "fail") : "unknown", detail: s.ptr ? `${s.ptr} -> ${fwd.map((a) => a.data).join(", ") || "no A"}` : "set ptr in config" };
  for (const z of zones) {
    const a = await doh(`${revIp(s.ip)}.${z.zone}`, "A");
    const refused = a.some((x) => x.data.startsWith("127.255.255."));
    out.checks[z.name] = { status: refused ? "unreliable" : a.length ? (z.severity === "BLOCKER" ? "LISTED" : "warn") : "clean", detail: refused ? "public resolver refused (verify on web)" : a.map((x) => x.data).join(",") };
  }
  out.checks.port25 = { status: "manual", detail: `on the box: timeout 5 bash -c "cat < /dev/null > /dev/tcp/gmail-smtp-in.l.google.com/25" && echo OPEN` };
  return out;
}

async function checkMailgun(domains) {
  if (!env.MAILGUN_API_KEY) return { status: "setup", detail: "add MAILGUN_API_KEY as a repo secret to auto-verify domain states" };
  try {
    const data = await j("https://api.mailgun.net/v4/domains?limit=100", { headers: { Authorization: "Basic " + Buffer.from("api:" + env.MAILGUN_API_KEY).toString("base64") } });
    const states = {};
    for (const item of data.domains || []) states[item.name] = item.state;
    for (const d of domains) if (!states[d.domain]) states[d.domain] = "not-in-account";
    return { status: "ok", states };
  } catch (e) { return { status: "error", detail: String(e.message || e) }; }
}

async function checkInstantly() {
  if (!env.INSTANTLY_API_KEY) return { status: "setup", detail: "add INSTANTLY_API_KEY as a repo secret (Hypergrowth workspace) to auto-check" };
  try { await j("https://api.instantly.ai/api/v2/workspace", { headers: { Authorization: `Bearer ${env.INSTANTLY_API_KEY}` } }); return { status: "ok" }; }
  catch (e) { return { status: "unknown", detail: `endpoint/auth needs a look: ${String(e.message || e)}` }; }
}

async function repoFacts() {
  const repo = cfg.repos.mailops;
  const out = { repo, commits: [], ci: [], ledger: null, latestDecision: null, reachable: false };
  try {
    const commits = await j(`https://api.github.com/repos/${repo}/commits?per_page=12`, { headers: authHeaders });
    out.commits = commits.map((c) => ({ sha: c.sha.slice(0, 8), date: c.commit.author.date, msg: c.commit.message.split("\n")[0].slice(0, 120) }));
    const runs = await j(`https://api.github.com/repos/${repo}/actions/runs?per_page=3`, { headers: authHeaders });
    out.ci = (runs.workflow_runs || []).map((r) => ({ name: r.name, status: r.status, conclusion: r.conclusion, date: r.created_at, url: r.html_url }));
    const res = await fetch(`https://raw.githubusercontent.com/${repo}/main/docs/TASKS.md`, { headers: authHeaders, signal: AbortSignal.timeout(20000) });
    if (res.ok) {
      const text = await res.text();
      const lines = text.split("\n").filter((l) => l.startsWith("- ["));
      const isDone = (l) => /^- \[[xX]\]/.test(l);
      // [ ] todo, [!] validation-blocked and [-] DOING are all still open per ledger law — only [x] is DONE.
      const open = lines.filter((l) => !isDone(l));
      out.ledger = { open: open.length, done: lines.filter(isDone).length, openItems: open.map((l) => (l.match(/\*\*([^*]+)\*\*/) || [, l.slice(0, 60)])[1].slice(0, 70)) };
      const d = await fetch(`https://raw.githubusercontent.com/${repo}/main/docs/DECISIONS.md`, { headers: authHeaders, signal: AbortSignal.timeout(20000) });
      if (d.ok) {
        const dt = await d.text();
        const heads = [...dt.matchAll(/^## (D-\d+)[^\n]*/gm)].map((m) => m[0].slice(0, 150));
        out.latestDecision = heads[heads.length - 1] || null;
      }
      out.reachable = true;
    }
  } catch (e) { out.error = String(e.message || e); }
  return out;
}

const [domains, servers, mailgun, instantly, facts] = await Promise.all([
  Promise.all(cfg.domains.map(checkDomain)),
  Promise.all(cfg.servers.map((s) => checkServer(s, cfg.blocklistZones))),
  checkMailgun(cfg.domains),
  checkInstantly(),
  repoFacts(),
]);

const status = { generatedAt: now(), domains, servers, providers: { mailgun, instantly, kumo: { status: cfg.servers.some((s) => s.ip) ? "partial" : "setup", detail: cfg.servers.some((s) => s.ip) ? "server IP present — finish pre-flight + dashboard add" : "no server bought/added yet" }, ses: { status: "manual", detail: "optional overflow arm" } }, mailopsFacts: facts };
mkdirSync(new URL("../site/data/", import.meta.url), { recursive: true });
writeFileSync(new URL("../site/data/status.json", import.meta.url), JSON.stringify(status, null, 2));
console.log(`status.json written at ${status.generatedAt} — domains: ${domains.length}, servers: ${servers.length}, repo reachable: ${facts.reachable}`);