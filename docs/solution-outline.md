# 24/7 Government Procurement Sales and Marketing System

## Goal

Build a campaign manager that continuously monitors government procurement sources, identifies relevant opportunities, finds potential partner companies and contacts, drafts compliant outreach, and tracks campaign progress from discovery to response.

## Initial Data Sources

- US: SAM.gov public Opportunities API for federal and defense opportunities.
- Australia: AusTender OCDS API/feed for Australian Government procurement records.
- Browser/computer-use: use for legitimate login flows, API-key retrieval, UI-only document downloads, and addenda checks when an API path is unavailable.

## Core Agents

- Opportunity ingestion agent: pulls opportunities, normalizes records, deduplicates, and tracks updates.
- Fit analysis agent: scores tender relevance for Agentic AI based on agency, mission, keywords, classification, deadline, value, and document contents.
- Company discovery agent: finds likely primes, incumbents, suppliers, partners, and product vendors relevant to each tender.
- Contact agent: finds public business contacts at target companies, ranks likely decision-makers, and records source evidence.
- Campaign manager agent: builds campaigns, manages suppression/rate limits, schedules touches, records outcomes, and pushes reviewed emails to Exchange/Office 365.
- Proposal-positioning agent: drafts joint go-to-market notes showing where partner products sit and where Agentic AI fits.

## Minimum Data Model

- `sources`: procurement systems and credentials status.
- `opportunities`: normalized tender/contract records.
- `companies`: target partners, incumbents, agencies, and suppliers.
- `contacts`: people, role, company, source, confidence, suppression status.
- `campaigns`: audience, sequence, status, owner, compliance settings.
- `messages`: drafts, sent email metadata, replies, bounces, unsubscribe events.
- `documents`: generated positioning docs and source tender attachments.
- `audit_events`: every automated action, enrichment source, and outbound decision.

## First Build Slice

1. Install connector skills for SAM.gov and AusTender.
2. Add API-key setup for SAM.gov and no-key AusTender polling.
3. Store normalized opportunities in a local database.
4. Build a dashboard with sources, opportunities, contacts, campaigns, and message states.
5. Add human-reviewed outbound email through Exchange/Office 365 before enabling any autonomous send loop.

## Compliance And Safety Defaults

- Start with draft-only email. Move to sending only after review, rate limits, bounce handling, suppression lists, and unsubscribe handling are working.
- Log every source URL for contacts and opportunity facts.
- Do not bypass portal access controls, scrape private contact databases, or use credentials outside authorized workflows.
- Separate procurement agency contacts from partner-company contacts, because outreach rules and expectations differ.
