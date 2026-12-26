import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

let failures = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failures++;
  } else {
    console.log("PASS:", msg);
  }
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

// 1. Required files exist and non-empty
const required = [
  "index.html",
  "pl/index.html",
  "robots.txt",
  "sitemap.xml",
  "site.webmanifest",
  "favicon.ico",
  "assets/logo.svg",
  "assets/logo-favicon.svg",
  "assets/logo.png",
  "assets/fonts/plus-jakarta-sans-latin.woff2",
  "assets/fonts/plus-jakarta-sans-latin-ext.woff2",
  "assets/fonts/OFL-NOTICE.txt",
  "assets/screenshots/09-idle-performance-en.png",
  "assets/screenshots/09b-idle-background-en.png",
  "assets/screenshots/og-preview-en.png",
  "assets/screenshots/og-preview-pl.png"
];
for (const f of required) {
  const full = path.join(ROOT, f);
  assert(fs.existsSync(full) && fs.statSync(full).size > 0, `exists & non-empty: ${f}`);
}

const enHtml = read("index.html");
const plHtml = read("pl/index.html");
const css = read("styles.css");
const js = read("app.js");
const readmeEn = read("README.md");
const readmePl = read("README.pl.md");
const faqEn = read("FAQ.md");
const faqPl = read("FAQ.pl.md");

// 2. Bilingual canonical / hreflang checks
assert(enHtml.includes('<html lang="en">'), "index.html lang=en");
assert(enHtml.includes('<link rel="canonical" href="https://dominadio.github.io/Folden.app/" />'), "index.html self-canonical");
assert(enHtml.includes('hreflang="pl" href="https://dominadio.github.io/Folden.app/pl/"'), "index.html hreflang=pl");
assert(enHtml.includes('og-preview-en.png'), "index.html uses og-preview-en.png");

assert(plHtml.includes('<html lang="pl">'), "pl/index.html lang=pl");
assert(plHtml.includes('<link rel="canonical" href="https://dominadio.github.io/Folden.app/pl/" />'), "pl/index.html self-canonical");
assert(plHtml.includes('hreflang="en" href="https://dominadio.github.io/Folden.app/"'), "pl/index.html hreflang=en");
assert(plHtml.includes('og-preview-pl.png'), "pl/index.html uses og-preview-pl.png");

// 3. SEO content & static rendering checks
assert(/organizer/i.test(enHtml.replace(/<script[\s\S]*?<\/script>/g, "")), "EN visible HTML contains 'organizer'");
assert(/organizer/i.test(plHtml.replace(/<script[\s\S]*?<\/script>/g, "")), "PL visible HTML contains 'organizer'");
assert(enHtml.includes('id="freePriceMain">$0<') && enHtml.includes('id="proPriceMain">$6.99<') && enHtml.includes('$11.99'), "EN static prices visible in HTML");
assert(plHtml.includes('id="freePriceMain">0 zł<') && plHtml.includes('id="proPriceMain">27,99 zł<') && plHtml.includes('45,49 zł'), "PL static prices visible in HTML");
assert(!enHtml.includes('class="tier-price-box hidden"') && !enHtml.includes('class="tier-price-box tier-price-box-free hidden"'), "EN price boxes are not hidden");
assert(!plHtml.includes('class="tier-price-box hidden"'), "PL price boxes are not hidden");

