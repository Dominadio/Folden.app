export const EN_DATA = {
  lang: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  ogLocaleAlt: "pl_PL",
  ogImageFile: "og-preview-en.png",
  urlSuffix: "/",
  assetPrefix: "./",
  altLangHref: "./pl/",
  altLangCode: "pl",
  meta: {
    title: "Folden - Lightweight Windows 11 & 10 Desktop Organizer | Acrylic Panels",
    description: "Lightweight, local-first desktop organizer for Windows 10 and 11. Group shortcuts, files, and disk folders in translucent Acrylic panels with 0% idle CPU and no explorer.exe hooks.",
    ogTitle: "Folden - Lightweight Windows 11 & 10 Desktop Organizer",
    ogDescription: "Group shortcuts, files, and disk folders in translucent Acrylic panels. 0% idle CPU, runs as a separate process, free tier included.",
    schemaDesc: "Lightweight, local-first desktop organizer for Windows 10 and 11 with hardware Acrylic/Aero panels, independent collapsed-bar styling, Quick Flop (Alt+~), live disk folders, and automatic file rules.",
    featureList: [
      "Translucent Acrylic and Aero desktop panels",
      "Quick Flop (Alt + ~) overlay above open windows",
      "Three view modes: Icons + names, Details, Icons only",
      "Live disk folder connections and automatic file rules",
      "20 built-in presets, custom .json styles, and Style Painter",
      "0% idle CPU, separate user-mode process, Portable mode"
    ]
  },
  skipToContent: "Skip to content",
  nav: {
    features: "Features",
    themes: "Presets",
    compare: "Compare",
    pricing: "Pricing",
    security: "Verify",
    faq: "FAQ",
    cta: "Download",
    drawerBeta: "Beta Program",
    ariaMain: "Main navigation",
    ariaMobile: "Mobile menu",
    ariaLang: "Language",
    ariaMenu: "Menu"
  },
  hero: {
    heading: "Lightweight, native desktop organizer for Windows",
    lead: "Group shortcuts, files, and live disk folders in translucent Acrylic panels. Runs locally as a separate process at 0% idle CPU and is free to start with no account.",
    btnSetup: "Download Free ({size})",
    btnPortable: "Portable (.zip · {size})",
    metaItems: ["Windows 10 / 11", "{ver}", "No account", "Works offline"],
    mobileSendTitle: "On your phone? Save Folden for your Windows PC",
    mobileShareBtn: "Send link to PC",
    mobileShareTitle: "Folden - Desktop Organizer for Windows",
    mobileShareText: "Lightweight local-first desktop organizer for Windows 10 and 11.",
    mobileSecondaryNote: "Downloading directly on Windows?",
    dlHelperTitle: "Downloading Folden-{ver}-Setup.exe ({size})",
    dlHelperBody: "If Windows SmartScreen shows \"Unknown publisher\" (no paid EV cert yet), click More info → Run anyway. Prefer zero installer warnings?",
    dlHelperPortable: "Download Portable.zip (0/67 VT)",
    dlHelperDismiss: "Dismiss",
    dlHelperGuide: "SmartScreen details",
    baBefore: "Before",
    baAfter: "With Folden",
    modeCompare: "Before & after",
    modeCollapsed: "Collapsed",
    modeVideo: "Video 0:21",
    hintCompare: "Drag slider to compare the same Windows 11 desktop",
    hintCollapsed: "Click screenshot to inspect full resolution",
    hintVideo: "1440p60 overview of views, presets, and Task Manager",
    watchCollapse: "Roll-up clip (0:12)",
    ariaModes: "Hero preview mode",
    ariaBa: "Before and after desktop comparison",
    ariaPlayOverview: "Play Folden overview video (21s)"
  },
  specRail: [
    { val: "0% CPU", lbl: "Idle in Task Manager" },
    { val: "~3.1 – 27.7 MB", lbl: "Typical RAM (varies by setup)" },
    { val: "0 / 70", lbl: "VirusTotal (Folden.exe)", href: "#security" },
    { val: "Separate process", lbl: "No explorer.exe injection" }
  ],
  specRailAria: "Key specifications",
  scenarios: {
    heading: "How it fits into Windows",
    items: [
      {
        title: "Safe with games and live wallpapers",
        body: "Runs as a standard user-mode app with 0% idle CPU, no kernel drivers, and no DLL injection into explorer.exe. Works over static and live wallpapers and stays visible after Win + D."
      },
      {
        title: "Alt + ~ over any open window",
        body: "Bring panels above any app or full-screen window with Quick Flop, drop files straight into active apps, and filter items with Ctrl + F."
      },
      {
        title: "Self-tidying Downloads",
        body: "Watch Downloads or Desktop for PDFs, invoices, and screenshots. Mirror matching files live in Dynamic View (Pro) without moving originals."
      }
    ]
  },
  quickFlop: {
    title: "Summon your desktop over any window",
    lead: "Press Alt + ~ anywhere in Windows to bring every Folden panel above open windows, drag files into your active app, and press again to return them to the desktop.",
    stateOverlay: "Above windows",
    stateDesktop: "On desktop",
    watchClip: "Watch clip (0:13)",
    notes: [
      "Drag files straight into any open app, editor, or browser upload",
      "Visibility stays protected when you press Win + D",
      "Works cleanly over both static and live animated wallpapers"
    ],
    ariaToggle: "Toggle Quick Flop preview"
  },
  chapters: {
    aria: "Core capabilities",
    items: [
      {
        id: "ch-appearance",
        title: "Hardware Acrylic blur adjusted live on your wallpaper",
        lead: "Adjust Windows DWM Acrylic or Aero blur, clean transparency, full-alpha tints, borders, and Colored glow while watching the panel update live on your desktop.",
        specs: [
          { k: "Collapsed bars", v: "Independent blur, opacity, border, and glow when rolled up" },
          { k: "Eyedropper & edges", v: "9×9 screen color loupe, all 4 edges, and 3 vertical text modes" },
          { k: "Fast controls", v: "Ctrl + K settings search, Folden switcher, and .json styles" }
        ],
        video: { src: "assets/video/v4-live-preview.mp4", poster: "assets/screenshots/03-settings-appearance.webp", titleKey: "vidPreviewTitle", label: "Live presets (0:30)" },
        extraLightbox: { index: 14, label: "Ctrl + K search ↗" },
        img: { src: "assets/screenshots/03-settings-appearance.webp", w: 1762, h: 951, lb: 2, alt: "Folden Appearance settings window with live desktop preview" },
        layout: "split"
      },
      {
        id: "ch-connections",
        title: "Browse disk folders without duplicating files",
        lead: "Link any Folden panel straight to a directory on disk such as Downloads or Projects. Navigate subfolders inside the panel, switch between Icons, Details, and Icons-only views, or detach safely anytime.",
        specs: [
          { k: "Three layouts", v: "Icons + names, sortable Details columns, or compact Icons-only dock" },
          { k: "Instant filter", v: "Type anywhere or press Ctrl + F to filter; Space opens QuickLook" },
          { k: "OneDrive safe", v: "Reads cached thumbnails only and never forces cloud downloads" }
        ],
        extraLightbox: { index: 3, label: "Compare 3 view modes ↗" },
        img: { src: "assets/screenshots/05b-connections.webp", w: 1295, h: 975, lb: 16, alt: "Folden Connections settings linking a real Downloads folder on disk" },
        layout: "wide-media-left"
      },
      {
        id: "ch-rules",
        title: "Keep Downloads organized automatically",
        lead: "Pick a watched folder, choose file categories or extensions, and decide whether matching files move into the panel or simply appear live in Dynamic View while staying untouched on disk.",
        specs: [
          { k: "Move or mirror", v: "Dynamic View surfaces new files without relocating originals" },
          { k: "Age filters", v: "Match by hours or days with 1-click presets for PDFs, images, and zips" },
          { k: "Loop protection", v: "Skips incomplete browser downloads and blocks recursive routing" }
        ],
        video: { src: "assets/video/v5-auto-rules.mp4", poster: "assets/screenshots/05-auto-rules.webp", titleKey: "vidRulesTitle", label: "Auto rules (0:09)" },
        extraLightbox: { index: 4, label: "See Dynamic View in action ↗" },
        img: { src: "assets/screenshots/05c-file-rules.webp", w: 1295, h: 975, lb: 17, alt: "Folden file rule builder with extension tags, Dynamic View, and age filter" },
        layout: "split"
      },
      {
        id: "ch-painter",
        title: "Style Painter and fast everyday controls",
        lead: "Copy one panel's complete look onto the rest of your desktop from a native dark Fluent menu built for fast mouse and keyboard workflows.",
        specs: [
          { k: "Style Painter", v: "Hold Shift to paint multiple panels in one pass; Ctrl + Z undoes" },
          { k: "Snapping & monitors", v: "Magnetic guides, Shift for 1 px free placement, per-monitor profiles" },
          { k: "Virtual desktops", v: "Pin panels across Windows 10/11 desktops; Shift + Right-click for full shell menu" }
        ],
        video: { src: "assets/video/v3-style-painter.mp4", poster: "assets/screenshots/v3-painter-poster.webp", titleKey: "vidPainterTitle", label: "Style Painter (0:12)" },
        img: { src: "assets/screenshots/07-context-menu.webp", w: 1078, h: 587, lb: 5, alt: "Folden dark Fluent context menu with View submenu and Style Painter" },
        layout: "split-flip"
      }
    ]
  },
  themes: {
    title: "20 built-in presets",
    sub: "4 free starter themes and 16 Pro styles captured directly on Windows 11, plus custom presets and .json sharing.",
    modeLive: "Browser",
    modeShots: "Collections",
    modeVideo: "Video (0:20)",
    catAll: "All · 20",
    catGlass: "Glass · 4",
    catDark: "Dark · 4",
    catLight: "Light · 6",
    catColorful: "Colorful · 6",
    shotsDark: "Dark wallpapers · 6",
    shotsLight: "Light wallpapers · 6",
    shotsColor: "Colorful + Acrylic · 6",
    metaBlur: "Blur",
    metaNone: "None (clean)",
    metaBar: "Bar",
    metaTop: "Top",
    metaBottom: "Bottom",
    metaRadius: "Radius",
    metaOpacity: "Opacity",
    swatchFill: "Fill",
    swatchBorder: "Border",
    swatchGlow: "Glow",
    trialHint: "All 20 presets unlock free for 14 days inside Settings (no credit card required).",
    trialCta: "See pricing →",
    ariaMode: "Preset gallery mode",
    ariaFilter: "Preset categories",
    ariaList: "Preset list",
    ariaPrev: "Previous preset",
    ariaNext: "Next preset",
    ariaPlayVideo: "Play presets and glow video (20s)",
    altGallery: "Folden preset gallery",
    altVideoPoster: "Preview frame of the 20-second presets and glow video"
  },
  compareArch: {
    heading: "Folden vs shell-hooking organizers vs stock desktop",
    lead: "How Folden differs from shell-hooking organizers and the stock Windows desktop.",
    colCriterion: "What matters",
    colFolden: "Folden",
    colLegacy: "Traditional organizers (explorer.exe hooks)",
    colStock: "Stock Windows desktop",
    rows: [
      { label: "explorer.exe injection", folden: "None (separate user-mode process)", foldenState: "good", legacy: "Hooks/injects DLLs into explorer.exe", legacyState: "bad", stock: "None", stockState: "good" },
      { label: "Windows Update stability", folden: "Unaffected by taskbar/shell updates", foldenState: "good", legacy: "Can break after major Windows builds", legacyState: "warn", stock: "Built-in", stockState: "good" },
      { label: "Idle CPU usage", folden: "0% (event-driven, no polling timers)", foldenState: "good", legacy: "Often low, varies by shell hooks", legacyState: "warn", stock: "0%", stockState: "good" },
      { label: "Pricing model", folden: "Free forever + $6.99 one-time Pro", foldenState: "good", legacy: "Often paid-only or annual subscription", legacyState: "warn", stock: "Included", stockState: "good", isPricing: true },
      { label: "Zero-registry Portable mode", folden: "Yes, local Data folder (.zip)", foldenState: "good", legacy: "Rarely available", legacyState: "bad", stock: "N/A", stockState: "neutral" },
      { label: "Anti-cheat & live wallpapers", folden: "Standard user-mode app; works with live wallpapers & Win + D", foldenState: "good", legacy: "Depends on hook / overlay method", legacyState: "warn", stock: "No panels or grouping", stockState: "neutral" },
      { label: "Privacy / data", folden: "Local-first; no ads, tracking SDKs, or file uploads", foldenState: "good", legacy: "Account or telemetry often required", legacyState: "warn", stock: "OS defaults", stockState: "neutral" }
    ]
  },
  perf: {
    title: "Measured in Windows Task Manager",
    lead: "Built natively on .NET Framework 4.7.2 and Win32 with event-driven updates and no idle polling timers or ads.",
    modeVisible: "Visible on desktop",
    modeBg: "Covered by windows",
    statCpu: "CPU",
    statRam: "Memory",
    statDisk: "Disk",
    statNet: "Network",
    ramNote: "Sample measurement on a 6-panel Windows 11 desktop; actual RAM varies with panel count, icons, blur, and custom backgrounds.",
    privacy: "Your files, folder names, and desktop layouts never leave your PC. Full snapshots export locally as .foldenbackup files.",
    altVisible: "Windows Task Manager showing 0% CPU, sample desktop: ~27.7 MB RAM, 0 MB/s disk, and 0 Mbps network for Folden",
    altBg: "Windows Task Manager when covered: 0% CPU, ~3.1 MB RAM, 0 MB/s disk, and 0 Mbps network",
    ariaMode: "Application state"
  },
  pricing: {
    title: "Free forever, Pro with no subscription",
    sub: "Start free with unlimited standard panels, try the optional 14-day Pro Trial inside Settings, and pay once only if you want the Pro features long-term.",
    trustStrip: "One-time purchase · 14-day full refund · No subscriptions · Checkout & VAT via Polar.sh",
    freeTitle: "Folden Free",
    freeTagline: "Always free, commercial use allowed, no account",
    freeBadge: "FREE",
    freePriceAlt: "Free forever",
    freePriceTax: "No credit card · Optional 14-day Pro Trial in Settings",
    freeFeatures: [
      "Unlimited standard desktop Foldens",
      "Icons + names view, sorting, and live keyboard filter",
      "4 starter presets, custom background & border colors, opacity, and borders",
      "Top or bottom title bar with double-click collapse",
      "Portable mode and .foldenbackup snapshots",
      "SHA-256 verified updates"
    ],
    freeCta: "Download Free",
    proTitle: "Folden Pro",
    proBadge: "LAUNCH · 4.x",
    proTagline: "One-time payment (works in v3.8.5+ and all 4.x updates)",
    proPriceSuffix: "1 PC · one-time",
    proPriceAlt: "3 PCs: $11.99 ($4.00 / PC · save 43%)",
    proPriceTax: "EU / PL / most regions: tax included · US / CA / IN: + tax at Polar.sh checkout · 14-day refund",
    proTaxLocationUsd: "EU / PL / most regions: tax included · US / CA / IN: + tax at Polar.sh checkout · 14-day refund",
    proTaxLocationPln: "Tax-inclusive for Poland & EU (VAT included); US, Canada & India: + tax at checkout · 14-day refund",
    proTaxInclusive: "Gross price (VAT / tax included) · 14-day refund",
    proTaxExclusive: "+ VAT / tax calculated automatically by country at Polar.sh checkout · 14-day refund",
    proFeatures: [
      "Everything in Free + 1 or 3 Windows PCs",
      "Hardware Acrylic, Aero blur, and Colored glow",
      "Quick Flop (Alt + ~) above open windows",
      "Details and Icons-only view modes",
      "Folden Connections, file rules, and Dynamic View",
      "All 20 presets, .json styles, and Style Painter"
    ],
    proCta: "Buy Folden Pro →",
    compareToggle: "Compare all 22 Free vs Pro features",
    compareFilterAll: "All · 22",
    compareFilterPro: "Pro only · 16",
    compareColFeature: "Feature",
    betaText: "Testing before buying? You can also request a free Beta key.",
    betaCta: "Folden Portal →",
    reassure: "No explorer.exe hooks · Uninstall keeps your files · Self-service PC transfer",
    shotLicenseLink: "Preview License & 14-day Trial UI ↗",
    ariaCompareFilter: "Comparison table filter",
    ariaIncluded: "Included",
    ariaNotIncluded: "Not included"
  },
  security: {
    title: "Open verification and local-first architecture",
    sub: "Every binary in release {ver} ships with public SHA-256 checksums and VirusTotal scan reports. Folden.exe and Portable.zip are completely clean across every engine.",
    releasesLink: "GitHub Releases & SHA256SUMS.txt ↗",
    copySha: "Copy SHA-256",
    copiedSha: "Copied ✓",
    openVt: "VirusTotal ↗",
    viewShot: "Scan",
    smartScreenLink: "Windows showed a SmartScreen prompt? See the 2-step guide →",
    verifyHint: "Verify locally with PowerShell Get-FileHash",
    ariaManifest: "Release verification manifest"
  },
  author: {
    heading: "Why I built Folden",
    body1: "I wanted translucent desktop panels on Windows that stay out of explorer.exe, do not break after Windows updates, and do not require an account or subscription.",
    body2: "Folden is written directly in C# on .NET Framework 4.7.2 and Win32 so it stays small and fast on everyday hardware. I read bug reports and support emails personally at folden.app@proton.me.",
    signature: "Dominik (Dominadio), creator of Folden"
  },
  faq: {
    title: "Questions & answers",
    tabs: [
      { id: "privacy", label: "Files & privacy" },
      { id: "tech", label: "Architecture" },
      { id: "licensing", label: "Licensing" }
    ],
    moreLink: "Full technical FAQ on GitHub ↗",
    moreHref: "https://github.com/Dominadio/Folden.app/blob/main/FAQ.md",
    ariaTabs: "Question categories",
    groups: {
      privacy: [
        {
          q: "Does Folden upload my files or desktop layout?",
          a: "Never. Your files, folder contents, panel names, custom themes, and rules stay strictly on your PC. Diagnostic logs also remain local."
        },
        {
          q: "When does the app connect to the internet?",
          a: "Strictly over HTTPS for optional licensing, SHA-256 verified updates (at most once every 24h or manually), and minimal device-sync pings. In Settings → System you can disable automatic update checks separately or turn off background communication to stop 100% of background traffic."
        },
        {
          q: "Could Folden delete files or force OneDrive downloads?",
          a: "Regular panels hold lightweight shortcuts without touching originals. Uninstalling Folden never removes files from your desktop, deleting disk files always prompts and uses the Recycle Bin, and OneDrive thumbnails stay local."
        },
        {
          q: "Does Folden collect telemetry?",
          a: "There are no ads, no third-party tracking SDKs, and no automatic crash or file uploads. To prevent abuse and measure active installs (DAU/WAU/MAU) and release health, background license and device pings log only a one-way SHA-256 hardware ID hash plus country/ASN, and you can disable all background communication in Settings."
        }
      ],
      tech: [
        {
          q: "Does it install kernel drivers or inject into explorer.exe?",
          a: "No. Folden runs as a standard user-mode process without kernel drivers, Windows services, or DLL injection. It does not conflict with game anti-cheat systems."
        },
        {
          q: "Does it work with live wallpapers?",
          a: "Yes. Panels sit above static and live wallpapers with full support for Acrylic/Aero blur, Colored glow, Quick Flop, and Win + D visibility protection."
        },
        {
          q: "Why does Setup.exe show 4 / 70 on VirusTotal?",
          a: "The installer is not yet EV code-signed, so 4 heuristic engines (Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG) flag the Inno Setup wrapper. Major engines, Folden.exe (0/70), and Portable (0/67) are clean."
        },
        {
          q: "Does it support multi-monitor setups and long paths?",
          a: "Yes. It supports PerMonitorV2 DPI, separate layout profiles per monitor configuration, paths over 260 characters, and atomic config writes with .bak backup files."
        }
      ],
      licensing: [
        {
          q: "Does licensing work offline?",
          a: "Yes. Once activated, Pro and Beta keys use a soft-offline policy. Being offline or hitting server downtime never disables an active license."
        },
        {
          q: "What happens when the 14-day Trial ends?",
          a: "The Trial is opt-in with no credit card required. When it ends, all files and settings stay on disk while Pro features simply pause."
        },
        {
          q: "Can I transfer my key to another PC?",
          a: "Yes. Deactivate the key in Settings on your old PC, or use the built-in self-service transfer flow after a clean Windows reinstall."
        },
        {
          q: "Setup.exe or Portable build?",
          a: "Setup.exe installs per-user without admin rights and supports optional autostart. Portable runs straight from any folder with local Data storage and zero registry edits."
        }
      ]
    }
  },
  closing: {
    title: "Try Folden on your desktop",
    meta: "Windows 10 / 11 · {ver} · .NET 4.7.2 · EN / PL · Free forever tier",
    ssShort: "SmartScreen note",
    btnSetup: "Download Free (Setup.exe · {size})",
    btnPortable: "Portable (.zip · {size})"
  },
  footer: {
    tag: "{ver} · Dominik (Dominadio) · Local-first",
    colProduct: "Product",
    colTrust: "Trust & legal",
    colContact: "Contact",
    beta: "Beta Program",
    vt: "VirusTotal & SHA-256",
    privacy: "Privacy Policy",
    eula: "License (EULA)",
    licenses: "Open-Source Licenses",
    releases: "Releases & SHA256SUMS"
  },
  modals: {
    ssTitle: "How to run on first launch",
    ssIntro: "Folden is independently built without a paid EV Code Signing certificate yet, so Windows SmartScreen may show an \"Unknown publisher\" notice.",
    ssStep1Title: "Click \"More info\"",
    ssStep1Desc: "In the blue Windows dialog right under the warning text.",
    ssStep2Title: "Click \"Run anyway\"",
    ssStep2Desc: "The button appears at the bottom to launch Folden.",
    ssCopy: "Copy",
    ssHashCmd: "Get-FileHash <file> -Algorithm SHA256",
    ssAlt: "Prefer a build without an installer prompt? Check",
    ssSecLink: "Portable (0/67) & VirusTotal ↓",
    ariaClose: "Close",
    ariaPrev: "Previous screenshot",
    ariaNext: "Next screenshot",
    ariaZoom: "Expand preview",
    ariaZoomIn: "Zoom in",
    ariaZoomOut: "Zoom out",
    ariaZoomReset: "Reset zoom",
    toastCopied: "Copied to clipboard ✓",
    toastCopyFail: "Could not copy",
    toastLinkCopied: "Link copied to clipboard ✓",
    vidCollapseTitle: "Smooth panel roll-up and expand on Obsidian Glass wallpaper (12s)",
    vidQuickFlopTitle: "Quick Flop (Alt + ~): Foldens lift above Windows Explorer for drag-and-drop (13s)",
    vidPreviewTitle: "Live preset switching, style gallery, Colored glow, eyedropper, and undo (30s)",
    vidRulesTitle: "File rules and Dynamic View: images and documents appear live (9s)",
    vidPainterTitle: "Style Painter from the dark Fluent menu (12s)"
  }
};
