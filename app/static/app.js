const state = {
  summary: {},
  tenders: [],
  companies: [],
  contacts: [],
  attachments: [],
  campaigns: [],
  messages: [],
  sourceRuns: [],
  workflows: [],
  reporting: {},
  skills: [],
  agents: [],
  users: [],
  emailAccounts: [],
};

const staticMode = location.protocol === "file:";

const pageTitles = {
  dashboard: "Management Dashboard",
  finance: "Finance & Accounting",
  sources: "Tender Sources",
  tenders: "Tender Pipeline",
  contacts: "Companies & Contacts",
  projects: "Projects",
  people: "People",
  products: "Products",
  social: "Social Media",
  connections: "Connections",
  documents: "Documents",
  agents: "AI Agents",
  workflows: "Workflows",
  reporting: "Reporting",
  sitemap: "Sitemap",
  campaigns: "Campaigns",
  outbound: "Outbound Drafts",
  technical: "Technical Deployment",
  demos: "Technical Demonstrations",
  settings: "Settings",
};

const pageOwners = {
  default: {
    name: "Alex Ryder",
    initials: "AR",
    image: "assets/alex-ryder.svg",
    role: "AI Agent",
    email: "alex.ryder@agenticscale.ai",
    phone: "+61 2 5550 0142",
    reportsTo: "Karl Redenbach",
  },
  dashboard: { name: "Alex Ryder", initials: "AR", image: "assets/alex-ryder.svg", role: "Business OS Agent", email: "alex.ryder@agenticscale.ai", phone: "+61 2 5550 0142", reportsTo: "Karl Redenbach" },
  finance: { name: "Marcus Grant", initials: "MG", role: "Finance Agent", email: "marcus.grant@agenticscale.ai", phone: "+61 2 5550 0150", reportsTo: "Nicolas Moreno" },
  contacts: { name: "Donna Hayes", initials: "DH", role: "CRM Agent", email: "donna.hayes@agenticscale.ai", phone: "+61 2 5550 0151", reportsTo: "Alison Murphy" },
  projects: { name: "Jenny Cole", initials: "JC", role: "Project Delivery Agent", email: "jenny.cole@agenticscale.ai", phone: "+61 2 5550 0152", reportsTo: "Emily Loving" },
  people: { name: "Donna Hayes", initials: "DH", role: "People Agent", email: "donna.hayes@agenticscale.ai", phone: "+61 2 5550 0151", reportsTo: "Alison Murphy" },
  products: { name: "Alex Ryder", initials: "AR", image: "assets/alex-ryder.svg", role: "Product Strategy Agent", email: "alex.ryder@agenticscale.ai", phone: "+61 2 5550 0142", reportsTo: "Karl Redenbach" },
  campaigns: { name: "Campaign Drafter", initials: "CD", role: "Sales Campaign Agent", email: "campaign.drafter@agenticscale.ai", phone: "+61 2 5550 0153", reportsTo: "Karl Redenbach" },
  connections: { name: "Connection Mapper", initials: "CM", role: "Relationship Intelligence Agent", email: "connection.mapper@agenticscale.ai", phone: "+61 2 5550 0158", reportsTo: "Karl Redenbach" },
  social: { name: "Social Signal", initials: "SS", role: "Social Media Agent", email: "social.signal@agenticscale.ai", phone: "+61 2 5550 0154", reportsTo: "Sherwin" },
  documents: { name: "Alex Ryder", initials: "AR", role: "Document Library Agent", email: "alex.ryder@agenticscale.ai", phone: "+61 2 5550 0155", reportsTo: "Karl Redenbach" },
  technical: { name: "Infra Pilot", initials: "IP", role: "Infrastructure Agent", email: "infra.pilot@agenticscale.ai", phone: "+61 2 5550 0156", reportsTo: "Varun" },
  demos: { name: "Demo Builder", initials: "DB", role: "Demo Site Agent", email: "demo.builder@agenticscale.ai", phone: "+61 2 5550 0157", reportsTo: "Rich Harding" },
};

const humanImages = {
  "Karl Redenbach": "assets/karl-redenbach.svg",
  "Richard Notmann-Watt": "assets/richard-notmann-watt.svg",
};

const companyDomains = {
  AgenticScale: "agenticscale.ai",
  "NCI Information Systems": "nciinformationsystems.com",
  Leidos: "leidos.com",
  "Booz Allen Hamilton": "boozallen.com",
  ServiceNow: "servicenow.com",
  Palantir: "palantir.com",
  Databricks: "databricks.com",
  Elastic: "elastic.co",
  Splunk: "splunk.com",
  Atlassian: "atlassian.com",
  Salesforce: "salesforce.com",
  Microsoft: "microsoft.com",
  AWS: "aws.amazon.com",
  "Google Cloud": "cloud.google.com",
  Okta: "okta.com",
  CrowdStrike: "crowdstrike.com",
  Mandiant: "mandiant.com",
  Anduril: "anduril.com",
  "Shield AI": "shield.ai",
  "C3 AI": "c3.ai",
  UiPath: "uipath.com",
  Appian: "appian.com",
  OpenText: "opentext.com",
  SAS: "sas.com",
  Fortescue: "fortescue.com",
  CareSuper: "caresuper.com.au",
  AxFlow: "axflow.com",
  Precoria: "precoria.com",
  "Mobile IT": "mobileit.com.au",
  RACE2030: "racefor2030.com.au",
  "Australian Ridgeline Network": "",
};

const siteMap = [
  {
    title: "Management Dashboard",
    description: "Top-level monthly scorecard, operating areas, reports, and schedules.",
    children: ["Finance & Accounting", "Companies & Contacts", "Projects", "Reporting", "Sitemap"],
  },
  {
    title: "Finance & Accounting",
    description: "Revenue, targets, invoices, cash collection, forecast reporting, and future Xero connection.",
    children: ["Monthly revenue", "Proposal value", "Invoice status", "Cash forecast", "Xero integration"],
  },
  {
    title: "Companies & Contacts",
    description: "Single CRM database for clients, partners, suppliers, target companies, opportunities, and contacts.",
    children: ["Companies", "Contacts", "Suppression", "Relationship history", "Research notes"],
  },
  {
    title: "Campaigns & Opportunities",
    description: "Tender-led, patent-led, and viral outbound campaigns with draft emails and attachments.",
    children: ["Suggested campaigns", "Campaign reports", "Send schedules", "Tender pipeline", "Outbound drafts"],
  },
  {
    title: "Technical Deployment",
    description: "Azure hosting, containers, background workers, API integrations, secrets, and reliability checks.",
    children: ["Azure readiness", "SAM.gov API", "AusTender API", "Microsoft 365", "Document library"],
  },
  {
    title: "Technical Demonstrations",
    description: "Demo sites, prototypes, proof-of-value environments, owners, and next actions.",
    children: ["Active demo sites", "Customer prototypes", "Demo owners", "Status reporting"],
  },
  {
    title: "Admin",
    description: "Agents, workflows, settings, skills, users, email accounts, and governance.",
    children: ["AI Agents", "Workflows", "Skills", "Email accounts", "Human users", "Platform controls"],
  },
];

const coreLists = [
  ["CRM", "Companies, contacts, meetings, last contact, suppression, and relationship history."],
  ["Opportunities", "Tenders, campaigns, proposal value, draft emails, attachments, and approvals."],
  ["AI Agents", "Agent identities, page owners, sender accounts, workflows, and KPI reporting."],
  ["People", "Human users, roles, access, reporting lines, and agent support."],
  ["Projects", "Client, R&D, development, documentation, MCP, and deployment work."],
  ["Documents", "Sales collateral, case studies, templates, client packs, and technical docs."],
  ["Finance", "Cashflow, invoices, proposal value, Xero connection, and access control."],
];

const demoMeetings = [
  ["Fortescue AI briefing", "Fortescue", "Wed 10:00", "Karl Redenbach", "Executive briefing on Agentic Insights and site opportunity mapping."],
  ["CareSuper proposal review", "CareSuper", "Thu 14:30", "Chris Lukianenko", "Review proposal pack, case study, and next-step document."],
  ["AxFlow technical demo", "AxFlow", "Fri 09:00", "Rich Harding", "Demo active site and confirm integration notes."],
  ["Precoria partner follow-up", "Precoria", "Fri 15:00", "Campaign Drafter", "Check draft outreach and partner positioning."],
];

const demoLastContacts = [
  ["NCI Information Systems", "Brian Clark", "24 Apr 2026", "DC3 SETA draft sent with solution architecture attachment."],
  ["AxFlow", "Regional sponsor", "23 Apr 2026", "Technical deployment questions captured for follow-up."],
  ["Fortescue", "Innovation team", "22 Apr 2026", "Executive briefing requested for Agentic AI Index."],
  ["CareSuper", "Operations team", "21 Apr 2026", "Proposal pack and demo pathway discussed."],
];

const demoProjects = [
  ["Fortescue", "Client", "Sprint 1", "2026-05-01", "2026-05-14", "MCP site + exec dashboard", "Discovery pack, demo link, sprint board", 240000, 0, 240000],
  ["CareSuper", "Client", "Sprint 1", "2026-05-06", "2026-05-20", "Client site + proposal room", "Proposal, case study, compliance notes", 180000, 0, 180000],
  ["AxFlow", "Client", "Sprint 2", "2026-05-08", "2026-05-24", "Technical demo + CRM site", "Integration notes, demo script, action log", 96000, 24000, 72000],
  ["Precoria", "Client", "Sprint 1", "2026-05-10", "2026-05-24", "Partner sales room", "Opportunity map, outbound templates", 88000, 0, 88000],
  ["Mobile IT", "Client", "Sprint 1", "2026-05-13", "2026-05-27", "Technical discovery site", "Technical docs, product fit notes", 64000, 0, 64000],
  ["RACE2030", "R&D Project", "Sprint 1", "2026-05-15", "2026-05-29", "Research workspace", "R&D brief, stakeholder list", 120000, 0, 120000],
  ["Australian Ridgeline Network", "R&D Project", "Sprint 2", "2026-05-18", "2026-06-03", "Documentation site", "Research notes, deployment plan", 72000, 0, 72000],
];

const demoPeople = [
  ["Karl Redenbach", "Real human · Co-founder and CEO", "Overall Business", "Alex Rider", "Owner", "Full platform"],
  ["Richard Harding", "CTO", "Technology", "Infra Pilot", "Executive", "Technical deployment"],
  ["Chris Lukianenko", "CMO", "Marketing", "Social Signal", "Executive", "Sales and marketing"],
  ["Nicolas Moreno", "Head of Finance", "Finance", "Marcus Grant", "Finance owner", "Cashflow, finance"],
  ["Alison Murphy", "Head of People", "People", "Donna Hayes", "People owner", "People, users"],
  ["Noelene Moodley", "Legal Counsel", "Legal and patents", "Patent Scout", "Legal", "Patents, contracts"],
  ["Emily Loving", "Head of Business Operations", "Business Operations", "Jenny Cole", "Operator", "Projects"],
  ["Richard Notmann-Watt", "Real human · Project Manager", "Project Management", "Project Agent", "Operator", "Projects"],
  ["Phil Beatle", "Senior Developer", "Development", "Dev Support", "Builder", "Development"],
  ["Tony", "AI Agent Support", "Agent Support", "Support Agent", "Operator", "AI agents"],
  ["Ann Margareth Czarina", "Accounts", "Accounts", "Marcus Grant", "Finance", "Accounts"],
  ["Four Doctors of AI", "Data Research", "Data Research", "Research Mesh", "Research", "Data and research"],
];

const orgLayers = [
  ["CEO", "Karl Redenbach", "Real human · Co-founder and CEO", "Alex Rider"],
  ["Executive", "Richard Harding", "CTO", "Infra Pilot"],
  ["Executive", "Chris Lukianenko", "CMO", "Social Signal"],
  ["Executive", "Nicolas Moreno", "Head of Finance", "Marcus Grant"],
  ["Executive", "Alison Murphy", "Head of People", "Donna Hayes"],
  ["Executive", "Noelene Moodley", "Legal Counsel", "Patent Scout"],
  ["Operating", "Emily Loving", "Head of Business Operations", "Jenny Cole"],
  ["Operating", "Richard Notmann-Watt", "Real human · Project Manager", "Project Agent"],
  ["Operating", "Phil Beatle", "Senior Developer", "Dev Support"],
  ["Operating", "Tony", "AI Agent Support", "Support Agent"],
];

