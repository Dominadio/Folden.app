import { SITE_CONFIG, PRESETS, SLIDES, COMPARE_CATEGORIES } from "./config.mjs";

const INLINE_LOGO_SVG = `<svg class="brand-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="22" height="22" aria-hidden="true"><path d="M 13.5 7 H 50.5 A 6.5 6.5 0 0 1 57 13.5 V 18.5 A 1.5 1.5 0 0 1 55.5 20 H 8.5 A 1.5 1.5 0 0 1 7 18.5 V 13.5 A 6.5 6.5 0 0 1 13.5 7 Z" fill="currentColor"/><path d="M 8.5 23 H 55.5 A 1.5 1.5 0 0 1 57 24.5 V 50.5 A 6.5 6.5 0 0 1 50.5 57 H 13.5 A 6.5 6.5 0 0 1 7 50.5 V 24.5 A 1.5 1.5 0 0 1 8.5 23 Z" fill="currentColor"/></svg>`;

const WIN_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 4.5 11.2 3.3v8H3v-6.8Zm9.2-1.3L21 2v9.3h-8.8V3.2ZM3 12.7h8.2v8L3 19.5v-6.8Zm9.2 0H21V22l-8.8-1.2v-8.1Z"/></svg>`;
const ZOOM_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;
const PLAY_TRI_SVG = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJson(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function renderTokenText(str, { ver = SITE_CONFIG.version, sizeKind = "", sizeText = "" } = {}) {
  const cleanVer = String(ver || "").replace(/^v/i, "");
  return esc(str)
    .replace(/\{ver\}/g, `<span data-ver-slot="prefixed">v${esc(cleanVer)}</span>`)
    .replace(/\{size\}/g, `<span data-size-slot="${esc(sizeKind)}">${esc(sizeText)}</span>`);
}

function renderCompareCell(cell, isPl, isProCol, ariaYes, ariaNo) {
  const txt = isPl ? cell.textPl : cell.textEn;
  if (cell.kind === "yes") {
    const label = txt ? esc(txt) : `<span class="cmp-mark cmp-yes" aria-label="${esc(ariaYes)}">✓</span>`;
    return `<td class="${isProCol ? "col-pro" : ""}">${txt ? `<span class="cmp-text-ok">${label}</span>` : label}</td>`;
  }
  if (cell.kind === "no") {
    return `<td class="${isProCol ? "col-pro" : ""}"><span class="cmp-mark cmp-no" aria-label="${esc(ariaNo)}">-</span></td>`;
  }
  if (cell.kind === "partial") {
    return `<td class="${isProCol ? "col-pro" : ""}"><span class="cmp-pill">${esc(txt)}</span></td>`;
  }
  return `<td class="${isProCol ? "col-pro" : ""}"><span class="cmp-pill is-pro">${esc(txt)}</span></td>`;
}

function renderCompareRows(isPl, ariaYes, ariaNo) {
  return COMPARE_CATEGORIES.map((cat) => {
    const catTitle = isPl ? cat.titlePl : cat.titleEn;
    const rowsHtml = cat.rows.map((r) => {
      const name = isPl ? r.namePl : r.nameEn;
      const desc = isPl ? r.descPl : r.descEn;
      return `<tr class="compare-row" data-diff="${r.diff ? "1" : "0"}">
        <td>
          <div class="compare-feat-name">${esc(name)}</div>
          <div class="compare-feat-desc">${esc(desc)}</div>
        </td>
        ${renderCompareCell(r.free, isPl, false, ariaYes, ariaNo)}
        ${renderCompareCell(r.pro, isPl, true, ariaYes, ariaNo)}
      </tr>`;
    }).join("\n");
    return `<tr class="compare-cat-row" data-cat-group="1"><td colspan="3">${esc(catTitle)}</td></tr>\n${rowsHtml}`;
  }).join("\n");
}

function renderFaqStatic(faq) {
  let out = "";
  faq.tabs.forEach((tab, tIdx) => {
    const items = faq.groups[tab.id] || [];
    const hiddenCls = tIdx === 0 ? "" : " is-group-hidden";
    items.forEach((item, iIdx) => {
      const isOpen = tIdx === 0 && iIdx === 0;
      const panelId = `faq-panel-${tab.id}-${iIdx}`;
      out += `<div class="faq-item${isOpen ? " is-open" : ""}${hiddenCls}" data-faq-group="${esc(tab.id)}">
        <button type="button" class="faq-q-btn" aria-expanded="${isOpen ? "true" : "false"}" aria-controls="${panelId}">
          <span>${esc(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">${isOpen ? "−" : "+"}</span>
        </button>
        <div class="faq-a-panel" id="${panelId}"${isOpen ? "" : " hidden"}>
          <p>${esc(item.a)}</p>
        </div>
      </div>\n`;
    });
  });
  return out;
}

function renderJsonLd(d) {
  const base = SITE_CONFIG.siteBaseUrl;
  const canonical = `${base}${d.urlSuffix}`;
  const price = SITE_CONFIG.pricing[d.lang];
  const dlSetup = `${SITE_CONFIG.workerOrigin}/v1/updates/download/installer?channel=stable`;
  const paidAvailability = SITE_CONFIG.pricing.mode === "coming_soon"
    ? "https://schema.org/PreOrder"
    : "https://schema.org/InStock";

  const allFaq = d.faq.tabs.flatMap((t) => d.faq.groups[t.id] || []);
  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Folden",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows 10, Windows 11",
    softwareRequirements: "Windows 10 (1809+) or Windows 11 (x64/x86), .NET Framework 4.7.2",
    url: canonical,
    downloadUrl: dlSetup,
    fileSize: SITE_CONFIG.installerSize,
    softwareVersion: SITE_CONFIG.version,
    releaseNotes: `${SITE_CONFIG.githubRepoUrl}/releases/tag/v${SITE_CONFIG.version}`,
    inLanguage: d.lang,
    screenshot: [
      `${base}/assets/screenshots/01b-hero-expanded.webp`,
      `${base}/assets/screenshots/03-settings-appearance.webp`,
      `${base}/assets/screenshots/05b-connections.webp`,
      `${base}/assets/screenshots/05c-file-rules.webp`,
      `${base}/assets/screenshots/07-context-menu.webp`
    ],
    featureList: d.meta.featureList,
    description: d.meta.schemaDesc,
    author: {
      "@type": "Person",
      name: "Dominik (Dominadio)"
    },
    offers: [
      {
        "@type": "Offer",
        name: "Folden Free",
        price: "0",
        priceCurrency: price.currency,
        availability: "https://schema.org/InStock",
        url: canonical
      },
      {
        "@type": "Offer",
        name: "Folden Pro 4.x (1 PC)",
        price: price.pro1Num,
        priceCurrency: price.currency,
        availability: paidAvailability,
        url: `${SITE_CONFIG.workerOrigin}/buy?lang=${d.lang}&plan=1`
      },
      {
        "@type": "Offer",
        name: "Folden Pro 4.x (3 PCs)",
        price: price.pro3Num,
        priceCurrency: price.currency,
        availability: paidAvailability,
        url: `${SITE_CONFIG.workerOrigin}/buy?lang=${d.lang}&plan=3`
      }
    ]
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };

  const videos = [
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: d.lang === "pl" ? "Folden - przegląd funkcji (0:21)" : "Folden - overview walkthrough (0:21)",
      description: d.meta.ogDescription,
      thumbnailUrl: `${base}/assets/screenshots/v6-overview-poster.webp`,
      contentUrl: `${base}/assets/video/v6-overview-reel.mp4`,
      uploadDate: "2026-12-21",
      duration: "PT21S"
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: d.lang === "pl" ? "Folden - 20 presetów i poświata (0:20)" : "Folden - 20 presets and glow showcase (0:20)",
      description: d.themes.sub,
      thumbnailUrl: `${base}/assets/screenshots/v7-presets-glow-poster.webp`,
      contentUrl: `${base}/assets/video/v7-presets-glow.mp4`,
      uploadDate: "2026-12-21",
      duration: "PT20S"
    }
  ];

  return [softwareApp, faqPage, ...videos]
    .map((obj) => `  <script type="application/ld+json">\n${safeJson(obj)}\n  </script>`)
    .join("\n");
}

