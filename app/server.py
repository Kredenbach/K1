from __future__ import annotations

import json
import mimetypes
import os
import sqlite3
import sys
import traceback
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
STATIC_DIR = ROOT / "app" / "static"
DATA_DIR = ROOT / "data"
DB_PATH = DATA_DIR / "campaigns.db"
ATTACHMENTS_DIR = DATA_DIR / "attachments"
LOG_PATH = DATA_DIR / "server.log"

SKILL_REGISTRY = [
    {"id": 1, "slug": "austender-opportunities", "name": "AusTender", "record_type": "Tender", "priority": "P1", "api_key_required": "No", "cadence": "Daily scan, weekly full refresh", "status": "Drafted", "notes": "Australian Government procurement notices, UNSPSC/ATC filtering."},
    {"id": 2, "slug": "sam-gov-opportunities", "name": "SAM.gov Opportunities", "record_type": "Tender", "priority": "P1", "api_key_required": "Yes", "cadence": "Daily", "status": "Drafted", "notes": "US federal opportunities, NAICS filtering, SAM_GOV_API_KEY required."},
    {"id": 3, "slug": "disp-australia", "name": "DISP Australia", "record_type": "Tender", "priority": "P1", "api_key_required": "No", "cadence": "Weekly browser scan", "status": "Drafted", "notes": "Australian defence signal enhancer and DISP fit scoring."},
    {"id": 4, "slug": "us-dod-contracts", "name": "US DoD Contracts", "record_type": "Tender", "priority": "P2", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "USASpending and FPDS combined DoD contract intelligence."},
    {"id": 5, "slug": "sbir-sttr-us", "name": "SBIR/STTR US", "record_type": "Tender", "priority": "P2", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "US defence innovation and teaming entry opportunities."},
    {"id": 6, "slug": "ip-australia-patents", "name": "IP Australia PERICLES", "record_type": "Patent", "priority": "P2", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "Australian patent intelligence for Protect campaigns."},
    {"id": 7, "slug": "uspto-patents", "name": "USPTO PatentsView", "record_type": "Patent", "priority": "P2", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "US patent intelligence, CPC/G06N tracking."},
    {"id": 8, "slug": "epo-patents", "name": "EPO Open Patent Services", "record_type": "Patent", "priority": "P2", "api_key_required": "Yes", "cadence": "Weekly", "status": "Drafted", "notes": "European patent intelligence, OAuth credentials required."},
    {"id": 9, "slug": "wipo-patentscope", "name": "WIPO Patentscope", "record_type": "Patent", "priority": "P2", "api_key_required": "Yes", "cadence": "Weekly", "status": "Drafted", "notes": "PCT patent intelligence with WIPO credentials."},
    {"id": 10, "slug": "uk-contracts-finder", "name": "UK Contracts Finder", "record_type": "Tender", "priority": "P3", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "UK public procurement, OCDS format."},
    {"id": 11, "slug": "ted-eu-tenders", "name": "TED EU Tenders", "record_type": "Tender", "priority": "P3", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "EU public tenders, English filter."},
    {"id": 12, "slug": "gebiz-singapore", "name": "GeBIZ Singapore", "record_type": "Tender", "priority": "P3", "api_key_required": "No", "cadence": "Daily RSS", "status": "Drafted", "notes": "Singapore procurement RSS plus browser fallback."},
    {"id": 13, "slug": "nz-gets", "name": "NZ GETS", "record_type": "Tender", "priority": "P3", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "New Zealand government tenders."},
    {"id": 14, "slug": "adb-procurement", "name": "ADB Procurement", "record_type": "Tender", "priority": "P3", "api_key_required": "No", "cadence": "Weekly", "status": "Drafted", "notes": "Asian Development Bank digital transformation procurement."},
]

EMAIL_ACCOUNTS = [
    {"id": 1, "name": "Karl Redenbach", "email": "karl.redenbach@agenticscale.ai", "provider": "Microsoft 365 / Exchange", "status": "planned", "daily_limit": 40, "sent_7d": 0, "replies_7d": 0},
]

HUMAN_USERS = [
    {"id": 1, "name": "Karl Redenbach", "role": "Real human · Co-founder and CEO", "email": "karl.redenbach@agenticscale.ai", "access": "Owner / full platform", "status": "active"},
    {"id": 2, "name": "Campaign reviewer", "role": "BD operator", "email": "reviewer@agenticscale.ai", "access": "Reviewer", "status": "planned"},
]

AI_AGENTS = [
    {"id": 0, "name": "Alex Ryder", "avatar": "AR", "image": "assets/alex-ryder.svg", "email": "alex.ryder@agenticscale.ai", "status": "running", "campaign": "Overall Business Development OS", "workflow": "Management dashboard, products, documents, and executive reporting", "reports_to": "Karl Redenbach", "meetings_7d": 6, "meetings_mtd": 18, "meetings_ytd": 44, "emails_sent": 126, "replies": 19},
    {"id": 1, "name": "Tender Scout", "avatar": "TS", "email": "tender.scout@agenticscale.ai", "status": "running", "campaign": "Weekly source scan", "workflow": "Weekly tender source scan", "meetings_7d": 0, "meetings_mtd": 0, "meetings_ytd": 0, "emails_sent": 0, "replies": 0},
    {"id": 2, "name": "Partner Mapper", "avatar": "PM", "email": "partner.mapper@agenticscale.ai", "status": "researching", "campaign": "Product/company matching", "workflow": "Company and product research", "meetings_7d": 0, "meetings_mtd": 0, "meetings_ytd": 0, "emails_sent": 0, "replies": 0},
    {"id": 3, "name": "Contact Finder", "avatar": "CF", "email": "contact.finder@agenticscale.ai", "status": "needs data", "campaign": "Six contacts per company", "workflow": "Contact finder and dedupe", "meetings_7d": 0, "meetings_mtd": 0, "meetings_ytd": 0, "emails_sent": 0, "replies": 0},
    {"id": 4, "name": "Campaign Drafter", "avatar": "CD", "email": "campaign.drafter@agenticscale.ai", "status": "drafting", "campaign": "Suggested partner campaigns", "workflow": "Campaign draft generation", "meetings_7d": 0, "meetings_mtd": 0, "meetings_ytd": 0, "emails_sent": 0, "replies": 0},
    {"id": 5, "name": "Exchange Operator", "avatar": "EO", "email": "exchange.operator@agenticscale.ai", "status": "planned", "campaign": "Outlook draft approval", "workflow": "Exchange draft and approval", "meetings_7d": 0, "meetings_mtd": 0, "meetings_ytd": 0, "emails_sent": 0, "replies": 0},
]


def now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def connect() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def as_dicts(rows):
    return [dict(row) for row in rows]