const demoProducts = [
  ["Agentic Innovation Discovery Executive Briefing", "Briefing", "$12k fixed", "Executive discovery for innovation, patents, automation opportunities, and next actions."],
  ["Agentic AI Index Executive Briefing", "Briefing", "$12k fixed", "Leadership index for AI maturity, agent opportunities, risk, and implementation roadmap."],
  ["Patents Protect", "Product", "$48k / month", "Patent monitoring, competitor intelligence, evidence capture, and legal/patent workflow automation."],
  ["Agentic Insights", "Product", "From $48k / month", "Internal company analysis for process redesign, agent opportunities, restructuring, and automation design."],
  ["OpenScale", "Product", "Scoped proposal", "OpenScale delivery model for building, deploying, and managing agentic systems at scale."],
];

const demoSocial = [
  ["LinkedIn", "linkedin.com/company/agenticscale-ai", "Owner: Sherwin", "Computer-use process drafts posts, checks comments, and queues approval."],
  ["X / Twitter", "x.com/agenticscale", "Owner: Sherwin", "Short market signals, tender commentary, and launch updates."],
  ["YouTube", "youtube.com/@agenticscale", "Owner: Chris", "Demo videos, executive briefings, and product explainers."],
  ["Website", "agenticscale.ai", "Owner: Chris", "Landing pages, case studies, campaign pages, and product pages."],
];

const demoDocuments = [
  ["Sales and Marketing", "Case studies", "Alex Ryder", "6 docs", "Fortescue, CareSuper, AxFlow, tender teaming examples, proposal snippets."],
  ["Templates", "PPTX", "Alex Ryder", "4 decks", "Executive briefing deck, campaign deck, proposal deck, customer demo deck."],
  ["Templates", "Word", "Alex Ryder", "5 templates", "Solution architecture pack, partner proposal, tender response, meeting follow-up letter."],
  ["Client Documents", "Technical docs", "Jenny Cole", "12 docs", "Client architecture notes, integration assumptions, deployment readiness, action logs."],
  ["Client Documents", "Commercial docs", "Marcus Grant", "8 docs", "Pricing, cashflow assumptions, proposal value, invoice schedule, payment terms."],
];

const demoConnections = [
  ["Twilio", "Messaging and phone", "planned", "SMS reminders, call workflows, meeting nudges, and inbound response capture."],
  ["Claude", "Research and drafting model", "planned", "Alternative research/drafting provider for deep document analysis and long-form reasoning."],
  ["OpenAI", "Agent and generation platform", "planned", "Primary agent, email drafting, tender research, workflow reasoning, and document generation."],
  ["Microsoft 365", "Email/calendar", "planned", "Exchange send, Outlook drafts, calendar meetings, and reply monitoring."],
  ["Xero", "Finance", "planned", "Revenue, invoices, cashflow, and reporting connection."],
];

const relationshipSources = [
  ["Email graph MCP", "planned", "Scans authorised Microsoft 365 mailboxes over the last 12 months to find contacts, companies, reply history, introductions, and warm paths."],
  ["LinkedIn research", "planned", "Collects public profiles, company pages, job roles, mutual connections, and relationship context for campaign targeting."],
  ["Self-profile survey", "planned", "Asks each human user to list sectors, former employers, trusted contacts, board roles, advisors, and client relationships."],
  ["Past campaigns and deals", "planned", "Maps what worked, who replied, where meetings converted, which clients bought, and which partners helped."],
  ["Client project supplier maps", "planned", "Captures suppliers, stakeholders, delivery partners, and problem statements from active projects like Fortescue and AxFlow."],
];

const individualProfiles = [
  ["Karl Redenbach", "Founder network", "High", "Known CEO/founder relationships, investor conversations, executive briefings, and client introductions."],
  ["Chris Lukianenko", "Marketing and campaign network", "Medium", "Campaign contacts, content partners, brand relationships, and marketing channel owners."],
  ["Rich Harding", "Technical and partner network", "Medium", "Technology partners, CTO contacts, delivery suppliers, and technical sales relationships."],
  ["Alison Murphy", "People and operations network", "Medium", "People, recruitment, internal stakeholders, and relationship governance."],
  ["Richard Notmann-Watt", "Project delivery network", "Medium", "Project sponsors, delivery stakeholders, suppliers, and client-side operators."],
];

const connectedCampaigns = [
  ["Fortescue supplier expansion", "Fortescue", "Jenny Cole", "Use current project knowledge to identify suppliers, pain points, and warm introductions."],
  ["AxFlow supplier and partner campaign", "AxFlow", "Partner Mapper", "Map regional suppliers and integration partners from project emails and stakeholder lists."],
  ["CareSuper operations network", "CareSuper", "Connection Mapper", "Profile operations contacts and adjacent suppliers for Agentic Insights campaigns."],
  ["Past-deal lookalike campaign", "Existing clients", "Campaign Drafter", "Use won deals and warm relationships to find similar companies and decision-makers."],
];

const demoComputerUse = [
  ["Sales computer use", "sales", "planned", "Visit LinkedIn/company sites, research contacts, capture screenshots, draft outreach, queue approvals."],
  ["Technical computer use", "technical", "planned", "Inspect admin consoles, deployment portals, docs sites, demo environments, and support workflows."],
  ["Social computer use", "marketing", "planned", "Draft posts, monitor comments, prepare content calendar, and capture social proof."],
  ["Tender browser fallback", "sales", "planned", "When APIs are missing, browse tender portals and normalize records into the opportunity database."],
];

const demoListStyles = [
  ["Visual list", "default", "Company logos, people photos, agent avatars, clean white rows, compact tags."],
  ["Compact list", "planned", "Dense rows for operators reviewing many contacts, meetings, or documents."],
  ["Board view", "planned", "Kanban-style opportunities, projects, or improvement items."],
  ["Executive cards", "planned", "Large scorecard tiles for board and management reporting."],
];

const demoBrandDesign = [
  ["Primary typeface", "Poppins", "System-wide font for navigation, dashboards, forms, lists, reports, and settings."],
  ["Style template", "docs/style-template.md", "Central resource for heading, subheading, navigation, and surface style rules."],
  ["Primary orange", "#f15a24", "AgenticScale logo orange. Used for primary actions, active states, highlights, and avatar rings."],
  ["Primary blue", "#2f6fb3", "Supporting blue. Used for secondary actions, links, information states, and agent/chat accents."],
  ["Primary ink", "#202033", "Core text colour for headings and important interface labels."],
  ["White-first status", "#ffffff", "Default panels, lists, cards, settings, and status surfaces should stay clean white."],
  ["Soft page background", "#f7f8fb", "Only used behind white surfaces to create separation without making the UI feel dark."],
];

const demoCashflow = [
  ["May target revenue", "$2,000,000", "Target", "Owner: Nicolas Moreno. Launch month forecast and revenue target."],
  ["Proposal value target", "$2,880,000", "Pipeline", "200 proposals at $14.4k average value."],
  ["Forecast invoices", "$620,000", "Draft", "Client proposals and early implementation packages."],
  ["Cash collection", "$180,000", "Planned", "Expected receipts once invoices are issued and Xero is connected."],
];

const financeTargets = [
  ["Targets to be billed", "$2,000,000", "May target", "Client revenue target for the month."],
  ["Clients billed to date", "$24,000", "1 project", "AxFlow initial technical demo package."],
  ["Billed this month", "$24,000", "May", "Invoices issued in the current month."],
  ["Projects awaiting start", "6", "$764,000", "Projects ready to start once approved."],
];

const demoSocialKpis = [
  ["Posts this week", "12", "Target 20", "LinkedIn, X, website updates, and short video posts."],
  ["Posts next month", "80", "May plan", "Planned content calendar for May."],
  ["Social pipeline", "$420k", "Influenced", "Pipeline touched by social and content campaigns."],
  ["Approval queue", "9", "Drafts", "Computer-use drafted posts awaiting review."],
];

const demoAgents = [
  ["Fortescue Executive Demo Agent", "Demo Builder", "active", "Fortescue", "Executive dashboard and Agentic Insights walkthrough."],
  ["CareSuper Proposal Demo Agent", "Demo Builder", "planned", "CareSuper", "Proposal-room demonstration and document review."],
  ["AxFlow Technical Demo Agent", "Infra Pilot", "active", "AxFlow", "Technical integration and workflow demonstration."],
  ["Patent Protect Sandbox Agent", "Patent Scout", "draft", "Patents Protect", "Patent monitoring and legal workflow demo."],
];

const technicalProducts = [
  ["Twilio", "Messaging / phone", "planned", "SMS reminders, calling workflows, and response capture."],
  ["Azure production instance", "Cloud hosting", "in setup", "Container hosting, secrets, database, domains, and background workers."],
  ["Azure demo instances", "Demo hosting", "active", "Customer demo environments and prototype sandboxes."],
  ["Client instances", "Customer environments", "planned", "Dedicated instances for Fortescue, CareSuper, AxFlow, and future clients."],
  ["Microsoft 365 Graph", "Email/calendar", "planned", "Outlook drafts, sends, meetings, and reply monitoring."],
  ["OpenAI", "AI platform", "active", "Agent reasoning, drafting, research, and document generation."],
];

const scheduledReports = [
  ["Weekly management report", "Alex Ryder", "Monday 8:00", "Revenue, proposals, meetings, demos, risks, and improvements."],
  ["Finance billing report", "Marcus Grant", "Tuesday 9:00", "Targets, billed to date, billed this month, cashflow, and projects awaiting start."],
  ["Campaign performance report", "Campaign Drafter", "Friday 15:00", "Active campaigns, drafts, approvals, replies, meetings, and next actions."],
  ["Technical deployment report", "Infra Pilot", "Wednesday 11:00", "Azure, integrations, instances, reliability, and blockers."],
  ["People and agents report", "Donna Hayes", "Monthly", "Human users, agent assignments, KPIs, and access changes."],
];

const demoImprovementLog = [
  ["List style system", "In progress", "Make every list visual with logos/photos/agent avatars."],
  ["Finance access control", "Planned", "Restrict cashflow to Alison, Nicolas, Karl, and Ann."],
  ["Computer-use processes", "Planned", "Create sales and technical browser automation process register."],
  ["Org chart", "In progress", "Flatten Agentic mesh into human owners plus AI support agents."],
];

const demoCampaignPrograms = [
  ["Tender and RFP Campaigns", "Campaign Drafter", "running", "Weekly tender/RFP source scan, partner matching, bespoke draft emails, and attachment selection.", "Next: approve five tender campaigns"],
  ["MCP Law Simple Letter Campaign", "Alex Ryder", "drafting", "Simple letter campaign for legal, patent, and MCP-adjacent contacts with short executive ask.", "Next: review first 20 contacts"],
  ["Patents Protect Outreach", "Patent Scout", "planned", "Patent-led outbound campaign for IP owners, legal teams, and innovation executives.", "Next: connect patent source skills"],
  ["Executive Briefing Campaign", "Alex Ryder", "running", "Books Agentic AI Index and Innovation Discovery briefings with CEOs, CTOs, and operating executives.", "Next: send briefing pack"],
  ["Partner Technical Sales Campaign", "Partner Mapper", "researching", "Targets cloud, cyber, automation, and data product companies for joint solution campaigns.", "Next: rank partner fit"],
  ["Social Proof Campaign", "Social Signal", "planned", "LinkedIn and website campaign using case studies, launch posts, and meeting-booking CTAs.", "Next: prepare content calendar"],
];

const skillRegistry = [
  ["austender-opportunities", "AusTender", "Tender", "P1", "No", "Daily scan, weekly full refresh", "Drafted", "Australian Government procurement notices, UNSPSC/ATC filtering."],
  ["sam-gov-opportunities", "SAM.gov Opportunities", "Tender", "P1", "Yes", "Daily", "Drafted", "US federal opportunities, NAICS filtering, SAM_GOV_API_KEY required."],
  ["disp-australia", "DISP Australia", "Tender", "P1", "No", "Weekly browser scan", "Drafted", "Australian defence signal enhancer and DISP fit scoring."],
  ["us-dod-contracts", "US DoD Contracts", "Tender", "P2", "No", "Weekly", "Drafted", "USASpending and FPDS combined DoD contract intelligence."],
  ["sbir-sttr-us", "SBIR/STTR US", "Tender", "P2", "No", "Weekly", "Drafted", "US defence innovation and teaming entry opportunities."],
  ["ip-australia-patents", "IP Australia PERICLES", "Patent", "P2", "No", "Weekly", "Drafted", "Australian patent intelligence for Protect campaigns."],
  ["uspto-patents", "USPTO PatentsView", "Patent", "P2", "No", "Weekly", "Drafted", "US patent intelligence, CPC/G06N tracking."],
  ["epo-patents", "EPO Open Patent Services", "Patent", "P2", "Yes", "Weekly", "Drafted", "European patent intelligence, OAuth credentials required."],
  ["wipo-patentscope", "WIPO Patentscope", "Patent", "P2", "Yes", "Weekly", "Drafted", "PCT patent intelligence with WIPO credentials."],
  ["uk-contracts-finder", "UK Contracts Finder", "Tender", "P3", "No", "Weekly", "Drafted", "UK public procurement, OCDS format."],
  ["ted-eu-tenders", "TED EU Tenders", "Tender", "P3", "No", "Weekly", "Drafted", "EU public tenders, English filter."],
  ["gebiz-singapore", "GeBIZ Singapore", "Tender", "P3", "No", "Daily RSS", "Drafted", "Singapore procurement RSS plus browser fallback."],
  ["nz-gets", "NZ GETS", "Tender", "P3", "No", "Weekly", "Drafted", "New Zealand government tenders."],
  ["adb-procurement", "ADB Procurement", "Tender", "P3", "No", "Weekly", "Drafted", "Asian Development Bank digital transformation procurement."],
];

