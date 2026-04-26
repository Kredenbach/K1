# AgenticScale Campaign Manager Productization Plan

## Objective

Build a review-first outbound campaign product that scans procurement sources weekly, researches relevant companies and products, prepares bespoke partner outreach, attaches the right solution document, and queues Exchange drafts for approval.

## Weekly Automation Workflow

1. Source scan
   - AusTender OCDS API: no API key required.
   - SAM.gov Opportunities API: requires a SAM.gov public API key.
   - Default window: last 7 days.
   - SAM.gov should scan all opportunity types by default, with optional agency and keyword filters.

2. Tender normalisation
   - Store source, reference, title, agency, deadline, value/type, fit score, summary, source URL, and full API details.
   - Dedupe by source reference.
   - Rank by AgenticScale fit.

3. Research agent
   - Identify likely product companies, primes, incumbents, delivery partners, and relevant suppliers.
   - Store company name, domain, product name, relevance, fit notes, and source evidence.
   - Do not create duplicate company records.

4. Contact finder
   - Find at least six relevant business contacts per target company.
   - Store role, email, source, confidence, and notes.
   - Check suppression and previous contact history before any outreach.

5. Campaign prep
   - Create five suggested campaigns for review.
   - Generate five draft emails to start, each with the solution architecture attachment.
   - Email copy follows the DC3 / NCI pattern: context, why this company, AgenticScale fit, commercial approach, supporting material, and 30-minute meeting ask.

6. Approval and send
   - Human reviews the suggested campaigns and draft emails.
   - Product creates Exchange drafts first.
   - Sending should require an approval action and should log every send.

## Exchange / Office 365 Integration

Use Microsoft Graph with Azure Entra ID.

Required app setup:
- Register an Azure app for AgenticScale Campaign Manager.
- Add delegated Graph permissions for the signed-in mailbox.
- Minimum draft workflow permissions: `Mail.ReadWrite`, `User.Read`.
- Optional send permission after approval workflow is ready: `Mail.Send`.
- Optional calendar meeting workflow later: `Calendars.ReadWrite`.

Product workflow:
- User signs in as `karl.redenbach@agenticscale.ai`.
- The app creates draft emails with body, recipients, subject, and attachment.
- User reviews drafts in the product or Outlook.
- The app sends only after explicit approval.

## Publishing Path

1. Local MVP
   - Current Python/SQLite app.
   - Manual SAM.gov key entry.
   - One-click weekly scan test.

2. Private pilot
   - Move backend to FastAPI.
   - Move frontend to React or Next.js.
   - Use Postgres.
   - Add background worker scheduler.
   - Add secure secrets storage for SAM.gov and Microsoft OAuth tokens.

3. Production
   - Host on Azure App Service or Container Apps.
   - Azure Postgres.
   - Azure Key Vault.
   - Entra OAuth.
   - Background worker for weekly scans.
   - Audit log, suppression list, approval queue, bounce/reply tracking, and unsubscribe handling.

## Safety Defaults

- Never auto-send cold outbound without approval.
- Always dedupe contacts by email.
- Always respect suppression.
- Log source, campaign, recipient, attachment, and approval state.
- Keep API keys and OAuth tokens out of code.
