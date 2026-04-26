# AgenticScale Campaign Manager MVP

Local MVP for tender-led outreach campaigns.

## Run

Server version:

```powershell
& 'C:\Users\karlr\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' app\server.py
```

Open:

```text
http://127.0.0.1:8765
```

If that address is already showing an older copy, use the clean test launcher:

```powershell
.\run_live_app_8766.bat
```

Then open:

```text
http://127.0.0.1:8766
```

If the local server is not running, use the serverless version:

```text
file:///C:/Users/karlr/Documents/Codex/2026-04-26/need-to-build-a-sales-and/app/static/index.html
```

You can also double-click `run_app.bat` to start the server version, `run_live_app_8766.bat` for the clean test server, or `open_static_app.url` to open the serverless version.

## What It Does Now

- Tracks tenders, companies, contacts, campaigns, attachments, outbound drafts, and audit events in SQLite.
- Seeds the DC3 SETA / NCI Information Systems example.
- Stores the example `.docx` in `data/attachments`.
- Prevents duplicate contacts by unique email.
- Supports contact suppression.
- Creates campaign draft emails from tender, company, and contact context.
- Tracks draft-ready and sent states.
- Adds a Sources & Automation page for AusTender and SAM.gov scans.
- In server mode, AusTender scan calls the live AusTender OCDS API.
- In server mode, SAM.gov scan calls the live Opportunities API when a SAM.gov API key is provided.
- In serverless file mode, scan buttons simulate imports so the workflow can be tested without a running server.
- Shows the planned weekly research workflow: tender scan, fit score, company finder, CRM dedupe, six-contact finder, and campaign prep.

## Next Integrations

- Exchange / Office 365 draft creation.
- Reply monitoring and meeting booking.
- Production background scheduler for weekly unattended scans.
- Live company/contact research connectors with source evidence.

## APIs

API setup notes are in `docs/api-setup.md`.
Productization and Exchange integration notes are in `docs/productization-plan.md`.

- AusTender: no API key required.
- SAM.gov: requires a public API key from your SAM.gov account.

To test APIs from server/network-enabled mode:

```powershell
$env:SAM_GOV_API_KEY="your_key_here"
& 'C:\Users\karlr\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' tools\test_apis.py
```