function renderChapter(ch, p, ariaZoom) {
  const isWideLeft = ch.layout === "wide-media-left";
  const isFlip = ch.layout === "split-flip";
  const cls = ["chapter"];
  if (isWideLeft) cls.push("chapter-wide-left");
  if (isFlip) cls.push("chapter-flip");

  const specsHtml = ch.specs
    .map((s) => `<div><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`)
    .join("\n");

  const actions = [];
  if (ch.video) {
    actions.push(
      `<button type="button" class="inline-action-btn" data-video-src="${esc(p + ch.video.src)}" data-video-poster="${esc(p + ch.video.poster)}" data-video-title-key="${esc(ch.video.titleKey)}">${PLAY_TRI_SVG}<span>${esc(ch.video.label)}</span></button>`
    );
  }
  if (ch.extraLightbox) {
    actions.push(
      `<button type="button" class="inline-action-btn inline-action-quiet" data-lightbox-index="${ch.extraLightbox.index}">${esc(ch.extraLightbox.label)}</button>`
    );
  }

  return `<article class="${cls.join(" ")}" id="${esc(ch.id)}">
  <div class="chapter-copy">
    <h3>${esc(ch.title)}</h3>
    <p class="chapter-lead">${esc(ch.lead)}</p>
    <dl class="chapter-specs">
      ${specsHtml}
    </dl>
    ${actions.length ? `<div class="chapter-actions">${actions.join("\n")}</div>` : ""}
  </div>
  <button type="button" class="chapter-media media-zoom-btn" data-lightbox-index="${ch.img.lb}" aria-label="${esc(ariaZoom)}">
    <img src="${esc(p + ch.img.src)}?v=${SITE_CONFIG.assetRev}" width="${ch.img.w}" height="${ch.img.h}" loading="lazy" decoding="async" alt="${esc(ch.img.alt)}" />
    <span class="hover-zoom-icon" aria-hidden="true">${ZOOM_ICON_SVG}</span>
  </button>
</article>`;
}

