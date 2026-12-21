// Central configuration — single source of truth for FoldenApp build.
// When migrating to a custom domain later, change ONLY siteBaseUrl and workerOrigin,
// then re-run `node scripts/build.mjs`.
export const SITE_CONFIG = {
  version: "3.8.5",
  assetRev: "3.8.5-r34",
  siteBaseUrl: "https://dominadio.github.io/Folden.app",
  workerOrigin: "https://folden-license.folden.workers.dev",
  githubRepoUrl: "https://github.com/Dominadio/Folden.app",
  contactEmail: "folden.app@proton.me",
  installerSize: "2.56 MB",
  portableSize: "795 KB",
  exeSize: "819 KB",
  pricing: {
    mode: "launch",
    en: {
      currency: "USD",
      free: "$0",
      pro1: "$6.99",
      pro1Num: "6.99",
      pro3: "$11.99",
      pro3Num: "11.99",
      pro3PerPc: "$4.00",
      pro3SavePct: "43%"
    },
    pl: {
      currency: "PLN",
      free: "0 zł",
      pro1: "27,99 zł",
      pro1Num: "27.99",
      pro3: "45,49 zł",
      pro3Num: "45.49",
      pro3PerPc: "15,16 zł",
      pro3SavePct: "46%"
    }
  },
  // Security artifacts ordered with clean builds first (Folden.exe -> Portable -> Setup.exe)
  verificationFiles: [
    {
      id: "exe",
      name: "Folden.exe",
      sizeEn: "819 KB",
      sizePl: "819 KB",
      score: "0 / 68",
      status: "ok",
      sha256: "18219de519637263ce01b4bc16da069dc5a4d567fe27c26820a4c67d74f604e8",
      vtUrl: "https://www.virustotal.com/gui/file/18219de519637263ce01b4bc16da069dc5a4d567fe27c26820a4c67d74f604e8",
      lightboxIndex: 12,
      noteEn: "Main application executable. Clean across all 68 vendors.",
      notePl: "Główny plik wykonywalny. Czysty wynik ze wszystkich 68 silników."
    },
    {
      id: "portable",
      name: "Folden-v3.8.5-Portable.zip",
      sizeEn: "795 KB",
      sizePl: "795 KB",
      score: "0 / 66",
      status: "ok",
      sha256: "c9ed2e0c21c616a9ad60c2bb4938cd04beefede4ea81d2ad5e0f822605c70c45",
      vtUrl: "https://www.virustotal.com/gui/file/c9ed2e0c21c616a9ad60c2bb4938cd04beefede4ea81d2ad5e0f822605c70c45",
      lightboxIndex: 11,
      noteEn: "Zero-install archive with local Data folder. Clean across all 66 vendors.",
      notePl: "Paczka bez instalacji z lokalnym folderem Data. Czysty wynik ze wszystkich 66 silników."
    },
    {
      id: "setup",
      name: "Folden-v3.8.5-Setup.exe",
      sizeEn: "2.56 MB",
      sizePl: "2,56 MB",
      score: "4 / 69",
      status: "warn",
      sha256: "c137de8c0d7573b92139d3ae337560333c31ac2bab20371d58eb0e449c74c245",
      vtUrl: "https://www.virustotal.com/gui/file/c137de8c0d7573b92139d3ae337560333c31ac2bab20371d58eb0e449c74c245",
      lightboxIndex: 13,
      noteEn: "4 heuristic flags on unsigned Inno Setup wrapper. Major vendors clean; Portable is 0/66.",
      notePl: "4 wykrycia heurystyczne dla niepodpisanego instalatora Inno Setup. Główne silniki czyste; Portable ma 0/66."
    }
  ]
};

