# Weekly Automation Workflow

## Schedule

Run once per week to start:

1. Scan AusTender for recent Australian Government and Defence notices.
2. Scan SAM.gov for US Department of Defense opportunities.
3. Normalize imported tenders into the `tenders` table.
4. Score fit for AgenticScale.
5. Create research tasks for high-fit tenders.
6. Find companies and products relevant to each tender.
7. Dedupe against the company database.
8. Find at least six business contacts per target company.
9. Dedupe and suppress contacts already contacted or opted out.
10. Prepare a campaign with bespoke email drafts and selected document attachments.
11. Queue Exchange / Office 365 drafts for review.

## API Strategy

- AusTender: use `https://api.tenders.gov.au/ocds/findByDates/contractPublished/{start}/{end}`.
- SAM.gov: use `https://api.sam.gov/opportunities/v2/search` with `SAM_GOV_API_KEY`.
- Browser/computer-use fallback: login, saved searches, tender attachments, addenda, and UI-only pages.

## Research Strategy

For each high-fit tender:

- Extract agency, deadline, tender scope, value, classifications, and attached documents.
- Identify likely partner categories: prime, incumbent, supplier, integrator, product vendor, specialist consultancy.
- Search public sources for relevant companies, products, past performance, recent news, and leadership changes.
- Record source evidence before creating or updating companies and contacts.

## Outreach Strategy

For each target company:

- Minimum six contacts when possible.
- Prefer capture, partnerships, federal/defence growth, cyber, AI, programme delivery, CTO/CIO, and practice leadership roles.
- Generate role-specific email drafts.
- Attach the most relevant AgenticScale capability or teaming document.
- Do not send until suppression, rate limits, unsubscribe handling, and Exchange draft review are in place.