export function renderPage(d) {
  const isPl = d.lang === "pl";
  const p = d.assetPrefix;
  const rev = SITE_CONFIG.assetRev;
  const base = SITE_CONFIG.siteBaseUrl;
  const canonical = `${base}${d.urlSuffix}`;
  const ogImgUrl = `${base}/assets/screenshots/${d.ogImageFile}`;
  const dlSetup = `${SITE_CONFIG.workerOrigin}/v1/updates/download/installer?channel=stable`;
  const dlPortable = `${SITE_CONFIG.workerOrigin}/v1/updates/download/portable?channel=stable`;
  const buyUrl = `${SITE_CONFIG.workerOrigin}/buy?lang=${d.lang}`;
  const betaUrl = `${SITE_CONFIG.workerOrigin}/?lang=${d.lang}#betaRequestSection`;
  const privacyUrl = `${SITE_CONFIG.workerOrigin}/privacy?lang=${d.lang}`;
  const eulaUrl = `${SITE_CONFIG.workerOrigin}/eula?lang=${d.lang}`;
  const licensesUrl = `${SITE_CONFIG.workerOrigin}/licenses?lang=${d.lang}`;
  const releasesUrl = `${SITE_CONFIG.githubRepoUrl}/releases/tag/v${SITE_CONFIG.version}`;
  const price = SITE_CONFIG.pricing[d.lang];
  const setupSize = isPl ? (SITE_CONFIG.installerSizePl || SITE_CONFIG.installerSize) : SITE_CONFIG.installerSize;
  const portableSize = isPl ? (SITE_CONFIG.portableSizePl || SITE_CONFIG.portableSize) : SITE_CONFIG.portableSize;
  const firstPreset = PRESETS[0] || { blur: "Acrylic", radius: 12, bgAlpha: 0.24, hdrPos: "top", bg: "#202020", borderColor: "#FFFFFF" };
  const firstRadiusText = (firstPreset.blur !== "None" && firstPreset.radius > 0)
    ? `${firstPreset.radius} px (DWM ${firstPreset.radius <= 5 ? 4 : 8} px)`
    : `${firstPreset.radius} px`;
  const firstOpacityText = `${Math.round(firstPreset.bgAlpha * 100)}%`;

  const clientData = {
    lang: d.lang,
    assetPrefix: p,
    assetRev: rev,
    siteBaseUrl: base,
    canonicalUrl: canonical,
    workerOrigin: SITE_CONFIG.workerOrigin,
    githubRepoUrl: SITE_CONFIG.githubRepoUrl,
    presets: PRESETS,
    slides: SLIDES.map((s) => ({ src: p + s.src, caption: isPl ? s.pl : s.en })),
    strings: {
      heroHintCompare: d.hero.hintCompare,
      heroHintCollapsed: d.hero.hintCollapsed,
      heroHintVideo: d.hero.hintVideo,
      qfStateOverlay: d.quickFlop.stateOverlay,
      qfStateDesktop: d.quickFlop.stateDesktop,
      metaNone: d.themes.metaNone,
      metaTop: d.themes.metaTop,
      metaBottom: d.themes.metaBottom,
      presetAltSuffix: isPl ? " - zrzut presetu na Windows 11" : " preset screenshot on Windows 11",
      borderNone: isPl ? "brak" : "none",
      perfAltVisible: d.perf.altVisible,
      perfAltBg: d.perf.altBg,
      vtCopySha: d.security.copySha,
      vtCopiedSha: d.security.copiedSha,
      ssCopy: d.modals.ssCopy,
      ssHashCmd: d.modals.ssHashCmd,
      toastCopied: d.modals.toastCopied,
      toastCopyFail: d.modals.toastCopyFail,
      toastLinkCopied: d.modals.toastLinkCopied,
      mobileShareTitle: d.hero.mobileShareTitle,
      mobileShareText: d.hero.mobileShareText,
      vidCollapseTitle: d.modals.vidCollapseTitle,
      vidQuickFlopTitle: d.modals.vidQuickFlopTitle,
      vidPreviewTitle: d.modals.vidPreviewTitle,
      vidRulesTitle: d.modals.vidRulesTitle,
      vidPainterTitle: d.modals.vidPainterTitle,
      proBadgeLaunch: d.pricing.proBadge,
      proBadgeAvail: isPl ? "Dostępny · 4.x" : "Available · 4.x",
      proBadgeSoon: isPl ? "Wkrótce · 4.x" : "Coming soon · 4.x",
      proCtaBuy: d.pricing.proCta,
      proCtaSoon: isPl ? "Zobacz warianty Pro →" : "View Pro tiers →",
      proPriceSoon: isPl ? "Wkrótce (Polar.sh)" : "Coming soon (Polar.sh)",
      proPriceAltSoon: isPl ? "Na razie Free + 14-dniowy Trial i darmowa Beta" : "Free + 14-day Trial & free Beta available now",
      proPerPcTpl: isPl ? "3 PC: {p3} ({per} / PC · oszczędzasz {pct}%)" : "3 PCs: {p3} ({per} / PC · save {pct}%)",
      proBundleSimpleTpl: isPl ? "3 PC: {p3}" : "3 PCs: {p3}",
      proTaxLocationPln: d.pricing.proTaxLocationPln,
      proTaxLocationUsd: d.pricing.proTaxLocationUsd,
      proTaxInclusive: d.pricing.proTaxInclusive,
      proTaxExclusive: d.pricing.proTaxExclusive,
      comparePricingTpl: isPl ? "Free na zawsze + {p1} jednorazowo" : "Free forever + {p1} one-time Pro",
      comparePricingSoon: isPl ? "Free na zawsze + jednorazowy Pro (wkrótce)" : "Free forever + one-time Pro (coming soon)"
    }
  };

  const preloadLatinExt = isPl
    ? `\n  <link rel="preload" as="font" type="font/woff2" href="${p}assets/fonts/plus-jakarta-sans-latin-ext.woff2" crossorigin />`
    : "";

  const verifyRowsHtml = SITE_CONFIG.verificationFiles.map((f) => {
    const shortHash = f.sha256.slice(0, 8) + "…" + f.sha256.slice(-8);
    const size = isPl ? f.sizePl : f.sizeEn;
    const note = isPl ? f.notePl : f.noteEn;
    return `<div class="manifest-row" role="row" data-manifest-id="${esc(f.id)}">
  <div class="manifest-file" role="cell">
    <div class="manifest-name">${esc(f.name)}</div>
    <div class="manifest-sub"><span class="mono-dim" data-size-slot="${esc(f.id)}">${esc(size)}</span> · <span>${esc(note)}</span></div>
  </div>
  <div class="manifest-score" role="cell">
    <span class="vt-score ${f.status}">${esc(f.score)}</span>
  </div>
  <div class="manifest-hash" role="cell">
    <code class="vt-hash-short" title="${esc(f.sha256)}">${esc(shortHash)}</code>
    <button type="button" class="vt-copy-btn" data-copy-sha="${esc(f.sha256)}">${esc(d.security.copySha)}</button>
  </div>
  <div class="manifest-links" role="cell">
    <a class="vt-text-link" href="${esc(f.vtUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.security.openVt)}</a>
    <button type="button" class="vt-shot-link" data-lightbox-index="${f.lightboxIndex}">${esc(d.security.viewShot)}</button>
  </div>
</div>`;
  }).join("\n");

  const metaSpans = d.hero.metaItems.map((m) => `<span>${renderTokenText(m)}</span>`).join("\n");

  return `<!DOCTYPE html>
<html lang="${d.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(d.meta.title)}</title>
  <meta name="description" content="${esc(d.meta.description)}" />
  <meta name="robots" content="index, follow" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Folden" />
  <meta property="og:locale" content="${d.ogLocale}" />
  <meta property="og:locale:alternate" content="${d.ogLocaleAlt}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:title" content="${esc(d.meta.ogTitle)}" />
  <meta property="og:description" content="${esc(d.meta.ogDescription)}" />
  <meta property="og:image" content="${esc(ogImgUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(d.meta.ogTitle)}" />
  <meta name="twitter:description" content="${esc(d.meta.ogDescription)}" />
  <meta name="twitter:image" content="${esc(ogImgUrl)}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="en" href="${esc(base + "/")}" />
  <link rel="alternate" hreflang="pl" href="${esc(base + "/pl/")}" />
  <link rel="alternate" hreflang="x-default" href="${esc(base + "/")}" />
  <meta name="theme-color" content="#f7f6f3" />
  <link rel="icon" type="image/svg+xml" href="${p}assets/logo-favicon.svg?v=${rev}" />
  <link rel="icon" type="image/x-icon" href="${p}favicon.ico?v=${rev}" />
  <link rel="apple-touch-icon" href="${p}assets/logo.png?v=${rev}" />
  <link rel="manifest" href="${p}site.webmanifest" />
  <link rel="preload" as="font" type="font/woff2" href="${p}assets/fonts/plus-jakarta-sans-latin.woff2" crossorigin />${preloadLatinExt}
  <link rel="preload" as="image" href="${p}assets/screenshots/01b-hero-expanded.webp?v=${rev}" fetchpriority="high" />
  <link rel="stylesheet" href="${p}styles.css?v=${rev}" />
${renderJsonLd(d)}
</head>
<body>
  <a class="skip-link" href="#top">${esc(d.skipToContent)}</a>

  <header class="site-header" id="siteHeader">
    <div class="container nav-bar">
      <a class="brand" href="#top" aria-label="Folden">
        ${INLINE_LOGO_SVG}
        <span class="wordmark">FOLDEN</span>
      </a>

      <nav class="nav-links" aria-label="${esc(d.nav.ariaMain)}">
        <a href="#features" data-spy="features">${esc(d.nav.features)}</a>
        <a href="#themes" data-spy="themes">${esc(d.nav.themes)}</a>
        <a href="#compare" data-spy="compare">${esc(d.nav.compare)}</a>
        <a href="#pricing" data-spy="pricing">${esc(d.nav.pricing)}</a>
        <a href="#security" data-spy="security">${esc(d.nav.security)}</a>
        <a href="#faq" data-spy="faq">${esc(d.nav.faq)}</a>
      </nav>

      <div class="nav-actions">
        <div class="lang-switch" role="group" aria-label="${esc(d.nav.ariaLang)}">
          ${isPl
            ? `<span class="lang-btn active" aria-current="page">PL</span><span class="lang-sep" aria-hidden="true">/</span><a class="lang-btn" href="${d.altLangHref}" data-lang-link="en">EN</a>`
            : `<a class="lang-btn" href="${d.altLangHref}" data-lang-link="pl">PL</a><span class="lang-sep" aria-hidden="true">/</span><span class="lang-btn active" aria-current="page">EN</span>`}
        </div>
        <a class="btn btn-primary btn-sm nav-dl-btn" id="navDlBtn" href="#download-cta">${esc(d.nav.cta)}</a>
        <button type="button" class="nav-toggle" id="navToggleBtn" aria-expanded="false" aria-controls="mobileDrawer" aria-label="${esc(d.nav.ariaMenu)}">
          <svg class="icon-menu" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>
          <svg class="icon-close" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer hidden" id="mobileDrawer" role="dialog" aria-modal="true" aria-label="${esc(d.nav.ariaMobile)}" aria-hidden="true">
    <div class="mobile-drawer-head">
      <span class="mobile-drawer-title">FOLDEN</span>
      <button type="button" class="mobile-drawer-close" id="mobileDrawerCloseBtn" data-drawer-close aria-label="${esc(d.modals.ariaClose || (isPl ? "Zamknij menu" : "Close menu"))}">✕</button>
    </div>
    <nav class="mobile-drawer-nav" aria-label="${esc(d.nav.ariaMobile)}">
      <a href="#features" data-drawer-close>${esc(d.nav.features)}</a>
      <a href="#themes" data-drawer-close>${esc(d.nav.themes)}</a>
      <a href="#compare" data-drawer-close>${esc(d.nav.compare)}</a>
      <a href="#pricing" data-drawer-close>${esc(d.nav.pricing)}</a>
      <a href="#security" data-drawer-close>${esc(d.nav.security)}</a>
      <a href="#faq" data-drawer-close>${esc(d.nav.faq)}</a>
      <div class="mobile-drawer-foot">
        <a class="btn btn-secondary" href="${esc(betaUrl)}">${esc(d.nav.drawerBeta)}</a>
        <a class="drawer-gh-link" href="${esc(SITE_CONFIG.githubRepoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </nav>
  </div>

  <main id="top">
    <!-- Runtime announcement banner (optional, populated from /v1/site/config) -->
    <div id="siteBanner" class="site-banner hidden" role="status" aria-live="polite"></div>

    <!-- 1. Editorial Hero + Dark Desktop Showcase -->
    <section class="hero-section" id="download">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <h1>${esc(d.hero.heading)}</h1>
            <p class="hero-lead">${esc(d.hero.lead)}</p>
          </div>

          <div class="hero-cta-col">
            <!-- Mobile-first primary card: save link for Windows PC -->
            <div class="mobile-send-card" id="mobileSendCard">
              <p class="mobile-send-title">${esc(d.hero.mobileSendTitle)}</p>
              <button type="button" class="btn btn-primary btn-lg mobile-share-btn" id="shareSiteLinkBtn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                <span>${esc(d.hero.mobileShareBtn)}</span>
              </button>
              <span class="mobile-secondary-note">${esc(d.hero.mobileSecondaryNote)}</span>
            </div>

            <div class="hero-ctas">
              <a class="btn btn-primary btn-lg" data-dl-kind="setup" href="${esc(dlSetup)}">
                ${WIN_ICON_SVG}
                <span>${renderTokenText(d.hero.btnSetup, { sizeKind: "setup", sizeText: setupSize })}</span>
              </a>
              <a class="btn btn-secondary btn-lg" data-dl-kind="portable" href="${esc(dlPortable)}">${renderTokenText(d.hero.btnPortable, { sizeKind: "portable", sizeText: portableSize })}</a>
            </div>
            <div class="hero-meta">
              ${metaSpans}
            </div>
          </div>
        </div>

        <!-- Post-click non-intrusive download & SmartScreen helper -->
        <div class="dl-helper hidden" id="dlHelper" role="status" aria-live="polite">
          <div class="dl-helper-text">
            <strong id="dlHelperTitle">${renderTokenText(d.hero.dlHelperTitle, { sizeKind: "setup", sizeText: setupSize })}</strong>
            <p>${esc(d.hero.dlHelperBody)} <a href="${esc(dlPortable)}" data-dl-kind="portable">${esc(d.hero.dlHelperPortable)}</a>.</p>
          </div>
          <div class="dl-helper-actions">
            <button type="button" class="inline-action-btn" data-open-smartscreen>${esc(d.hero.dlHelperGuide)}</button>
            <button type="button" class="dl-helper-close" id="dlHelperCloseBtn" data-dl-helper-close="dlHelper" aria-label="${esc(d.hero.dlHelperDismiss)}">✕</button>
          </div>
        </div>

        <!-- Aligned Dark Showcase Stage -->
        <div class="stage-frame dark-band">
          <div class="hero-stage" id="heroStage">
            <div class="stage-panel" id="heroModeCompare" role="tabpanel" aria-labelledby="heroTabCompare">
              <div class="ba-wrap" id="baSlider" style="--pos: 38.5%;">
                <img class="ba-img" src="${p}assets/screenshots/01b-hero-expanded.webp?v=${rev}" width="1920" height="1080" decoding="sync" fetchpriority="high" alt="${esc(isPl ? "Pulpit Windows 11 uporządkowany rozwiniętymi panelami Folden" : "Windows 11 desktop organized with expanded Folden panels")}" />
                <div class="ba-after-overlay">
                  <span class="ba-label right" id="baBadgeRight">${esc(d.hero.baAfter)}</span>
                </div>
                <div class="ba-before-layer">
                  <img class="ba-img" src="${p}assets/screenshots/08-desktop-before-mess.webp?v=${rev}" width="1920" height="1080" decoding="sync" fetchpriority="high" alt="${esc(isPl ? "Pulpit Windows przed uporządkowaniem w Folden" : "Windows desktop before organizing with Folden")}" />
                  <span class="ba-label left" id="baBadgeLeft">${esc(d.hero.baBefore)}</span>
                </div>
                <div class="ba-divider" aria-hidden="true">
                  <div class="ba-knob">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 16-4-4 4-4"/><path d="m16 8 4 4-4 4"/></svg>
                  </div>
                </div>
                <input class="ba-range" id="baRange" type="range" min="0" max="100" step="0.5" value="38.5" aria-label="${esc(d.hero.ariaBa)}" />
              </div>
            </div>

            <div class="stage-panel hidden" id="heroModeCollapsed" role="tabpanel" aria-labelledby="heroTabCollapsed">
              <button type="button" class="media-zoom-btn" data-lightbox-index="0" aria-label="${esc(d.modals.ariaZoom)}">
                <img src="${p}assets/screenshots/01-hero-desktop.webp?v=${rev}" width="1920" height="1080" loading="lazy" decoding="async" alt="${esc(isPl ? "Pulpit Windows 11 z panelami Folden i zwiniętymi belkami" : "Windows 11 desktop with Folden panels and rolled-up bars")}" />
                <span class="hover-zoom-icon" aria-hidden="true">${ZOOM_ICON_SVG}</span>
              </button>
            </div>

            <div class="stage-panel hidden" id="heroModeVideo" role="tabpanel" aria-labelledby="heroTabVideo">
              <div class="inline-video-frame" id="overviewPlayer" data-inline-video-src="${p}assets/video/v6-overview-reel.mp4" data-inline-video-poster="${p}assets/screenshots/v6-overview-poster.webp?v=${rev}">
                <img class="inline-video-poster" src="${p}assets/screenshots/v6-overview-poster.webp?v=${rev}" width="1920" height="1080" loading="lazy" decoding="async" alt="${esc(isPl ? "Klatka podglądowa 21-sekundowego filmu przeglądowego Folden" : "Preview frame of the 21-second Folden overview video")}" />
                <button type="button" class="inline-play-overlay" data-inline-play="overviewPlayer" aria-label="${esc(d.hero.ariaPlayOverview)}">
                  <span class="inline-play-circle" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg></span>
                </button>
                <video class="inline-video-el hidden" controls playsinline preload="none"></video>
              </div>
            </div>
          </div>

          <div class="stage-bar">
            <div class="stage-tabs" role="tablist" aria-label="${esc(d.hero.ariaModes)}">
              <button type="button" id="heroTabCompare" class="stage-tab active" role="tab" tabindex="0" aria-selected="true" aria-controls="heroModeCompare" data-hero-mode="compare">${esc(d.hero.modeCompare)}</button>
              <button type="button" id="heroTabCollapsed" class="stage-tab" role="tab" tabindex="-1" aria-selected="false" aria-controls="heroModeCollapsed" data-hero-mode="collapsed">${esc(d.hero.modeCollapsed)}</button>
              <button type="button" id="heroTabVideo" class="stage-tab" role="tab" tabindex="-1" aria-selected="false" aria-controls="heroModeVideo" data-hero-mode="video">${PLAY_TRI_SVG}<span>${esc(d.hero.modeVideo)}</span></button>
            </div>
            <div class="stage-hint-group">
              <span class="stage-hint" id="heroStageHint">${esc(d.hero.hintCompare)}</span>
              <button type="button" class="stage-action-btn" data-video-src="${p}assets/video/v1-collapse-expand.mp4" data-video-poster="${p}assets/screenshots/v1-collapse-poster.webp" data-video-title-key="vidCollapseTitle">${PLAY_TRI_SVG}<span>${esc(d.hero.watchCollapse)}</span></button>
            </div>
          </div>
        </div>

        <!-- Editorial Spec Rail -->
        <div class="spec-rail" role="list" aria-label="${esc(d.specRailAria)}">
          ${d.specRail.map((s) => s.href
            ? `<a class="spec-cell spec-cell-link" role="listitem" href="${esc(s.href)}"><span class="spec-val">${esc(s.val)}</span><span class="spec-lbl">${esc(s.lbl)}</span></a>`
            : `<div class="spec-cell" role="listitem"><span class="spec-val">${esc(s.val)}</span><span class="spec-lbl">${esc(s.lbl)}</span></div>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- 2. 3 Use-Case Scenarios (Editorial Triptych) -->
    <section class="section section-tight">
      <div class="container">
        <div class="section-head-compact">
          <h2>${esc(d.scenarios.heading)}</h2>
        </div>
        <div class="scenarios-grid">
          ${d.scenarios.items.map((it) => `<article class="scenario-card">
            <h3>${esc(it.title)}</h3>
            <p>${esc(it.body)}</p>
          </article>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- 3. Quick Flop Spotlight (Dark Showcase Band #2) -->
    <section id="features" class="section dark-band dark-section">
      <div class="container">
        <div class="qf-header">
          <div class="qf-copy">
            <h2>${esc(d.quickFlop.title)}</h2>
            <p class="section-lead">${esc(d.quickFlop.lead)}</p>
          </div>
          <div class="qf-controls">
            <button type="button" class="keycap-trigger" id="qfToggleBtn" aria-pressed="true" aria-label="${esc(d.quickFlop.ariaToggle)}">
              <kbd class="keycap">Alt</kbd>
              <span class="keycap-plus" aria-hidden="true">+</span>
              <kbd class="keycap">~</kbd>
              <span class="keycap-state" id="qfStateLabel">${esc(d.quickFlop.stateOverlay)}</span>
            </button>
            <button type="button" class="stage-action-btn" data-video-src="${p}assets/video/v2-quick-flop.mp4" data-video-poster="${p}assets/screenshots/v2-quick-flop-poster.webp" data-video-title-key="vidQuickFlopTitle">${PLAY_TRI_SVG}<span>${esc(d.quickFlop.watchClip)}</span></button>
          </div>
        </div>

        <div class="qf-stage is-summoned" id="qfStage">
          <img class="qf-layer qf-desktop" src="${p}assets/screenshots/01b-hero-expanded.webp?v=${rev}" width="1920" height="1080" loading="lazy" decoding="async" alt="${esc(isPl ? "Panele Folden w warstwie pulpitu" : "Folden panels resting on the desktop layer")}" />
          <img class="qf-layer qf-overlay" src="${p}assets/screenshots/02-quick-flop.webp?v=${rev}" width="1920" height="1080" loading="lazy" decoding="async" alt="${esc(isPl ? "Quick Flop Alt + ~ ponad oknem VS Code" : "Quick Flop Alt + ~ above an open VS Code window")}" />
          <button type="button" class="qf-zoom-overlay" data-lightbox-index="1" aria-label="${esc(d.modals.ariaZoom)}">
            <span class="hover-zoom-icon" aria-hidden="true">${ZOOM_ICON_SVG}</span>
          </button>
        </div>

        <div class="qf-notes">
          ${d.quickFlop.notes.map((n) => `<div class="qf-note-item">${esc(n)}</div>`).join("\n")}
        </div>
      </div>
    </section>

    <!-- 4. Varied Editorial Feature Chapters -->
    <section class="section chapters-section" aria-label="${esc(d.chapters.aria)}">
      <div class="container">
        ${d.chapters.items.map((ch) => renderChapter(ch, p, d.modals.ariaZoom)).join("\n")}
      </div>
    </section>

    <!-- 5. 20 Presets Studio (Dark Showcase Band #3: Compact Inspector + Full Filmstrip Above Fold) -->
    <section id="themes" class="section dark-band dark-section">
      <div class="container">
        <div class="section-head-row">
          <div class="section-head-copy">
            <h2>${esc(d.themes.title)}</h2>
            <p class="section-lead">${esc(d.themes.sub)}</p>
          </div>
          <div class="seg-switch" role="group" aria-label="${esc(d.themes.ariaMode)}">
            <button type="button" class="seg-btn active" id="presetModeLiveBtn" aria-pressed="true">${esc(d.themes.modeLive)}</button>
            <button type="button" class="seg-btn" id="presetModeShotsBtn" aria-pressed="false">${esc(d.themes.modeShots)}</button>
            <button type="button" class="seg-btn" id="presetModeVideoBtn" aria-pressed="false">${esc(d.themes.modeVideo)}</button>
          </div>
        </div>

        <div id="presetLiveArea">
          <div class="filter-bar-wrap">
            <div class="filter-bar" role="tablist" aria-label="${esc(d.themes.ariaFilter)}">
              <button type="button" class="filter-tab active" role="tab" tabindex="0" aria-selected="true" aria-controls="presetStage" data-preset-cat="all">${esc(d.themes.catAll)}</button>
              <button type="button" class="filter-tab" role="tab" tabindex="-1" aria-selected="false" aria-controls="presetStage" data-preset-cat="glass">${esc(d.themes.catGlass)}</button>
              <button type="button" class="filter-tab" role="tab" tabindex="-1" aria-selected="false" aria-controls="presetStage" data-preset-cat="dark">${esc(d.themes.catDark)}</button>
              <button type="button" class="filter-tab" role="tab" tabindex="-1" aria-selected="false" aria-controls="presetStage" data-preset-cat="light">${esc(d.themes.catLight)}</button>
              <button type="button" class="filter-tab" role="tab" tabindex="-1" aria-selected="false" aria-controls="presetStage" data-preset-cat="colorful">${esc(d.themes.catColorful)}</button>
            </div>
          </div>

          <div class="preset-studio" id="presetStage" role="tabpanel" aria-label="${esc(d.themes.ariaFilter)}">
            <div class="preset-preview-col">
              <button type="button" class="media-zoom-btn preset-zoom-btn" id="livePresetZoomBtn" aria-label="${esc(d.modals.ariaZoom)}">
                <img id="livePresetShot" class="preset-hero-img" src="${p}assets/screenshots/presets/preset-fluent-acrylic.webp?v=${rev}" width="960" height="660" loading="lazy" decoding="async" alt="${esc(isPl ? "Fluent Acrylic - zrzut presetu na Windows 11" : "Fluent Acrylic preset screenshot on Windows 11")}" />
                <span class="hover-zoom-icon" aria-hidden="true">${ZOOM_ICON_SVG}</span>
              </button>
            </div>

            <div class="preset-inspector">
              <div class="preset-inspector-head">
                <h3 class="preset-inspector-name" id="presetActiveName">Fluent Acrylic</h3>
                <span class="tier-tag is-pro" id="presetActiveTier">PRO</span>
              </div>

              <dl class="preset-spec-list">
                <div class="preset-spec-row"><dt>${esc(d.themes.metaBlur)}</dt><dd id="specBlurVal">${esc(firstPreset.blur)}</dd></div>
                <div class="preset-spec-row"><dt>${esc(d.themes.metaBar)}</dt><dd id="specBarVal">${esc(d.themes.metaTop)}</dd></div>
                <div class="preset-spec-row"><dt>${esc(d.themes.metaRadius)}</dt><dd id="specRadiusVal">${esc(firstRadiusText)}</dd></div>
                <div class="preset-spec-row"><dt>${esc(d.themes.metaOpacity)}</dt><dd id="specOpacityVal">${esc(firstOpacityText)}</dd></div>
              </dl>

              <div class="preset-swatches">
                <div class="swatch-row"><span class="swatch-dot" id="swatchBg" style="background:#202020"></span><span class="swatch-name">${esc(d.themes.swatchFill)}</span><code class="swatch-hex" id="swatchBgHex">#202020</code></div>
                <div class="swatch-row"><span class="swatch-dot" id="swatchBorder" style="background:#FFFFFF"></span><span class="swatch-name">${esc(d.themes.swatchBorder)}</span><code class="swatch-hex" id="swatchBorderHex">#FFFFFF</code></div>
                <div class="swatch-row hidden" id="swatchGlowRow"><span class="swatch-dot" id="swatchGlow"></span><span class="swatch-name">${esc(d.themes.swatchGlow)}</span><code class="swatch-hex" id="swatchGlowHex">#00E5FF</code></div>
              </div>

              <div class="preset-nav-row">
                <button type="button" class="icon-step-btn" id="presetPrevBtn" aria-label="${esc(d.themes.ariaPrev)}">←</button>
                <span class="preset-pos-count" id="presetPosCount">1 / 20</span>
                <button type="button" class="icon-step-btn" id="presetNextBtn" aria-label="${esc(d.themes.ariaNext)}">→</button>
              </div>
            </div>
          </div>

          <div class="preset-rail-wrap">
            <div class="preset-rail" id="presetRail" role="group" aria-label="${esc(d.themes.ariaList)}"></div>
          </div>

          <div class="preset-trial-bar">
            <span>${esc(d.themes.trialHint)}</span>
            <a class="stage-link" href="#pricing">${esc(d.themes.trialCta)}</a>
          </div>
        </div>

        <div id="presetShotsArea" class="hidden">
          <div class="filter-bar-wrap">
            <div class="filter-bar">
              <button type="button" class="filter-tab active" id="shotDarkTab" data-theme-variant="dark" aria-pressed="true">${esc(d.themes.shotsDark)}</button>
              <button type="button" class="filter-tab" id="shotLightTab" data-theme-variant="light" aria-pressed="false">${esc(d.themes.shotsLight)}</button>
              <button type="button" class="filter-tab" id="shotColorTab" data-theme-variant="colorful" aria-pressed="false">${esc(d.themes.shotsColor)}</button>
            </div>
          </div>
          <button type="button" class="media-zoom-btn shot-frame" id="themeGalleryBtn" data-lightbox-index="6" aria-label="${esc(d.modals.ariaZoom)}">
            <img id="themeGalleryImg" src="${p}assets/screenshots/06-presets-dark.webp?v=${rev}" width="1940" height="890" loading="lazy" decoding="async" alt="${esc(d.themes.altGallery)}" />
            <span class="hover-zoom-icon" aria-hidden="true">${ZOOM_ICON_SVG}</span>
          </button>
        </div>

        <div id="presetVideoArea" class="hidden">
          <div class="inline-video-frame" id="presetsGlowPlayer" data-inline-video-src="${p}assets/video/v7-presets-glow.mp4" data-inline-video-poster="${p}assets/screenshots/v7-presets-glow-poster.webp?v=${rev}">
            <img class="inline-video-poster" src="${p}assets/screenshots/v7-presets-glow-poster.webp?v=${rev}" width="1920" height="1080" loading="lazy" decoding="async" alt="${esc(d.themes.altVideoPoster)}" />
            <button type="button" class="inline-play-overlay" data-inline-play="presetsGlowPlayer" aria-label="${esc(d.themes.ariaPlayVideo)}">
              <span class="inline-play-circle" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg></span>
            </button>
            <video class="inline-video-el hidden" controls playsinline preload="none"></video>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Architecture Comparison (Safe, Zero Competitor Names) -->
    <section id="compare" class="section">
      <div class="container">
        <div class="section-head-compact">
          <h2>${esc(d.compareArch.heading)}</h2>
          <p class="section-lead">${esc(d.compareArch.lead)}</p>
        </div>

        <div class="arch-table-wrap">
          <table class="arch-table">
            <thead>
              <tr>
                <th scope="col">${esc(d.compareArch.colCriterion)}</th>
                <th scope="col" class="col-folden">${esc(d.compareArch.colFolden)}</th>
                <th scope="col">${esc(d.compareArch.colLegacy)}</th>
                <th scope="col">${esc(d.compareArch.colStock)}</th>
              </tr>
            </thead>
            <tbody>
              ${d.compareArch.rows.map((r) => `<tr>
                <th scope="row">${esc(r.label)}</th>
                <td class="col-folden"><span class="arch-badge is-${r.foldenState}"${r.isPricing ? ' id="archComparePrice"' : ""}>${esc(r.folden)}</span></td>
                <td><span class="arch-cell is-${r.legacyState}">${esc(r.legacy)}</span></td>
                <td><span class="arch-cell is-${r.stockState}">${esc(r.stock)}</span></td>
              </tr>`).join("\n")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 7. Measured Task Manager Performance -->
    <section id="performance" class="section section-alt">
      <div class="container">
        <div class="perf-layout">
          <div class="perf-left">
            <h2>${esc(d.perf.title)}</h2>
            <p class="section-lead">${esc(d.perf.lead)}</p>

            <div class="seg-switch seg-light perf-mode-switch" role="group" aria-label="${esc(d.perf.ariaMode)}">
              <button type="button" class="seg-btn active" id="perfModeVisBtn" data-perf-mode="visible" aria-pressed="true">${esc(d.perf.modeVisible)}</button>
              <button type="button" class="seg-btn" id="perfModeBgBtn" data-perf-mode="bg" aria-pressed="false">${esc(d.perf.modeBg)}</button>
            </div>

            <div class="telemetry-grid" id="perfStats">
              <div class="telemetry-cell"><span class="telemetry-val" id="perfCpuVal">0%</span><span class="telemetry-lbl">${esc(d.perf.statCpu)}</span></div>
              <div class="telemetry-cell"><span class="telemetry-val" id="perfRamVal">${isPl ? "ok. 27,7 MB" : "~27.7 MB"}</span><span class="telemetry-lbl">${esc(d.perf.statRam)}</span></div>
              <div class="telemetry-cell"><span class="telemetry-val" id="perfDiskVal">0 MB/s</span><span class="telemetry-lbl">${esc(d.perf.statDisk)}</span></div>
              <div class="telemetry-cell"><span class="telemetry-val" id="perfNetVal">${isPl ? "0 Mb/s" : "0 Mbps"}</span><span class="telemetry-lbl">${esc(d.perf.statNet)}</span></div>
            </div>

            <p class="perf-privacy">${esc(d.perf.ramNote)}</p>
            <p class="perf-privacy">${esc(d.perf.privacy)}</p>
          </div>

          <div class="perf-right">
            <button type="button" class="media-zoom-btn perf-shot" id="perfShotBtn" data-lightbox-index="9" aria-label="${esc(d.modals.ariaZoom)}">
              <img id="perfShotImg" src="${p}assets/screenshots/09-idle-performance-en.png?v=${rev}" width="886" height="537" loading="lazy" decoding="async" alt="${esc(d.perf.altVisible)}" />
              <span class="hover-zoom-icon" aria-hidden="true">${ZOOM_ICON_SVG}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. Pricing (Static Prices Always Visible in HTML, No-Risk 3-Step Bridge) -->
    <section id="pricing" class="section">
      <div class="container">
        <div class="section-head-compact">
          <h2>${esc(d.pricing.title)}</h2>
          <p class="section-lead">${esc(d.pricing.sub)}</p>
        </div>

        <div class="pricing-split">
          <article class="tier-panel">
            <div class="tier-head">
              <div>
                <h3 class="tier-name">${esc(d.pricing.freeTitle)}</h3>
                <p class="tier-tagline">${esc(d.pricing.freeTagline)}</p>
              </div>
              <span class="tier-tag is-free">${esc(d.pricing.freeBadge)}</span>
            </div>
            <div class="tier-price-box" id="freePriceBox">
              <div class="tier-price-row">
                <span class="tier-price-main" id="freePriceMain">${esc(price.free)}</span>
                <span class="tier-price-alt" id="freePriceAlt">${esc(d.pricing.freePriceAlt)}</span>
              </div>
              <p class="tier-price-tax">${esc(d.pricing.freePriceTax)}</p>
            </div>
            <ul class="tier-features">
              ${d.pricing.freeFeatures.map((li) => `<li>${esc(li)}</li>`).join("\n")}
            </ul>
            <a class="btn btn-secondary tier-cta" href="#download-cta">${esc(d.pricing.freeCta)}</a>
          </article>

          <article class="tier-panel tier-panel-pro">
            <div class="tier-head">
              <div>
                <h3 class="tier-name">${esc(d.pricing.proTitle)}</h3>
                <p class="tier-tagline" id="proTagline">${esc(d.pricing.proTagline)}</p>
              </div>
              <span class="tier-tag is-pro" id="proBadge">${esc(d.pricing.proBadge)}</span>
            </div>
            <div class="tier-price-box" id="proPriceBox">
              <div class="tier-price-row">
                <span class="tier-price-main" id="proPriceMain">${esc(price.pro1)}</span>
                <span class="tier-price-alt" id="proPriceSuffix">${esc(d.pricing.proPriceSuffix)}</span>
              </div>
              <p class="tier-price-bundle" id="proPriceAlt">${esc(d.pricing.proPriceAlt)}</p>
              <p class="tier-price-tax" id="proPriceTax">${esc(d.pricing.proPriceTax)}</p>
              <p class="tier-price-omnibus hidden" id="proPriceOmnibus"></p>
            </div>
            <ul class="tier-features">
              ${d.pricing.proFeatures.map((li) => `<li>${esc(li)}</li>`).join("\n")}
            </ul>
            <a class="btn btn-primary tier-cta" id="proCtaBtn" href="${esc(buyUrl)}">${esc(d.pricing.proCta)}</a>
          </article>
        </div>

        <p class="pricing-trust-strip">${esc(d.pricing.trustStrip)}</p>

        <details class="compare-disclosure" id="compareDisclosure">
          <summary class="compare-summary">
            <span>${esc(d.pricing.compareToggle)}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </summary>
          <div class="compare-inner">
            <div class="filter-bar compare-filter-bar" id="compareFilterBar" role="group" aria-label="${esc(d.pricing.ariaCompareFilter)}">
              <button type="button" class="filter-tab active" aria-pressed="true" data-compare-filter="all">${esc(d.pricing.compareFilterAll)}</button>
              <button type="button" class="filter-tab" aria-pressed="false" data-compare-filter="pro">${esc(d.pricing.compareFilterPro)}</button>
            </div>
            <div class="compare-table-wrap">
              <table class="compare-table" id="compareTable">
                <colgroup><col class="col-w-feat"/><col class="col-w-free"/><col class="col-w-pro"/></colgroup>
                <thead>
                  <tr>
                    <th scope="col" class="compare-th-feat">${esc(d.pricing.compareColFeature)}</th>
                    <th scope="col" class="compare-th-tier">Folden Free</th>
                    <th scope="col" class="compare-th-tier col-pro">Folden Pro</th>
                  </tr>
                </thead>
                <tbody id="compareTableBody">
                  ${renderCompareRows(isPl, d.pricing.ariaIncluded, d.pricing.ariaNotIncluded)}
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <div class="pricing-foot">
          <div class="beta-row">
            <span>${esc(d.pricing.betaText)}</span>
            <a class="vt-text-link" href="${esc(betaUrl)}">${esc(d.pricing.betaCta)}</a>
          </div>
          <div class="pricing-sub-row">
            <span class="pricing-reassure">${esc(d.pricing.reassure)}</span>
            <button type="button" class="inline-action-btn inline-action-quiet" data-lightbox-index="15">${esc(d.pricing.shotLicenseLink)}</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Open Verification & Local-First Security (Clean Builds First!) -->
    <section id="security" class="section section-alt">
      <div class="container">
        <div class="section-head-row">
          <div class="section-head-copy">
            <h2>${esc(d.security.title)}</h2>
            <p class="section-lead" id="securityLead">${renderTokenText(d.security.sub)}</p>
          </div>
          <a class="inline-action-btn inline-action-quiet" data-releases-link href="${esc(releasesUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.security.releasesLink)}</a>
        </div>

        <div class="manifest-list" role="table" aria-label="${esc(d.security.ariaManifest)}">
          <div class="manifest-head sr-only" role="rowgroup">
            <div role="row">
              <span role="columnheader">${esc(isPl ? "Plik wydania" : "Release binary")}</span>
              <span role="columnheader">${esc(isPl ? "Wynik VirusTotal" : "VirusTotal score")}</span>
              <span role="columnheader">SHA-256</span>
              <span role="columnheader">${esc(isPl ? "Raport i zrzut" : "Report & screenshot")}</span>
            </div>
          </div>
          <div role="rowgroup">
            ${verifyRowsHtml}
          </div>
        </div>

        <div class="sec-foot-row">
          <button type="button" class="inline-action-btn" data-open-smartscreen>${esc(d.security.smartScreenLink)}</button>
          <span class="sec-note-dim">${esc(d.security.verifyHint)}</span>
        </div>
      </div>
    </section>

    <!-- 10. From the Author -->
    <section id="about" class="section">
      <div class="container">
        <div class="author-note">
          <h2>${esc(d.author.heading)}</h2>
          <p>${esc(d.author.body1)}</p>
          <p>${esc(d.author.body2)}</p>
          <p class="author-sig">${esc(d.author.signature)}</p>
        </div>
      </div>
    </section>

    <!-- 11. FAQ (All 12 Questions Statically Present in HTML, 1:1 with FAQPage JSON-LD) -->
    <section id="faq" class="section section-alt">
      <div class="container">
        <div class="faq-layout">
          <div class="faq-sidebar">
            <h2>${esc(d.faq.title)}</h2>
            <div class="faq-tabs" role="tablist" aria-label="${esc(d.faq.ariaTabs)}">
              ${d.faq.tabs.map((tab, idx) => `<button type="button" class="filter-tab${idx === 0 ? " active" : ""}" id="faqTab-${tab.id}" role="tab" tabindex="${idx === 0 ? "0" : "-1"}" aria-selected="${idx === 0 ? "true" : "false"}" aria-controls="faqList" data-faq-tab="${tab.id}">${esc(tab.label)}</button>`).join("\n")}
            </div>
            <a class="inline-action-btn inline-action-quiet faq-gh-link" href="${esc(d.faq.moreHref)}" target="_blank" rel="noopener noreferrer">${esc(d.faq.moreLink)}</a>
          </div>

          <div class="faq-list" id="faqList" role="tabpanel" aria-labelledby="faqTab-${d.faq.tabs[0].id}">
            ${renderFaqStatic(d.faq)}
          </div>
        </div>
      </div>
    </section>

    <!-- 12. Closing Download Band (Target of navbar #download-cta) -->
    <section class="closing-section" id="download-cta">
      <div class="container">
        <div class="closing-band">
          <div class="closing-copy">
            <h2>${esc(d.closing.title)}</h2>
            <p class="closing-meta">
              <span>${renderTokenText(d.closing.meta)}</span>
              <span class="meta-dot" aria-hidden="true">·</span>
              <button type="button" class="inline-text-link" data-open-smartscreen>${esc(d.closing.ssShort)}</button>
            </p>
          </div>
          <div class="closing-cta-wrap">
            <div class="mobile-send-card closing-mobile-send">
              <p class="mobile-send-title">${esc(d.hero.mobileSendTitle)}</p>
              <button type="button" class="btn btn-primary btn-lg mobile-share-btn" data-share-site-link>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                <span>${esc(d.hero.mobileShareBtn)}</span>
              </button>
              <span class="mobile-secondary-note">${esc(d.hero.mobileSecondaryNote)}</span>
            </div>
            <div class="closing-actions">
              <a class="btn btn-primary btn-lg" data-dl-kind="setup" href="${esc(dlSetup)}">
                ${WIN_ICON_SVG}
                <span>${renderTokenText(d.closing.btnSetup, { sizeKind: "setup", sizeText: setupSize })}</span>
              </a>
              <a class="btn btn-secondary btn-lg" data-dl-kind="portable" href="${esc(dlPortable)}">${renderTokenText(d.closing.btnPortable, { sizeKind: "portable", sizeText: portableSize })}</a>
            </div>
          </div>
        </div>
        <div class="dl-helper dl-helper-closing hidden" id="closingDlHelper" role="status" aria-live="polite">
          <div class="dl-helper-text">
            <strong>${renderTokenText(d.hero.dlHelperTitle, { sizeKind: "setup", sizeText: setupSize })}</strong>
            <p>${esc(d.hero.dlHelperBody)} <a href="${esc(dlPortable)}" data-dl-kind="portable">${esc(d.hero.dlHelperPortable)}</a>.</p>
          </div>
          <div class="dl-helper-actions">
            <button type="button" class="inline-action-btn" data-open-smartscreen>${esc(d.hero.dlHelperGuide)}</button>
            <button type="button" class="dl-helper-close" id="closingDlHelperCloseBtn" data-dl-helper-close="closingDlHelper" aria-label="${esc(d.hero.dlHelperDismiss)}">✕</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand-col">
        <a class="brand footer-brand" href="#top" aria-label="Folden">
          ${INLINE_LOGO_SVG}
          <span class="wordmark">FOLDEN</span>
        </a>
        <p class="footer-copy">${renderTokenText(d.footer.tag)}</p>
      </div>

      <div class="footer-col">
        <div class="footer-col-title">${esc(d.footer.colProduct)}</div>
        <a href="#features">${esc(d.nav.features)}</a>
        <a href="#themes">${esc(d.nav.themes)}</a>
        <a href="#compare">${esc(d.nav.compare)}</a>
        <a href="#pricing">${esc(d.nav.pricing)}</a>
        <a href="${esc(betaUrl)}">${esc(d.footer.beta)}</a>
      </div>

      <div class="footer-col">
        <div class="footer-col-title">${esc(d.footer.colTrust)}</div>
        <a href="#security">${esc(d.footer.vt)}</a>
        <a href="#faq">${esc(d.nav.faq)}</a>
        <a href="${esc(privacyUrl)}">${esc(d.footer.privacy)}</a>
        <a href="${esc(eulaUrl)}">${esc(d.footer.eula)}</a>
        <a href="${esc(licensesUrl)}">${esc(d.footer.licenses)}</a>
      </div>

      <div class="footer-col">
        <div class="footer-col-title">${esc(d.footer.colContact)}</div>
        <a href="${esc(SITE_CONFIG.githubRepoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="${esc(releasesUrl)}" data-releases-link target="_blank" rel="noopener noreferrer">${esc(d.footer.releases)}</a>
        <a href="mailto:${esc(SITE_CONFIG.contactEmail)}">${esc(SITE_CONFIG.contactEmail)}</a>
      </div>
    </div>
  </footer>

  <!-- SmartScreen Modal -->
  <div id="smartscreenModal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="ssModalTitle">
    <div class="modal-card">
      <div class="modal-head">
        <h3 id="ssModalTitle">${esc(d.modals.ssTitle)}</h3>
        <button type="button" class="lb-btn" id="ssModalCloseBtn" aria-label="${esc(d.modals.ariaClose)}">✕</button>
      </div>
      <p class="modal-intro">${esc(d.modals.ssIntro)}</p>
      <div class="ss-steps-grid">
        <div class="ss-step-box">
          <div class="ss-step-num">01</div>
          <div class="ss-step-title">${esc(d.modals.ssStep1Title)}</div>
          <p>${esc(d.modals.ssStep1Desc)}</p>
        </div>
        <div class="ss-step-box">
          <div class="ss-step-num">02</div>
          <div class="ss-step-title">${esc(d.modals.ssStep2Title)}</div>
          <p>${esc(d.modals.ssStep2Desc)}</p>
        </div>
      </div>
      <div class="ss-verify-bar">
        <code id="ssHashCmd">${esc(d.modals.ssHashCmd)}</code>
        <button type="button" class="vt-copy-btn" id="ssCopyCmdBtn">${esc(d.modals.ssCopy)}</button>
      </div>
      <p class="modal-foot">
        <span>${esc(d.modals.ssAlt)}</span>
        <a href="#security" id="ssModalSecLink">${esc(d.modals.ssSecLink)}</a>
      </p>
    </div>
  </div>

  <!-- Video Modal -->
  <div id="videoModal" class="lightbox hidden" role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
    <div class="video-modal-dialog">
      <div class="video-modal-frame">
        <video id="videoModalPlayer" controls playsinline preload="none"></video>
      </div>
      <div class="lightbox-bar">
        <p class="lightbox-caption" id="videoModalTitle"></p>
        <div class="lightbox-controls">
          <button type="button" class="lb-btn" id="videoModalCloseBtn" aria-label="${esc(d.modals.ariaClose)}">✕</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Lightbox Modal -->
  <div id="lightboxModal" class="lightbox hidden" role="dialog" aria-modal="true" aria-labelledby="lightboxCaption">
    <div class="lightbox-dialog">
      <div class="lightbox-media" id="lightboxMedia">
        <img id="lightboxImg" alt="" />
      </div>
      <div class="lightbox-bar">
        <p class="lightbox-caption" id="lightboxCaption"></p>
        <div class="lightbox-controls">
          <button type="button" class="lb-btn" id="lbZoomOutBtn" aria-label="${esc(d.modals.ariaZoomOut)}">−</button>
          <button type="button" class="lb-btn lb-zoom-reset" id="lbZoomResetBtn" aria-label="${esc(d.modals.ariaZoomReset)}">100%</button>
          <button type="button" class="lb-btn" id="lbZoomInBtn" aria-label="${esc(d.modals.ariaZoomIn)}">+</button>
          <span class="lb-sep" aria-hidden="true"></span>
          <button type="button" class="lb-btn" id="lbPrevBtn" aria-label="${esc(d.modals.ariaPrev)}">←</button>
          <span class="lightbox-counter" id="lbCounter">1 / ${SLIDES.length}</span>
          <button type="button" class="lb-btn" id="lbNextBtn" aria-label="${esc(d.modals.ariaNext)}">→</button>
          <button type="button" class="lb-btn" id="lbCloseBtn" aria-label="${esc(d.modals.ariaClose)}">✕</button>
        </div>
      </div>
    </div>
  </div>

  <div class="toast hidden" id="toast" role="status" aria-live="polite"></div>

  <script id="folden-page-data" type="application/json">${safeJson(clientData)}</script>
  <script src="${p}app.js?v=${rev}" defer></script>
</body>
</html>
`;
}
