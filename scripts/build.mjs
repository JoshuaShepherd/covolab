import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const designRoot = path.join(root, "design-exports");
const publicDir = path.join(root, "public");
const staticDir = path.join(root, "static");

const PAGES = [
  ["index.html", "covolab_marketing_landing/code.html"],
  ["landing-aventine.html", "covolab_marketing_landing_aventine/code.html"],
  ["co-vocational.html", "home_page/code.html"],
  ["how-it-works.html", "how_it_works_covolab/code.html"],
  ["learning-path.html", "learning_path_covolab/code.html"],
  ["module-1-foundations.html", "module_1_overview_foundations/code.html"],
  ["lesson.html", "lesson_experience/code.html"],
  ["faq.html", "faq_covolab/code.html"],
  ["tools.html", "educational_tools/code.html"],
  ["rhythm-planner.html", "rhythm_planner_tool/code.html"],
  ["ai-hub.html", "ai_hub/code.html"],
  ["team-map.html", "team_map_apest_lens/code.html"],
  ["resources.html", "resources_covolab/code.html"],
  ["library.html", "resources_library/code.html"],
  ["community.html", "community_hub/code.html"],
  ["dashboard.html", "dashboard_covolab/code.html"],
  ["account-settings.html", "account_settings_covolab/code.html"],
  ["access.html", "access_gate/code.html"],
  ["assessment.html", "assessment_wizard/code.html"],
];

const CHROME = `
<link rel="stylesheet" href="/assets/global-nav.css"/>
<script src="/assets/global-nav.js" defer></script>
`.trim();

function injectChrome(html) {
  if (html.includes("global-nav.js")) return html;
  const injected = html.replace(/<\/body>/i, `${CHROME}\n</body>`);
  if (injected === html) {
    throw new Error("Could not find </body> to inject site chrome");
  }
  return injected;
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const from = path.join(src, name);
    const to = path.join(dest, name);
    const st = fs.statSync(from);
    if (st.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

fs.rmSync(publicDir, { recursive: true, force: true });
fs.mkdirSync(publicDir, { recursive: true });
copyDir(staticDir, publicDir);

for (const [outName, relSrc] of PAGES) {
  const srcPath = path.join(designRoot, relSrc);
  const raw = fs.readFileSync(srcPath, "utf8");
  fs.writeFileSync(path.join(publicDir, outName), injectChrome(raw), "utf8");
}

console.log(`Built ${PAGES.length} pages into public/`);