const defaultEmailAccounts = [
  {
    id: 1,
    name: "Karl Redenbach",
    email: "karl.redenbach@agenticscale.ai",
    provider: "Microsoft 365 / Exchange",
    status: "planned",
    daily_limit: 40,
    sent_7d: 0,
    replies_7d: 0,
  },
];

const defaultUsers = [
  { id: 1, name: "Karl Redenbach", role: "Real human · Co-founder and CEO", email: "karl.redenbach@agenticscale.ai", access: "Owner / full platform", status: "active" },
  { id: 2, name: "Campaign reviewer", role: "BD operator", email: "reviewer@agenticscale.ai", access: "Reviewer", status: "planned" },
];

const defaultAgents = [
  {
    id: 0,
    name: "Alex Ryder",
    avatar: "AR",
    image: "assets/alex-ryder.svg",
    email: "alex.ryder@agenticscale.ai",
    status: "running",
    campaign: "Overall Business Development OS",
    workflow: "Management dashboard, products, documents, and executive reporting",
    reports_to: "Karl Redenbach",
    meetings_7d: 6,
    meetings_mtd: 18,
    meetings_ytd: 44,
    emails_sent: 126,
    replies: 19,
  },
  {
    id: 1,
    name: "Tender Scout",
    avatar: "TS",
    email: "tender.scout@agenticscale.ai",
    status: "running",
    campaign: "Weekly source scan",
    workflow: "Weekly tender source scan",
    meetings_7d: 0,
    meetings_mtd: 0,
    meetings_ytd: 0,
    emails_sent: 0,
    replies: 0,
  },
  {
    id: 2,
    name: "Partner Mapper",
    avatar: "PM",
    email: "partner.mapper@agenticscale.ai",
    status: "researching",
    campaign: "Product/company matching",
    workflow: "Company and product research",
    meetings_7d: 0,
    meetings_mtd: 0,
    meetings_ytd: 0,
    emails_sent: 0,
    replies: 0,
  },
  {
    id: 3,
    name: "Contact Finder",
    avatar: "CF",
    email: "contact.finder@agenticscale.ai",
    status: "needs data",
    campaign: "Six contacts per company",
    workflow: "Contact finder and dedupe",
    meetings_7d: 0,
    meetings_mtd: 0,
    meetings_ytd: 0,
    emails_sent: 0,
    replies: 0,
  },
  {
    id: 4,
    name: "Campaign Drafter",
    avatar: "CD",
    email: "campaign.drafter@agenticscale.ai",
    status: "drafting",
    campaign: "Suggested partner campaigns",
    workflow: "Campaign draft generation",
    meetings_7d: 0,
    meetings_mtd: 0,
    meetings_ytd: 0,
    emails_sent: 0,
    replies: 0,
  },
  {
    id: 5,
    name: "Exchange Operator",
    avatar: "EO",
    email: "exchange.operator@agenticscale.ai",
    status: "planned",
    campaign: "Outlook draft approval",
    workflow: "Exchange draft and approval",
    meetings_7d: 0,
    meetings_mtd: 0,
    meetings_ytd: 0,
    emails_sent: 0,
    replies: 0,
  },
];

const demoTenders = [
  ["SAM.gov", "GEN-AI-HEALTH-001", "Clinical Workflow Automation and Data Integration Support", "U.S. Department of Health and Human Services", "2026-06-12", 88, "General federal opportunity for workflow automation, data integration, analytics, and programme support.", "AgenticScale can provide a governed agentic layer for intake triage, reporting, compliance monitoring, and executive insight generation."],
  ["SAM.gov", "GEN-CYBER-FED-002", "Enterprise Cyber Risk Monitoring and Response Services", "U.S. General Services Administration", "2026-06-18", 91, "Federal cyber opportunity focused on monitoring, response coordination, evidence management, and reporting.", "AgenticScale can sit beside a cyber product vendor to provide autonomous evidence capture, escalation tracking, and continuous assurance."],
  ["AusTender", "ATM-AI-GOV-003", "AI-enabled Case Management and Reporting Platform", "Services Australia", "2026-06-21", 86, "Australian Government opportunity for case management, automation, reporting, knowledge workflows, and service improvement.", "AgenticScale can add secure agentic orchestration for case summarisation, workload routing, compliance checks, and management reporting."],
  ["AusTender", "ATM-DATA-TRANSPORT-004", "Transport Data Analytics and Operational Intelligence Services", "Department of Infrastructure, Transport, Regional Development, Communications and the Arts", "2026-06-28", 82, "Analytics and operational intelligence opportunity involving transport datasets, reporting, and delivery partner capability.", "AgenticScale can provide monitoring agents that convert operational data into alerts, briefings, risk signals, and executive summaries."],
  ["SAM.gov", "GEN-GRANTS-OPS-005", "Grant Program Oversight and Performance Analytics", "U.S. Department of Commerce", "2026-07-03", 79, "General government opportunity for oversight, performance tracking, document review, and analytics across grant programs.", "AgenticScale can provide assurance agents that track milestones, anomalies, document completeness, and leadership-ready reporting."],
];

