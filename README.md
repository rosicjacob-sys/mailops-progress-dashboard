# MailOps Progress Dashboard

Free-hosted (Render static) readiness command center for the MailOps program
(`rosicjacob-sys/037-EMAIL-MARKETING`). One page that answers, in priority order:
what you need to **know**, what you need to **do**, whether every domain/server/provider
**check** passes (email-wise, server-wise, tracking-wise), what's **missing**, plus the
developer handoff and a timestamped log of everything fixed.

## Auto-updates (no asking required)

1. **GitHub Actions** (`.github/workflows/refresh.yml`) runs every 6 hours (and on push):
   `scripts/refresh.mjs` re-checks DNS (MX/SPF/DMARC/link-CNAME via DoH), blocklists per server
   IP, Mailgun domain states (when `MAILGUN_API_KEY` secret exists), Instantly reachability
   (when `INSTANTLY_API_KEY` exists), and pulls the MailOps repo's latest commits, CI results
   and the open/done counts from `docs/TASKS.md` (needs the `MAILOPS_TOKEN` secret).
2. It commits a fresh `site/data/status.json` → **Render auto-deploys** the static site.
3. The page ALSO runs live DNS checks in your browser on every load (DNS-over-HTTPS), so
   opening the page is itself a fresh check.

## One-time setup

1. **Render (free):** Render → **New + → Blueprint** → pick this repo → Apply. Static service
   `mailops-progress-dashboard` deploys from `site/` — costs $0. Every bot commit redeploys.
2. **Secrets** (repo → Settings → Secrets → Actions):
   - `MAILOPS_TOKEN` — a GitHub PAT with read access to `rosicjacob-sys/037-EMAIL-MARKETING`
     (powers the ledger/activity/CI feed).
   - `MAILGUN_API_KEY` / `INSTANTLY_API_KEY` — optional; when present the bot verifies provider
     states automatically.
3. **Fleet:** edit `config/fleet.json` — add servers (name/IP/PTR) and sending domains
   (DKIM selector from the Brand Hub DNS card). The bot checks everything in it.

## Local run

```
node scripts/refresh.mjs     # regenerates site/data/status.json
```

Then open `site/index.html` (checks also run live in the browser).

## Source of truth

The dashboard is a **view**, never the record: the ledger (`docs/TASKS.md`), decisions
(`docs/DECISIONS.md`) and the pre-flight (`docs/KUMO-SERVER-PREFLIGHT.md`) live in the MailOps
repo. Checklist ticks on the page are stored in your browser's localStorage.