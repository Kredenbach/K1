# AgenticScale 24/7 Campaign Management Platform

## Product Goal

Build a 24/7 sales and marketing application for AgenticScale that monitors government tenders, identifies relevant companies and contacts, creates bespoke outreach, attaches approved capability/teaming documents, manages Exchange/Office 365 outbound email, and drives toward booked meetings with potential partners.

## Operating Model

The system should start as human-reviewed automation and mature toward agent-led execution:

1. Ingest tender and defence procurement opportunities.
2. Score opportunity fit for AgenticScale.
3. Discover relevant companies, primes, incumbents, suppliers, and integrators.
4. Discover and validate relevant business contacts.
5. Create a campaign with personalized messaging and approved attachments.
6. Send or draft emails through Exchange/Office 365.
7. Track replies, bounces, opt-outs, meetings, and next steps.
8. Feed results back into company/contact/opportunity scoring.

## Architecture Diagram

```mermaid
flowchart LR
    subgraph Sources["Procurement and Market Sources"]
        SAM["SAM.gov\nUS federal / defence"]
        AUS["AusTender\nAustralian Government"]
        WEB["Public company websites\nLinkedIn/manual research\napproved data sources"]
        DOCS["AgenticScale collateral\ncapability docs\nteaming templates"]
    end

    subgraph Ingestion["24/7 Ingestion Layer"]
        TENDER_AGENT["Tender ingestion agent"]
        DOC_AGENT["Document extraction agent"]
        COMPANY_AGENT["Company discovery agent"]
        CONTACT_AGENT["Contact discovery agent"]
    end

    subgraph Data["Application Database"]
        TENDERS[("Tender database")]
        COMPANIES[("Company database")]
        CONTACTS[("Contact database\nsuppression + history")]
        CAMPAIGNS[("Campaign database")]
        MESSAGES[("Email + reply log")]
        AUDIT[("Audit + compliance log")]
    end

    subgraph Intelligence["AI Decision Layer"]
        FIT["Tender fit scoring"]
        MATCH["Partner/company matching"]
        PERSONALIZE["Bespoke email generation"]
        FOLLOWUP["Reply classification\nfollow-up planning"]
    end

    subgraph App["Campaign Manager App"]
        DASH["Dashboard"]
        OPPS["Tender pipeline"]
        PEOPLE["Companies + contacts"]
        BUILDER["Campaign builder"]
        REVIEW["Human review queue"]
        REPORTS["Meetings + outcomes"]
    end

    subgraph Outbound["Outbound Execution"]
        EXCHANGE["Exchange / Office 365"]
        ATTACH["Approved attachments"]
        CAL["Calendar booking\nmeeting workflow"]
    end

    SAM --> TENDER_AGENT
    AUS --> TENDER_AGENT
    WEB --> COMPANY_AGENT
    WEB --> CONTACT_AGENT
    DOCS --> DOC_AGENT

    TENDER_AGENT --> TENDERS
    DOC_AGENT --> TENDERS
    COMPANY_AGENT --> COMPANIES
    CONTACT_AGENT --> CONTACTS

    TENDERS --> FIT
    COMPANIES --> MATCH
    CONTACTS --> MATCH
    DOCS --> PERSONALIZE
    MATCH --> PERSONALIZE

    FIT --> CAMPAIGNS
    PERSONALIZE --> CAMPAIGNS
    CAMPAIGNS --> REVIEW
    REVIEW --> EXCHANGE
    ATTACH --> EXCHANGE
    EXCHANGE --> MESSAGES
    MESSAGES --> FOLLOWUP
    FOLLOWUP --> CAMPAIGNS
    EXCHANGE --> CAL

    DASH --> TENDERS
    OPPS --> TENDERS
    PEOPLE --> COMPANIES
    PEOPLE --> CONTACTS
    BUILDER --> CAMPAIGNS
    REPORTS --> MESSAGES
    REVIEW --> AUDIT
    EXCHANGE --> AUDIT
```

## Core Product Areas

### 1. Tender Intelligence

Track open and relevant tenders from SAM.gov, AusTender, and later other procurement portals. Each tender should have source, deadline, agency, documents, classification codes, value, fit score, recommended partner types, and campaign status.

### 2. Company Database

Store companies that may be relevant to an opportunity: primes, incumbents, product vendors, integrators, local delivery partners, consultancies, and defence suppliers. Keep source evidence, relevance reasons, past contact history, campaign membership, and do-not-contact status.

### 3. Contact Database

Store business contacts with company, role, email, phone, source, confidence, geography, segment, last contacted date, reply status, opt-out/suppression flag, and relationship notes. This prevents duplicate outreach and supports better personalization.

### 4. Campaign Manager

Create campaigns from one tender, a tender category, a company segment, or a manual list. Each campaign should define the goal, sender identity, attachment set, audience, sequence, review mode, send schedule, and success metric.

### 5. Bespoke Outreach Agent

Generate emails from AgenticScale positioning, tender details, company context, contact role, and selected attachment. The agent should explain why the tender matters, where the partner fits, where AgenticScale fits, and propose a meeting to discuss a joint tender.

### 6. Exchange/Office 365 Outbound

Start with draft creation and human approval. Later add controlled sending with rate limits, reply monitoring, bounce handling, unsubscribe handling, and calendar booking support.

### 7. Meeting Conversion Workflow

Classify positive replies, suggest response drafts, offer meeting times, create calendar events, and update campaign status from "contacted" to "meeting booked" to "opportunity qualified".

## Minimum Database Tables

- `procurement_sources`
- `tenders`
- `tender_documents`
- `companies`
- `contacts`
- `contact_identities`
- `campaigns`
- `campaign_targets`
- `message_templates`
- `outbound_messages`
- `message_events`
- `attachments`
- `meetings`
- `suppression_list`
- `audit_events`

## Recommended Build Phases

### Phase 1: Local MVP

Build the web app, database, tender import, company/contact database, campaign creation, and draft-only email workflow.

### Phase 2: Procurement Automation

Add scheduled SAM.gov and AusTender polling, fit scoring, tender pipeline views, document extraction, and duplicate detection.

### Phase 3: Contact and Company Intelligence

Add company discovery, contact research workflow, source evidence, confidence scoring, suppression checks, and manual approval.

### Phase 4: Exchange Campaign Execution

Create Office 365 draft/send integration, attachment selection, reply monitoring, bounce/opt-out processing, and campaign state transitions.

### Phase 5: Agentic Follow-Up

Add reply classification, bespoke follow-up drafts, calendar booking, meeting-prep summaries, and outcome analytics.

### Phase 6: 24/7 Operations

Add background workers, monitoring, retries, audit logs, operator alerts, role-based access, and production deployment.

## First Implementation Slice

The first application build should include:

- Dashboard showing tender pipeline, active campaigns, contacts due, replies, and meetings.
- Tender database seeded by manual import plus connector-ready fields for SAM.gov and AusTender.
- Company/contact CRM with duplicate prevention and suppression flags.
- Campaign builder that selects tender, companies, contacts, email angle, sender, and attachment.
- Draft email generation queue for review before sending.
- Audit log for every generated message and contact decision.