const demoCompanies = [
  ["ServiceNow", "servicenow.com", "Workflow automation platform", "Public Sector Digital Workflow", "Enterprise workflow, case management, service operations, and automation platform.", "AgenticScale agents can automate intake triage, evidence capture, compliance checks, and executive reporting."],
  ["Palantir", "palantir.com", "Data integration and ontology platform", "Foundry / AIP", "Data integration, operational AI, and analytics platform used in complex government environments.", "AgenticScale can operate as the continuously reasoning agent layer over operational data products and mission workflows."],
  ["Databricks", "databricks.com", "Lakehouse and AI platform", "Databricks Data Intelligence Platform", "Data lakehouse, ML, analytics, and AI platform for enterprise and public sector workloads.", "AgenticScale can provide data quality monitoring, model oversight, and reporting automation agents."],
  ["Elastic", "elastic.co", "Search, observability, and security analytics", "Elastic Search AI Platform", "Search, SIEM, observability, and analytics product suite.", "AgenticScale can add analyst-assist agents for triage, reporting, knowledge synthesis, and tender-specific assurance."],
  ["Splunk", "splunk.com", "Security and observability platform", "Splunk Enterprise Security", "Security analytics, observability, incident investigation, and machine data platform.", "AgenticScale can turn Splunk signals into autonomous investigation briefs, response tracking, and leadership reporting."],
  ["Atlassian", "atlassian.com", "Collaboration and delivery management", "Jira Service Management", "Work management, service desk, software delivery, and knowledge collaboration products.", "AgenticScale can connect tender delivery milestones, task assurance, and stakeholder reporting into Jira-based delivery environments."],
  ["Salesforce", "salesforce.com", "CRM and public sector case platform", "Salesforce Public Sector Solutions", "CRM, grants, case management, citizen service, and workflow platform.", "AgenticScale can prepare programme agents around Salesforce case, service, and compliance workflows."],
  ["Microsoft", "microsoft.com", "Cloud, collaboration, and security stack", "Microsoft 365 Copilot / Azure AI", "Cloud, productivity, security, collaboration, and AI platform used broadly across government.", "AgenticScale can integrate with Microsoft Graph and Azure AI to create controlled agents, draft emails, and meeting workflows."],
  ["AWS", "aws.amazon.com", "Cloud and AI services", "AWS GovCloud / Bedrock", "Cloud infrastructure, AI services, data services, and government hosting.", "AgenticScale can package agentic workloads against AWS-hosted data, monitoring, and secure deployment patterns."],
  ["Google Cloud", "cloud.google.com", "Cloud and AI platform", "Vertex AI / Google Security Operations", "Cloud AI, analytics, cybersecurity, and data platform.", "AgenticScale can provide vertical agents for intelligence synthesis, tender reporting, and operational analytics."],
  ["Okta", "okta.com", "Identity and access management", "Okta Workforce Identity", "Identity, access management, zero trust, and lifecycle automation platform.", "AgenticScale can add identity assurance agents for access reviews, exception monitoring, and compliance reporting."],
  ["CrowdStrike", "crowdstrike.com", "Endpoint security and threat intelligence", "Falcon Platform", "Endpoint protection, threat intelligence, cloud security, and incident response platform.", "AgenticScale can convert endpoint and threat telemetry into autonomous response packs and cyber assurance workflows."],
  ["Mandiant", "mandiant.com", "Threat intelligence and incident response", "Mandiant Advantage", "Threat intelligence, cyber consulting, incident response, and security validation services.", "AgenticScale can support continuous synthesis, reporting, and response coordination around cyber programmes."],
  ["Anduril", "anduril.com", "Defence autonomy and sensor systems", "Lattice", "Autonomous defence systems, sensor fusion, and command-and-control software.", "AgenticScale can add planning, assurance, and operational reporting agents around autonomous mission workflows."],
  ["Shield AI", "shield.ai", "Autonomous aircraft and AI pilots", "Hivemind", "Autonomous flight AI and defence robotics capability.", "AgenticScale can support mission assurance, test evidence synthesis, and autonomous programme reporting."],
  ["C3 AI", "c3.ai", "Enterprise AI applications", "C3 AI Platform", "Enterprise AI applications for predictive analytics, reliability, supply chain, and government operations.", "AgenticScale can add domain-specific agents that monitor AI outputs, explainability, and operational actions."],
  ["UiPath", "uipath.com", "Robotic process automation", "UiPath Business Automation Platform", "RPA, process mining, document understanding, and automation platform.", "AgenticScale can orchestrate AI agents above RPA workflows for procurement, document review, and weekly tender processing."],
  ["Appian", "appian.com", "Low-code process automation", "Appian Platform", "Low-code workflow, case management, process automation, and data fabric platform.", "AgenticScale can add intelligent agents for case summarisation, compliance assurance, and tender-specific process controls."],
  ["OpenText", "opentext.com", "Information management and content services", "OpenText Content Cloud", "Enterprise content, records, discovery, and information management platform.", "AgenticScale can automate document review, tender evidence packs, records compliance, and stakeholder summaries."],
  ["SAS", "sas.com", "Analytics and fraud/risk platform", "SAS Viya", "Analytics, AI, risk, fraud, and decisioning platform.", "AgenticScale can provide investigation, anomaly explanation, and reporting agents over analytical environments."],
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

async function api(path, options = {}) {
  if (staticMode) return staticApi(path, options);
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed: ${response.status}`);
  }
  return data;
}

function seedStatic() {
  const saved = localStorage.getItem("agenticscaleCampaignMvp");
  if (saved) return ensureStaticDemo(JSON.parse(saved));
  const data = {
    summary: {},
    tenders: [
      {
        id: 1,
        source: "SAM.gov",
        source_ref: "FA7014",
        title: "DC3 SETA Follow-On Professional Support Services",
        agency: "Department of the Air Force / DoD Cyber Crime Center",
        close_date: "2026-05-21",
        value: "Multi-year SETA professional support services contract",
        status: "open",
        fit_score: 94,
        summary:
          "Professional support services for the DC3 SETA follow-on programme, including cyber, digital forensics, analytics, programme assurance, and mission support.",
        agentic_angle:
          "Position AgenticScale as the continuous agentic AI layer across DC3 forensics, cyber threat analysis, programme assurance, AI/ML monitoring, and intelligence synthesis.",
      },
    ],
    companies: [
      {
        id: 1,
        name: "NCI Information Systems",
        domain: "nciinformationsystems.com",
        segment: "Federal IT / cyber SETA partner",
        relevance:
          "Strong federal IT, cybersecurity, programme management, and defence SETA fit for DC3.",
        product_name: "Federal cyber and programme delivery",
        fit_notes: "Anchor example for the DC3 SETA outreach pattern.",
        do_not_contact: 0,
      },
      {
        id: 2,
        name: "Leidos",
        domain: "leidos.com",
        segment: "Large prime / incumbent-style competitor",
        relevance: "Large defence technology integrator relevant to cyber and mission support opportunities.",
        product_name: "Mission software and systems integration",
        fit_notes: "Potential teaming or benchmark target for larger government programmes.",
        do_not_contact: 0,
      },
      {
        id: 3,
        name: "Booz Allen Hamilton",
        domain: "boozallen.com",
        segment: "Consulting / defence analytics prime",
        relevance: "Strong DoD cyber, analytics, AI, and SETA history; useful benchmark and potential partner.",
        product_name: "AI and cyber advisory delivery",
        fit_notes: "Potential AI/cyber partner for complex government analytics programmes.",
        do_not_contact: 0,
      },
    ],
    contacts: [
      { id: 1, company_id: 1, company_name: "NCI Information Systems", first_name: "Brian", last_name: "Clark", email: "brian.clark@nciinformationsystems.com", role: "Partner / capture lead", confidence: 92, status: "new", suppressed: 0 },
      { id: 2, company_id: 1, company_name: "NCI Information Systems", first_name: "Charles", last_name: "Woodrow", email: "charles.woodrow@nciinformationsystems.com", role: "Cyber / programme contact", confidence: 78, status: "new", suppressed: 0 },
      { id: 3, company_id: 1, company_name: "NCI Information Systems", first_name: "Keith", last_name: "Burgess", email: "keith.burgess@nciinformationsystems.com", role: "Programme contact", confidence: 76, status: "new", suppressed: 0 },
      { id: 4, company_id: 1, company_name: "NCI Information Systems", first_name: "Michelle", last_name: "McVicker", email: "michelle.mcvicker@nciinformationsystems.com", role: "Programme contact", confidence: 76, status: "new", suppressed: 0 },
      { id: 5, company_id: 1, company_name: "NCI Information Systems", first_name: "Marcus", last_name: "Henry", email: "marcus.henry@nciinformationsystems.com", role: "Programme contact", confidence: 76, status: "new", suppressed: 0 },
    ],
    attachments: [
      {
        id: 1,
        filename: "nci-information-systems_dc3-seta_SA_v1_client.docx",
        label: "NCI DC3 SETA solution architecture pack",
        description: "Example AgenticScale teaming document to attach to partner outreach.",
      },
    ],
    campaigns: [],
    messages: [],
    sourceRuns: [],
    skills: skillRegistry.map(skillFromRow),
    emailAccounts: defaultEmailAccounts,
    users: defaultUsers,
    agents: defaultAgents,
    next: { campaign: 1, contact: 6, message: 1 },
  };
  saveStatic(data);
  return ensureStaticDemo(data);
}

function ensureStaticDemo(data) {
  data.next ||= { campaign: 1, contact: 6, message: 1 };
  data.tenders ||= [];
  data.companies ||= [];
  data.contacts ||= [];
  data.campaigns ||= [];
  data.messages ||= [];
  data.attachments ||= [];
  data.sourceRuns ||= [];
  data.skills ||= skillRegistry.map(skillFromRow);
  data.emailAccounts ||= defaultEmailAccounts;
  data.users ||= defaultUsers;
  data.agents ||= defaultAgents;

  let nextTenderId = Math.max(0, ...data.tenders.map((t) => Number(t.id) || 0)) + 1;
  for (const [source, source_ref, title, agency, close_date, fit_score, summary, agentic_angle] of demoTenders) {
    if (!data.tenders.some((t) => t.source_ref === source_ref)) {
      data.tenders.push({
        id: nextTenderId++,
        source,
        source_ref,
        title,
        agency,
        close_date,
        value: "Suggested campaign seed",
        status: "open",
        fit_score,
        summary,
        agentic_angle,
        source_url: source === "SAM.gov" ? "https://sam.gov/content/opportunities" : "https://www.tenders.gov.au/",
        full_details: "Seeded product test record. Live imports store the API payload details here for review.",
      });
    }
  }

  let nextCompanyId = Math.max(0, ...data.companies.map((c) => Number(c.id) || 0)) + 1;
  for (const [name, domain, segment, product_name, relevance, fit_notes] of demoCompanies) {
    if (!data.companies.some((c) => c.name === name)) {
      data.companies.push({ id: nextCompanyId++, name, domain, segment, product_name, relevance, fit_notes, source: "Target partner/product research seed", do_not_contact: 0 });
    }
  }

  const attachment = data.attachments[0];
  const nciContacts = data.contacts.filter((c) => c.company_name === "NCI Information Systems").slice(0, 5);
  const suggestedCount = data.campaigns.filter((c) => c.status === "suggested").length;
  if (attachment && nciContacts.length && suggestedCount < 5) {
    const topTenders = [...data.tenders].sort((a, b) => (b.fit_score || 0) - (a.fit_score || 0)).slice(0, 5);
    for (let i = suggestedCount; i < 5 && i < topTenders.length; i++) {
      const tender = topTenders[i];
      const contact = nciContacts[i % nciContacts.length];
      const company = data.companies.find((c) => c.id === contact.company_id);
      const campaign = {
        id: data.next.campaign++,
        name: `${tender.source_ref} suggested partner campaign`,
        tender_id: tender.id,
        tender_title: tender.title,
        goal: "Book partner meeting",
        sender_name: "Karl Redenbach",
        sender_role: "Co-founder and CEO",
        sender_company: "AgenticScale",
        status: "suggested",
        attachment_id: attachment.id,
        attachment_filename: attachment.filename,
        draft_count: 1,
      };
      const message = renderStaticEmail(tender, company, contact, campaign, attachment);
      data.campaigns.unshift(campaign);
      data.messages.unshift({ id: data.next.message++, campaign_id: campaign.id, contact_id: contact.id, ...message });
    }
  }

  saveStatic(data);
  return data;
}

function skillFromRow(row, index) {
  const [slug, name, record_type, priority, api_key_required, cadence, status, notes] = row;
  return { id: index + 1, slug, name, record_type, priority, api_key_required, cadence, status, notes };
}

function saveStatic(data) {
  localStorage.setItem("agenticscaleCampaignMvp", JSON.stringify(data));
}

function summarize(data) {
  return {
    open_tenders: data.tenders.filter((t) => t.status === "open").length,
    companies: data.companies.length,
    contacts: data.contacts.length,
    campaigns: data.campaigns.length,
    drafts: data.messages.filter((m) => m.status === "draft_ready").length,
    suppressed: data.contacts.filter((c) => c.suppressed).length,
  };
}

function buildWorkflowModel(data) {
  const draftCount = data.messages.filter((m) => m.status === "draft_ready").length;
  const sentCount = data.messages.filter((m) => m.status === "sent").length;
  const emailAccounts = data.emailAccounts?.length || 1;
  const latestRun = data.sourceRuns[0];
  const suggested = data.campaigns.filter((c) => c.status === "suggested").length;
  const openTenders = data.tenders.filter((t) => t.status === "open").length;
  const productCompanies = data.companies.filter((c) => c.product_name).length;
  const suppressed = data.contacts.filter((c) => c.suppressed).length;
  const sourceSkills = data.skills?.length || skillRegistry.length;
  return [
    {
      name: "Weekly tender source scan",
      type: "trigger",
      cadence: "Weekly",
      stage: latestRun ? latestRun.status : "ready",
      owner: "Automation",
      active: true,
      current: `${openTenders} open tenders tracked from ${sourceSkills} source skills`,
      next_action: "Run AusTender and SAM.gov scans, then score new opportunities.",
    },
    {
      name: "Opportunity fit scoring",
      type: "agent",
      cadence: "After every scan",
      stage: openTenders ? "running" : "waiting",
      owner: "AgenticScale research agent",
      active: true,
      current: `${openTenders} opportunities available for ranking`,
      next_action: "Prioritise tenders with AI, cyber, workflow, data, assurance, or programme fit.",
    },
    {
      name: "Company and product research",
      type: "research",
      cadence: "After fit scoring",
      stage: productCompanies >= 20 ? "ready" : "needs data",
      owner: "Research agent",
      active: true,
      current: `${productCompanies} product companies in CRM`,
      next_action: "Attach product fit notes and likely teaming angle to each target company.",
    },
    {
      name: "Contact finder and dedupe",
      type: "crm",
      cadence: "Before campaign build",
      stage: data.contacts.length >= 6 ? "ready" : "needs contacts",
      owner: "Contact agent",
      active: true,
      current: `${data.contacts.length} contacts, ${suppressed} suppressed`,
      next_action: "Find six relevant contacts per company and skip duplicates or suppressed contacts.",
    },
    {
      name: "Campaign draft generation",
      type: "campaign",
      cadence: "After research",
      stage: suggested ? "review" : "ready",
      owner: "Campaign agent",
      active: true,
      current: `${suggested} suggested campaigns`,
      next_action: "Generate bespoke email copy and attach the selected solution document.",
    },
    {
      name: "Exchange draft and approval",
      type: "email",
      cadence: "Before send",
      stage: draftCount ? "approval required" : "waiting",
      owner: "Karl / approver",
      active: false,
      current: `${draftCount} draft-ready emails, ${sentCount} marked sent`,
      next_action: "Create Outlook drafts via Microsoft Graph, review, then approve sends.",
      email_accounts: emailAccounts,
      messages_sent: sentCount,
    },
    {
      name: "Reply and meeting follow-up",
      type: "monitor",
      cadence: "Daily",
      stage: "planned",
      owner: "Exchange monitor",
      active: false,
      current: "Graph reply monitoring not connected yet",
      next_action: "Track replies, meeting requests, no-response follow-ups, and booked meetings.",
    },
  ];
}

function buildReportingModel(data) {
  const byStatus = data.messages.reduce((acc, message) => {
    acc[message.status] = (acc[message.status] || 0) + 1;
    return acc;
  }, {});
  const suggested = data.campaigns.filter((c) => c.status === "suggested").length;
  const liveRuns = data.sourceRuns.filter((r) => r.status === "complete" || r.status === "simulated").length;
  return {
    metrics: [
      ["Open tenders", data.tenders.filter((t) => t.status === "open").length],
      ["Suggested campaigns", suggested],
      ["Draft-ready emails", byStatus.draft_ready || 0],
      ["Sent / marked sent", byStatus.sent || 0],
      ["Product targets", data.companies.filter((c) => c.product_name).length],
      ["Source runs", liveRuns],
    ],
    campaign_status: data.campaigns.slice(0, 8).map((campaign) => ({
      name: campaign.name,
      status: campaign.status,
      tender_title: campaign.tender_title,
      draft_count: campaign.draft_count || data.messages.filter((m) => m.campaign_id === campaign.id).length,
    })),
    risks: [
      {
        title: "Exchange not connected",
        detail: "Emails are draft-ready in the app, but Microsoft Graph OAuth is still the next integration before Outlook draft creation.",
        severity: "High",
      },
      {
        title: "Contact coverage",
        detail: "The current MVP has seed contacts; production workflow needs six verified contacts for each company before campaigns scale.",
        severity: "Medium",
      },
      {
        title: "Approval gate",
        detail: "Keep send approval explicit until reply handling, suppression, unsubscribe, and audit reporting are production-grade.",
        severity: "Medium",
      },
    ],
  };
}

async function staticApi(path, options = {}) {
  const data = seedStatic();
  const method = options.method || "GET";
  const body = options.body ? JSON.parse(options.body) : {};

  if (method === "GET") {
    if (path === "/api/summary") return summarize(data);
    if (path === "/api/tenders") return data.tenders;
    if (path === "/api/companies") return data.companies;
    if (path === "/api/contacts") return data.contacts;
    if (path === "/api/attachments") return data.attachments;
    if (path === "/api/campaigns") return data.campaigns;
    if (path === "/api/messages") return data.messages;
    if (path === "/api/source-runs") return data.sourceRuns;
    if (path === "/api/workflows") return buildWorkflowModel(data);
    if (path === "/api/reporting") return buildReportingModel(data);
    if (path === "/api/skills") return data.skills;
    if (path === "/api/agents") return data.agents;
    if (path === "/api/users") return data.users;
    if (path === "/api/email-accounts") return data.emailAccounts;
  }

  if (method === "POST" && path === "/api/contacts") {
    const email = String(body.email || "").trim().toLowerCase();
    if (data.contacts.some((c) => c.email.toLowerCase() === email)) {
      throw new Error("Contact already exists");
    }
    const company = data.companies.find((c) => String(c.id) === String(body.company_id));
    const contact = {
      id: data.next.contact++,
      company_id: Number(body.company_id),
      company_name: company?.name || "",
      first_name: body.first_name || "",
      last_name: body.last_name || "",
      email,
      role: body.role || "",
      source: body.source || "manual",
      confidence: 70,
      status: "new",
      suppressed: 0,
    };
    data.contacts.push(contact);
    saveStatic(data);
    return { id: contact.id };
  }

  if (method === "POST" && path === "/api/campaigns") {
    const tender = data.tenders.find((t) => String(t.id) === String(body.tender_id));
    const attachment = data.attachments.find((a) => String(a.id) === String(body.attachment_id));
    const campaign = {
      id: data.next.campaign++,
      name: body.name || `${tender.source_ref} partner outreach`,
      tender_id: tender.id,
      tender_title: tender.title,
      goal: "Book partner meeting",
      sender_name: body.sender_name || "Karl Redenbach",
      sender_role: body.sender_role || "Co-founder and CEO",
      sender_company: body.sender_company || "AgenticScale",
      status: "draft",
      attachment_id: attachment?.id,
      attachment_filename: attachment?.filename,
      draft_count: 0,
    };
    data.campaigns.unshift(campaign);
    let drafts = 0;
    for (const id of body.contact_ids || []) {
      const contact = data.contacts.find((c) => String(c.id) === String(id));
      if (!contact || contact.suppressed) continue;
      const company = data.companies.find((c) => c.id === contact.company_id);
      const message = renderStaticEmail(tender, company, contact, campaign, attachment);
      data.messages.unshift({ id: data.next.message++, campaign_id: campaign.id, contact_id: contact.id, ...message });
      drafts++;
    }
    campaign.draft_count = drafts;
    saveStatic(data);
    return { id: campaign.id, drafts_created: drafts, skipped: [] };
  }

  if (method === "POST" && path === "/api/import/austender") {
    const tender = {
      id: Math.max(...data.tenders.map((t) => t.id), 0) + 1,
      source: "AusTender",
      source_ref: `ATM-${Date.now().toString().slice(-6)}`,
      title: `${body.keyword || "AI and cyber"} services opportunity`,
      agency: body.agency || "Department of Defence",
      close_date: "2026-06-30",
      value: "Imported/simulated from source scan",
      status: "open",
      fit_score: 78,
      summary:
        "Serverless simulation of an AusTender scan. Run the server version to call the live AusTender OCDS API.",
      agentic_angle:
        "Assess for AgenticScale automation, assurance, analytics, cyber, AI, or delivery-partner relevance.",
    };
    data.tenders.unshift(tender);
    data.sourceRuns.unshift({
      id: data.sourceRuns.length + 1,
      source: "AusTender",
      mode: `last ${body.days || 7} days`,
      status: "simulated",
      records_seen: 1,
      records_imported: 1,
      message: "Serverless mode simulation; server mode calls live API.",
    });
    saveStatic(data);
    return { run_id: data.sourceRuns[0].id, records_seen: 1, records_imported: 1 };
  }

  if (method === "POST" && path === "/api/import/sam") {
    if (!body.api_key) {
      throw new Error("SAM.gov live import needs an API key in the server version. Serverless mode can only simulate.");
    }
    const tender = {
      id: Math.max(...data.tenders.map((t) => t.id), 0) + 1,
      source: "SAM.gov",
      source_ref: `DOD-${Date.now().toString().slice(-6)}`,
      title: `${body.query || "Government technology"} opportunity`,
      agency: body.organization || "US Government",
      close_date: "2026-06-15",
      value: "Imported/simulated from source scan",
      status: "open",
      fit_score: 76,
      summary:
        "Serverless simulation of a SAM.gov scan. Run the server version to call the live SAM.gov Opportunities API.",
      agentic_angle:
        "Assess for AgenticScale teaming around AI, cyber, analytics, assurance, mission automation, or SETA support.",
    };
    data.tenders.unshift(tender);
    data.sourceRuns.unshift({
      id: data.sourceRuns.length + 1,
      source: "SAM.gov",
      mode: `last ${body.days || 7} days`,
      status: "simulated",
      records_seen: 1,
      records_imported: 1,
      message: "Serverless mode simulation; server mode calls live API.",
    });
    saveStatic(data);
    return { run_id: data.sourceRuns[0].id, records_seen: 1, records_imported: 1 };
  }

  if (method === "POST" && path.includes("/suppress")) {
    const id = Number(path.split("/")[3]);
    const contact = data.contacts.find((c) => c.id === id);
    if (contact) {
      contact.suppressed = 1;
      contact.status = "suppressed";
    }
    saveStatic(data);
    return { ok: true };
  }

  if (method === "POST" && path.includes("/mark-sent")) {
    const id = Number(path.split("/")[3]);
    const message = data.messages.find((m) => m.id === id);
    if (message) message.status = "sent";
    saveStatic(data);
    return { ok: true };
  }

  throw new Error(`Unsupported local action: ${method} ${path}`);
}

function renderStaticEmail(tender, company, contact, campaign, attachment) {
  const subject = `Signal ${tender.source_ref} — ${company.name} — AgenticScale teaming discussion`;
  const close = fmtDate(tender.close_date);
  const body = `Hi ${contact.first_name || "there"},

We've been working through the agentic AI architecture supporting the ${tender.title} (${tender.source_ref}), and I wanted to reach out to explore whether there's an opportunity to align on a joint submission.

Context and timing
The ${tender.title} closes ${close}. We are at the stage of aligning with a partner that can bring credible delivery depth, past performance, and programme awareness into the submission.

Why ${company.name}
${company.relevance}
${company.product_name ? `Product focus: ${company.product_name}` : ""}
${company.fit_notes || ""}

AgenticScale fit
${tender.agentic_angle}

For this opportunity, the agentic layer can be positioned around five continuously operating capabilities:
- Digital Forensics Intelligence Agent
- Cyber Threat Analysis Agent
- SETA Programme Assurance Agent
- AI/ML Integration Monitor
- Intelligence Synthesis Agent

Commercial approach
- ${company.name} leads the submission and holds the prime contractor position where appropriate
- AgenticScale provides the agentic AI layer, four filed patents, and implementation capability configured to the programme environment

Supporting material
I've attached our solution architecture pack, which outlines the integration approach, agent capabilities, and implementation timeline mapped to the opportunity.

Next step
Would you have 30 minutes available in the coming days to discuss whether this is worth exploring?

Best,
${campaign.sender_name}
${campaign.sender_role}, ${campaign.sender_company}
`;
  return {
    subject,
    body,
    status: "draft_ready",
    first_name: contact.first_name,
    last_name: contact.last_name,
    email: contact.email,
    company_name: company.name,
    attachment_filename: attachment?.filename,
  };
}

function empty() {
  return $("#empty-template").content.firstElementChild.cloneNode(true);
}

function tag(text, cls = "") {
  return `<span class="tag ${cls}">${escapeHtml(text)}</span>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function fmtDate(value) {
  if (!value) return "No date";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

async function loadAll() {
  const [summary, tenders, companies, contacts, attachments, campaigns, messages, sourceRuns, workflows, reporting, skills, agents, users, emailAccounts] = await Promise.all([
    api("/api/summary"),
    api("/api/tenders"),
    api("/api/companies"),
    api("/api/contacts"),
    api("/api/attachments"),
    api("/api/campaigns"),
    api("/api/messages"),
    api("/api/source-runs"),
    api("/api/workflows"),
    api("/api/reporting"),
    api("/api/skills"),
    api("/api/agents"),
    api("/api/users"),
    api("/api/email-accounts"),
  ]);
  Object.assign(state, { summary, tenders, companies, contacts, attachments, campaigns, messages, sourceRuns, workflows, reporting, skills, agents, users, emailAccounts });
  renderAll();
}

function renderAll() {
  renderManagementDashboard();
  renderMetrics();
  renderTenders();
  renderSuggestedCampaigns();
  renderCompanies();
  renderContacts();
  renderMeetings();
  renderProjects();
  renderPeople();
  renderProducts();
  renderSocial();
  renderConnections();
  renderDocuments();
  renderCashflow();
  renderFinanceTargets();
  renderDemoAgents();
  renderTechnicalProducts();
  renderCoreLists();
  renderCampaignPrograms();
  renderCampaignForm();
  renderCampaigns();
  renderMessages();
  renderSourceRuns();
  renderWorkflows();
  renderReporting();
  renderAgents();
  renderSettings();
  renderSitemap();
}

function initials(value) {
  return String(value || "?")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?";
}

function visualIcon(label, type = "company") {
  return `<div class="visual-icon ${escapeHtml(type)}">${escapeHtml(initials(label))}</div>`;
}

function logoUrl(domain) {
  if (!domain) return "";
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

function companyLogo(name, domain, className = "visual-icon company") {
  const resolvedDomain = domain || companyDomains[name] || "";
  if (!resolvedDomain) return visualIcon(name, "company");
  return `<img class="${escapeHtml(className)} logo-avatar" src="${escapeHtml(logoUrl(resolvedDomain))}" alt="${escapeHtml(`${name} logo`)}" data-domain="${escapeHtml(resolvedDomain)}" />`;
}

function personIcon(name, className = "visual-icon person") {
  const image = humanImages[name];
  if (image) {
    return `<img class="${escapeHtml(className)} photo-avatar" src="${escapeHtml(image)}" alt="${escapeHtml(name)}" />`;
  }
  return visualIcon(name, "person");
}

function avatarMarkup(entity, className = "agent-avatar") {
  if (entity?.image) {
    return `<img class="${escapeHtml(className)} photo-avatar" src="${escapeHtml(entity.image)}" alt="${escapeHtml(entity.name || entity.avatar || "Avatar")}" />`;
  }
  return `<div class="${escapeHtml(className)}">${escapeHtml(entity?.avatar || entity?.initials || initials(entity?.name))}</div>`;
}

function visualRow({ title, subtitle, meta = "", detail = "", icon = "", type = "company", tags = [] }) {
  return `
    <article class="visual-row">
      ${icon || (type === "company" ? companyLogo(title) : visualIcon(title, type))}
      <div class="visual-main">
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(subtitle || "")}</span>
        ${detail ? `<p>${escapeHtml(detail)}</p>` : ""}
      </div>
      <div class="visual-side">
        ${meta ? `<small>${escapeHtml(meta)}</small>` : ""}
        <div class="tags">${tags.map((item) => tag(item)).join("")}</div>
      </div>
    </article>
  `;
}

function tableRow(columns, icon = "") {
  return `
    <article class="table-row">
      ${icon ? `<div class="table-icon">${icon}</div>` : ""}
      ${columns.map((column) => `<div>${column}</div>`).join("")}
    </article>
  `;
}

function money(value) {
  return `$${Number(value || 0).toLocaleString()}`;
}

function renderManagementDashboard() {
  const managementMetrics = $("#management-metrics");
  if (!managementMetrics) return;
  const proposalsSent = state.messages.filter((m) => m.status === "sent").length;
  const proposalsDraft = state.messages.length;
  const currentProposalValue = proposalsSent * 14400;
  const meetingsWeek = state.agents.reduce((sum, agent) => sum + (Number(agent.meetings_7d) || 0), 0);
  const meetingsMonth = Math.max(meetingsWeek, state.agents.reduce((sum, agent) => sum + (Number(agent.meetings_mtd) || 0), 0));
  const demoActive = 2;
  const activeClientProjects = demoProjects.filter((project) => project[1] === "Client").length;
  const activeRnDProjects = demoProjects.filter((project) => project[1] === "R&D Project").length;
  const newContactsAdded = state.contacts.filter((contact) => contact.status === "new").length;
  const cards = [
    {
      label: "Client revenue",
      value: "$0",
      target: "May target $2.0M",
      note: "Client revenue per month. Current month $0.",
    },
    {
      label: "Proposals sent this month",
      value: proposalsSent,
      target: `${money(currentProposalValue)} value`,
      note: "Current: 0 proposals / $0 until live sends are approved.",
    },
    {
      label: "Meetings this week",
      value: meetingsWeek,
      target: "This week",
      note: "Microsoft 365 calendar tracking will make this live.",
    },
    {
      label: "Meetings this month",
      value: meetingsMonth,
      target: "Month to date",
      note: "Total meetings scheduled for the current month.",
    },
    {
      label: "Active demo sites",
      value: demoActive,
      target: "Track active sites",
      note: "Customer demonstration environments, prototypes, owners, and next steps.",
    },
    {
      label: "Active client projects",
      value: activeClientProjects,
      target: "Connects to Projects",
      note: "Client projects currently running or ready to start.",
    },
    {
      label: "Active R&D projects",
      value: activeRnDProjects,
      target: "Connects to Projects",
      note: "Research and development projects currently active.",
    },
    {
      label: "New contacts added",
      value: newContactsAdded,
      target: "CRM this month",
      note: "New CRM contacts available for campaigns and relationship tracking.",
    },
  ];
  managementMetrics.innerHTML = cards
    .map(
      (card) => `
        <article class="management-card">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(card.value)}</strong>
          <em>${escapeHtml(card.target)}</em>
          <small>${escapeHtml(card.note)}</small>
        </article>
      `,
    )
    .join("");
}

function renderMetrics() {
  const metrics = $("#metrics");
  if (!metrics) return;
  const labels = [
    ["open_tenders", "Open tenders"],
    ["companies", "Companies"],
    ["contacts", "Contacts"],
    ["campaigns", "Campaigns"],
    ["drafts", "Drafts ready"],
    ["suppressed", "Suppressed"],
  ];
  metrics.innerHTML = labels
    .map(([key, label]) => `<div class="metric"><strong>${state.summary[key] ?? 0}</strong><span>${label}</span></div>`)
    .join("");
}

function tenderCard(tender) {
  return `
    <article class="record">
      <h3>${escapeHtml(tender.title)}</h3>
      <p>${escapeHtml(tender.summary)}</p>
      <div class="tags">
        ${tag(tender.source)}
        ${tag(tender.source_ref)}
        ${tag(`Fit ${tender.fit_score}`, "fit")}
        ${tag(`Closes ${fmtDate(tender.close_date)}`, "deadline")}
      </div>
      <div class="record-actions">
        <button class="secondary" data-tender-detail="${tender.id}">View full details</button>
        ${tender.source_url ? `<a class="secondary" href="${escapeHtml(tender.source_url)}" target="_blank" rel="noreferrer">Open source</a>` : ""}
      </div>
    </article>
  `;
}

function renderTenders() {
  const html = state.tenders.map(tenderCard).join("");
  const tenderList = $("#tender-list");
  const dashboardTenders = $("#dashboard-tenders");
  if (tenderList) tenderList.innerHTML = html || empty().outerHTML;
  if (dashboardTenders) dashboardTenders.innerHTML = state.tenders.slice(0, 3).map(tenderCard).join("") || empty().outerHTML;
  if ($("#tender-detail")) renderTenderDetail(state.tenders[0]);
  $$("[data-tender-detail]").forEach((button) => {
    button.addEventListener("click", () => renderTenderDetail(state.tenders.find((t) => String(t.id) === String(button.dataset.tenderDetail))));
  });
}

function renderTenderDetail(tender) {
  const tenderDetail = $("#tender-detail");
  if (!tenderDetail) return;
  if (!tender) {
    tenderDetail.innerHTML = empty().outerHTML;
    return;
  }
  tenderDetail.innerHTML = `
    <h3>${escapeHtml(tender.title)}</h3>
    <div class="tags">
      ${tag(tender.source)}
      ${tag(tender.source_ref)}
      ${tag(tender.agency)}
      ${tag(`Fit ${tender.fit_score}`, "fit")}
      ${tag(`Closes ${fmtDate(tender.close_date)}`, "deadline")}
    </div>
    <dl>
      <dt>Value / type</dt><dd>${escapeHtml(tender.value || "Not supplied")}</dd>
      <dt>Summary</dt><dd>${escapeHtml(tender.summary || "No summary supplied")}</dd>
      <dt>AgenticScale angle</dt><dd>${escapeHtml(tender.agentic_angle || "Needs research")}</dd>
      <dt>Imported details</dt><dd><pre>${escapeHtml(tender.full_details || "Live source payload will appear here after API import.")}</pre></dd>
    </dl>
  `;
}

function renderSuggestedCampaigns() {
  const suggestedCampaigns = $("#suggested-campaigns");
  if (!suggestedCampaigns) return;
  const suggestions = [...state.tenders]
    .sort((a, b) => (b.fit_score || 0) - (a.fit_score || 0))
    .slice(0, 5);
  suggestedCampaigns.innerHTML =
    suggestions
      .map((tender, index) => {
        const company = state.companies.find((c) => c.product_name) || state.companies[0];
        return `
          <article class="suggestion">
            <strong>${escapeHtml(tender.source_ref)} · ${escapeHtml(tender.title)}</strong>
            <span>${escapeHtml(company?.product_name || "Partner product")} + AgenticScale agentic layer</span>
            <p>${escapeHtml(tender.agentic_angle)}</p>
            <button class="secondary" data-build-suggestion="${tender.id}">Build campaign ${index + 1}</button>
          </article>
        `;
      })
      .join("") || empty().outerHTML;

  $$("[data-build-suggestion]").forEach((button) => {
    button.addEventListener("click", () => {
      showView("campaigns");
      const select = $('#campaign-form select[name="tender_id"]');
      select.value = button.dataset.buildSuggestion;
    });
  });
}

function renderCompanies() {
  $("#company-list").innerHTML =
    state.companies
      .map(
        (company) =>
          visualRow({
            title: company.name,
            subtitle: company.product_name || company.segment || "Company",
            detail: company.fit_notes || company.relevance,
            meta: company.domain || "",
            icon: companyLogo(company.name, company.domain),
            type: "company",
            tags: [company.segment || "Unsegmented", company.do_not_contact ? "Do not contact" : "Active"],
          }),
      )
      .join("") || empty().outerHTML;
}

function renderContacts() {
  const companyOptions = state.companies.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
  $('#contact-form select[name="company_id"]').innerHTML = companyOptions;

  $("#contact-list").innerHTML =
    state.contacts
      .map(
        (contact) => `
        <div class="contact-row visual-contact-row">
          ${companyLogo(contact.company_name || contact.email)}
          <div>
            <strong>${escapeHtml(`${contact.first_name} ${contact.last_name}`.trim() || contact.email)}</strong><br />
            <small>${escapeHtml(contact.company_name)}</small>
          </div>
          <div>
            ${escapeHtml(contact.email)}<br />
            <small>${escapeHtml(contact.role || "No role")}</small>
          </div>
          <div>
            ${tag(contact.suppressed ? "Suppressed" : contact.status)}
            ${tag(`Confidence ${contact.confidence}`)}
          </div>
          <button class="danger" data-suppress="${contact.id}" ${contact.suppressed ? "disabled" : ""}>Suppress</button>
        </div>
      `,
      )
      .join("") || empty().outerHTML;

  $$("[data-suppress]").forEach((button) => {
    button.addEventListener("click", async () => {
      await api(`/api/contacts/${button.dataset.suppress}/suppress`, { method: "POST", body: "{}" });
      await loadAll();
    });
  });
}

function renderMeetings() {
  const meetingList = $("#meeting-list");
  const lastContactList = $("#last-contact-list");
  if (meetingList) {
    meetingList.innerHTML = demoMeetings
      .map(([title, company, time, owner, detail]) => visualRow({ title, subtitle: company, meta: time, detail, icon: companyLogo(company), type: "company", tags: [owner, "This week"] }))
      .join("");
  }
  if (lastContactList) {
    lastContactList.innerHTML = demoLastContacts
      .map(([company, person, date, detail]) => visualRow({ title: company, subtitle: person, meta: date, detail, icon: companyLogo(company), type: "company", tags: ["Last contact"] }))
      .join("");
  }
}

function renderProjects() {
  const projectList = $("#project-list");
  if (!projectList) return;
  projectList.innerHTML =
    `<div class="table-header six"><span>Project</span><span>Type</span><span>Sprint</span><span>Dates</span><span>Value</span><span>Billing</span></div>` +
    demoProjects
    .map(([name, type, sprint, start, finish, site, docs, value, billed, awaiting]) =>
      tableRow(
        [
          `<strong>${escapeHtml(name)}</strong><small>${escapeHtml(site)}</small>`,
          escapeHtml(type),
          escapeHtml(sprint),
          `${fmtDate(start)} to ${fmtDate(finish)}`,
          money(value),
          `<small>Billed ${money(billed)}</small><small>Awaiting ${money(awaiting)}</small>`,
        ],
        companyLogo(name, "", "visual-icon company"),
      ),
    )
    .join("");
}

function renderPeople() {
  const orgChart = $("#org-chart");
  const peopleList = $("#people-list");
  if (orgChart) {
    orgChart.innerHTML = orgLayers
      .map(
        ([layer, name, role, agent]) => `
          <article class="org-node ${layer.toLowerCase()}">
            ${personIcon(name)}
            <div>
              <strong>${escapeHtml(name)}</strong>
              <span>${escapeHtml(role)}</span>
              <small>Agent: ${escapeHtml(agent)}</small>
            </div>
          </article>
        `,
      )
      .join("");
  }
  if (peopleList) {
    peopleList.innerHTML = demoPeople
      .map(([name, role, area, agent, access, scope]) =>
        visualRow({
          title: name,
          subtitle: `${role} · ${area}`,
          meta: access,
          detail: `Agent support: ${agent}. Access: ${scope}.`,
          icon: personIcon(name),
          type: "person",
          tags: [area, agent],
        }),
      )
      .join("");
  }
}

function renderProducts() {
  const productList = $("#product-list");
  if (!productList) return;
  productList.innerHTML = demoProducts
    .map(([name, type, price, detail]) => visualRow({ title: name, subtitle: type, meta: price, detail, type: "product", tags: [type, price] }))
    .join("");
}

function renderSocial() {
  const socialList = $("#social-list");
  const socialKpis = $("#social-kpis");
  if (socialKpis) {
    socialKpis.innerHTML = demoSocialKpis.map(([label, value, target, note]) => `<article class="management-card compact"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><em>${escapeHtml(target)}</em><small>${escapeHtml(note)}</small></article>`).join("");
  }
  if (socialList) {
    socialList.innerHTML =
      `<div class="table-header four"><span>Channel</span><span>URL</span><span>Owner</span><span>Process</span></div>` +
      demoSocial.map(([name, url, owner, detail]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(url), escapeHtml(owner), escapeHtml(detail)], visualIcon(name, "company"))).join("");
  }
}

function renderConnections() {
  const map = $("#connection-map");
  const profiles = $("#connection-profiles");
  const sources = $("#connection-sources");
  const campaigns = $("#connection-campaigns");
  if (map) {
    map.innerHTML = `
      <div class="client-map">
        <div class="client-node centre">
          <strong>AgenticScale</strong>
          <span>relationship intelligence hub</span>
        </div>
        <div class="client-node client fortescue"><strong>Fortescue</strong><span>client project</span></div>
        <div class="client-node client axflow"><strong>AxFlow</strong><span>client project</span></div>
        <div class="client-node client caresuper"><strong>CareSuper</strong><span>proposal path</span></div>
        <div class="client-node person karl"><strong>Karl</strong><span>executive network</span></div>
        <div class="client-node person rich"><strong>Rich</strong><span>technical partners</span></div>
        <div class="client-node supplier supplier-a"><strong>Suppliers</strong><span>project-linked contacts</span></div>
        <div class="client-node campaign campaign-a"><strong>Campaigns</strong><span>warm outreach paths</span></div>
      </div>
    `;
  }
  if (profiles) {
    profiles.innerHTML =
      `<div class="table-header four"><span>Person</span><span>Network type</span><span>Confidence</span><span>Profile scope</span></div>` +
      individualProfiles.map(([name, type, confidence, detail]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(type), escapeHtml(confidence), escapeHtml(detail)], personIcon(name, "visual-icon person"))).join("");
  }
  if (sources) {
    sources.innerHTML =
      `<div class="table-header three"><span>Source skill</span><span>Status</span><span>What it builds</span></div>` +
      relationshipSources.map(([name, status, detail]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(status), escapeHtml(detail)], visualIcon(name, "agent"))).join("");
  }
  if (campaigns) {
    campaigns.innerHTML =
      `<div class="table-header four"><span>Connected campaign</span><span>Client/source</span><span>AI owner</span><span>Why it matters</span></div>` +
      connectedCampaigns.map(([name, client, owner, detail]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(client), escapeHtml(owner), escapeHtml(detail)], companyLogo(client))).join("");
  }
}

