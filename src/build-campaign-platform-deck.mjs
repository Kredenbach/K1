import fs from "node:fs/promises";
import { Canvas } from "file:///C:/Users/karlr/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/node_modules/skia-canvas/lib/index.js";

const {
  Presentation,
  PresentationFile,
  drawSlideToCtx,
  column,
  row,
  grid,
  panel,
  text,
  rule,
  fill,
  hug,
  fixed,
  wrap,
  fr,
  auto,
} = await import("@oai/artifact-tool");

const OUT = "C:/Users/karlr/Documents/Codex/2026-04-26/need-to-build-a-sales-and/output";
const PREVIEWS = `${OUT}/previews`;
await fs.mkdir(PREVIEWS, { recursive: true });

const W = 1920;
const H = 1080;
const C = {
  ink: "#101827",
  navy: "#132A3A",
  deep: "#0B1220",
  paper: "#F7F4EE",
  mist: "#E6EEF0",
  slate: "#52606D",
  teal: "#1F9D8A",
  sky: "#5A9FD6",
  amber: "#F2B84B",
  coral: "#E16B5F",
  white: "#FFFFFF",
  line: "#C9D2D8",
};

const titleStyle = { fontSize: 58, bold: true, color: C.ink, fontFace: "Aptos Display" };
const subtitleStyle = { fontSize: 27, color: C.slate, fontFace: "Aptos" };
const bodyStyle = { fontSize: 25, color: C.ink, fontFace: "Aptos" };
const smallStyle = { fontSize: 18, color: C.slate, fontFace: "Aptos" };

const deck = Presentation.create({ slideSize: { width: W, height: H } });

function addSlide(bg = C.paper) {
  const slide = deck.slides.add();
  return {
    slide,
    root(children, opts = {}) {
      slide.compose(
        panel(
          { name: "slide-bg", width: fill, height: fill, fill: bg, padding: opts.padding ?? { x: 92, y: 70 } },
          children,
        ),
        { frame: { left: 0, top: 0, width: W, height: H }, baseUnit: 8 },
      );
    },
  };
}

function sectionLabel(label, color = C.teal) {
  return row({ name: `label-${label}`, width: hug, height: hug, gap: 12, align: "center" }, [
    panel({ width: fixed(12), height: fixed(12), fill: color, borderRadius: "rounded-full" }),
    text(label.toUpperCase(), { width: hug, height: hug, style: { fontSize: 15, bold: true, color, fontFace: "Aptos" } }),
  ]);
}

function slideTitle(title, subtitle, label, accent = C.teal) {
  return column({ name: "title-stack", width: fill, height: hug, gap: 16 }, [
    sectionLabel(label, accent),
    text(title, { name: "slide-title", width: wrap(1460), height: fixed(150), style: titleStyle }),
    subtitle
      ? text(subtitle, { name: "slide-subtitle", width: wrap(1260), height: hug, style: subtitleStyle })
      : text("", { width: fixed(1), height: fixed(1), style: { fontSize: 1, color: C.paper } }),
  ]);
}

function chip(label, color = C.teal) {
  return panel(
    { name: `chip-${label}`, width: hug, height: hug, fill: `${color}22`, stroke: color, borderRadius: "rounded-full", padding: { x: 18, y: 9 } },
    text(label, { width: hug, height: hug, style: { fontSize: 18, bold: true, color, fontFace: "Aptos" } }),
  );
}

function step(num, title, copy, color) {
  return row({ name: `step-${num}`, width: fill, height: hug, gap: 18, align: "start" }, [
    panel(
      { width: fixed(50), height: fixed(50), fill: color, borderRadius: "rounded-full" },
      text(String(num), { width: fill, height: fill, style: { fontSize: 22, bold: true, color: C.white, horizontalAlign: "center", verticalAlign: "middle" } }),
    ),
    column({ width: fill, height: hug, gap: 4 }, [
      text(title, { width: fill, height: hug, style: { fontSize: 25, bold: true, color: C.ink, fontFace: "Aptos" } }),
      text(copy, { width: fill, height: hug, style: { fontSize: 20, color: C.slate, fontFace: "Aptos" } }),
    ]),
  ]);
}

function simpleCard(title, copy, color) {
  return panel(
    { width: fill, height: hug, fill: C.white, stroke: C.line, borderRadius: "rounded-md", padding: { x: 24, y: 22 } },
    column({ width: fill, height: hug, gap: 10 }, [
      rule({ width: fixed(54), stroke: color, weight: 5 }),
      text(title, { width: fill, height: hug, style: { fontSize: 25, bold: true, color: C.ink, fontFace: "Aptos" } }),
      text(copy, { width: fill, height: hug, style: { fontSize: 18, color: C.slate, fontFace: "Aptos" } }),
    ]),
  );
}