assert((enHtml.match(/class="faq-item/g) || []).length === 12, "EN raw HTML has all 12 FAQ items");
assert((plHtml.match(/class="faq-item/g) || []).length === 12, "PL raw HTML has all 12 FAQ items");
assert((enHtml.match(/class="compare-row"/g) || []).length === 22, "EN raw HTML has all 22 compare rows");
assert((plHtml.match(/class="compare-row"/g) || []).length === 22, "PL raw HTML has all 22 compare rows");

// 4. JSON-LD validation + FAQPage 1:1 sync
for (const [label, html] of [["EN", enHtml], ["PL", plHtml]]) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(blocks.length >= 4, `${label} has SoftwareApplication + FAQPage + 2 VideoObject JSON-LD blocks`);
  let hasSoft = false, hasFaq = false, faqCount = 0;
  for (const m of blocks) {
    const obj = JSON.parse(m[1]);
    if (obj["@type"] === "SoftwareApplication") {
      hasSoft = true;
      assert(Array.isArray(obj.offers) && obj.offers.length === 3, `${label} SoftwareApplication has 3 offers (Free + 1PC + 3PC)`);
    }
    if (obj["@type"] === "FAQPage") {
      hasFaq = true;
      faqCount = (obj.mainEntity || []).length;
      for (const q of obj.mainEntity || []) {
        const rawQ = q.name.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        assert(html.includes(q.name) || html.includes(rawQ), `${label} FAQPage question in DOM: ${q.name.slice(0, 32)}...`);
      }
    }
  }
  assert(hasSoft && hasFaq && faqCount === 12, `${label} JSON-LD valid with 12 FAQPage entries`);
}

// 5. Forbidden tokens & hygiene
const allBundle = [enHtml, plHtml, css, js].join("\n");
for (const bad of ["stardock", "fences", "winget", "wallpaper engine", "0.1 MB/s", "0,1 MB/s", "28.7 MB", "28,7 MB", "28.5 MB", "28,5 MB", "27.1 MB", "27,1 MB", "0.2%", "0,2%", "09-idle-performance-en.webp", "09b-idle-background-en.webp", "spot-surface", "3.8.5-r10"]) {
  assert(!new RegExp(bad, "i").test(allBundle), `zero occurrences of '${bad}' in HTML/CSS/JS`);
}
assert(!/href="\s*"/i.test(enHtml) && !/href="\s*"/i.test(plHtml), "zero empty href=\"\" in EN & PL HTML");
assert(js.includes('thumbImg.loading = "lazy"'), "all preset thumbnails set loading=lazy");
assert(!/loading\s*=\s*i\s*<\s*8/.test(js), "no eager preset thumbnail preload");
assert(js.includes('window.addEventListener("keydown"') && js.includes('}, true);'), "capture-phase Escape handler present");

// 6. Em-dash (U+2014) zero-tolerance check across all text source & output files
const emDashFiles = [
  "index.html",
  "pl/index.html",
  "styles.css",
  "app.js",
  "site.webmanifest",
  "README.md",
  "README.pl.md",
  "FAQ.md",
  "FAQ.pl.md",
  "src/config.mjs",
  "src/template.mjs",
  "src/data/en.mjs",
  "src/data/pl.mjs",
  "scripts/build.mjs",
  "scripts/og-card.html"
];
for (const rel of emDashFiles) {
  assert(!read(rel).includes("\u2014"), `zero U+2014 em-dashes in ${rel}`);
}

// 7. README emoji check on headings
const headingEmojiRe = /^#+\s.*[\u{2600}-\u{27BF}\u{1F300}-\u{1FAFF}]/mu;
assert(!headingEmojiRe.test(readmeEn), "README.md headings free of emoji");
assert(!headingEmojiRe.test(readmePl), "README.pl.md headings free of emoji");
assert(!/stardock|fences|winget|wallpaper engine|28\.7|28,7|28\.5|28,5|27\.1|27,1|0\.2%|0,2%|09-idle-performance-en\.webp|09b-idle-background-en\.webp/i.test(readmeEn + readmePl), "README files free of competitor names / winget / stale metrics");
assert(!/stardock|(?<!no)fences|winget|wallpaper engine/i.test(faqEn + faqPl), "FAQ files free of competitor names / winget / wallpaper engine");

// 8. Font license compliance (SIL OFL 1.1) & orphan cleanup checks
const oflNotice = read("assets/fonts/OFL-NOTICE.txt");
assert(oflNotice.includes("SIL OPEN FONT LICENSE Version 1.1"), "assets/fonts/OFL-NOTICE.txt contains full SIL OFL 1.1 text");
assert(!oflNotice.includes("\u2014"), "zero U+2014 em-dashes in assets/fonts/OFL-NOTICE.txt");
assert(!fs.existsSync(path.join(ROOT, "assets/screenshots/01-hero-mobile.webp")), "orphaned assets/screenshots/01-hero-mobile.webp removed");

if (failures > 0) {
  console.error(`\nVerification FAILED with ${failures} issue(s).`);
  process.exit(1);
}
console.log("\nAll verification checks PASSED.");