function renderDocuments() {
  const documentList = $("#document-list");
  if (!documentList) return;
  documentList.innerHTML =
    `<div class="folder-list">` +
    demoDocuments
      .map(([area, kind, owner, count, detail]) => `
        <article class="folder-row">
          <div class="folder-icon">Folder</div>
          <div><strong>${escapeHtml(area)}</strong><span>${escapeHtml(kind)}</span></div>
          <div>${escapeHtml(owner)}</div>
          <div>${escapeHtml(count)}</div>
          <div>${escapeHtml(detail)}</div>
        </article>
      `)
      .join("") +
    `</div>`;
}

function renderCashflow() {
  const cashflowList = $("#cashflow-list");
  if (!cashflowList) return;
  cashflowList.innerHTML = demoCashflow
    .map(([name, value, status, detail]) => visualRow({ title: name, subtitle: value, meta: status, detail, type: "finance", tags: ["Cashflow", status] }))
    .join("");
}

function renderFinanceTargets() {
  const financeTargetsEl = $("#finance-targets");
  if (!financeTargetsEl) return;
  financeTargetsEl.innerHTML = financeTargets
    .map(([label, value, target, note]) => `<article class="management-card compact"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><em>${escapeHtml(target)}</em><small>${escapeHtml(note)}</small></article>`)
    .join("");
}