// 1. Cover
{
  const { root } = addSlide(C.deep);
  root(
    column({ width: fill, height: fill, gap: 28, justify: "center" }, [
      text("AgenticScale", { width: fill, height: hug, style: { fontSize: 34, bold: true, color: C.amber, fontFace: "Aptos Display" } }),
      text("Campaign Manager", { width: wrap(1180), height: hug, style: { fontSize: 102, bold: true, color: C.white, fontFace: "Aptos Display" } }),
      text("A 24/7 tender-led outbound system for finding partners, drafting bespoke outreach, and booking meetings.", {
        width: wrap(1160),
        height: hug,
        style: { fontSize: 32, color: "#BFD6DE", fontFace: "Aptos" },
      }),
      row({ width: hug, height: hug, gap: 14 }, [
        chip("SAM.gov", C.sky),
        chip("AusTender", C.teal),
        chip("Exchange / Office 365", C.amber),
        chip("Human-reviewed automation", C.coral),
      ]),
    ]),
    { padding: { x: 112, y: 88 } },
  );
}

// 2. Product thesis
{
  const { root } = addSlide();
  root(
    column({ width: fill, height: fill, gap: 46 }, [
      slideTitle("The product turns tenders into partner meetings", "Not a generic CRM: a procurement-aware campaign engine built around live opportunities, relevant companies, and controlled outbound.", "product thesis"),
      row({ width: fill, height: hug, gap: 26 }, [
        simpleCard("Sense the market", "Continuously watch defence and government procurement feeds for tenders that match AgenticScale capabilities.", C.sky),
        simpleCard("Find the right partners", "Identify primes, incumbents, suppliers, integrators, and decision-makers connected to the opportunity.", C.teal),
        simpleCard("Convert to meetings", "Generate bespoke emails, attach approved collateral, track replies, and move positive responses into calendar workflow.", C.amber),
      ]),
    ]),
  );
}

// 3. System architecture
{
  const { root } = addSlide("#F5F7F7");
  root(
    column({ width: fill, height: fill, gap: 34 }, [
      slideTitle("Architecture for always-on tender-led outreach", "Each layer is auditable: source, decision, message, attachment, reply, and meeting outcome.", "system design", C.sky),
      row({ width: fill, height: hug, gap: 18 }, [
        simpleCard("Sources", "SAM.gov\nAusTender\nPublic websites\nAgenticScale docs", C.sky),
        simpleCard("24/7 agents", "Tender ingestion\nCompany discovery\nContact research\nDocument extraction", C.teal),
        simpleCard("Databases", "Tenders\nCompanies\nContacts\nCampaigns\nMessages + audit", C.amber),
        simpleCard("Execution", "Dashboard\nReview queue\nExchange drafts/sends\nMeeting workflow", C.coral),
      ]),
    ]),
  );
}

// 4. Data foundation
{
  const { root } = addSlide();
  root(
    column({ width: fill, height: fill, gap: 34 }, [
      slideTitle("The database prevents messy outreach", "The contact and company database is the control surface: no duplicate outreach, clear suppression, and reusable intelligence.", "data model", C.teal),
      grid({ width: fill, height: hug, columns: [fr(1), fr(1)], rows: [auto, auto], columnGap: 24, rowGap: 20 }, [
        simpleCard("Tender database", "Source, agency, deadline, documents, classifications, value, fit score, status, and campaign linkage.", C.sky),
        simpleCard("Company database", "Primes, incumbents, suppliers, integrators, relevance reasons, source evidence, and relationship history.", C.teal),
        simpleCard("Contact database", "Role, email, source, confidence, last contacted, reply status, opt-out, and suppression flags.", C.amber),
        simpleCard("Campaign database", "Targets, sender, sequence, attachment, review state, message log, replies, meetings, and audit events.", C.coral),
      ]),
    ]),
  );
}

