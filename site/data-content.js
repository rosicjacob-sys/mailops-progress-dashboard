window.MAILOPS_CONTENT = { phases: [] };
window.MAILOPS_CONTENT.phases.push(
 {num:"P0",title:"Stabilize, Document & Arm the Platform",week:"DONE — Dec 6",status:"done",desc:"Repo hub confirmed (037-EMAIL-MARKETING / MailOps), clone synced 343 commits, investor promises graded, KumoMTA pre-flight codified, first CI ever, KumoFleet remnants rescued, this dashboard deployed.",items:[
  {t:"Repo hub identified + clone fast-forwarded Oct 27 → Dec 3 (43387f25)",status:"done",owner:"Bot",effort:"S"},
  {t:"Investor lists archived + graded: ≈80 live · ≈15 owner-setup · ≈10 partly · 13 descoped · 0 missing",status:"done",owner:"Bot",effort:"M",d:"docs/INVESTOR-PROMISES-STATUS.md + docs/investor/"},
  {t:"KumoMTA playbook codified: 5-step IP pre-flight, Keep-or-Kill, ramp reconciliation, Lua invariants",status:"done",owner:"Bot",effort:"M",d:"docs/KUMO-SERVER-PREFLIGHT.md"},
  {t:"Ledger grown (T1-KUMO-IP-PREFLIGHT, V2-BASELINE-9, V2-CI-GATE, V2-OPS-RESUME-1) + decision D-152",status:"done",owner:"Bot",effort:"S"},
  {t:"First GitHub Actions CI — both runs GREEN on Linux: the 9 failures are Windows-only",status:"done",owner:"Bot",effort:"S"},
  {t:"KumoFleet survivors committed to github.com/rosicjacob-sys/025-emailinstantlyBH",status:"done",owner:"Bot",effort:"S",d:"SMB mount had silently eaten them"},
  {t:"Developer handoff + owner action plan committed; this dashboard deployed & auto-updating",status:"done",owner:"Bot",effort:"M"}]},
 {num:"P1",title:"BUY — the sending fleet & accounts",week:"Week 0 · owner",status:"todo",desc:"Everything physical and contractual. Nothing else starts until this lands.",items:[
  {t:"Buy 4× KumoMTA VPS — 4–6 vCPU / 8 GB, port 25 open, rDNS panel, 1 clean IPv4 each",status:"todo",owner:"You",effort:"M",d:"Contabo / OVH US (us.ovhcloud.com) / OVH CA Beauharnois / BuyVM / RackNerd — VPS-2/3 class, not VPS-1"},
  {t:"Assign 1–3 sending domains per client company (1,201-company D&B network = identity pool)",status:"todo",owner:"You",effort:"M",d:"Cloudflare DNS; A record mta1.<domain> per server; link.<domain> CNAME → worker ingest (D-097)"},
  {t:"Instantly Hypergrowth workspace (warmup network + placement tests read its data)",status:"todo",owner:"You",effort:"S"},
  {t:"Mailgun plan + verify every sending domain in Mailgun",status:"todo",owner:"You",effort:"S",d:"Managed secondary lane + Zoho reply path (D-151)"},
  {t:"GlockApps Essential ($59) — KumoMTA/SES placement coverage (D-132)",status:"todo",owner:"You",effort:"S"},
  {t:"MillionVerifier credits — 800k list verification (D-127)",status:"todo",owner:"You",effort:"S"},
  {t:"Sign off the A80/C20 stratified split (D-058) — ONE line from you",status:"todo",owner:"You",effort:"S",d:"Unlocks packages/scale-mail (investor F086)"},
  {t:"Optional: Spamhaus DQS key (F069), Zoho replies mailbox (D-150)",status:"todo",owner:"You",effort:"S"}]},
 {num:"P2",title:"VERIFY — 5-step IP pre-flight (before ANY warming)",week:"Week 0 · ~3 min/IP",status:"todo",desc:"The Keep-or-Kill gate: an IP that fails is swapped, never warmed. Verdicts logged in docs/DECISIONS.md (T1-KUMO-IP-PREFLIGHT).",items:[
  {t:"Step 1 — check-ip-rep.mjs: 10 RBLs + 12-sibling /24 sample + ASN/PTR/FCrDNS",status:"todo",owner:"You",effort:"S",d:"0 blocker RBLs, <3/12 dirty neighbors, else SWAP"},
  {t:"Step 2 — portals: Spamhaus 100% clean · MultiRBL · Talos Neutral/Good · SNDS enrolled",status:"todo",owner:"You",effort:"S",d:"SNDS catches Contabo's S3140 pre-blocks — the #1 killer"},
  {t:"Step 3 — port 25 live to Gmail AND Microsoft from each box",status:"todo",owner:"You",effort:"S"},
  {t:"Step 4 — Cloudflare A record first, then PTR mta1.<domain>; dig round-trip both ways",status:"todo",owner:"You",effort:"S"},
  {t:"Step 5 — mail-tester 10/10 + fresh Gmail/Outlook seeds: SPF/DKIM/DMARC PASS, TLS, Inbox",status:"todo",owner:"You",effort:"S"},
  {t:"Verdict KEEP logged as dated fact in DECISIONS.md",status:"todo",owner:"You",effort:"S"}]}
);
window.MAILOPS_CONTENT.phases.push(
 {num:"P3",title:"CONNECT — wire every lane into MailOps",week:"Week 0–1 · owner+dev",status:"todo",desc:"Servers, keys and DNS become one operating system. Follow apps/worker/deploy/README.md (KumoMTA section) + the Lua invariants in the pre-flight doc.",items:[
  {t:"Install kumomta per server: init.lua a–d — listener+auth, sources/queues, per-domain DKIM selector, log hook",status:"todo",owner:"Dev",effort:"L",d:"Shaping before queue helper · DKIM signs LAST · no [\"gmail.com\"] in custom shaping · 587 STARTTLS+AUTH PLAIN · IPv6 off unless PTR'd"},
  {t:"MailOps → Sending: Add KumoMTA server, Test connection, paste log-hook snippet, resume lane",status:"todo",owner:"You",effort:"S"},
  {t:"kumo:ip-add <ip> --pool warm-a --daily-cap 500 --ptr mta1.<domain> · kumo:sender-add ×3 @ 50/day (Stage-1 = 150/day/server)",status:"todo",owner:"Dev",effort:"S"},
  {t:"Paste keys in Providers page: Instantly, Mailgun (API + webhook signing), MillionVerifier, GlockApps, Postmaster OAuth (D-128)",status:"todo",owner:"You",effort:"M",d:"CREDENTIALS_ENCRYPTION_KEY must be set on BOTH Render services first"},
  {t:"Fix live DNS findings: lexarpephq.com root MX + link CNAME missing · lexarpepnational.com root SPF missing · DKIM unpublished on all 3 domains (caught by this dashboard)",status:"todo",owner:"You",effort:"S"},
  {t:"Switch each provider Test → Live when ready (Test mode = 30/day)",status:"todo",owner:"You",effort:"S"}]},
 {num:"P4",title:"WARMUP — start day 0, graduate by ~week 3",week:"Week 0–3 · the long pole",status:"todo",desc:"Every week warmup isn't started pushes 800k/month out by a month. Parallel warmup on EVERY inbox the same day is the only honest speed-up. Warmup never switches off (F014).",items:[
  {t:"Start warmup campaigns on every inbox/domain the same day",status:"todo",owner:"You",effort:"S"},
  {t:"Gate 1 — minimum duration: 'day N of 21' per inbox (Warmup page)",status:"todo",owner:"You",effort:"M"},
  {t:"Gate 2 — warmup pool inbox rate ≥ 95% over trailing 7 days (Instantly data)",status:"todo",owner:"Bot",effort:"M"},
  {t:"Gate 3 — placement ≥ 80%: weekly tests per domain (D-128) + GlockApps for KumoMTA/SES (D-132)",status:"todo",owner:"You",effort:"M"},
  {t:"One-afternoon SMOKE session: the ~24 *-SMOKE ledger items, dated facts into DECISIONS.md",status:"todo",owner:"You",effort:"M",d:"Clears ~15 investor features to 'verified live'"},
  {t:"Server-level green: complaints <0.1% (hard gate), hard bounces ≈<2%, Health tab clean, SNDS/Talos still clean",status:"todo",owner:"Bot",effort:"M"}]},
 {num:"P5",title:"SCALE — 800,000/month by ~week 6–8",week:"Week 2–8",status:"todo",desc:"Target pace 26.7k/day (30-day) or ~36k/day Mon–Fri. Instantly arm carries base volume; KumoMTA carries owned-IP + per-client isolation; SES = elastic overflow.",items:[
  {t:"Import the 800k CSV — SHA-256-idempotent, resumable, 6-bucket classification (1M rows ≈ 10 min, D-126)",status:"todo",owner:"You",effort:"M"},
  {t:"MillionVerifier pass over the list; build groups per brand/region",status:"todo",owner:"You",effort:"M"},
  {t:"Enable the A80/C20 split (after your sign-off) — investor F086",status:"todo",owner:"Dev",effort:"S"},
  {t:"First campaigns: small list → Test recipients → approve on /approvals → ramp",status:"todo",owner:"You",effort:"S"},
  {t:"Ramp to full pace weeks 4–8: 300–600 warmed Instantly inboxes ≈ 10–30k/day + 4 KumoMTA servers ≈ 3.6–7.2k/day + SES overflow",status:"todo",owner:"Team",effort:"L"},
  {t:"Weekly rhythm: /approvals daily · Health red counts · placement trends · SNDS/Talos spot-checks · Costs page · lifetime budget warns only (D-130)",status:"todo",owner:"Team",effort:"M"}]}
);
window.MAILOPS_CONTENT.know=[
 {p:1,t:"Platform ≈75% built — 6,412 tests green — but NOTHING is verified live",d:"~24 features wait on a browser smoke session; 3 features are validation-blocked by 9 Windows-only test failures (Linux CI is green). Volume sent so far: zero."},
 {p:1,t:"Warmup is the long pole: every week it isn't started pushes 800k/month out by a month",d:"Gate 1: 21-day minimum per inbox · Gate 2: ≥95% warmup inbox rate over 7d · Gate 3: ≥80% placement. Start day 0, maximum parallelism."},
 {p:1,t:"800k/month = 26.7k/day (or ~36k/day Mon–Fri)",d:"Instantly arm carries base volume (300–600 warmed inboxes ≈ 10–30k/day). KumoMTA: 4 servers ≈ 3.6–7.2k/day (110–215k/month) + per-client isolation. SES = elastic overflow ($0.10/1k)."},
 {p:2,t:"Investor grade: ≈80 features live · ≈15 need owner setup · ≈10 partly · 13 descoped · 0 missing",d:"docs/INVESTOR-PROMISES-STATUS.md. Honest gaps: no 700-Gmail panel, jitter/weekday-weights off on the Instantly path, no resume button for complaint-paused domains, 100+ RBL cross-check unbuilt."},
 {p:2,t:"Two ramp systems — never mix them",d:"KumoFleet 5-stage server ramp (Stage 1 = 150/day per NEW server/IP) vs MailOps RAMP_BY_DAY (5→50/day per inbox, D-026). Reconciliation: docs/KUMO-SERVER-PREFLIGHT.md §4."},
 {p:2,t:"The working copy sits on an SMB mount that loses files and breaks pnpm install",d:"It ate the KumoFleet build (rescued to github.com/rosicjacob-sys/025-emailinstantlyBH). Developers should clone to a local disk."},
 {p:3,t:"Where everything lives",d:"Ledger: docs/TASKS.md (law) · Decisions: docs/DECISIONS.md (D-001…D-152) · Old handoff: mailops-dev-handoff.onrender.com · Feature guide PDF: repo root · Golden rule: no images in any workflow."}
];
window.MAILOPS_CONTENT.goldenRules=[
 {id:"R-LAW",rule:"The ledger is law",detail:"every unit of work = ID + done-when clause + tests in docs/TASKS.md; nothing flips DONE without fresh evidence; scope grows by new IDs only."},
 {id:"R-VERIFY",rule:"Verify before it becomes code",detail:"external claims (vendor limits, forum tricks) are checked against a primary source and logged in docs/DECISIONS.md as the next D-number."},
 {id:"R-SAFE",rule:"Breakers only slow down",detail:"anything that increases volume, spends money or changes DNS is a plan requiring human approval; suppression is global and append-only."},
 {id:"R-RAMP",rule:"No IP warms unverified",detail:"5-step pre-flight + Keep-or-Kill before the first warmup send (T1-KUMO-IP-PREFLIGHT); Stage-1 = 150/day per server; RAMP_BY_DAY governs inboxes."},
 {id:"R-NOIMG",rule:"No images, ever",detail:"the workflow is text-only; binary images break it (D-015). Reference images by path/URL only."},
 {id:"R-MAIN",rule:"Protect main",detail:"merging auto-deploys AND can run code on the owner's PC (auto-update); use PRs; CI must be green."}
];
window.MAILOPS_CONTENT.checklist=[
 {sec:"Buying & DNS",items:["4× VPS bought (4–6 vCPU/8GB, port 25 open, rDNS panel access)","1 clean IPv4 per server; replacement IP requested if day-0 kill","Cloudflare A record mta1.<domain> per server IP","PTR set to mta1.<domain> and round-trips (dig -x)","Sending domains bought/assigned (1–3 per client company)","link.<domain> CNAME → worker ingest host (D-097)"]},
 {sec:"Per-server pre-flight (before ANY warmup)",items:["check-ip-rep.mjs: 0 blocker RBLs, <3/12 dirty /24 neighbors","Spamhaus web lookup 100% clean","MultiRBL: no Spamhaus/Barracuda/SpamCop/Invaluement/Abusix hits (ignore UCEPROTECT L3)","Cisco Talos Neutral or Good","Microsoft SNDS enrolled, no S3140/S3150","Port 25 open to Gmail AND Microsoft from the box","mail-tester.com 10/10","Fresh Gmail + Outlook seed: SPF/DKIM/DMARC PASS, TLS, Inbox placement","Verdict logged in docs/DECISIONS.md (T1-KUMO-IP-PREFLIGHT)"]},
 {sec:"KumoMTA server setup",items:["kumomta installed (Rocky 9 / Ubuntu 22.04, official package)","init.lua: inject listener loopback or private+TLS+Basic auth","sources.toml + queues.toml per IP (pool warm-a)","Per-domain DKIM selector in dkim_data.toml (own selector per domain)","Log hook → MailOps /api/kumo/logs with secret header","SPF includes the KumoMTA IPs; bounce MX reaches KumoMTA","FBL registered with log_arf = LogThenDrop","IPv6 outbound disabled unless PTR'd","Added in MailOps Sending → servers + Test connection + resume"]},
 {sec:"Providers & keys",items:["Instantly Hypergrowth workspace + API key in MailOps","Mailgun plan + every sending domain verified in Mailgun","MAILGUN_API_KEY + MAILGUN_WEBHOOK_SIGNING_KEY in Providers page","GlockApps account + key (D-132)","MillionVerifier key (D-127)","Google Postmaster OAuth + domains verified (D-128)","DMARC reports → Google Group mailbox (D-128)","Spamhaus DQS key (optional, cloud IPs)","CREDENTIALS_ENCRYPTION_KEY set on BOTH Render services","Each provider switched Test → Live when ready"]},
 {sec:"Tracking",items:["link.<domain> CNAME + worker /healthz verified (Check now, D-097)","Deep2K per-workspace key set (D-147)","Templates carry RFC 8058 one-click unsubscribe","Zoho mailbox + forwarding + ZOHO_REPLY_DOMAINS (optional, D-150)","t./u. CNAMEs where the Brand Hub DNS card shows them"]},
 {sec:"Warmup & volume",items:["Warmup campaigns started on every inbox (same day)","Gate 1: day 21+ reached per inbox","Gate 2: warmup inbox rate ≥95% over 7d","Gate 3: placement ≥80% (weekly tests D-128 + GlockApps)","Complaints <0.1%, hard bounces ≈<2%, Health tab no red","Stage-1 150/day/server honored; raise only while placement stays green"]},
 {sec:"List & campaigns (800k program)",items:["800k CSV imported (6-bucket classification reviewed)","MillionVerifier pass done on the list","A80/C20 split signed off (D-058)","First campaign on a small real list approved via /approvals","Funnel expectations reviewed (Pool Schedule page)"]},
 {sec:"Hygiene",items:["SMOKE session done (~24 items) logged in DECISIONS.md","V2-BASELINE-9 fixed (pnpm verify exit 0 on Windows)","GitHub Actions CI green on main","Local clone(s) updated; dev works on a LOCAL disk, not the SMB mount"]}
];
window.MAILOPS_CONTENT.sessionLog=[
 {d:"2026-12-06 ~09:00Z",t:"Repo hub identified; local clone fast-forwarded 343 commits (Oct 27 → 43387f25, origin/main Dec 3)"},
 {d:"2026-12-06 ~09:20Z",t:"Investor lists fetched & archived: docs/investor/ (F001–F118 tracker + feature guide), graded in docs/INVESTOR-PROMISES-STATUS.md (≈80 live / ≈15 setup / ≈10 partly / 13 descoped / 0 missing)"},
 {d:"2026-12-06 ~09:40Z",t:"KumoMTA playbook (Google Doc) absorbed → docs/KUMO-SERVER-PREFLIGHT.md committed: 5-step IP verification, Keep-or-Kill, ramp reconciliation, KumoFleet Lua invariants preserved"},
 {d:"2026-12-06 ~10:00Z",t:"KumoFleet SMB file-loss confirmed → survivors committed to github.com/rosicjacob-sys/025-emailinstantlyBH (AGENTS.md + check-ip-rep.mjs)"},
 {d:"2026-12-06 ~10:15Z",t:"Ledger updated: T1-KUMO-IP-PREFLIGHT, V2-BASELINE-9, V2-CI-GATE, V2-OPS-RESUME-1 · Decision D-152 recorded · deploy README gained the Lua invariants"},
 {d:"2026-12-06 ~10:30Z",t:"First GitHub Actions CI ever added — first runs launched on PR #68 + main push"},
 {d:"2026-12-06 ~10:37Z",t:"PR #68 opened and merged (4d46946a): owner action plan, developer handoff, investor grading, pre-flight doc, CI gate"},
 {d:"2026-12-06 ~10:45Z",t:"SMB mount broke pnpm install (EISDIR symlink) → documented in the handoff; clean reinstall run"},
 {d:"2026-12-06 ~11:00Z",t:"Dashboard built: 6h auto-refresh bot + live browser DNS checks + readiness checklist + provider/tracking/server matrices"},
 {d:"2026-12-06 ~17:50Z",t:"Deployed to Render FREE static via API (render CLI login → service created → publishPath fixed → live). First findings on the board: lexarpephq.com missing root MX · lexarpepnational.com missing root SPF · MailOps CI green on Linux (9 failures = Windows-only)"},
 {d:"2026-12-06 ~17:53Z",t:"Auto-update chain proven end-to-end: bot commit 44df6c1 → Render auto-redeploy (trigger=new_commit) in 13 seconds, no human action"},
 {d:"2026-12-07 ~04:05Z",t:"First developer PR after handoff: #69 — D-153 show configured MailOps limits without claiming subscription limits (fix/mailgun-limit-display); CI gate PASS 24m41s; awaiting merge — the activity feed picks it up when it lands on main"},
 {d:"2026-12-07 ~15:30Z",t:"Pre-share audit vs main 4d46946a: investor grade / work log / ledger verified current · fleet config completed (ingest target + D-034 derived DKIM selectors) · new live findings: DKIM unpublished on all 3 domains, lexarpephq.com link CNAME missing · ledger math fixed: [-] DOING counts as open (53 open / 147 done)"}
];
// __RULES__