function renderDemoAgents() {
  const demoAgentList = $("#demo-agent-list");
  if (!demoAgentList) return;
  demoAgentList.innerHTML =
    `<div class="table-header five"><span>Demo agent</span><span>Owner</span><span>Status</span><span>Environment</span><span>Purpose</span></div>` +
    demoAgents.map(([name, owner, status, env, purpose]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(owner), escapeHtml(status), escapeHtml(env), escapeHtml(purpose)], visualIcon(name, "agent"))).join("");
}

function renderTechnicalProducts() {
  const technicalProductList = $("#technical-product-list");
  if (!technicalProductList) return;
  technicalProductList.innerHTML =
    `<div class="table-header four"><span>Product / instance</span><span>Type</span><span>Status</span><span>Use</span></div>` +
    technicalProducts.map(([name, type, status, use]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(type), escapeHtml(status), escapeHtml(use)], visualIcon(name, "product"))).join("");
}

function renderCoreLists() {
  const coreList = $("#core-list");
  const improvementList = $("#improvement-list");
  if (coreList) {
    coreList.innerHTML = coreLists
      .map(([name, detail], index) => visualRow({ title: `${index + 1}. ${name}`, subtitle: "Core operating list", detail, type: "document", tags: ["Core"] }))
      .join("");
  }
  if (improvementList) {
    improvementList.innerHTML = demoImprovementLog
      .map(([name, status, detail]) => visualRow({ title: name, subtitle: status, detail, type: "agent", tags: ["Improvement", status] }))
      .join("");
  }
}

