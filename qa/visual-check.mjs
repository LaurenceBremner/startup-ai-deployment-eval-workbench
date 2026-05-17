import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = await import(process.env.PLAYWRIGHT_IMPORT_PATH || "playwright-core");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chromePath = process.env.PLAYWRIGHT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const target = process.env.QA_URL || "http://127.0.0.1:4173/startup-ai-deployment-eval-workbench/";
const repoUrl = "https://github.com/LaurenceBremner/startup-ai-deployment-eval-workbench";

const shots = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "desktop-1366", width: 1366, height: 768 },
  { name: "mobile", width: 390, height: 900 },
];

fs.mkdirSync(path.join(root, "qa"), { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: fs.existsSync(chromePath) ? chromePath : undefined,
});

const results = [];
for (const shot of shots) {
  const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
  await page.goto(target, { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: /Startup deployment eval workbench/i }).waitFor({ timeout: 15000 });
  const pageText = await page.locator("body").innerText();
  const screenshot = path.join(root, "qa", `${shot.name}.png`);
  await page.screenshot({ path: screenshot, fullPage: true });
  const layout = await page.evaluate(() => {
    const viewportWidth = document.documentElement.clientWidth;
    const elements = [...document.querySelectorAll("body *")];
    const overflowFailures = elements
      .map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          text: (el.textContent || "").trim().slice(0, 80),
          width: rect.width,
          height: rect.height,
          overflowX: rect.left < -1 || rect.right > viewportWidth + 1,
        };
      })
      .filter((item) => item.width > 0 && item.height > 0 && item.overflowX);
    return { overflowFailures };
  });
  const hrefs = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((anchor) => anchor.getAttribute("href") || ""));
  results.push({ viewport: shot, screenshot, pageText, layout, hrefs });
  await page.close();
}

await browser.close();

const failures = results.flatMap((result) => {
  const text = result.pageText.toLowerCase();
  const issues = [];
  if (!text.includes("usage-reporting escalation") || !text.includes("not paying until this is resolved")) issues.push(`${result.viewport.name}: concrete scenario missing`);
  if (!text.includes("synthetic support-agent eval") || !text.includes("synthetic")) issues.push(`${result.viewport.name}: synthetic framing missing`);
  if (!text.includes("composite score") || !text.includes("review gate")) issues.push(`${result.viewport.name}: score and gate missing`);
  if (!text.includes("expected action") || !text.includes("route to account owner and finance")) issues.push(`${result.viewport.name}: expected action missing`);
  if (!text.includes("baseline output") || !text.includes("revised output") || !text.includes("do not launch broadly")) issues.push(`${result.viewport.name}: eval result missing`);
  if (!text.includes("methodology") || !text.includes("updated 2026-06-07")) issues.push(`${result.viewport.name}: methodology or updated date missing`);
  if (result.layout.overflowFailures.length > 0) issues.push(`${result.viewport.name}: ${result.layout.overflowFailures.length} horizontal overflow candidates`);
  if (result.hrefs.filter((href) => href === repoUrl).length !== 1) issues.push(`${result.viewport.name}: expected exactly one repository link`);
  return issues;
});

const markdown = [
  "# Visual QA",
  "",
  `Target: ${target}`,
  "",
  "## Viewports Tested",
  ...results.map((result) => `- ${result.viewport.name}: ${result.viewport.width}x${result.viewport.height}`),
  "",
  "## Screenshots",
  ...results.map((result) => `- ${result.viewport.name}: ${path.relative(root, result.screenshot)}`),
  "",
  "## Checks",
  ...results.map((result) => `- ${result.viewport.name}: ${result.layout.overflowFailures.length === 0 ? "no horizontal overflow" : `${result.layout.overflowFailures.length} overflow candidates`}`),
  "",
].join("\n");

fs.writeFileSync(path.join(root, "visual-qa.md"), markdown);
console.log(markdown);

if (failures.length > 0) {
  console.error(["", "QA failures:", ...failures.map((item) => `- ${item}`)].join("\n"));
  process.exit(1);
}
