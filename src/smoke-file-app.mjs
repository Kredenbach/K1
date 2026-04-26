const { chromium } = await import("file:///C:/Users/karlr/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs");
const fileUrl = "file:///C:/Users/karlr/Documents/Codex/2026-04-26/need-to-build-a-sales-and/app/static/index.html";
const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
await page.goto(fileUrl);
await page.waitForSelector("#metrics .metric", { timeout: 5000 });
const title = await page.locator("#page-title").textContent();
const metrics = await page.locator("#metrics .metric").count();
await page.click("[data-view='campaigns']");
await page.click("#campaign-form button[type='submit']");
await page.waitForSelector(".draft", { timeout: 5000 });
const drafts = await page.locator(".draft").count();
await browser.close();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(JSON.stringify({ title, metrics, drafts }, null, 2));