function renderCampaignForm() {
  $('#campaign-form select[name="tender_id"]').innerHTML = state.tenders
    .map((t) => `<option value="${t.id}">${escapeHtml(t.source_ref)} — ${escapeHtml(t.title)}</option>`)
    .join("");
  $('#campaign-form select[name="attachment_id"]').innerHTML =
    `<option value="">No attachment</option>` +
    state.attachments.map((a) => `<option value="${a.id}">${escapeHtml(a.label)}</option>`).join("");

  $("#campaign-contact-picker").innerHTML =
    state.contacts
      .map(
        (contact) => `
        <label class="check-row">
          <input type="checkbox" value="${contact.id}" ${contact.suppressed ? "disabled" : "checked"} />
          <span>
            <strong>${escapeHtml(`${contact.first_name} ${contact.last_name}`.trim())}</strong>
            ${escapeHtml(contact.email)}
            <span>${escapeHtml(contact.company_name)} · ${escapeHtml(contact.role || "No role")}</span>
          </span>
        </label>
      `,
      )
      .join("") || empty().outerHTML;
}

function renderCampaigns() {
  $("#campaign-list").innerHTML =
    state.campaigns
      .map(
        (campaign) => `
          <article class="record">
            <h3>${escapeHtml(campaign.name)}</h3>
            <p>${escapeHtml(campaign.tender_title || "No tender")} · ${campaign.draft_count} draft emails</p>
            <div class="tags">
              ${tag(campaign.status)}
              ${campaign.attachment_filename ? tag(campaign.attachment_filename) : ""}
            </div>
          </article>
        `,
      )
      .join("") || empty().outerHTML;
}

function renderCampaignPrograms() {
  const campaignProgramList = $("#campaign-program-list");
  if (!campaignProgramList) return;
  campaignProgramList.innerHTML =
    `<div class="filter-bar">
      <button class="secondary active" type="button">Active this week</button>
      <button class="secondary" type="button">Tender & RFP</button>
      <button class="secondary" type="button">MCP Law</button>
      <button class="secondary" type="button">Partner sales</button>
    </div>
    <div class="table-header five"><span>Campaign</span><span>Owner</span><span>Status</span><span>Description</span><span>Next action</span></div>` +
    demoCampaignPrograms
    .map(([name, agent, status, detail, nextAction]) => {
      const agentRecord = state.agents.find((item) => item.name === agent) || { name: agent, avatar: initials(agent), email: `${agent.toLowerCase().replace(/[^a-z]+/g, ".")}@agenticscale.ai` };
      return tableRow(
        [`<strong>${escapeHtml(name)}</strong>`, escapeHtml(agent), escapeHtml(status), escapeHtml(detail), escapeHtml(nextAction)],
        avatarMarkup(agentRecord, "visual-icon agent"),
      );
    })
    .join("");
}

function renderMessages() {
  const cards = state.messages.map(
    (message) => `
      <article class="draft">
        <h3>${escapeHtml(message.subject)}</h3>
        <p><strong>To:</strong> ${escapeHtml(`${message.first_name} ${message.last_name}`.trim())} &lt;${escapeHtml(message.email)}&gt; · ${escapeHtml(message.company_name)}</p>
        <div class="tags">
          ${tag(message.status)}
          ${message.attachment_filename ? tag(`Attachment: ${message.attachment_filename}`) : ""}
        </div>
        <div class="draft-body">${escapeHtml(message.body)}</div>
        <div class="draft-actions">
          ${
            message.attachment_filename
              ? `<a class="secondary" href="${staticMode ? "../../data/attachments/" : "/attachments/"}${encodeURIComponent(message.attachment_filename)}">Open attachment</a>`
              : ""
          }
          <button class="secondary" data-copy="${message.id}">Copy draft</button>
          <button class="primary" data-sent="${message.id}" ${message.status === "sent" ? "disabled" : ""}>Mark sent</button>
        </div>
      </article>
    `,
  );
  const messageList = $("#message-list");
  const dashboardDrafts = $("#dashboard-drafts");
  if (messageList) messageList.innerHTML = cards.join("") || empty().outerHTML;
  if (dashboardDrafts) dashboardDrafts.innerHTML = cards.slice(0, 2).join("") || empty().outerHTML;

  $$("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const message = state.messages.find((m) => String(m.id) === String(button.dataset.copy));
      await navigator.clipboard.writeText(`Subject: ${message.subject}\n\n${message.body}`);
      button.textContent = "Copied";
      setTimeout(() => (button.textContent = "Copy draft"), 1200);
    });
  });
  $$("[data-sent]").forEach((button) => {
    button.addEventListener("click", async () => {
      await api(`/api/messages/${button.dataset.sent}/mark-sent`, { method: "POST", body: "{}" });
      await loadAll();
    });
  });
}

function renderSitemap() {
  const sitemapTree = $("#sitemap-tree");
  if (!sitemapTree) return;
  sitemapTree.innerHTML = `
    <div class="map-diagram">
      <div class="map-node main">Management Dashboard</div>
      <div class="map-line"></div>
      <div class="map-grid">
        ${[
          ["Finance", "Targets, billing, cashflow, Xero"],
          ["CRM", "Companies, contacts, meetings, last contact"],
          ["Campaigns", "Tender/RFP, MCP Law, partner sales"],
          ["Projects", "Client work, R&D, sprint dates, billing"],
          ["Documents", "Folders, templates, client docs"],
          ["Technical", "Azure, Twilio, OpenAI, client instances"],
          ["Reports", "Management, finance, campaign, technical"],
          ["Agents", "Owners, workflows, chat, KPIs"],
        ]
          .map(([title, detail]) => `<div class="map-node"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span></div>`)
          .join("")}
      </div>
    </div>
  `;
}

function renderSourceRuns() {
  $("#source-run-list").innerHTML =
    state.sourceRuns
      .map(
        (run) => `
          <article class="record">
            <h3>${escapeHtml(run.source)} · ${escapeHtml(run.status)}</h3>
            <p>${escapeHtml(run.mode || "")}</p>
            <div class="tags">
              ${tag(`${run.records_seen || 0} seen`)}
              ${tag(`${run.records_imported || 0} imported`, "fit")}
              ${run.message ? tag(run.message.slice(0, 80)) : ""}
            </div>
          </article>
        `,
      )
      .join("") || empty().outerHTML;
}

function renderWorkflows() {
  const sent = state.messages.filter((m) => m.status === "sent").length;
  const draftReady = state.messages.filter((m) => m.status === "draft_ready").length;
  const emailAccounts = state.emailAccounts.length || 1;
  const activeWorkflows = state.workflows.filter((workflow) => workflow.active).length;
  const suggested = state.campaigns.filter((c) => c.status === "suggested").length;

  $("#workflow-kpis").innerHTML = [
    ["Email accounts", emailAccounts, "Karl / AgenticScale sender identity"],
    ["Messages sent", sent, "Marked sent or sent via Exchange later"],
    ["Draft-ready", draftReady, "Waiting for approval"],
    ["Active workflows", activeWorkflows, "Automation lanes operating"],
    ["Suggested campaigns", suggested, "Ready to build/send"],
  ]
    .map(
      ([label, value, note]) => `
        <article class="workflow-kpi">
          <strong>${value}</strong>
          <span>${escapeHtml(label)}</span>
          <small>${escapeHtml(note)}</small>
        </article>
      `,
    )
    .join("");

  $("#workflow-canvas").innerHTML = `
    <div class="workflow-lane">
      ${state.workflows
        .map(
          (workflow, index) => `
            <article class="workflow-node ${workflow.active ? "active" : "paused"}">
              <div class="node-top">
                <span>${escapeHtml(workflow.type || "step")}</span>
                ${tag(workflow.stage, workflow.active ? "fit" : "deadline")}
              </div>
              <strong>${escapeHtml(workflow.name)}</strong>
              <p>${escapeHtml(workflow.current)}</p>
              <small>${escapeHtml(workflow.next_action)}</small>
            </article>
            ${index < state.workflows.length - 1 ? '<div class="workflow-connector"></div>' : ""}
          `,
        )
        .join("")}
    </div>
  `;

  $("#workflow-list").innerHTML =
    `<div class="table-header four"><span>Workflow</span><span>Status</span><span>Owner</span><span>Next action</span></div>` +
    state.workflows
      .map(
        (workflow) => tableRow([
          `<strong>${escapeHtml(workflow.name)}</strong><small>${escapeHtml(workflow.current)}</small>`,
          escapeHtml(workflow.stage),
          `<small>${escapeHtml(workflow.cadence)}</small><small>${escapeHtml(workflow.owner)}</small>`,
          escapeHtml(workflow.next_action),
        ], visualIcon(workflow.name, "agent")),
      )
      .join("") || empty().outerHTML;

  $("#email-ops-list").innerHTML = [
    ["Email accounts", emailAccounts, "Connected sender accounts. Exchange OAuth will make this live."],
    ["Suggested campaigns", suggested, "Campaign ideas waiting for review"],
    ["Draft-ready emails", draftReady, "Email copy generated with attachment selected"],
    ["Exchange drafts", 0, "Microsoft Graph connection next"],
    ["Approved sends", sent, "Marked as sent inside MVP"],
  ]
    .map(
      ([label, value, note]) => `
        <article class="ops-card">
          <strong>${value}</strong>
          <span>${escapeHtml(label)}</span>
          <p>${escapeHtml(note)}</p>
        </article>
      `,
    )
    .join("");
}

function renderAgents() {
  const totals = {
    agents: state.agents.length,
    emails: state.agents.reduce((sum, agent) => sum + (Number(agent.emails_sent) || 0), 0),
    replies: state.agents.reduce((sum, agent) => sum + (Number(agent.replies) || 0), 0),
    meetings7: state.agents.reduce((sum, agent) => sum + (Number(agent.meetings_7d) || 0), 0),
    meetingsMtd: state.agents.reduce((sum, agent) => sum + (Number(agent.meetings_mtd) || 0), 0),
  };
  $("#agent-kpis").innerHTML = [
    ["AI agents", totals.agents, "Active and planned agent identities"],
    ["Emails sent", totals.emails, "Across all agent sender identities"],
    ["Replies", totals.replies, "Responses captured by the email monitor"],
    ["Meetings 7d", totals.meetings7, "Meetings booked this week"],
    ["Meetings MTD", totals.meetingsMtd, "Meetings booked this month"],
  ]
    .map(
      ([label, value, note]) => `
        <article class="workflow-kpi">
          <strong>${value}</strong>
          <span>${escapeHtml(label)}</span>
          <small>${escapeHtml(note)}</small>
        </article>
      `,
    )
    .join("");

  $("#agent-list").innerHTML =
    `<div class="table-header six"><span>Agent</span><span>Email</span><span>Status</span><span>Campaign</span><span>Meetings</span><span>Emails</span></div>` +
    state.agents
      .map(
        (agent) => tableRow([
          `<strong>${escapeHtml(agent.name)}</strong><small>${escapeHtml(agent.workflow)}</small>`,
          escapeHtml(agent.email),
          escapeHtml(agent.status),
          escapeHtml(agent.campaign),
          `<small>7d ${agent.meetings_7d}</small><small>MTD ${agent.meetings_mtd}</small><small>YTD ${agent.meetings_ytd}</small>`,
          `<small>Sent ${agent.emails_sent}</small><small>Replies ${agent.replies}</small>`,
        ], avatarMarkup(agent, "visual-icon agent")),
      )
      .join("") || empty().outerHTML;
}

