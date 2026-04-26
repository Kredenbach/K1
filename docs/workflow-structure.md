# Workflow and Reporting Structure

## Top-Level Product Shape

AgenticScale should treat this as a Business Development OS, not only a tender tool.

Hierarchy:

1. Business Development OS
   - Identity, permissions, CRM, reporting, workflow governance, document library, email integration.
2. Workflow Engine
   - Weekly scans, research jobs, contact finding, campaign drafting, approval, Exchange draft creation, reply monitoring.
3. Campaign Modules
   - Government tenders, patents/IP outreach, viral email campaigns, strategic partner campaigns, investor/business development campaigns.
4. Shared CRM
   - Companies, contacts, product fit, suppression, previous outreach, relationship history.
5. Email Operations
   - Draft-ready, Exchange draft, approved, sent, replied, follow-up due, meeting booked.

## Workflow Area

The app now exposes a Workflows view that tracks:

- Weekly tender source scan
- Opportunity fit scoring
- Company and product research
- Contact finder and dedupe
- Campaign draft generation
- Exchange draft and approval
- Reply and meeting follow-up

Each workflow has:

- Cadence
- Stage/status
- Owner
- Current operating state
- Next action

## Reporting Area

The Reporting view gives a high-level operating dashboard:

- Open tenders
- Suggested campaigns
- Draft-ready emails
- Sent/marked sent emails
- Product targets
- Source runs
- Campaign status
- Workflow risks

## Email Governance

Production should remain review-first:

1. Generate draft email.
2. Attach selected document.
3. Check CRM duplicate and suppression state.
4. Create Outlook draft through Microsoft Graph.
5. Human approves send.
6. Log send, reply, follow-up, and meeting state.

This keeps the system suitable for automated weekly operation without silently sending unreviewed cold outreach.
