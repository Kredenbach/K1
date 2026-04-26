# Skills Library Review

The uploaded `codex-skill-library-v1.zip` was unpacked to:

`scratch/skill-library-v1`

## Contents

The library contains a source-skill registry plus individual skill folders for procurement and patent intelligence.

Included source skills:

- AusTender
- SAM.gov Opportunities
- DISP Australia
- US DoD Contracts
- SBIR/STTR US
- UK Contracts Finder
- TED EU Tenders
- GeBIZ Singapore
- NZ GETS
- ADB Procurement
- IP Australia patents
- USPTO patents
- EPO patents
- WIPO Patentscope

Each skill generally includes:

- `SKILL.md`
- `README.md`
- `schema_map.md`
- `fixtures/sample_payload.json`
- `scripts/ingest.py`

The common schema defines:

- `TenderRecord`
- `PatentRecord`
- `SourceRunLog`

## Product Integration

The app should treat these as available source connectors under Settings > Skills.

Recommended lifecycle:

1. Drafted
2. Reviewed
3. Hardened
4. In Production

Recommended platform model:

- Skills feed Opportunity Intelligence.
- Opportunity Intelligence feeds Workflows.
- Workflows feed Campaigns.
- Campaigns feed Email Operations.
- Email Operations feed AI Agent performance reporting.

## App Changes Made

Added:

- AI Agents navigation area.
- Settings navigation area.
- Settings tabs for Skills, Email, Users, and Platform.
- Skill registry display.
- Email account display.
- Human user display.
- Agent roster with avatar initials, email, workflow, campaign status, emails sent, replies, and meetings.

Backend endpoints:

- `/api/skills`
- `/api/agents`
- `/api/users`
- `/api/email-accounts`