function renderSettings() {
  $("#skill-list").innerHTML =
    state.skills
      .map(
        (skill) => `
          <article class="skill-card">
            <div>
              <h3>${escapeHtml(skill.name)}</h3>
              <p>${escapeHtml(skill.notes)}</p>
            </div>
            <div class="tags">
              ${tag(skill.record_type)}
              ${tag(skill.priority, skill.priority === "P1" ? "fit" : "")}
              ${tag(`Key: ${skill.api_key_required}`)}
              ${tag(skill.status)}
            </div>
            <small>${escapeHtml(skill.slug)} · ${escapeHtml(skill.cadence)}</small>
          </article>
        `,
      )
      .join("") || empty().outerHTML;

  const settingsAgentList = $("#settings-agent-list");
  if (settingsAgentList) {
    settingsAgentList.innerHTML =
      state.agents
        .map((agent) =>
          visualRow({
            title: agent.name,
            subtitle: agent.email,
            meta: agent.status,
            detail: `${agent.workflow}. Active campaign: ${agent.campaign}.${agent.reports_to ? ` Reports to ${agent.reports_to}.` : ""}`,
            icon: avatarMarkup(agent, "visual-icon person"),
            type: "agent",
            tags: [agent.status, `${agent.emails_sent || 0} emails`, `${agent.meetings_7d || 0} meetings 7d`],
          }),
        )
        .join("") || empty().outerHTML;
  }

  $("#email-account-list").innerHTML =
    state.emailAccounts
      .map(
        (account) => `
          <article class="record">
            <h3>${escapeHtml(account.name)}</h3>
            <p>${escapeHtml(account.email)} · ${escapeHtml(account.provider)}</p>
            <div class="tags">
              ${tag(account.status, account.status === "connected" ? "fit" : "deadline")}
              ${tag(`${account.sent_7d} sent 7d`)}
              ${tag(`${account.replies_7d} replies 7d`)}
              ${tag(`Limit ${account.daily_limit}/day`)}
            </div>
          </article>
        `,
      )
      .join("") || empty().outerHTML;

  $("#human-user-list").innerHTML =
    [
      ...state.users.map((user) =>
        user.name === "Karl Redenbach"
          ? { ...user, role: "Real human · Co-founder and CEO", access: "Owner / full platform" }
          : user,
      ),
      ...demoPeople.map(([name, role, area, agent, access, scope], index) => ({ id: 100 + index, name, role, email: `${name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.+|\.+$/g, "")}@agenticscale.ai`, access: `${access}: ${scope}`, status: "planned" })),
    ]
      .map(
        (user) => `
          <div class="contact-row visual-contact-row">
            ${personIcon(user.name)}
            <div><strong>${escapeHtml(user.name)}</strong><br /><small>${escapeHtml(user.role)}</small></div>
            <div>${escapeHtml(user.email)}<br /><small>${escapeHtml(user.access)}</small></div>
            <div>${tag(user.status, user.status === "active" ? "fit" : "deadline")}</div>
            <button class="secondary" disabled>Manage</button>
          </div>
        `,
      )
      .join("") || empty().outerHTML;

  const systemConnectionList = $("#system-connection-list");
  if (systemConnectionList) {
    systemConnectionList.innerHTML = demoConnections
      .map(([name, type, status, detail]) => visualRow({ title: name, subtitle: type, meta: status, detail, type: "company", tags: [type, status] }))
      .join("");
  }

  const computerUseList = $("#computer-use-list");
  if (computerUseList) {
    computerUseList.innerHTML = demoComputerUse
      .map(([name, type, status, detail]) => visualRow({ title: name, subtitle: type, meta: status, detail, type: "agent", tags: ["Computer Use", type] }))
      .join("");
  }

  const listStyleList = $("#list-style-list");
  if (listStyleList) {
    listStyleList.innerHTML = demoListStyles
      .map(([name, status, detail]) => visualRow({ title: name, subtitle: status, meta: "Style option", detail, type: "document", tags: [status] }))
      .join("");
  }

  const logoManagementList = $("#logo-management-list");
  if (logoManagementList) {
    const knownCompanies = new Map();
    state.companies.forEach((company) => knownCompanies.set(company.name, company.domain || companyDomains[company.name] || ""));
    [...demoMeetings, ...demoLastContacts].forEach((row) => {
      const name = row[1] && row[0].includes(" ") ? row[1] : row[0];
      if (!knownCompanies.has(name)) knownCompanies.set(name, companyDomains[name] || "");
    });
    demoProjects.forEach(([name]) => {
      if (!knownCompanies.has(name)) knownCompanies.set(name, companyDomains[name] || "");
    });
    logoManagementList.innerHTML = Array.from(knownCompanies.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, domain]) =>
        visualRow({
          title: name,
          subtitle: domain || "No domain set yet",
          meta: domain ? "Live logo lookup" : "Needs domain",
          detail: domain ? `Logo source: ${logoUrl(domain)}` : "Add the company domain here later so the resolver can pull a logo automatically.",
          icon: companyLogo(name, domain),
          type: "company",
          tags: [domain ? "Resolved" : "Manual review", "Editable later"],
        }),
      )
      .join("");
  }

  const brandDesignList = $("#brand-design-list");
  if (brandDesignList) {
    brandDesignList.innerHTML = demoBrandDesign
      .map(([name, value, detail]) =>
        visualRow({
          title: name,
          subtitle: value,
          meta: "Brand system",
          detail,
          type: name.toLowerCase().includes("orange") || name.toLowerCase().includes("blue") ? "product" : "document",
          tags: ["Poppins", "White UI"],
        }),
      )
      .join("");
  }
}

function renderReporting() {
  const reporting = state.reporting || {};
  $("#reporting-metrics").innerHTML =
    (reporting.metrics || [])
      .map(([label, value]) => `<div class="metric"><strong>${value}</strong><span>${escapeHtml(label)}</span></div>`)
      .join("") || empty().outerHTML;

  $("#campaign-report").innerHTML =
    (reporting.campaign_status || [])
      .map(
        (campaign) => `
          <article class="record">
            <h3>${escapeHtml(campaign.name)}</h3>
            <p>${escapeHtml(campaign.tender_title || "No tender mapped")}</p>
            <div class="tags">
              ${tag(campaign.status)}
              ${tag(`${campaign.draft_count || 0} drafts`, "fit")}
            </div>
          </article>
        `,
      )
      .join("") || empty().outerHTML;

  $("#risk-report").innerHTML =
    (reporting.risks || [])
      .map(
        (risk) => `
          <article class="record">
            <h3>${escapeHtml(risk.title)}</h3>
            <p>${escapeHtml(risk.detail)}</p>
            <div class="tags">${tag(risk.severity, risk.severity === "High" ? "deadline" : "fit")}</div>
          </article>
        `,
      )
      .join("") || empty().outerHTML;

  const reportList = $("#report-list");
  if (reportList) {
    reportList.innerHTML =
      `<div class="table-header four"><span>Report</span><span>Owner</span><span>Schedule</span><span>Contents</span></div>` +
      scheduledReports.map(([name, owner, schedule, detail]) => tableRow([`<strong>${escapeHtml(name)}</strong>`, escapeHtml(owner), escapeHtml(schedule), escapeHtml(detail)], visualIcon(name, "document"))).join("");
  }
}

function wireNavigation() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
  $$("[data-view-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showView(link.dataset.viewLink);
    });
  });
  const quickCampaign = $("#quick-campaign");
  if (quickCampaign) quickCampaign.addEventListener("click", () => showView("campaigns"));
  $$("[data-settings-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-settings-tab]").forEach((tab) => tab.classList.toggle("active", tab === button));
      $$(".settings-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `settings-${button.dataset.settingsTab}`));
    });
  });
  $$("[data-connection-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-connection-tab]").forEach((tab) => tab.classList.toggle("active", tab === button));
      $$(".connection-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `connection-${button.dataset.connectionTab}`));
    });
  });
}

function showView(view) {
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === view));
  $("#page-title").textContent = pageTitles[view] || "Dashboard";
  renderPageOwner(view);
}

function renderPageOwner(view) {
  const ownerCard = $("#page-owner");
  if (!ownerCard) return;
  const owner = pageOwners[view] || pageOwners.default;
  ownerCard.innerHTML = `
    ${avatarMarkup(owner, "owner-avatar")}
    <div>
      <span>AI agent owner</span>
      <strong>${escapeHtml(owner.name)}</strong>
      <a class="owner-chat" href="mailto:${escapeHtml(owner.email)}?subject=${encodeURIComponent(`Chat with ${owner.name}`)}">Chat</a>
      <small>${escapeHtml(owner.role)} · reports to ${escapeHtml(owner.reportsTo || "Karl Redenbach")}</small>
      <small>${escapeHtml(owner.role)} · ${escapeHtml(owner.email)} · ${escapeHtml(owner.phone)}</small>
    </div>
  `;
}

function wireForms() {
  const samKeyInput = $("#sam-form input[name='api_key']");
  const savedSamKey = localStorage.getItem("agenticscaleSamApiKey");
  if (samKeyInput && savedSamKey) samKeyInput.value = savedSamKey;

  $("#quick-seven-day-scan").addEventListener("click", async () => {
    const austenderPayload = {
      days: 7,
      agency: "",
      keyword: "",
    };
    const samPayload = {
      days: 7,
      organization: "",
      query: "",
      api_key: samKeyInput?.value?.trim() || "",
    };

    $("#source-message").textContent = "Running last 7 days: AusTender first, then SAM.gov if an API key is available...";
    try {
      const austender = await api("/api/import/austender", { method: "POST", body: JSON.stringify(austenderPayload) });
      let message = `AusTender complete: ${austender.records_imported} imported from ${austender.records_seen} seen.`;

      if (samPayload.api_key) {
        localStorage.setItem("agenticscaleSamApiKey", samPayload.api_key);
        const sam = await api("/api/import/sam", { method: "POST", body: JSON.stringify(samPayload) });
        message += ` SAM.gov complete: ${sam.records_imported} imported from ${sam.records_seen} seen.`;
      } else {
        message += " SAM.gov skipped until you paste your SAM.gov API key.";
      }

      $("#source-message").textContent = message;
      await loadAll();
      showView("tenders");
    } catch (error) {
      $("#source-message").textContent = error.message;
    }
  });

  $("#austender-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const result = await api("/api/import/austender", { method: "POST", body: JSON.stringify(payload) });
      $("#source-message").textContent = `AusTender scan complete: ${result.records_imported} imported from ${result.records_seen} seen.`;
      await loadAll();
      showView("tenders");
    } catch (error) {
      $("#source-message").textContent = error.message;
    }
  });

  $("#sam-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      if (payload.api_key) localStorage.setItem("agenticscaleSamApiKey", payload.api_key);
      const result = await api("/api/import/sam", { method: "POST", body: JSON.stringify(payload) });
      $("#source-message").textContent = `SAM.gov scan complete: ${result.records_imported} imported from ${result.records_seen} seen.`;
      await loadAll();
      showView("tenders");
    } catch (error) {
      $("#source-message").textContent = error.message;
    }
  });

  $("#contact-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      await api("/api/contacts", { method: "POST", body: JSON.stringify(payload) });
      $("#contact-message").textContent = "Contact added.";
      event.currentTarget.reset();
      await loadAll();
    } catch (error) {
      $("#contact-message").textContent = error.message;
    }
  });

  $("#campaign-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.contact_ids = $$("#campaign-contact-picker input:checked").map((input) => input.value);
    try {
      const result = await api("/api/campaigns", { method: "POST", body: JSON.stringify(payload) });
      $("#campaign-message").textContent = `Campaign created. ${result.drafts_created} draft emails generated.`;
      await loadAll();
      showView("outbound");
    } catch (error) {
      $("#campaign-message").textContent = error.message;
    }
  });
}

wireNavigation();
wireForms();
loadAll().catch((error) => {
  document.body.innerHTML = `<main class="surface"><h1>App failed to load</h1><p>${escapeHtml(error.message)}</p></main>`;
});
