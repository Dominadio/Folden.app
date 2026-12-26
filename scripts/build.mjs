import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_CONFIG } from "../src/config.mjs";
import { EN_DATA } from "../src/data/en.mjs";
import { PL_DATA } from "../src/data/pl.mjs";
import { renderPage } from "../src/template.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function writeFileEnsure(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log(`Built ${relPath} (${Buffer.byteLength(content, "utf8")} bytes)`);
}

// 1. Static EN & PL landing pages
writeFileEnsure("index.html", renderPage(EN_DATA));
writeFileEnsure("pl/index.html", renderPage(PL_DATA));

// 2. robots.txt
const base = SITE_CONFIG.siteBaseUrl;
writeFileEnsure(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
);

// 3. sitemap.xml with mutual xhtml:link hreflang
const today = new Date().toISOString().slice(0, 10);
writeFileEnsure(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/" />
    <xhtml:link rel="alternate" hreflang="pl" href="${base}/pl/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/" />
  </url>
  <url>
    <loc>${base}/pl/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="pl" href="${base}/pl/" />
    <xhtml:link rel="alternate" hreflang="en" href="${base}/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/" />
  </url>
</urlset>
`
);

// 4. site.webmanifest
writeFileEnsure(
  "site.webmanifest",
  JSON.stringify(
    {
      name: "Folden - Desktop Organizer for Windows",
      short_name: "Folden",
      description: "Lightweight, local-first desktop organizer for Windows 10 and 11.",
      start_url: "./",
      display: "standalone",
      background_color: "#f7f6f3",
      theme_color: "#f7f6f3",
      icons: [
        { src: "assets/logo.png", sizes: "256x256", type: "image/png" },
        { src: "assets/logo-favicon.svg", sizes: "any", type: "image/svg+xml" }
      ]
    },
    null,
    2
  ) + "\n"
);