export const PRESETS = [
  { id: "fluent-acrylic", name: "Fluent Acrylic", tier: "pro", cat: "glass", blur: "Acrylic", bg: "#202020", bgAlpha: 0.34, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "cyberpunk-neon", name: "Cyberpunk Neon", tier: "pro", cat: "colorful", blur: "Acrylic", bg: "#161829", bgAlpha: 0.62, hdrPos: "bottom", radius: 0, borderThick: 2, borderColor: "#00E5FF", glow: true, glowColor: "#00E5FF" },
  { id: "tokyo-night", name: "Tokyo Night", tier: "pro", cat: "dark", blur: "Acrylic", bg: "#1A1B26", bgAlpha: 0.82, hdrPos: "bottom", radius: 12, borderThick: 1, borderColor: "#7AA2F7", glow: true, glowColor: "#BB9AF7" },
  { id: "sunset-coral", name: "Sunset Coral", tier: "pro", cat: "colorful", blur: "Acrylic", bg: "#3B121D", bgAlpha: 0.64, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FF6B6B", glow: true, glowColor: "#FF6B6B" },
  { id: "clean-semi", name: "Clean Semitransparent", tier: "free", cat: "dark", blur: "None", bg: "#000000", bgAlpha: 0.56, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "nord-frost", name: "Nord Frost Aurora", tier: "pro", cat: "dark", blur: "Acrylic", bg: "#2E3440", bgAlpha: 0.48, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#88C0D0", glow: true, glowColor: "#88C0D0" },
  { id: "emerald-forest", name: "Emerald Forest", tier: "pro", cat: "colorful", blur: "Acrylic", bg: "#0B2E23", bgAlpha: 0.65, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#10B981", glow: true, glowColor: "#10B981" },
  { id: "royal-amethyst", name: "Royal Amethyst", tier: "pro", cat: "colorful", blur: "Acrylic", bg: "#24123A", bgAlpha: 0.66, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#A855F7", glow: true, glowColor: "#A855F7" },
  { id: "ocean-breeze", name: "Ocean Breeze", tier: "pro", cat: "colorful", blur: "Acrylic", bg: "#0A2E3D", bgAlpha: 0.48, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#06B6D4", glow: true, glowColor: "#06B6D4" },
  { id: "solar-amber", name: "Solar Amber", tier: "pro", cat: "colorful", blur: "Acrylic", bg: "#331E09", bgAlpha: 0.65, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#F59E0B", glow: true, glowColor: "#F59E0B" },
  { id: "pure-invisible", name: "Pure Invisible", tier: "free", cat: "glass", blur: "None", bg: "#000000", bgAlpha: 0.04, hdrPos: "top", radius: 0, borderThick: 0, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "frosted-graphite", name: "Frosted Graphite", tier: "pro", cat: "glass", blur: "Acrylic", bg: "#2C2C2E", bgAlpha: 0.32, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "frosted-classic", name: "Frosted Glass Classic", tier: "pro", cat: "glass", blur: "Aero", bg: "#1A2634", bgAlpha: 0.32, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "stealth-oled", name: "Stealth Dark OLED", tier: "free", cat: "dark", blur: "None", bg: "#0A0A0A", bgAlpha: 0.90, hdrPos: "top", radius: 6, borderThick: 1, borderColor: "#383838", glow: false, glowColor: "" },
  { id: "minimal-white", name: "Minimalist White Glass", tier: "pro", cat: "light", blur: "Acrylic", bg: "#FFFFFF", bgAlpha: 0.36, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "sky-daylight", name: "Sky Daylight Glass", tier: "pro", cat: "light", blur: "Acrylic", bg: "#E0F2FE", bgAlpha: 0.52, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#7DD3FC", glow: false, glowColor: "" },
  { id: "paper-snow", name: "Paper Snow", tier: "free", cat: "light", blur: "None", bg: "#FAFAFC", bgAlpha: 0.92, hdrPos: "top", radius: 14, borderThick: 1, borderColor: "#D4D4D8", glow: false, glowColor: "" },
  { id: "warm-alabaster", name: "Warm Alabaster", tier: "pro", cat: "light", blur: "Acrylic", bg: "#FDF6E9", bgAlpha: 0.78, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#E6D2B5", glow: false, glowColor: "" },
  { id: "daylight-frost", name: "Daylight Frost", tier: "pro", cat: "light", blur: "Acrylic", bg: "#F5F5F7", bgAlpha: 0.56, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FFFFFF", glow: false, glowColor: "" },
  { id: "pastel-rose", name: "Pastel Rose Quartz", tier: "pro", cat: "light", blur: "Acrylic", bg: "#FFE4E6", bgAlpha: 0.70, hdrPos: "top", radius: 12, borderThick: 1, borderColor: "#FDA4AF", glow: false, glowColor: "" }
];

export const SLIDES = [
  {
    src: "assets/screenshots/01-hero-desktop.webp",
    pl: "Pulpit Windows 11 z panelami PROGRAMS, PROJECTS, GAMES, LAUNCHER oraz zwiniętymi belkami STUFF, CODING i FOLDERS.",
    en: "Windows 11 desktop with PROGRAMS, PROJECTS, GAMES, and LAUNCHER panels plus rolled-up STUFF, CODING, and FOLDERS bars."
  },
  {
    src: "assets/screenshots/02-quick-flop.webp",
    pl: "Quick Flop (Alt + ~): wszystkie Foldeny wysunięte ponad okno VS Code z przeciąganiem plików prosto do edytora.",
    en: "Quick Flop (Alt + ~): all Foldens brought above an open VS Code window for direct drag-and-drop."
  },
  {
    src: "assets/screenshots/03-settings-appearance.webp?v=" + SITE_CONFIG.assetRev,
    pl: "Ustawienia wyglądu (20 presetów, szkło Acrylic/Aero, krycie) obok paneli na tapecie z podglądem na żywo.",
    en: "Appearance settings (20 presets, Acrylic/Aero blur, opacity) next to live desktop panels."
  },
  {
    src: "assets/screenshots/04-view-modes.webp",
    pl: "Trzy tryby widoku obok siebie: Tylko ikony (PROGRAMS), Szczegóły z kolumnami (PROJECTS / Downloads) oraz Ikony + nazwy.",
    en: "Three view modes side by side: Icons-only (PROGRAMS), Details table (PROJECTS / Downloads), and Icons + names."
  },
  {
    src: "assets/screenshots/05-auto-rules.webp",
    pl: "Automatyczne reguły plików i Widok dynamiczny: przefiltrowane dokumenty z Pulpitu wyświetlają się na żywo w panelu obok.",
    en: "Automatic file rules and Dynamic View: filtered documents from Desktop mirrored live in the adjacent panel."
  },
  {
    src: "assets/screenshots/07-context-menu.webp",
    pl: "Ciemne menu kontekstowe Fluent: wybór widoku, sortowanie, zwijanie do belki i Malarz stylów.",
    en: "Dark Fluent context menu: view modes, sorting, collapse to bar, and Style Painter."
  },
  {
    src: "assets/screenshots/06-presets-dark.webp",
    pl: "6 ciemnych presetów na tapecie Obsidian Glass (belki na górnej i dolnej krawędzi, rozmycie szkła oraz poświata neonowa).",
    en: "6 dark presets on Obsidian Glass wallpaper (top and bottom title bars, glass blur, and Neon Glow)."
  },
  {
    src: "assets/screenshots/06b-presets-light.webp",
    pl: "6 jasnych presetów na jasnej tapecie Windows 11.",
    en: "6 light presets showcased on a light Windows 11 wallpaper."
  },
  {
    src: "assets/screenshots/06c-presets-colorful.webp",
    pl: "5 kolorowych presetów na tapecie Alpine Fjord Blue Hour oraz Fluent Acrylic dla porównania.",
    en: "5 colorful presets on the Alpine Fjord Blue Hour wallpaper plus Fluent Acrylic for comparison."
  },
  {
    src: "assets/screenshots/09-idle-performance-en.png",
    pl: "Menedżer zadań Windows (panele widoczne na pulpicie, UI EN): 0% CPU, 27,7 MB RAM, 0 MB/s dysku, 0 Mb/s sieci.",
    en: "Windows Task Manager (panels visible on desktop): 0% CPU, 27.7 MB RAM, 0 MB/s disk, 0 Mbps network."
  },
  {
    src: "assets/screenshots/09b-idle-background-en.png",
    pl: "Menedżer zadań Windows (panele przykryte oknami, UI EN): 0% CPU, 3,1 MB RAM, 0 MB/s dysku, 0 Mb/s sieci.",
    en: "Windows Task Manager (panels covered by windows): 0% CPU, 3.1 MB RAM, 0 MB/s disk, 0 Mbps network."
  },
  {
    src: "assets/screenshots/vt-portable-zip.webp?v=3.8.5",
    pl: "VirusTotal (Folden-v3.8.5-Portable.zip): 0 / 66 wykryć.",
    en: "VirusTotal (Folden-v3.8.5-Portable.zip): 0 / 66 detections."
  },
  {
    src: "assets/screenshots/vt-folden-exe.webp?v=3.8.5",
    pl: "VirusTotal (Folden.exe v3.8.5): 0 / 68 wykryć.",
    en: "VirusTotal (Folden.exe v3.8.5): 0 / 68 detections."
  },
  {
    src: "assets/screenshots/vt-setup-exe.webp?v=3.8.5",
    pl: "VirusTotal (Folden-v3.8.5-Setup.exe): 4 / 69 (wykrycia heurystyczne dla niepodpisanego instalatora Inno Setup: Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG; BitDefender, ESET-NOD32, Avast, AVG, CrowdStrike Falcon, Fortinet i Google: czysty).",
    en: "VirusTotal (Folden-v3.8.5-Setup.exe): 4 / 69 (heuristic flags on unsigned Inno Setup wrapper: Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG; BitDefender, ESET-NOD32, Avast, AVG, CrowdStrike Falcon, Fortinet, and Google report Undetected)."
  },
  {
    src: "assets/screenshots/03b-settings-search.webp?v=" + SITE_CONFIG.assetRev,
    pl: "Wyszukiwarka ustawień Ctrl + K z wynikami dla Colored glow oraz Collapsed bar style.",
    en: "Ctrl + K settings search showing results for Colored glow and Collapsed bar style."
  },
  {
    src: "assets/screenshots/03d-settings-license.webp",
    pl: "Zakładka License: dobrowolny 14-dniowy Trial Pro bez karty, aktywacja klucza i warianty 1 / 3 urządzenia.",
    en: "License tab: opt-in 14-day Pro Trial with no credit card, key activation, and 1 / 3 PC options."
  },
  {
    src: "assets/screenshots/05b-connections.webp",
    pl: "Połączenia Foldenu: podpinanie rzeczywistego katalogu z dysku (Downloads) oraz szybkie szablony reguł.",
    en: "Folden Connections: linking a real folder on disk (Downloads) plus 1-click rule templates."
  },
  {
    src: "assets/screenshots/05c-file-rules.webp",
    pl: "Konfigurator reguł plików: wybór folderu źródłowego, kategorii/rozszerzeń, akcji przenoszenia lub Widoku dynamicznego i filtra wieku.",
    en: "File rule builder: source picker, categories/extensions, move or Dynamic View action, and age filter."
  }
];

export const COMPARE_CATEGORIES = [
  {
    titlePl: "Organizacja i widoki",
    titleEn: "Organization & Views",
    rows: [
      { namePl: "Standardowe Foldeny na pulpicie", descPl: "Lekkie skróty bez naruszania oryginałów na dysku", nameEn: "Standard desktop Foldens", descEn: "Lightweight shortcuts without touching originals on disk", diff: false, free: { kind: "yes", textPl: "Nielimitowane", textEn: "Unlimited" }, pro: { kind: "yes", textPl: "Nielimitowane", textEn: "Unlimited" } },
      { namePl: "Widok Ikony + nazwy, sortowanie i filtr na żywo", descPl: "Siatka ikon, filtrowanie z klawiatury i QuickLook (Spacja)", nameEn: "Icons + names view, sorting & live filter", descEn: "Icon grid, keyboard filtering, and QuickLook (Space)", diff: false, free: { kind: "yes" }, pro: { kind: "yes" } },
      { namePl: "Widok Szczegóły", descPl: "Sortowalne kolumny Typ, Rozmiar i Data modyfikacji", nameEn: "Details view", descEn: "Sortable Type, Size, and Date modified columns", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Widok Tylko ikony", descPl: "Kompaktowy dok z podpowiedzią nazwy po najechaniu", nameEn: "Icons-only view", descEn: "Compact dock showing names on hover tooltip", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Położenie belki tytułowej", descPl: "Krawędź panelu i tryb tekstu pionowego (obrót 90° lub pionowo)", nameEn: "Title-bar position", descEn: "Docked edge plus vertical text modes (90° rotated or stacked)", diff: true, free: { kind: "partial", textPl: "Góra / Dół", textEn: "Top / Bottom" }, pro: { kind: "pro-chip", textPl: "4 krawędzie", textEn: "All 4 edges" } }
    ]
  },
  {
    titlePl: "Wygląd, szkło i presety",
    titleEn: "Appearance, Glass & Presets",
    rows: [
      { namePl: "Wbudowane i własne presety", descPl: "Własne presety oraz import i eksport plików .json", nameEn: "Built-in & custom presets", descEn: "Custom presets plus .json style import/export", diff: true, free: { kind: "partial", textPl: "4 bazowe", textEn: "4 starter" }, pro: { kind: "pro-chip", textPl: "Wszystkie 20 + .json", textEn: "All 20 + .json" } },
      { namePl: "Kolory, przezroczystość, obramowania i ikony", descPl: "Pipeta kolorów z ekranu, rogi, cień, pasek przewijania i przycisk ustawień", nameEn: "Colors, opacity, borders & icon size", descEn: "Screen eyedropper, radius, shadow, scrollbar, and settings gear", diff: false, free: { kind: "yes" }, pro: { kind: "yes" } },
      { namePl: "Rozmycie szkła Acrylic i Aero", descPl: "Sprzętowe rozmycie DWM (w Free czysta przezroczystość)", nameEn: "Acrylic & Aero glass blur", descEn: "Hardware DWM blur (clean transparency in Free)", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Poświata neonowa (Neon Glow)", descPl: "Konfigurowalna poświata wokół obramowania panelu", nameEn: "Neon Glow lighting", descEn: "Customizable ambient glow around panels", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Własny obraz tła panelu", descPl: "Dowolna grafika jako tło wybranego Foldena", nameEn: "Custom panel background image", descEn: "Any image set as an individual Folden backdrop", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Pełna typografia nagłówka", descPl: "Własna czcionka, rozmiar, kolor, cień, obrys i odstęp liter", nameEn: "Full header typography", descEn: "Custom font, size, color, shadow, outline & tracking", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Malarz stylów", descPl: "Kopiowanie stylu (Shift = wiele okien, Ctrl + Z = cofnij)", nameEn: "Style Painter", descEn: "Paint styles onto other Foldens (Shift / Ctrl + Z)", diff: true, free: { kind: "no" }, pro: { kind: "yes" } }
    ]
  },
  {
    titlePl: "Automatyzacja i przepływ pracy",
    titleEn: "Automation & Workflow",
    rows: [
      { namePl: "Połączenia Foldenu", descPl: "Podpinanie folderów z dysku i nawigacja po podfolderach", nameEn: "Folden Connections", descEn: "Link real disk folders and browse subfolders", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Reguły plików i Widok dynamiczny", descPl: "Obserwacja wg rozszerzeń i wieku: przenoszenie lub lustro na żywo", nameEn: "File rules & Dynamic View", descEn: "Watch by extension and age: auto-move or mirror live", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Quick Flop (Alt + ~)", descPl: "Przywołanie Foldenów nad otwarte okna jednym skrótem", nameEn: "Quick Flop (Alt + ~)", descEn: "Summon all Foldens above open apps with one hotkey", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Zwijanie do belki", descPl: "Dwuklik (Free), autozwijanie kursorem i osobny styl belki (Pro)", nameEn: "Collapse to bar", descEn: "Double-click (Free), hover collapse & separate bar styling (Pro)", diff: true, free: { kind: "partial", textPl: "Dwuklik", textEn: "Double-click" }, pro: { kind: "pro-chip", textPl: "Dwuklik + kursor", textEn: "Double-click + hover" } },
      { namePl: "Fizyka i krzywe animacji", descPl: "Czas trwania, sprężystość, krzywe i odbicie", nameEn: "Animation physics & curves", descEn: "Duration, snappiness, easing curves, and bounce", diff: true, free: { kind: "no" }, pro: { kind: "yes" } }
    ]
  },
  {
    titlePl: "Pulpity, monitory i prywatność",
    titleEn: "Desktops, Monitors & Privacy",
    rows: [
      { namePl: "Pulpity wirtualne Windows 10 / 11", descPl: "Przypinanie do wybranego pulpitu", nameEn: "Windows 10 / 11 Virtual Desktops", descEn: "Pin Foldens to specific virtual desktops", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Profile układów dla monitorów", descPl: "Osobne pozycje i rozmiary dla konfiguracji ekranów", nameEn: "Multi-monitor layout profiles", descEn: "Separate layouts remembered per monitor setup", diff: true, free: { kind: "no" }, pro: { kind: "yes" } },
      { namePl: "Magnetyczne dokowanie i ochrona Win + D", descPl: "Przyciąganie, Shift = 1 px i bezpieczeństwo Win + D", nameEn: "Magnetic snapping & Win + D safety", descEn: "Edge snapping, Shift free-move, and Win + D safety", diff: false, free: { kind: "yes" }, pro: { kind: "yes" } },
      { namePl: "Tryb Portable, .foldenbackup i OneDrive", descPl: "Działa lokalnie, bez sterowników jądra i wymuszania pobrań", nameEn: "Portable mode, .foldenbackup & OneDrive", descEn: "Local-first, zero kernel drivers, no forced downloads", diff: false, free: { kind: "yes" }, pro: { kind: "yes" } },
      { namePl: "Aktualizacje SHA-256 i język PL / EN", descPl: "Weryfikacja sum kontrolnych Setup i Portable", nameEn: "SHA-256 verified updates & EN / PL UI", descEn: "Checksum-verified updates for Setup and Portable", diff: false, free: { kind: "yes" }, pro: { kind: "yes" } }
    ]
  }
];