// 5. Workflow
{
  const { root } = addSlide("#F8F2E7");
  root(
    column({ width: fill, height: fill, gap: 34 }, [
      slideTitle("From tender signal to booked meeting", "The early version should create drafts for review. Once trust is earned, the same workflow can run with tighter automation.", "campaign flow", C.amber),
      grid({ width: fill, height: fill, columns: [fr(1), fr(1)], rows: [fr(1)], columnGap: 50 }, [
        column({ width: fill, height: fill, gap: 24 }, [
          step(1, "New tender opens", "SAM.gov or AusTender record is normalized and scored.", C.sky),
          step(2, "Partner list is built", "System finds companies likely to tender, supply, integrate, or partner.", C.teal),
          step(3, "Contacts are selected", "Contact history and suppression checks avoid duplicate outreach.", C.amber),
        ]),
        column({ width: fill, height: fill, gap: 24 }, [
          step(4, "Bespoke email is drafted", "Message references the tender, partner fit, and AgenticScale angle.", C.coral),
          step(5, "Attachment is selected", "Approved capability or teaming document is attached.", C.sky),
          step(6, "Meeting workflow starts", "Replies are classified, follow-ups drafted, and calendar options prepared.", C.teal),
        ]),
      ]),
    ]),
  );
}

// 6. MVP app
{
  const { root } = addSlide("#EEF4F2");
  root(
    column({ width: fill, height: fill, gap: 34 }, [
      slideTitle("First app slice: enough to operate, learn, and share", "Build a usable product shell immediately, then wire in deeper automation behind the same screens.", "mvp scope", C.teal),
      grid({ width: fill, height: hug, columns: [fr(1), fr(1), fr(1)], rows: [auto, auto], columnGap: 22, rowGap: 20 }, [
        simpleCard("Dashboard", "Tenders watched, active campaigns, contacts due, replies, meetings.", C.sky),
        simpleCard("Tender pipeline", "Open opportunities, fit score, documents, company matches.", C.teal),
        simpleCard("Company + contact CRM", "Duplicate prevention, suppression, history, confidence.", C.amber),
        simpleCard("Campaign builder", "Tender, audience, sender, attachment, sequence, schedule.", C.coral),
        simpleCard("Review queue", "Draft emails before Exchange send; approve, edit, or hold.", C.sky),
        simpleCard("Outcome tracking", "Replies, meetings booked, qualified opportunities, next actions.", C.teal),
      ]),
    ]),
  );
}

// 7. Roadmap
{
  const { root } = addSlide(C.ink);
  root(
    column({ width: fill, height: fill, gap: 42 }, [
      column({ width: fill, height: hug, gap: 16 }, [
        sectionLabel("build path", C.amber),
        text("A practical route to 24/7 campaigns", { width: wrap(1300), height: hug, style: { fontSize: 66, bold: true, color: C.white, fontFace: "Aptos Display" } }),
        text("Start with review-first execution; graduate toward agent-led sending after safety, deliverability, and audit controls are proven.", {
          width: wrap(1260),
          height: hug,
          style: { fontSize: 27, color: "#C9D6DD", fontFace: "Aptos" },
        }),
      ]),
      grid({ width: fill, height: hug, columns: [fr(1), fr(1), fr(1)], rows: [auto, auto], columnGap: 20, rowGap: 20 }, [
        simpleCard("1. Local MVP", "Dashboard, database, campaign builder, draft queue.", C.sky),
        simpleCard("2. Tender automation", "Scheduled SAM.gov and AusTender polling with fit scoring.", C.teal),
        simpleCard("3. Contact intelligence", "Company/contact discovery with evidence and suppression.", C.amber),
        simpleCard("4. Exchange execution", "Drafts, approved sends, attachments, replies, bounces.", C.coral),
        simpleCard("5. Follow-up agent", "Reply classification, follow-up drafts, calendar workflow.", C.sky),
        simpleCard("6. Operations", "Workers, monitoring, retries, roles, audit, deployment.", C.teal),
      ]),
    ]),
    { padding: { x: 92, y: 70 } },
  );
}

const pptxPath = `${OUT}/agenticscale-campaign-manager.pptx`;
const pptxBlob = await PresentationFile.exportPptx(deck);
await pptxBlob.save(pptxPath);

const bytes = await fs.readFile(pptxPath);
const imported = await PresentationFile.importPptx(bytes);

for (let i = 0; i < imported.slides.items.length; i++) {
  const canvas = new Canvas(W, H);
  const ctx = canvas.getContext("2d");
  await drawSlideToCtx(imported.slides.items[i], imported, ctx);
  await canvas.toFile(`${PREVIEWS}/slide-${String(i + 1).padStart(2, "0")}.png`);
}

console.log(JSON.stringify({ pptxPath, previews: imported.slides.items.length }, null, 2));