def setup_db() -> None:
    DATA_DIR.mkdir(exist_ok=True)
    ATTACHMENTS_DIR.mkdir(exist_ok=True)
    with connect() as db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS tenders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                source TEXT NOT NULL,
                source_ref TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                agency TEXT NOT NULL,
                close_date TEXT,
                value TEXT,
                status TEXT NOT NULL DEFAULT 'open',
                fit_score INTEGER NOT NULL DEFAULT 0,
                summary TEXT NOT NULL DEFAULT '',
                agentic_angle TEXT NOT NULL DEFAULT '',
                source_url TEXT NOT NULL DEFAULT '',
                full_details TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS companies (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                domain TEXT,
                segment TEXT,
                product_name TEXT NOT NULL DEFAULT '',
                relevance TEXT NOT NULL DEFAULT '',
                fit_notes TEXT NOT NULL DEFAULT '',
                source TEXT NOT NULL DEFAULT '',
                do_not_contact INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                company_id INTEGER NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
                first_name TEXT NOT NULL DEFAULT '',
                last_name TEXT NOT NULL DEFAULT '',
                email TEXT NOT NULL UNIQUE,
                role TEXT NOT NULL DEFAULT '',
                phone TEXT NOT NULL DEFAULT '',
                source TEXT NOT NULL DEFAULT '',
                confidence INTEGER NOT NULL DEFAULT 70,
                last_contacted_at TEXT,
                status TEXT NOT NULL DEFAULT 'new',
                suppressed INTEGER NOT NULL DEFAULT 0,
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS attachments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                filename TEXT NOT NULL UNIQUE,
                path TEXT NOT NULL,
                label TEXT NOT NULL,
                description TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS campaigns (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                tender_id INTEGER REFERENCES tenders(id),
                goal TEXT NOT NULL DEFAULT 'Book partner meeting',
                sender_name TEXT NOT NULL DEFAULT 'Karl Redenbach',
                sender_role TEXT NOT NULL DEFAULT 'Co-founder and CEO',
                sender_company TEXT NOT NULL DEFAULT 'AgenticScale',
                status TEXT NOT NULL DEFAULT 'draft',
                attachment_id INTEGER REFERENCES attachments(id),
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS campaign_targets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                campaign_id INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
                company_id INTEGER NOT NULL REFERENCES companies(id),
                contact_id INTEGER NOT NULL REFERENCES contacts(id),
                status TEXT NOT NULL DEFAULT 'queued',
                UNIQUE(campaign_id, contact_id)
            );

            CREATE TABLE IF NOT EXISTS outbound_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                campaign_id INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
                contact_id INTEGER NOT NULL REFERENCES contacts(id),
                subject TEXT NOT NULL,
                body TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'draft_ready',
                attachment_id INTEGER REFERENCES attachments(id),
                created_at TEXT NOT NULL,
                sent_at TEXT
            );

            CREATE TABLE IF NOT EXISTS audit_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                entity_type TEXT NOT NULL,
                entity_id INTEGER,
                action TEXT NOT NULL,
                details TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS source_runs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                source TEXT NOT NULL,
                mode TEXT NOT NULL,
                status TEXT NOT NULL,
                records_seen INTEGER NOT NULL DEFAULT 0,
                records_imported INTEGER NOT NULL DEFAULT 0,
                message TEXT NOT NULL DEFAULT '',
                started_at TEXT NOT NULL,
                finished_at TEXT
            );
            """
        )
        migrate_schema(db)

        if db.execute("SELECT COUNT(*) FROM tenders").fetchone()[0] == 0:
            seed(db)
        ensure_demo_portfolio(db)


def migrate_schema(db: sqlite3.Connection) -> None:
    def ensure_column(table: str, column: str, definition: str) -> None:
        columns = {row["name"] for row in db.execute(f"PRAGMA table_info({table})").fetchall()}
        if column not in columns:
            db.execute(f"ALTER TABLE {table} ADD COLUMN {column} {definition}")

    ensure_column("tenders", "source_url", "TEXT NOT NULL DEFAULT ''")
    ensure_column("tenders", "full_details", "TEXT NOT NULL DEFAULT ''")
    ensure_column("companies", "product_name", "TEXT NOT NULL DEFAULT ''")
    ensure_column("companies", "fit_notes", "TEXT NOT NULL DEFAULT ''")


def log_line(message: str) -> None:
    DATA_DIR.mkdir(exist_ok=True)
    with LOG_PATH.open("a", encoding="utf-8") as handle:
        handle.write(f"{now()} {message}\n")


def seed(db: sqlite3.Connection) -> None:
    created = now()
    db.execute(
        """
        INSERT INTO tenders
        (source, source_ref, title, agency, close_date, value, status, fit_score, summary, agentic_angle, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            "SAM.gov",
            "FA7014",
            "DC3 SETA Follow-On Professional Support Services",
            "Department of the Air Force / DoD Cyber Crime Center",
            "2026-05-21",
            "Multi-year SETA professional support services contract",
            "open",
            94,
            "Professional support services for the DC3 SETA follow-on programme, including cyber, digital forensics, analytics, programme assurance, and mission support.",
            "Position AgenticScale as the continuous agentic AI layer across DC3 forensics, cyber threat analysis, programme assurance, AI/ML monitoring, and intelligence synthesis.",
            created,
        ),
    )

    companies = [
        (
            "NCI Information Systems",
            "nciinformationsystems.com",
            "Federal IT / cyber SETA partner",
            "Strong federal IT, cybersecurity, programme management, and defence SETA fit for DC3.",
            "Example campaign",
        ),
        (
            "Leidos",
            "leidos.com",
            "Large prime / incumbent-style competitor",
            "Large defence technology integrator relevant to cyber and mission support opportunities.",
            "Seed example",
        ),
        (
            "Booz Allen Hamilton",
            "boozallen.com",
            "Consulting / defence analytics prime",
            "Strong DoD cyber, analytics, AI, and SETA history; useful benchmark and potential partner.",
            "Seed example",
        ),
    ]
    company_ids = {}
    for company in companies:
        cur = db.execute(
            "INSERT INTO companies (name, domain, segment, relevance, source, created_at) VALUES (?, ?, ?, ?, ?, ?)",
            (*company, created),
        )
        company_ids[company[0]] = cur.lastrowid

    contacts = [
        ("NCI Information Systems", "Brian", "Clark", "brian.clark@nciinformationsystems.com", "Partner / capture lead", "Example outbound recipient", 92),
        ("NCI Information Systems", "Charles", "Woodrow", "charles.woodrow@nciinformationsystems.com", "Cyber / programme contact", "Example CC recipient", 78),
        ("NCI Information Systems", "Keith", "Burgess", "keith.burgess@nciinformationsystems.com", "Programme contact", "Example CC recipient", 76),
        ("NCI Information Systems", "Michelle", "McVicker", "michelle.mcvicker@nciinformationsystems.com", "Programme contact", "Example CC recipient", 76),
        ("NCI Information Systems", "Marcus", "Henry", "marcus.henry@nciinformationsystems.com", "Programme contact", "Example CC recipient", 76),
    ]
    for company_name, first, last, email, role, source, confidence in contacts:
        db.execute(
            """
            INSERT INTO contacts
            (company_id, first_name, last_name, email, role, source, confidence, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (company_ids[company_name], first, last, email, role, source, confidence, created),
        )

    attachment_path = ATTACHMENTS_DIR / "nci-information-systems_dc3-seta_SA_v1_client.docx"
    db.execute(
        """
        INSERT INTO attachments (filename, path, label, description, created_at)
        VALUES (?, ?, ?, ?, ?)
        """,
        (
            attachment_path.name,
            str(attachment_path),
            "NCI DC3 SETA solution architecture pack",
            "Example AgenticScale teaming document to attach to partner outreach.",
            created,
        ),
    )

    db.execute(
        "INSERT INTO audit_events (entity_type, action, details, created_at) VALUES (?, ?, ?, ?)",
        ("system", "seed", "Seeded DC3 SETA / NCI campaign example.", created),
    )


def ensure_demo_portfolio(db: sqlite3.Connection) -> None:
    created = now()
    db.execute(
        """
        UPDATE tenders
        SET source_url = CASE
            WHEN source_url <> '' THEN source_url
            WHEN source = 'SAM.gov' THEN 'https://sam.gov/content/opportunities'
            WHEN source = 'AusTender' THEN 'https://www.tenders.gov.au/'
            ELSE ''
        END,
        full_details = CASE
            WHEN full_details <> '' THEN full_details
            ELSE 'Backfilled detail record.' || char(10) || char(10) ||
                 'Summary: ' || summary || char(10) || char(10) ||
                 'AgenticScale angle: ' || agentic_angle
        END
        WHERE source_url = '' OR full_details = ''
        """
    )
    tenders = [
        (
            "SAM.gov",
            "GEN-AI-HEALTH-001",
            "Clinical Workflow Automation and Data Integration Support",
            "U.S. Department of Health and Human Services",
            "2026-06-12",
            "Open competition",
            88,
            "General federal opportunity for workflow automation, data integration, analytics, and programme support.",
            "AgenticScale can provide a governed agentic layer for intake triage, reporting, compliance monitoring, and executive insight generation.",
            "https://sam.gov/content/opportunities",
            "Draft record representing non-defence SAM.gov opportunity types. Live imported records will retain agency, dates, value, summary, and source URL when supplied by the API.",
        ),
        (
            "SAM.gov",
            "GEN-CYBER-FED-002",
            "Enterprise Cyber Risk Monitoring and Response Services",
            "U.S. General Services Administration",
            "2026-06-18",
            "Sources sought",
            91,
            "Federal cyber opportunity focused on monitoring, response coordination, evidence management, and reporting.",
            "AgenticScale can sit beside a cyber product vendor to provide autonomous evidence capture, escalation tracking, and continuous assurance.",
            "https://sam.gov/content/opportunities",
            "Draft record for a general SAM.gov cyber opportunity. The campaign lens targets vendors with cyber platforms and delivery partners with federal past performance.",
        ),
        (
            "AusTender",
            "ATM-AI-GOV-003",
            "AI-enabled Case Management and Reporting Platform",
            "Services Australia",
            "2026-06-21",
            "Market approach",
            86,
            "Australian Government opportunity for case management, automation, reporting, knowledge workflows, and service improvement.",
            "AgenticScale can add a secure agentic orchestration layer for case summarisation, workload routing, compliance checks, and management reporting.",
            "https://www.tenders.gov.au/",
            "Draft record representing broader AusTender opportunities outside Defence. Live imported records will be shown with their full database details.",
        ),
        (
            "AusTender",
            "ATM-DATA-TRANSPORT-004",
            "Transport Data Analytics and Operational Intelligence Services",
            "Department of Infrastructure, Transport, Regional Development, Communications and the Arts",
            "2026-06-28",
            "Open tender",
            82,
            "Analytics and operational intelligence opportunity involving transport datasets, reporting, and delivery partner capability.",
            "AgenticScale can provide monitoring agents that convert operational data into alerts, briefings, risk signals, and executive summaries.",
            "https://www.tenders.gov.au/",
            "Draft record for non-defence AusTender scanning. Target partners include GIS, analytics, systems integration, and data platform firms.",
        ),
        (
            "SAM.gov",
            "GEN-GRANTS-OPS-005",
            "Grant Program Oversight and Performance Analytics",
            "U.S. Department of Commerce",
            "2026-07-03",
            "Combined synopsis",
            79,
            "General government opportunity for oversight, performance tracking, document review, and analytics across grant programs.",
            "AgenticScale can provide assurance agents that track milestones, anomalies, document completeness, and leadership-ready reporting.",
            "https://sam.gov/content/opportunities",
            "Draft record for broader government procurement, suitable for outreach to workflow, audit, and grants-management product companies.",
        ),
    ]
    for tender in tenders:
        db.execute(
            """
            INSERT OR IGNORE INTO tenders
            (source, source_ref, title, agency, close_date, value, status, fit_score, summary, agentic_angle, source_url, full_details, created_at)
            VALUES (?, ?, ?, ?, ?, ?, 'open', ?, ?, ?, ?, ?, ?)
            """,
            (*tender, created),
        )

    companies = [
        ("ServiceNow", "servicenow.com", "Workflow automation platform", "Public Sector Digital Workflow", "Enterprise workflow, case management, service operations, and automation platform.", "Pair AgenticScale agents with ServiceNow workflows to automate intake triage, evidence capture, compliance checks, and campaign-specific executive reporting.", "Target partner/product research seed"),
        ("Palantir", "palantir.com", "Data integration and ontology platform", "Foundry / AIP", "Data integration, operational AI, and analytics platform used in complex government environments.", "AgenticScale can operate as the continuously reasoning agent layer over operational data products and mission workflows.", "Target partner/product research seed"),
        ("Databricks", "databricks.com", "Lakehouse and AI platform", "Databricks Data Intelligence Platform", "Data lakehouse, ML, analytics, and AI platform for enterprise and public sector workloads.", "AgenticScale can provide opportunity-specific agents for data quality monitoring, model oversight, and reporting automation.", "Target partner/product research seed"),
        ("Elastic", "elastic.co", "Search, observability, and security analytics", "Elastic Search AI Platform", "Search, SIEM, observability, and analytics product suite.", "AgenticScale can add analyst-assist agents for triage, reporting, knowledge synthesis, and tender-specific assurance.", "Target partner/product research seed"),
        ("Splunk", "splunk.com", "Security and observability platform", "Splunk Enterprise Security", "Security analytics, observability, incident investigation, and machine data platform.", "AgenticScale can turn Splunk signals into autonomous investigation briefs, response tracking, and leadership reporting.", "Target partner/product research seed"),
        ("Atlassian", "atlassian.com", "Collaboration and delivery management", "Jira Service Management", "Work management, service desk, software delivery, and knowledge collaboration products.", "AgenticScale can connect tender delivery milestones, task assurance, and stakeholder reporting into Jira-based delivery environments.", "Target partner/product research seed"),
        ("Salesforce", "salesforce.com", "CRM and public sector case platform", "Salesforce Public Sector Solutions", "CRM, grants, case management, citizen service, and workflow platform.", "AgenticScale can prepare outreach and programme agents around Salesforce case, service, and compliance workflows.", "Target partner/product research seed"),
        ("Microsoft", "microsoft.com", "Cloud, collaboration, and security stack", "Microsoft 365 Copilot / Azure AI", "Cloud, productivity, security, collaboration, and AI platform used broadly across government.", "AgenticScale can integrate with Microsoft Graph and Azure OpenAI to create controlled agents, draft emails, and meeting workflows.", "Target partner/product research seed"),
        ("AWS", "aws.amazon.com", "Cloud and AI services", "AWS GovCloud / Bedrock", "Cloud infrastructure, AI services, data services, and government hosting.", "AgenticScale can package agentic workloads against AWS-hosted data, monitoring, and secure deployment patterns.", "Target partner/product research seed"),
        ("Google Cloud", "cloud.google.com", "Cloud and AI platform", "Vertex AI / Google Security Operations", "Cloud AI, analytics, cybersecurity, and data platform.", "AgenticScale can provide vertical agents for intelligence synthesis, tender reporting, and operational analytics over GCP products.", "Target partner/product research seed"),
        ("Okta", "okta.com", "Identity and access management", "Okta Workforce Identity", "Identity, access management, zero trust, and lifecycle automation platform.", "AgenticScale can add identity assurance agents for access reviews, exception monitoring, and compliance reporting.", "Target partner/product research seed"),
        ("CrowdStrike", "crowdstrike.com", "Endpoint security and threat intelligence", "Falcon Platform", "Endpoint protection, threat intelligence, cloud security, and incident response platform.", "AgenticScale can convert endpoint and threat telemetry into autonomous response packs and procurement-aligned cyber assurance workflows.", "Target partner/product research seed"),
        ("Mandiant", "mandiant.com", "Threat intelligence and incident response", "Mandiant Advantage", "Threat intelligence, cyber consulting, incident response, and security validation services.", "AgenticScale can support continuous synthesis, reporting, and response coordination around cyber programmes.", "Target partner/product research seed"),
        ("Anduril", "anduril.com", "Defence autonomy and sensor systems", "Lattice", "Autonomous defence systems, sensor fusion, and command-and-control software.", "AgenticScale can add planning, assurance, and operational reporting agents around autonomous mission workflows.", "Target partner/product research seed"),
        ("Shield AI", "shield.ai", "Autonomous aircraft and AI pilots", "Hivemind", "Autonomous flight AI and defence robotics capability.", "AgenticScale can support mission assurance, test evidence synthesis, and autonomous programme reporting.", "Target partner/product research seed"),
        ("C3 AI", "c3.ai", "Enterprise AI applications", "C3 AI Platform", "Enterprise AI applications for predictive analytics, reliability, supply chain, and government operations.", "AgenticScale can add domain-specific agents that monitor AI outputs, explainability, and operational actions.", "Target partner/product research seed"),
        ("UiPath", "uipath.com", "Robotic process automation", "UiPath Business Automation Platform", "RPA, process mining, document understanding, and automation platform.", "AgenticScale can orchestrate AI agents above RPA workflows for procurement, document review, and weekly tender processing.", "Target partner/product research seed"),
        ("Appian", "appian.com", "Low-code process automation", "Appian Platform", "Low-code workflow, case management, process automation, and data fabric platform.", "AgenticScale can add intelligent agents for case summarisation, compliance assurance, and tender-specific process controls.", "Target partner/product research seed"),
        ("OpenText", "opentext.com", "Information management and content services", "OpenText Content Cloud", "Enterprise content, records, discovery, and information management platform.", "AgenticScale can automate document review, tender evidence packs, records compliance, and stakeholder summaries.", "Target partner/product research seed"),
        ("SAS", "sas.com", "Analytics and fraud/risk platform", "SAS Viya", "Analytics, AI, risk, fraud, and decisioning platform.", "AgenticScale can provide investigation, anomaly explanation, and reporting agents over SAS analytical environments.", "Target partner/product research seed"),
    ]
    for company in companies:
        db.execute(
            """
            INSERT OR IGNORE INTO companies
            (name, domain, segment, product_name, relevance, fit_notes, source, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (*company, created),
        )

    attachment = db.execute("SELECT id FROM attachments ORDER BY id LIMIT 1").fetchone()
    nci = db.execute("SELECT id FROM companies WHERE name='NCI Information Systems'").fetchone()
    contacts = db.execute("SELECT id FROM contacts WHERE company_id=? ORDER BY id LIMIT 5", (nci["id"],)).fetchall() if nci else []
    if attachment and contacts:
        existing = db.execute("SELECT COUNT(*) FROM campaigns WHERE status='suggested'").fetchone()[0]
        for tender in db.execute("SELECT * FROM tenders ORDER BY fit_score DESC, id ASC LIMIT 5").fetchall():
            if existing >= 5:
                break
            name = f"{tender['source_ref']} suggested partner campaign"
            cur = db.execute(
                """
                INSERT OR IGNORE INTO campaigns
                (name, tender_id, goal, sender_name, sender_role, sender_company, status, attachment_id, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (name, tender["id"], "Book partner meeting", "Karl Redenbach", "Co-founder and CEO", "AgenticScale", "suggested", attachment["id"], created),
            )
            if cur.rowcount:
                campaign = db.execute("SELECT * FROM campaigns WHERE id=?", (cur.lastrowid,)).fetchone()
                contact = contacts[existing % len(contacts)]
                contact_row = db.execute("SELECT * FROM contacts WHERE id=?", (contact["id"],)).fetchone()
                company = db.execute("SELECT * FROM companies WHERE id=?", (contact_row["company_id"],)).fetchone()
                subject, body = render_email(tender, company, contact_row, campaign)
                db.execute(
                    """
                    INSERT OR IGNORE INTO outbound_messages
                    (campaign_id, contact_id, subject, body, status, attachment_id, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    """,
                    (campaign["id"], contact_row["id"], subject, body, "draft_ready", attachment["id"], created),
                )
                existing += 1


def get_json(handler: BaseHTTPRequestHandler) -> dict:
    length = int(handler.headers.get("Content-Length", "0"))
    if not length:
        return {}
    return json.loads(handler.rfile.read(length).decode("utf-8"))


def render_email(tender, company, contact, campaign) -> tuple[str, str]:
    first = contact["first_name"] or "there"
    company_name = company["name"]
    tender_ref = tender["source_ref"]
    tender_title = tender["title"]
    close_date = pretty_date(tender["close_date"])
    sender_name = campaign["sender_name"]
    sender_role = campaign["sender_role"]
    sender_company = campaign["sender_company"]

    subject = f"Signal {tender_ref} — {company_name} — AgenticScale teaming discussion"
    body = f"""Hi {first},

We've been working through the agentic AI architecture supporting the {tender_title} ({tender_ref}), and I wanted to reach out to explore whether there's an opportunity to align on a joint submission.

Context and timing
The {tender_title} closes {close_date}. We are at the stage of aligning with a partner that can bring credible delivery depth, past performance, and programme awareness into the submission.

Why {company_name}
{company['relevance']}
{('Product focus: ' + company['product_name']) if company['product_name'] else ''}
{company['fit_notes'] if company['fit_notes'] else ''}

AgenticScale fit
{tender['agentic_angle']}

For this opportunity, the agentic layer can be positioned around five continuously operating capabilities:
- Digital Forensics Intelligence Agent
- Cyber Threat Analysis Agent
- SETA Programme Assurance Agent
- AI/ML Integration Monitor
- Intelligence Synthesis Agent

Commercial approach
- {company_name} leads the submission and holds the prime contractor position where appropriate
- AgenticScale provides the agentic AI layer, four filed patents, and implementation capability configured to the programme environment

Supporting material
I've attached our solution architecture pack, which outlines the integration approach, agent capabilities, and implementation timeline mapped to the opportunity.

Next step
Would you have 30 minutes available in the coming days to discuss whether this is worth exploring?

Best,
{sender_name}
{sender_role}, {sender_company}
"""
    return subject, body


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "AgenticScaleCampaignManager/0.1"})
    with urllib.request.urlopen(req, timeout=45) as response:
        return json.loads(response.read().decode("utf-8"))


def run_austender_import(db: sqlite3.Connection, days: int = 7, keyword: str = "", agency: str = "Department of Defence") -> dict:
    started = now()
    run = db.execute(
        "INSERT INTO source_runs (source, mode, status, started_at) VALUES (?, ?, ?, ?)",
        ("AusTender", f"last {days} days", "running", started),
    )
    run_id = run.lastrowid
    try:
        end = datetime.now(timezone.utc)
        start = end.replace(hour=0, minute=0, second=0, microsecond=0)
        start = start.fromtimestamp(start.timestamp() - days * 86400, tz=timezone.utc)
        start_value = start.isoformat(timespec="seconds").replace("+00:00", "Z")
        end_value = end.isoformat(timespec="seconds").replace("+00:00", "Z")
        url = (
            "https://api.tenders.gov.au/ocds/findByDates/contractPublished/"
            f"{start_value}/{end_value}"
        )
        payload = fetch_json(url)
        releases = collect_austender_releases(payload)
        imported = 0
        keyword_l = keyword.lower().strip()
        agency_l = agency.lower().strip()
        for release in releases:
            haystack = json.dumps(release, ensure_ascii=False).lower()
            if keyword_l and keyword_l not in haystack:
                continue
            if agency_l and agency_l not in haystack:
                continue
            if import_austender_release(db, release):
                imported += 1
        db.execute(
            "UPDATE source_runs SET status=?, records_seen=?, records_imported=?, message=?, finished_at=? WHERE id=?",
            ("complete", len(releases), imported, url, now(), run_id),
        )
        return {"run_id": run_id, "records_seen": len(releases), "records_imported": imported}
    except Exception as exc:
        db.execute(
            "UPDATE source_runs SET status=?, message=?, finished_at=? WHERE id=?",
            ("failed", str(exc), now(), run_id),
        )
        raise


def collect_austender_releases(payload) -> list[dict]:
    if isinstance(payload, dict) and isinstance(payload.get("releases"), list):
        return payload["releases"]
    if isinstance(payload, dict) and isinstance(payload.get("records"), list):
        releases = []
        for record in payload["records"]:
            releases.extend(record.get("releases") or [])
        return releases
    if isinstance(payload, list):
        return payload
    return []


def import_austender_release(db: sqlite3.Connection, release: dict) -> bool:
    contracts = release.get("contracts") or []
    contract = contracts[0] if contracts else {}
    tender = release.get("tender") or {}
    buyer = release.get("buyer") or {}
    value = contract.get("value") or {}
    period = contract.get("period") or {}
    source_ref = contract.get("id") or release.get("id") or release.get("ocid")
    if not source_ref:
        return False
    title = contract.get("description") or tender.get("title") or f"AusTender notice {source_ref}"
    agency = buyer.get("name") or "Australian Government"
    summary = contract.get("description") or tender.get("description") or "Imported from AusTender OCDS."
    angle = "Assess for AgenticScale automation, assurance, analytics, cyber, AI, or delivery-partner relevance."
    close_date = (period.get("endDate") or "")[:10] or None
    full_details = json.dumps(release, ensure_ascii=False, indent=2)[:6000]
    cur = db.execute(
        """
        INSERT OR IGNORE INTO tenders
        (source, source_ref, title, agency, close_date, value, status, fit_score, summary, agentic_angle, source_url, full_details, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        ("AusTender", source_ref, title[:240], agency[:180], close_date, str(value.get("amount") or ""), "open", 70, summary[:1200], angle, "https://www.tenders.gov.au/", full_details, now()),
    )
    return cur.rowcount > 0


def run_sam_import(db: sqlite3.Connection, api_key: str, days: int = 7, query: str = "", organization: str = "") -> dict:
    if not api_key:
        raise ValueError("SAM.gov API key is required")
    started = now()
    run = db.execute(
        "INSERT INTO source_runs (source, mode, status, started_at) VALUES (?, ?, ?, ?)",
        ("SAM.gov", f"last {days} days", "running", started),
    )
    run_id = run.lastrowid
    try:
        end = datetime.now(timezone.utc)
        start = end.fromtimestamp(end.timestamp() - days * 86400, tz=timezone.utc)
        params = {
            "api_key": api_key,
            "postedFrom": start.strftime("%m/%d/%Y"),
            "postedTo": end.strftime("%m/%d/%Y"),
            "limit": 100,
            "offset": 0,
        }
        if organization:
            params["organizationName"] = organization
        if query:
            params["title"] = query
        url = "https://api.sam.gov/opportunities/v2/search?" + urllib.parse.urlencode(params)
        payload = fetch_json(url)
        records = payload.get("opportunitiesData") or []
        imported = 0
        for record in records:
            if import_sam_record(db, record):
                imported += 1
        db.execute(
            "UPDATE source_runs SET status=?, records_seen=?, records_imported=?, message=?, finished_at=? WHERE id=?",
            ("complete", len(records), imported, url.replace(api_key, "{SAM_GOV_API_KEY}"), now(), run_id),
        )
        return {"run_id": run_id, "records_seen": len(records), "records_imported": imported}
    except Exception as exc:
        db.execute(
            "UPDATE source_runs SET status=?, message=?, finished_at=? WHERE id=?",
            ("failed", str(exc), now(), run_id),
        )
        raise


def import_sam_record(db: sqlite3.Connection, record: dict) -> bool:
    source_ref = record.get("solicitationNumber") or record.get("noticeId")
    if not source_ref:
        return False
    agency = record.get("fullParentPathName") or record.get("organizationName") or record.get("department") or "US Government"
    summary = record.get("description") or "Imported from SAM.gov Opportunities API."
    angle = "Assess for AgenticScale teaming around AI, cyber, analytics, assurance, mission automation, workflow, or programme support."
    links = record.get("links") if isinstance(record.get("links"), list) else []
    source_url = record.get("uiLink") or (links[0].get("href", "") if links else "") or "https://sam.gov/content/opportunities"
    full_details = json.dumps(record, ensure_ascii=False, indent=2)[:6000]
    cur = db.execute(
        """
        INSERT OR IGNORE INTO tenders
        (source, source_ref, title, agency, close_date, value, status, fit_score, summary, agentic_angle, source_url, full_details, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            "SAM.gov",
            source_ref.strip(),
            (record.get("title") or f"SAM.gov opportunity {source_ref}")[:240],
            agency[:180],
            normalize_sam_deadline(record.get("responseDeadLine")),
            "",
            "open" if record.get("active") in ("Yes", True, "true") else "tracked",
            72,
            summary[:1200],
            angle,
            source_url,
            full_details,
            now(),
        ),
    )
    return cur.rowcount > 0


def normalize_sam_deadline(value: str | None) -> str | None:
    if not value:
        return None
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%Y-%m-%dT%H:%M:%S"):
        try:
            return datetime.strptime(value[:19], fmt).strftime("%Y-%m-%d")
        except ValueError:
            pass
    return value[:10]


def build_workflows(db: sqlite3.Connection) -> list[dict]:
    open_tenders = db.execute("SELECT COUNT(*) FROM tenders WHERE status='open'").fetchone()[0]
    product_companies = db.execute("SELECT COUNT(*) FROM companies WHERE product_name <> ''").fetchone()[0]
    contacts = db.execute("SELECT COUNT(*) FROM contacts").fetchone()[0]
    suppressed = db.execute("SELECT COUNT(*) FROM contacts WHERE suppressed=1").fetchone()[0]
    suggested = db.execute("SELECT COUNT(*) FROM campaigns WHERE status='suggested'").fetchone()[0]
    draft_count = db.execute("SELECT COUNT(*) FROM outbound_messages WHERE status='draft_ready'").fetchone()[0]
    sent_count = db.execute("SELECT COUNT(*) FROM outbound_messages WHERE status='sent'").fetchone()[0]
    email_accounts = 1
    latest_run = db.execute("SELECT * FROM source_runs ORDER BY started_at DESC LIMIT 1").fetchone()
    return [
        {
            "name": "Weekly tender source scan",
            "type": "trigger",
            "cadence": "Weekly",
            "stage": latest_run["status"] if latest_run else "ready",
            "owner": "Automation",
            "active": True,
            "current": f"{open_tenders} open tenders tracked from {len(SKILL_REGISTRY)} source skills",
            "next_action": "Run AusTender and SAM.gov scans, then score new opportunities.",
        },
        {
            "name": "Opportunity fit scoring",
            "type": "agent",
            "cadence": "After every scan",
            "stage": "running" if open_tenders else "waiting",
            "owner": "AgenticScale research agent",
            "active": True,
            "current": f"{open_tenders} opportunities available for ranking",
            "next_action": "Prioritise tenders with AI, cyber, workflow, data, assurance, or programme fit.",
        },
        {
            "name": "Company and product research",
            "type": "research",
            "cadence": "After fit scoring",
            "stage": "ready" if product_companies >= 20 else "needs data",
            "owner": "Research agent",
            "active": True,
            "current": f"{product_companies} product companies in CRM",
            "next_action": "Attach product fit notes and likely teaming angle to each target company.",
        },
        {
            "name": "Contact finder and dedupe",
            "type": "crm",
            "cadence": "Before campaign build",
            "stage": "ready" if contacts >= 6 else "needs contacts",
            "owner": "Contact agent",
            "active": True,
            "current": f"{contacts} contacts, {suppressed} suppressed",
            "next_action": "Find six relevant contacts per company and skip duplicates or suppressed contacts.",
        },
        {
            "name": "Campaign draft generation",
            "type": "campaign",
            "cadence": "After research",
            "stage": "review" if suggested else "ready",
            "owner": "Campaign agent",
            "active": True,
            "current": f"{suggested} suggested campaigns",
            "next_action": "Generate bespoke email copy and attach the selected solution document.",
        },
        {
            "name": "Exchange draft and approval",
            "type": "email",
            "cadence": "Before send",
            "stage": "approval required" if draft_count else "waiting",
            "owner": "Karl / approver",
            "active": False,
            "current": f"{draft_count} draft-ready emails, {sent_count} marked sent",
            "next_action": "Create Outlook drafts via Microsoft Graph, review, then approve sends.",
            "email_accounts": email_accounts,
            "messages_sent": sent_count,
        },
        {
            "name": "Reply and meeting follow-up",
            "type": "monitor",
            "cadence": "Daily",
            "stage": "planned",
            "owner": "Exchange monitor",
            "active": False,
            "current": "Graph reply monitoring not connected yet",
            "next_action": "Track replies, meeting requests, no-response follow-ups, and booked meetings.",
        },
    ]


def build_reporting(db: sqlite3.Connection) -> dict:
    status_rows = db.execute("SELECT status, COUNT(*) AS count FROM outbound_messages GROUP BY status").fetchall()
    statuses = {row["status"]: row["count"] for row in status_rows}
    campaign_status = as_dicts(
        db.execute(
            """
            SELECT campaigns.name, campaigns.status, tenders.title AS tender_title,
                   COUNT(outbound_messages.id) AS draft_count
            FROM campaigns
            LEFT JOIN tenders ON tenders.id = campaigns.tender_id
            LEFT JOIN outbound_messages ON outbound_messages.campaign_id = campaigns.id
            GROUP BY campaigns.id
            ORDER BY campaigns.created_at DESC
            LIMIT 8
            """
        ).fetchall()
    )
    complete_runs = db.execute("SELECT COUNT(*) FROM source_runs WHERE status IN ('complete', 'simulated')").fetchone()[0]
    return {
        "metrics": [
            ["Open tenders", db.execute("SELECT COUNT(*) FROM tenders WHERE status='open'").fetchone()[0]],
            ["Suggested campaigns", db.execute("SELECT COUNT(*) FROM campaigns WHERE status='suggested'").fetchone()[0]],
            ["Draft-ready emails", statuses.get("draft_ready", 0)],
            ["Sent / marked sent", statuses.get("sent", 0)],
            ["Product targets", db.execute("SELECT COUNT(*) FROM companies WHERE product_name <> ''").fetchone()[0]],
            ["Source runs", complete_runs],
        ],
        "campaign_status": campaign_status,
        "risks": [
            {
                "title": "Exchange not connected",
                "detail": "Emails are draft-ready in the app, but Microsoft Graph OAuth is still the next integration before Outlook draft creation.",
                "severity": "High",
            },
            {
                "title": "Contact coverage",
                "detail": "The MVP has seed contacts; production workflow needs six verified contacts for each company before campaigns scale.",
                "severity": "Medium",
            },
            {
                "title": "Approval gate",
                "detail": "Keep send approval explicit until reply handling, suppression, unsubscribe, and audit reporting are production-grade.",
                "severity": "Medium",
            },
        ],
    }


def pretty_date(value: str | None) -> str:
    if not value:
        return "the current close date"
    try:
        parsed = datetime.strptime(value, "%Y-%m-%d")
        return f"{parsed.day} {parsed.strftime('%B %Y')}"
    except ValueError:
        return value


class Handler(BaseHTTPRequestHandler):
    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if path.startswith("/api/"):
            self.handle_api_get(path)
        elif path.startswith("/attachments/"):
            self.serve_attachment(path)
        else:
            self.serve_static(path)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_post(parsed.path)
        else:
            self.send_error(404)

    def handle_api_get(self, path: str) -> None:
        if path == "/api/skills":
            self.json(SKILL_REGISTRY)
            return
        if path == "/api/agents":
            self.json(AI_AGENTS)
            return
        if path == "/api/users":
            self.json(HUMAN_USERS)
            return
        if path == "/api/email-accounts":
            self.json(EMAIL_ACCOUNTS)
            return
        with connect() as db:
            if path == "/api/summary":
                summary = {
                    "open_tenders": db.execute("SELECT COUNT(*) FROM tenders WHERE status='open'").fetchone()[0],
                    "companies": db.execute("SELECT COUNT(*) FROM companies").fetchone()[0],
                    "contacts": db.execute("SELECT COUNT(*) FROM contacts").fetchone()[0],
                    "drafts": db.execute("SELECT COUNT(*) FROM outbound_messages WHERE status='draft_ready'").fetchone()[0],
                    "campaigns": db.execute("SELECT COUNT(*) FROM campaigns").fetchone()[0],
                    "suppressed": db.execute("SELECT COUNT(*) FROM contacts WHERE suppressed=1").fetchone()[0],
                }
                self.json(summary)
            elif path == "/api/tenders":
                self.json(as_dicts(db.execute("SELECT * FROM tenders ORDER BY close_date ASC").fetchall()))
            elif path == "/api/companies":
                self.json(as_dicts(db.execute("SELECT * FROM companies ORDER BY name").fetchall()))
            elif path == "/api/contacts":
                self.json(
                    as_dicts(
                        db.execute(
                            """
                            SELECT contacts.*, companies.name AS company_name
                            FROM contacts JOIN companies ON companies.id = contacts.company_id
                            ORDER BY company_name, last_name, first_name
                            """
                        ).fetchall()
                    )
                )
            elif path == "/api/attachments":
                self.json(as_dicts(db.execute("SELECT * FROM attachments ORDER BY created_at DESC").fetchall()))
            elif path == "/api/campaigns":
                self.json(
                    as_dicts(
                        db.execute(
                            """
                            SELECT campaigns.*, tenders.title AS tender_title, attachments.filename AS attachment_filename,
                                   COUNT(outbound_messages.id) AS draft_count
                            FROM campaigns
                            LEFT JOIN tenders ON tenders.id = campaigns.tender_id
                            LEFT JOIN attachments ON attachments.id = campaigns.attachment_id
                            LEFT JOIN outbound_messages ON outbound_messages.campaign_id = campaigns.id
                            GROUP BY campaigns.id
                            ORDER BY campaigns.created_at DESC
                            """
                        ).fetchall()
                    )
                )
            elif path == "/api/source-runs":
                self.json(as_dicts(db.execute("SELECT * FROM source_runs ORDER BY started_at DESC LIMIT 30").fetchall()))
            elif path == "/api/workflows":
                self.json(build_workflows(db))
            elif path == "/api/reporting":
                self.json(build_reporting(db))
            elif path == "/api/skills":
                self.json(SKILL_REGISTRY)
            elif path == "/api/agents":
                self.json(AI_AGENTS)
            elif path == "/api/users":
                self.json(HUMAN_USERS)
            elif path == "/api/email-accounts":
                self.json(EMAIL_ACCOUNTS)
            elif path == "/api/messages":
                self.json(
                    as_dicts(
                        db.execute(
                            """
                            SELECT outbound_messages.*, contacts.first_name, contacts.last_name, contacts.email,
                                   companies.name AS company_name, attachments.filename AS attachment_filename
                            FROM outbound_messages
                            JOIN contacts ON contacts.id = outbound_messages.contact_id
                            JOIN companies ON companies.id = contacts.company_id
                            LEFT JOIN attachments ON attachments.id = outbound_messages.attachment_id
                            ORDER BY outbound_messages.created_at DESC
                            """
                        ).fetchall()
                    )
                )
            else:
                self.send_error(404)

    def handle_api_post(self, path: str) -> None:
        payload = get_json(self)
        with connect() as db:
            try:
                if path == "/api/companies":
                    cur = db.execute(
                        "INSERT INTO companies (name, domain, segment, relevance, source, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                        (
                            payload.get("name", "").strip(),
                            payload.get("domain", "").strip(),
                            payload.get("segment", "").strip(),
                            payload.get("relevance", "").strip(),
                            payload.get("source", "manual").strip(),
                            now(),
                        ),
                    )
                    self.json({"id": cur.lastrowid}, 201)
                elif path == "/api/contacts":
                    email = payload.get("email", "").strip().lower()
                    if not email:
                        raise ValueError("Email is required")
                    existing = db.execute("SELECT id FROM contacts WHERE lower(email)=?", (email,)).fetchone()
                    if existing:
                        self.json({"error": "Contact already exists", "id": existing["id"]}, 409)
                        return
                    cur = db.execute(
                        """
                        INSERT INTO contacts
                        (company_id, first_name, last_name, email, role, phone, source, confidence, notes, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            int(payload["company_id"]),
                            payload.get("first_name", "").strip(),
                            payload.get("last_name", "").strip(),
                            email,
                            payload.get("role", "").strip(),
                            payload.get("phone", "").strip(),
                            payload.get("source", "manual").strip(),
                            int(payload.get("confidence", 70)),
                            payload.get("notes", "").strip(),
                            now(),
                        ),
                    )
                    self.json({"id": cur.lastrowid}, 201)
                elif path == "/api/campaigns":
                    created = now()
                    contact_ids = [int(v) for v in payload.get("contact_ids", [])]
                    if not contact_ids:
                        raise ValueError("Select at least one contact")
                    tender = db.execute("SELECT * FROM tenders WHERE id=?", (int(payload["tender_id"]),)).fetchone()
                    attachment_id = payload.get("attachment_id")
                    cur = db.execute(
                        """
                        INSERT INTO campaigns
                        (name, tender_id, goal, sender_name, sender_role, sender_company, status, attachment_id, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            payload.get("name", "").strip() or f"{tender['source_ref']} partner outreach",
                            tender["id"],
                            payload.get("goal", "Book partner meeting"),
                            payload.get("sender_name", "Karl Redenbach"),
                            payload.get("sender_role", "Co-founder and CEO"),
                            payload.get("sender_company", "AgenticScale"),
                            "draft",
                            int(attachment_id) if attachment_id else None,
                            created,
                        ),
                    )
                    campaign_id = cur.lastrowid
                    campaign = db.execute("SELECT * FROM campaigns WHERE id=?", (campaign_id,)).fetchone()
                    drafts_created = 0
                    skipped = []
                    for contact_id in contact_ids:
                        contact = db.execute("SELECT * FROM contacts WHERE id=?", (contact_id,)).fetchone()
                        if not contact or contact["suppressed"]:
                            skipped.append(contact_id)
                            continue
                        company = db.execute("SELECT * FROM companies WHERE id=?", (contact["company_id"],)).fetchone()
                        db.execute(
                            "INSERT OR IGNORE INTO campaign_targets (campaign_id, company_id, contact_id) VALUES (?, ?, ?)",
                            (campaign_id, company["id"], contact["id"]),
                        )
                        subject, body = render_email(tender, company, contact, campaign)
                        db.execute(
                            """
                            INSERT INTO outbound_messages
                            (campaign_id, contact_id, subject, body, status, attachment_id, created_at)
                            VALUES (?, ?, ?, ?, ?, ?, ?)
                            """,
                            (campaign_id, contact["id"], subject, body, "draft_ready", campaign["attachment_id"], created),
                        )
                        drafts_created += 1
                    db.execute(
                        "INSERT INTO audit_events (entity_type, entity_id, action, details, created_at) VALUES (?, ?, ?, ?, ?)",
                        ("campaign", campaign_id, "create", f"Created {drafts_created} draft messages; skipped {skipped}", created),
                    )
                    self.json({"id": campaign_id, "drafts_created": drafts_created, "skipped": skipped}, 201)
                elif path == "/api/import/austender":
                    result = run_austender_import(
                        db,
                        days=int(payload.get("days", 7)),
                        keyword=payload.get("keyword", ""),
                        agency=payload.get("agency", "Department of Defence"),
                    )
                    self.json(result, 201)
                elif path == "/api/import/sam":
                    result = run_sam_import(
                        db,
                        api_key=payload.get("api_key") or os.environ.get("SAM_GOV_API_KEY", ""),
                        days=int(payload.get("days", 7)),
                        query=payload.get("query", ""),
                        organization=payload.get("organization", ""),
                    )
                    self.json(result, 201)
                elif path.startswith("/api/contacts/") and path.endswith("/suppress"):
                    contact_id = int(path.split("/")[3])
                    db.execute("UPDATE contacts SET suppressed=1, status='suppressed' WHERE id=?", (contact_id,))
                    db.execute(
                        "INSERT INTO audit_events (entity_type, entity_id, action, details, created_at) VALUES (?, ?, ?, ?, ?)",
                        ("contact", contact_id, "suppress", "Manual suppression", now()),
                    )
                    self.json({"ok": True})
                elif path.startswith("/api/messages/") and path.endswith("/mark-sent"):
                    message_id = int(path.split("/")[3])
                    sent = now()
                    db.execute("UPDATE outbound_messages SET status='sent', sent_at=? WHERE id=?", (sent, message_id))
                    row = db.execute("SELECT contact_id FROM outbound_messages WHERE id=?", (message_id,)).fetchone()
                    if row:
                        db.execute("UPDATE contacts SET last_contacted_at=?, status='contacted' WHERE id=?", (sent, row["contact_id"]))
                    self.json({"ok": True})
                else:
                    self.send_error(404)
            except sqlite3.IntegrityError as exc:
                self.json({"error": str(exc)}, 409)
            except Exception as exc:
                self.json({"error": str(exc)}, 400)

    def serve_static(self, path: str) -> None:
        if path in ("", "/"):
            path = "/index.html"
        target = (STATIC_DIR / path.lstrip("/")).resolve()
        if not str(target).startswith(str(STATIC_DIR.resolve())) or not target.exists():
            self.send_error(404)
            return
        content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.end_headers()
        self.wfile.write(target.read_bytes())

    def serve_attachment(self, path: str) -> None:
        filename = urllib.parse.unquote(Path(path).name)
        target = (ATTACHMENTS_DIR / filename).resolve()
        if not str(target).startswith(str(ATTACHMENTS_DIR.resolve())) or not target.exists():
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", mimetypes.guess_type(target.name)[0] or "application/octet-stream")
        self.send_header("Content-Disposition", f'attachment; filename="{target.name}"')
        self.end_headers()
        self.wfile.write(target.read_bytes())

    def json(self, data, status: int = 200) -> None:
        encoded = json.dumps(data, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)

    def log_message(self, fmt, *args):
        log_line("%s - %s" % (self.address_string(), fmt % args))


def main() -> None:
    try:
        setup_db()
        port = int(os.environ.get("PORT", "8765"))
        host = os.environ.get("HOST", "127.0.0.1")
        server = ThreadingHTTPServer((host, port), Handler)
        log_line(f"AgenticScale Campaign Manager running at http://{host}:{port}")
        server.serve_forever()
    except Exception:
        log_line(traceback.format_exc())
        raise


if __name__ == "__main__":
    main()
