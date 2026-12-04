(function () {
  var DARK_PRESETS = [
    "Stealth Dark OLED",
    "Clean Semitransparent",
    "Aero Glass",
    "Tokyo Night",
    "Cyberpunk Neon",
    "Sunset Coral"
  ];
  var LIGHT_PRESETS = [
    "Paper Snow",
    "Minimalist White Glass",
    "Apple macOS Frost",
    "Pastel Rose Quartz",
    "Warm Alabaster",
    "Sky Daylight Glass"
  ];

  var SLIDES = [
    {
      src: "./assets/screenshots/01-hero-desktop.webp",
      pl: "Główny pulpit Windows 11 z panelami Projects (Acrylic), Downloads (Szczegóły), Tools (Tylko ikony + Neon Glow) i zwiniętym Archive.",
      en: "Main Windows 11 desktop with Projects (Acrylic), Downloads (Details), Tools (Icons-only + Neon Glow), and rolled-up Archive."
    },
    {
      src: "./assets/screenshots/02-quick-flop.webp",
      pl: "Quick Flop (Alt + ~): wszystkie Foldeny nad oknem VS Code wraz z bezpośrednim przeciąganiem plików do edytora.",
      en: "Quick Flop (Alt + ~): all Foldens summoned above VS Code with direct drag-and-drop into the editor."
    },
    {
      src: "./assets/screenshots/03-settings-appearance.webp",
      pl: "Panel ustawień Fluent UI (Wygląd) z wyszukiwarką Ctrl + K, kafelkami presetów i podglądem na żywo na tapecie.",
      en: "Fluent UI Appearance settings with Ctrl + K search, quick preset tiles, and real-time desktop preview."
    },
    {
      src: "./assets/screenshots/04-view-modes.webp",
      pl: "Wszystkie 3 tryby widoku (Ikony + nazwy, Szczegóły, Tylko ikony) oraz nawigacja po podfolderach ze strzałką wstecz (<).",
      en: "All 3 display modes (Icons + names, Details, Icons-only) plus live subfolder navigation with back arrow (<)."
    },
    {
      src: "./assets/screenshots/05-auto-rules.webp",
      pl: "Automatyczne reguły plików i Widok dynamiczny z podglądem na żywo przefiltrowanych plików w Foldenie obok.",
      en: "Automatic file rules and Dynamic View with filtered files mirrored live inside the adjacent Folden."
    },
    {
      src: "./assets/screenshots/07-context-menu.webp",
      pl: "Spójne menu kontekstowe Fluent pod PPM: szybki dostęp do Widoków, Sortowania, Zwijania i Malarza stylów.",
      en: "Consistent dark Fluent context menu with quick access to Views, Sorting, Roll-up, and Style Painter."
    },
    {
      src: "./assets/screenshots/06-presets-dark.webp",
      pl: "6 z 20 wbudowanych motywów na ciemnej tapecie (belki góra, dół, lewo i prawo).",
      en: "6 of 20 built-in themes on a dark wallpaper (top, bottom, left, and right title bars)."
    },
    {
      src: "./assets/screenshots/06b-presets-light.webp",
      pl: "6 jasnych motywów na jasnej tapecie Windows 11.",
      en: "6 bright themes showcased on a light Windows 11 wallpaper."
    },
    {
      src: "./assets/screenshots/09-idle-performance.webp",
      pl: "Menedżer zadań Windows potwierdzający 0% zużycia CPU i ~29,2 MB RAM w stanie spoczynku.",
      en: "Windows Task Manager confirming 0% CPU and ~29.2 MB RAM usage while idle."
    },
    {
      src: "./assets/screenshots/vt-portable-zip.webp?v=3.7.5-beta",
      pl: "VirusTotal - Folden-v3.7.5-beta-Portable.zip: 0 / 66 wykryć (czysty wynik ze wszystkich silników).",
      en: "VirusTotal - Folden-v3.7.5-beta-Portable.zip: 0 / 66 detections (clean across all security vendors)."
    },
    {
      src: "./assets/screenshots/vt-folden-exe.webp?v=3.7.5-beta",
      pl: "VirusTotal - Folden.exe (v3.7.5-beta): 0 / 69 wykryć (czysty wynik ze wszystkich 69 silników).",
      en: "VirusTotal - Folden.exe (v3.7.5-beta): 0 / 69 detections (clean across all 69 security vendors)."
    },
    {
      src: "./assets/screenshots/vt-setup-exe.webp?v=3.7.5-beta",
      pl: "VirusTotal - Folden-v3.7.5-beta-Setup.exe: 3 / 68 (fałszywe alarmy heurystyczne dla niepodpisanego instalatora Inno Setup; Defender, ESET, BitDefender, Avast, AVG i CrowdStrike: czysty).",
      en: "VirusTotal - Folden-v3.7.5-beta-Setup.exe: 3 / 68 (heuristic false positives on unsigned Inno Setup wrapper; Defender, ESET, BitDefender, Avast, AVG, and CrowdStrike report Undetected)."
    }
  ];

  var VT_SCANS = {
    portable: {
      src: "./assets/screenshots/vt-portable-zip.webp?v=3.7.5-beta",
      sha256: "7ef89655915cedc6ba743d9093c399890e5cb31cc231ab4c043fa7b6da532584",
      vtUrl: "https://www.virustotal.com/gui/file/7ef89655915cedc6ba743d9093c399890e5cb31cc231ab4c043fa7b6da532584",
      meta: "Folden-v3.7.5-beta-Portable.zip • 594.71 KB",
      slideIndex: 9,
      badgeKind: "ok",
      badgePl: "0 / 66 - Czysty",
      badgeEn: "0 / 66 - Clean",
      notePl: "Kompletna paczka Portable (.zip) gotowa do uruchomienia bez instalacji uzyskała czysty wynik 0 / 66 ze wszystkich silników antywirusowych.",
      noteEn: "The zero-install Portable (.zip) package achieved a clean 0 / 66 result across all security vendors."
    },
    exe: {
      src: "./assets/screenshots/vt-folden-exe.webp?v=3.7.5-beta",
      sha256: "9af15ec37f514cf7c280f1c8f2570e8a8aca96c24288065a5e1f524aef2f8d6d",
      vtUrl: "https://www.virustotal.com/gui/file/9af15ec37f514cf7c280f1c8f2570e8a8aca96c24288065a5e1f524aef2f8d6d",
      meta: "Folden.exe • 671.50 KB",
      slideIndex: 10,
      badgeKind: "ok",
      badgePl: "0 / 69 - Czysty",
      badgeEn: "0 / 69 - Clean",
      notePl: "Wszystkie 69 z 69 silników antywirusowych — w tym Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, CrowdStrike, Arctic Wolf i DeepInstinct — zgłasza brak zagrożeń (0 / 69).",
      noteEn: "All 69 of 69 security vendors — including Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, CrowdStrike, Arctic Wolf, and DeepInstinct — report Undetected (0 / 69)."
    },
    setup: {
      src: "./assets/screenshots/vt-setup-exe.webp?v=3.7.5-beta",
      sha256: "da12ff4960ea69ed88e4be6a2f61b2a5541a1f5ee240bc06f1de1e5cc95eb7c3",
      vtUrl: "https://www.virustotal.com/gui/file/da12ff4960ea69ed88e4be6a2f61b2a5541a1f5ee240bc06f1de1e5cc95eb7c3",
      meta: "Folden-v3.7.5-beta-Setup.exe • 2.41 MB",
      slideIndex: 11,
      badgeKind: "warn",
      badgePl: "3 / 68 - Fałszywe alarmy (Inno Setup)",
      badgeEn: "3 / 68 - Heuristic false positives",
      notePl: "Instalator beta nie ma jeszcze płatnego certyfikatu EV Code Signing, dlatego 3 silniki ML/heurystyczne (Arctic Wolf, DeepInstinct, Skyhigh SWG) oznaczają sam wrapper Inno Setup. Główne silniki (Windows Defender, BitDefender, ESET, Avast, AVG, CrowdStrike) zgłaszają brak zagrożeń, a zarówno Folden.exe (0 / 69), jak i Portable.zip (0 / 66) są w 100% czyste.",
      noteEn: "The beta installer is not yet EV code-signed, so 3 generic ML/heuristic engines (Arctic Wolf, DeepInstinct, Skyhigh SWG) flag the Inno Setup wrapper. Major engines (Windows Defender, BitDefender, ESET, Avast, AVG, CrowdStrike) report Undetected, while both Folden.exe (0 / 69) and Portable.zip (0 / 66) score 100% clean."
    }
  };

  var FAQ_ITEMS = {
    privacy: [
      {
        qPl: "Czy Folden wysyła moje pliki, nazwy folderów lub układ pulpitu na serwer?",
        aPl: "Nigdy. Folden działa w modelu local-first. Twoje pliki, zawartość folderów, nazwy i układ Foldenów, własne motywy, reguły oraz lokalne logi diagnostyczne nigdy nie opuszczają komputera.",
        qEn: "Does Folden upload my files, folder names, or desktop layout?",
        aEn: "Never. Folden is local-first. Your personal files, folder contents, Folden names and layouts, custom themes, rules, and local diagnostic logs never leave your PC."
      },
      {
        qPl: "Kiedy dokładnie Folden łączy się z internetem i jakie dane wtedy wysyła?",
        aPl: "Cały ruch idzie wyłącznie po szyfrowanym HTTPS do backendu Folden w Cloudflare. Maksymalnie raz na 24 godziny przy włączonych auto-aktualizacjach lub ręcznie w Ustawieniach wysyłany jest wyłącznie jednokierunkowy hash SHA-256 identyfikatora maszyny, wersja aplikacji i kanał aktualizacji. Przy aktywacji lub przenoszeniu licencji dodatkowo przekazywany jest klucz, ID instancji i nazwa komputera Windows, natomiast sprawdzanie i pobieranie aktualizacji uwierzytelnia się skrótem SHA-256 klucza i podpisem HMAC. Wyłączenie auto-sprawdzania w Ustawieniach zatrzymuje cały ruch sieciowy w tle zarówno w wersji Free, jak i Pro.",
        qEn: "When does Folden connect to the internet and what data is sent?",
        aEn: "All traffic goes strictly over encrypted HTTPS to the Folden backend on Cloudflare. At most once every 24 hours when auto-checks are enabled, or on manual check, Folden sends only a one-way SHA-256 hardware hash, app version, and update channel. During license activation or transfer, it also sends your license key, technical instance ID, and Windows computer display name, while update checks and downloads authenticate via a SHA-256 key hash and short-lived HMAC proof. Turning off auto-checks in Settings stops all background network traffic in both Free and Pro modes."
      },
      {
        qPl: "Czy Folden może usunąć lub uszkodzić moje pliki albo pobrać gigabajty z OneDrive?",
        aPl: "Zwykłe Foldeny trzymają lekkie skróty i nie ruszają oryginałów. Usuwanie Foldena najpierw przenosi ewentualne pliki osobiste z powrotem na Pulpit, a usuwanie fizycznych plików zawsze pyta i kieruje je przez systemowy Kosz. Przy plikach OneDrive tylko w chmurze Folden czyta miniatury z lokalnej pamięci podręcznej systemu i nie wymusza ich pobierania.",
        qEn: "Could Folden delete my files or trigger forced OneDrive downloads?",
        aEn: "Regular Foldens store lightweight shortcuts without touching original files. Deleting a Folden evacuates any personal files back to your Desktop first, and deleting physical files always asks before routing through the Windows Recycle Bin. For OneDrive cloud-only files, Folden reads thumbnails strictly from the local Shell cache and never forces downloads."
      },
      {
        qPl: "Czy Folden zbiera telemetrię i co trafia do lokalnych logów?",
        aPl: "Nie ma żadnej telemetrii, reklam ani automatycznego wysyłania raportów błędów. Lokalne logi w folderze Logs zostają na dysku, automatycznie pomijają nazwę komputera i użytkownika, maskują ścieżki %USERPROFILE% oraz klucze licencyjne i same czyszczą się po 14 dniach.",
        qEn: "Does Folden collect telemetry, and what is stored in local logs?",
        aEn: "There is no telemetry, no ads, and no automatic crash-report uploads. Local logs under Logs stay on disk, automatically omit machine and user names, redact %USERPROFILE% paths and license keys, and prune themselves after 14 days."
      }
    ],
    tech: [
      {
        qPl: "Czy Folden instaluje sterowniki jądra, usługi systemowe albo wstrzykuje kod do explorer.exe?",
        aPl: "Nie. Folden nie instaluje sterowników jądra ani usług Windows, nie wykonuje DLL injection do explorer.exe ani do innych procesów i nie modyfikuje plików systemowych. Działa jako zwykły proces w przestrzeni użytkownika i nie koliduje z systemami anti-cheat w grach, takimi jak Vanguard, Easy Anti-Cheat czy BattlEye.",
        qEn: "Does Folden install kernel drivers, Windows services, or inject DLLs into Explorer?",
        aEn: "No. Folden installs no kernel drivers or Windows services, performs no DLL injection into explorer.exe or other processes, and never modifies system files. It runs as a standard user-mode process and does not conflict with game anti-cheat systems like Vanguard, Easy Anti-Cheat, or BattlEye."
      },
      {
        qPl: "Jak Folden osiąga 0.0% CPU w spoczynku?",
        aPl: "Aplikacja jest zbudowana w C# na wbudowanym w Windows .NET Framework 4.7.2, bez ciężkiego silnika Electron czy Chromium. Działa w modelu sterowanym zdarzeniami: brak pętli pollingowych w tle, timery animacji zatrzymują się od razu po zakończeniu ruchu, a rozmycie Acrylic i Aero renderuje sprzętowo systemowy kompozytor DWM.",
        qEn: "How does Folden achieve 0.0% idle CPU usage?",
        aEn: "Folden is built in C# on Windows' built-in .NET Framework 4.7.2 with no Electron or Chromium overhead. It is strictly event-driven with no background polling loops: animation timers stop the moment transitions finish, and Acrylic/Aero blur is hardware-composited by Windows DWM."
      },
      {
        qPl: "Dlaczego Setup.exe ma 3/68 na VirusTotal, skoro Folden.exe (0/69) i Portable.zip (0/66) są czyste?",
        aPl: "Wydania Beta nie mają jeszcze płatnego certyfikatu EV Code Signing. Z tego powodu 3 silniki heurystyczne oznaczają wyłącznie niepodpisany wrapper instalatora Inno Setup. Główne antywirusy — Windows Defender, ESET, BitDefender, Avast, AVG i CrowdStrike — raportują brak zagrożeń, a zarówno główny plik Folden.exe (0 / 69), jak i pełna paczka Portable.zip (0 / 66) są w 100% czyste. Wbudowany aktualizator dodatkowo weryfikuje sumy SHA-256 każdej pobranej paczki.",
        qEn: "Why does Setup.exe show 3/68 on VirusTotal while Folden.exe (0/69) and Portable.zip (0/66) are clean?",
        aEn: "Pre-release Beta builds are not yet signed with a paid EV Code Signing certificate, so 3 heuristic engines flag the unsigned Inno Setup installer wrapper alone. All major vendors — Windows Defender, ESET, BitDefender, Avast, AVG, and CrowdStrike — report clean, and both Folden.exe (0 / 69) and Portable.zip (0 / 66) score 100% clean. The built-in updater also verifies SHA-256 checksums for every download."
      },
      {
        qPl: "Jak Folden chroni konfigurację i obsługuje wiele monitorów oraz długie ścieżki?",
        aPl: "Konfiguracja i kopie .foldenbackup zapisują się atomowo z kopią cienia .bak, co chroni przed uszkodzeniem przy nagłym zaniku zasilania. Aplikacja obsługuje długie ścieżki powyżej 260 znaków, korzysta z COM IFileOperation, wspiera PerMonitorV2 DPI na ekranach o różnym skalowaniu i zapamiętuje osobne układy dla różnych konfiguracji monitorów.",
        qEn: "How does Folden protect configuration and handle multi-monitor setups and long paths?",
        aEn: "Configuration and .foldenbackup files are written atomically with .bak shadow copies to survive sudden power loss. Folden supports long paths over 260 characters, uses Windows COM IFileOperation, scales cleanly with PerMonitorV2 DPI, and remembers separate layouts per monitor configuration."
      }
    ],
    licensing: [
      {
        qPl: "Czy Folden działa bez internetu lub w razie chwilowej awarii serwera?",
        aPl: "Tak. Po aktywacji klucz Pro i Beta działa według polityki soft-offline. Program sprawdza status co 14 dni, ale brak dostępu do sieci lub chwilowa niedostępność serwera nigdy nie wyłącza aktywnej licencji Pro.",
        qEn: "Does Folden keep working offline or if the license server is temporarily down?",
        aEn: "Yes. Once activated, Pro and Beta keys follow a soft-offline policy. Background validation runs every 14 days, and being offline or hitting temporary server downtime never disables an active Pro license."
      },
      {
        qPl: "Co się stanie z moimi plikami i ustawieniami, gdy skończy się 14-dniowy Trial?",
        aPl: "Nic nie znika. Trial jest opcjonalny i nie wymaga karty płatniczej. Po jego zakończeniu lub po dezaktywacji Pro wszystkie pliki na dysku i zapisane ustawienia Foldenów pozostają nienaruszone, a funkcje Pro po prostu wstrzymują działanie do czasu ponownej aktywacji.",
        qEn: "What happens to my files and settings when the 14-day Trial ends?",
        aEn: "Nothing is lost. The Trial is opt-in with no credit card required. When it ends or if you deactivate Pro, all files on disk and saved Folden settings stay intact while Pro features simply pause until re-activated."
      },
      {
        qPl: "Czy mogę przenieść licencję na nowy komputer lub po reinstalacji Windows?",
        aPl: "Tak. Możesz dezaktywować licencję w Ustawieniach na starym komputerze albo skorzystać z samoobsługowego przeniesienia w aplikacji, gdy limit urządzeń jest już wykorzystany po awarii lub formacie dysku.",
        qEn: "Can I move my license to a new PC or after reinstalling Windows?",
        aEn: "Yes. You can deactivate the key in Settings on your old PC, or use built-in self-service transfer inside Folden if your device limit is full after a hardware failure or clean OS reinstall."
      },
      {
        qPl: "Czym różni się Instalator od wersji Portable i czy potrzebuję praw administratora?",
        aPl: "Instalator Setup.exe instaluje Folden dla bieżącego użytkownika bez uprawnień administratora i umożliwia autostart z Windows. Wersja Portable działa od razu z dowolnego folderu lub pendrive’a, zapisując wszystko w katalogu Data bez żadnych wpisów w rejestrze Windows.",
        qEn: "What is the difference between the Installer and Portable builds?",
        aEn: "Setup.exe installs per-user without administrator privileges and supports optional Windows autostart. The Portable archive runs straight from any folder or USB drive, storing everything inside a local Data folder with zero Windows Registry changes."
      }
    ]
  };

  var COMPARE_CATEGORIES = [
    {
      titlePl: "Organizacja i widoki",
      titleEn: "Organization & Views",
      rows: [
        {
          namePl: "Standardowe Foldeny na pulpicie",
          descPl: "Lekkie skróty bez naruszania oryginalnych plików na dysku",
          nameEn: "Standard desktop Foldens",
          descEn: "Lightweight shortcuts without touching original files on disk",
          diff: false,
          free: { kind: "yes", textPl: "Nielimitowane", textEn: "Unlimited" },
          pro: { kind: "yes", textPl: "Nielimitowane", textEn: "Unlimited" }
        },
        {
          namePl: "Widok Ikony + nazwy, sortowanie i filtr na żywo",
          descPl: "Siatka ikon, filtrowanie z klawiatury i podgląd QuickLook (Spacja)",
          nameEn: "Icons + names view, sorting & live filter",
          descEn: "Icon grid, keyboard live filtering, and QuickLook preview (Space)",
          diff: false,
          free: { kind: "yes" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Widok Szczegóły",
          descPl: "Sortowalne kolumny Typ, Rozmiar i Data modyfikacji z przeciąganiem i auto-dopasowaniem",
          nameEn: "Details view",
          descEn: "Sortable Type, Size, and Date modified columns with drag-resize and auto-fit",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Widok Tylko ikony",
          descPl: "Kompaktowy dok ukrywający etykiety z podpowiedzią nazwy po najechaniu kursorem",
          nameEn: "Icons-only view",
          descEn: "Compact icon dock that hides labels and reveals names on hover tooltip",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Położenie belki tytułowej",
          descPl: "Krawędź panelu, do której przypięty jest pasek tytułu i ikona ustawień",
          nameEn: "Title-bar position",
          descEn: "Panel edge where the title bar and settings gear are docked",
          diff: true,
          free: { kind: "partial", textPl: "Góra / Dół", textEn: "Top / Bottom" },
          pro: { kind: "pro-chip", textPl: "Góra / Dół / Lewo / Prawo", textEn: "Top / Bottom / Left / Right" }
        }
      ]
    },
    {
      titlePl: "Wygląd, szkło i motywy",
      titleEn: "Appearance, Glass & Themes",
      rows: [
        {
          namePl: "Wbudowane motywy i własne presety",
          descPl: "Zapisywanie własnych motywów oraz import i eksport stylów w formacie .json",
          nameEn: "Built-in themes & custom presets",
          descEn: "Save your own presets plus import and export .json style files",
          diff: true,
          free: { kind: "partial", textPl: "4 bazowe", textEn: "4 core themes" },
          pro: { kind: "pro-chip", textPl: "Wszystkie 20 + .json", textEn: "All 20 + .json" }
        },
        {
          namePl: "Kolory, przezroczystość, obramowania i rozmiar ikon",
          descPl: "Zaokrąglenie rogów, cień pod oknem, widoczność scrollbara i ikona ustawień (⚙)",
          nameEn: "Colors, opacity, borders & icon size",
          descEn: "Corner radius, drop shadow, scrollbar visibility, and settings icon (⚙)",
          diff: false,
          free: { kind: "yes" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Rozmycie szkła Acrylic i Aero",
          descPl: "Sprzętowo akcelerowany efekt rozmycia DWM (w Free czysta przezroczystość)",
          nameEn: "Acrylic & Aero glass blur",
          descEn: "Hardware-accelerated DWM frosted glass (clean transparency in Free)",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Poświata neonowa (Neon Glow)",
          descPl: "Konfigurowalna poświata świetlna wokół obramowania panelu",
          nameEn: "Neon Glow lighting",
          descEn: "Customizable ambient glow around your Folden panels",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Własny obraz tła panelu",
          descPl: "Dowolna grafika ustawiona jako tło wybranego Foldena",
          nameEn: "Custom panel background image",
          descEn: "Set any custom image as the backdrop of an individual Folden",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Pełna typografia nagłówka",
          descPl: "Własna czcionka, rozmiar, kolor, cień, obrys i odstęp między literami",
          nameEn: "Full header typography",
          descEn: "Custom font family, size, color, shadow, outline, and letter spacing",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Malarz stylów (Style Painter)",
          descPl: "Kopiowanie wyglądu na inne Foldeny (Shift = wiele okien, Ctrl + Z = cofnij)",
          nameEn: "Style Painter",
          descEn: "Paint copied looks onto other Foldens (Shift = multi-paint, Ctrl + Z = undo)",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        }
      ]
    },
    {
      titlePl: "Automatyzacja i przepływ pracy",
      titleEn: "Automation & Workflow",
      rows: [
        {
          namePl: "Połączenia Foldenu (żywe foldery z dysku)",
          descPl: "Podpinanie fizycznych katalogów i nawigacja po podfolderach strzałką <",
          nameEn: "Folden Connections (live disk folders)",
          descEn: "Link real disk directories and browse subfolders with < back navigation",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Automatyczne reguły plików i Widok dynamiczny",
          descPl: "Obserwacja folderów wg rozszerzeń i wieku - przenoszenie lub podgląd na żywo",
          nameEn: "Auto-Routing rules & Dynamic View",
          descEn: "Watch folders by extension and file age - auto-move or mirror live",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Quick Flop (Alt + ~)",
          descPl: "Wysuwanie wszystkich Foldenów ponad otwarte okna jednym globalnym skrótem",
          nameEn: "Quick Flop (Alt + ~)",
          descEn: "Summon all Foldens above open apps anywhere in Windows with one hotkey",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Zwijanie do belki (Roll-up)",
          descPl: "Dwuklik belki (Free) lub automatyczne zwijanie po zjechaniu kursora (Pro)",
          nameEn: "Title-bar Roll-up",
          descEn: "Double-click title bar (Free) or hover auto-collapse on mouse leave (Pro)",
          diff: true,
          free: { kind: "partial", textPl: "Ręczne (dwuklik)", textEn: "Manual (double-click)" },
          pro: { kind: "pro-chip", textPl: "Ręczne + kursor", textEn: "Manual + hover auto" }
        },
        {
          namePl: "Fizyka i krzywe animacji",
          descPl: "Regulacja czasu trwania, sprężystości, krzywych i odbicia podczas zwijania",
          nameEn: "Animation physics & curves",
          descEn: "Fine-tune duration, snappiness, easing curves, and roll-up bounce",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        }
      ]
    },
    {
      titlePl: "Pulpity, monitory i prywatność",
      titleEn: "Desktops, Monitors & Privacy",
      rows: [
        {
          namePl: "Pulpity wirtualne Windows 10 / 11",
          descPl: "Przypinanie Foldenów do wybranego pulpitu (w Free widoczne na wszystkich)",
          nameEn: "Windows 10 / 11 Virtual Desktops",
          descEn: "Pin Foldens to specific virtual desktops (shown on all desktops in Free)",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Profile układów dla konfiguracji monitorów",
          descPl: "Osobne zapamiętywanie pozycji i rozmiarów Foldenów dla różnych ekranów",
          nameEn: "Multi-monitor layout profiles",
          descEn: "Remember separate panel positions and sizes per monitor configuration",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Magnetyczne dokowanie, blokowanie i ochrona Win + D",
          descPl: "Przyciąganie do krawędzi, Shift = 1 px i ochrona widoczności po Win + D",
          nameEn: "Magnetic snapping, lock & Win + D protection",
          descEn: "Edge snapping, Shift = 1 px free placement, and Win + D visibility safety",
          diff: false,
          free: { kind: "yes" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Tryb Portable, kopie .foldenbackup i ochrona OneDrive",
          descPl: "Local-first (0.0% CPU idle), bez sterowników jądra i bez wymuszania pobrań",
          nameEn: "Portable mode, .foldenbackup & OneDrive safety",
          descEn: "Local-first (0.0% idle CPU), zero kernel drivers, and no forced downloads",
          diff: false,
          free: { kind: "yes" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Wbudowane aktualizacje SHA-256 i interfejs PL / EN",
          descPl: "Weryfikacja sum kontrolnych paczek Setup oraz Portable",
          nameEn: "SHA-256 verified updates & EN / PL UI",
          descEn: "Checksum-verified updates for both Setup and Portable builds",
          diff: false,
          free: { kind: "yes" },
          pro: { kind: "yes" }
        }
      ]
    }
  ];

  var I18N = {
    pl: {
      pageTitle: "Folden - Lekki organizer pulpitu dla Windows 10 i 11",
      navBeforeAfter: "Przed / Po",
      navFeatures: "Funkcje",
      navThemes: "Motywy",
      navPerformance: "Wydajność",
      navSecurity: "VirusTotal",
      navPricing: "Free vs Pro",
      navFaq: "FAQ",
      navBetaKey: "Mam klucz beta",
      navCta: "Dołącz do Bety",
      heroEyebrow: "Organizer pulpitu dla Windows 10 / 11 • 0.0% CPU w spoczynku",
      heroHeading: "Porządek na pulpicie w półprzezroczystych panelach",
      heroLead: "Folden grupuje skróty, pliki i żywe foldery z dysku w panele z pełną personalizacją każdego Foldena z osobna: kolory panelu, tekstu i treści, rozmycie Acrylic/Aero, własne tło, ikona ustawień, scrollbar i tryby widoku. W spoczynku zużywa 0.0% CPU i wysuwa się nad okna skrótem Alt + ~.",
      heroBtnBeta: "Poproś o klucz Beta",
      heroBtnHaveKey: "Mam klucz beta",
      heroBtnCompare: "Zobacz porównanie Przed / Po",
      pillCpu: "0.0% CPU w spoczynku",
      pillWin: "Windows 10 (1809+) & Windows 11 • .NET 4.7.2 • PL / EN",
      pillLocal: "Local-first • Setup + Portable",
      zoomHint: "🔍 Kliknij, aby powiększyć",
      baTitle: "Z chaosu ikon w czysty workspace",
      baSub: "Przesuń suwak, aby porównać ten sam pulpit Windows przed uruchomieniem Foldena i po ułożeniu ikon w zadokowanych panelach.",
      baBefore: "Przed Folden",
      baAfter: "Z Folden",
      featTitle: "Zaprojektowany do szybkiej pracy na Windows",
      featSub: "Każda funkcja powstała tak, aby nie przeszkadzać - wysuwasz panele gdy ich potrzebujesz i zwijasz jednym kliknięciem.",
      f1Tag: "Quick Flop • Alt + ~",
      f1Title: "Przywołaj pulpit nad dowolne okno",
      f1Text: "Naciśnij Alt + ~ w dowolnym miejscu w systemie - wszystkie Foldeny płynnie wysuną się ponad otwarte okna, a po kolejnym skrócie wrócą na pulpit.",
      f1Li1: "Przeciągaj pliki bezpośrednio z Foldena do otwartych aplikacji",
      f1Li2: "Ochrona widoczności paneli przy skrócie Win + D",
      f1Li3: "Konfigurowalny skrót klawiszowy w Ustawienia → System",
      f2Tag: "Pełna personalizacja • Podgląd na żywo",
      f2Title: "Dowolny wygląd każdego Foldena od zera",
      f2Text: "Każdy Folden dostosujesz niezależnie z podglądem na żywo na tapecie: kolory tła, belki, tekstu i treści, przezroczystość, rozmycie Acrylic/Aero lub własny obraz tła, poświatę neonową, czcionki, rozmiar ikon oraz obramowania.",
      f2Li1: "Konfigurowalna ikona ustawień (kolor, rozmiar, przezroczystość), widoczność scrollbara oraz 4 pozycje belki",
      f2Li2: "Niezależny tryb wyświetlania (Tylko ikony, Ikony + nazwy, Szczegóły) i wyszukiwarka Ctrl + K",
      f2Li3: "20 motywów na start + własne presety .json i Malarz stylów (Shift + Klik)",
      f3Tag: "3 tryby widoku • Połączenia Foldenu",
      f3Title: "Ikony, Szczegóły i żywe foldery z dysku",
      f3Text: "Każdy Folden może mieć własny tryb wyświetlania: siatkę Ikony + nazwy, listę Szczegóły z kolumnami i sortowaniem albo kompaktowy dok Tylko ikony z podpowiedzią po najechaniu.",
      f3Li1: "Podpinaj fizyczne foldery dyskowe i wchodź w podfoldery strzałką <",
      f3Li2: "Filtr na żywo z klawiatury oraz podgląd QuickLook (Spacja)",
      f3Li3: "Bezpieczna obsługa plików OneDrive bez wymuszania pobierania",
      f4Tag: "Automatyzacja • Widok dynamiczny",
      f4Title: "Automatyczne reguły plików bez ryzyka",
      f4Text: "Obserwuj foldery takie jak Pobrane lub Pulpit według rozszerzeń i wieku plików. Przenoś dopasowane pliki automatycznie albo wyświetlaj je na żywo w trybie Dynamic View bez przenoszenia.",
      f4Li1: "Automatyczne pomijanie niedokończonych pobrań z przeglądarki",
      f4Li2: "Blokada niebezpiecznych pętli przekierowania",
      f4Li3: "Filtr maksymalnego wieku plików w godzinach, dniach lub tygodniach",
      f5Tag: "Detale UX • Malarz stylów",
      f5Title: "Menu Fluent, Roll-up i kopiowanie stylów",
      f5Text: "Spójne ciemne menu kontekstowe pod prawym przyciskiem myszy daje błyskawiczny dostęp do sortowania, zwijania do belki (Roll-up), blokowania pozycji i Malarza stylów z obsługą Ctrl + Z.",
      f5Li1: "Shift + Klik maluje tym samym stylem wiele Foldenów naraz",
      f5Li2: "Magnetyczne przyciąganie do krawędzi, nawigacja klawiaturą i menu Windows (Shift + PPM)",
      f5Li3: "Pulpity wirtualne i profile układów zapamiętywane osobno dla konfiguracji monitorów",
      themesTitle: "Pełna swoboda stylów, 20 presetów i 4 pozycje belki",
      themesSub: "Gotowe motywy to tylko punkt wyjścia — każdy kolor Foldena, tekst, ikonę ustawień, przezroczystość, scrollbar i pozycję belki (góra, dół, lewo, prawo) ustawisz dokładnie pod swoją tapetę.",
      themesDarkBtn: "Ciemne tapety (6)",
      themesLightBtn: "Jasne tapety (6)",
      perfTitle: "Lekkość potwierdzona w Menedżerze zadań",
      perfSub: "Folden nie obciąża procesora w tle i działa lokalnie (local-first) - Twoje pliki i układ pulpitu nigdy nie opuszczają komputera.",
      statCpu: "CPU w spoczynku",
      statRam: "Pamięci RAM",
      statDisk: "Użycia dysku w tle",
      statPort: "Setup bez admina lub .zip",
      perfPrivacy: "Kopie zapasowe konfiguracji (.foldenbackup) zapisujesz lokalnie, logi diagnostyczne maskują ścieżki %USERPROFILE% i klucze, a komunikacja sieciowa ogranicza się wyłącznie do opcjonalnej licencji i aktualizacji SHA-256.",
      secTitle: "Bezpieczeństwo i skany VirusTotal (v3.7.5-beta)",
      secSub: "Transparentne wyniki skanów dla paczki Portable, głównego pliku aplikacji oraz instalatora Setup.exe wraz z sumami SHA-256.",
      vtOpenLink: "Otwórz w VirusTotal ↗",
      priceTitle: "Przejrzysty model Free i Pro",
      priceSub: "Niedestrukcyjny Freemium z opcjonalnym 14-dniowym okresem próbnym Pro (uruchamianym ręcznie w Ustawieniach). Bez subskrypcji.",
      compareFilterAll: "Wszystkie funkcje (22)",
      compareFilterPro: "Tylko różnice Pro (16)",
      compareColFeature: "Funkcja",
      freeBadge: "Zawsze za darmo",
      proBadge: "1 lub 3 PC • Jednorazowo 3.x",
      compareFootnote: "Bezpieczna degradacja: po zakończeniu 14-dniowego Triala lub dezaktywacji Pro Twoje pliki i ustawienia pozostają bezpiecznie na dysku - funkcje Pro jedynie wstrzymują działanie do czasu ponownej aktywacji.",
      ctaTitle: "Testuj Folden Pro już teraz w zamkniętej becie",
      ctaSub: "Wydania beta działają bezpłatnie na warunkach Beta EULA. Zostaw e-mail po klucz testowy lub sprawdź warianty licencji 3.x.",
      ctaBtnBeta: "Poproś o klucz Beta",
      ctaBtnBuy: "Warianty licencji Pro",
      faqTitle: "Najczęściej zadawane pytania",
      faqSub: "Najważniejsze odpowiedzi o bezpieczeństwie plików, prywatności, komunikacji z serwerem, architekturze i licencjonowaniu.",
      faqTabPrivacy: "Pliki i prywatność",
      faqTabTech: "Architektura i bezpieczeństwo",
      faqTabLicensing: "Licencja i offline",
      faqMoreHint: "Szukasz szczegółowych odpowiedzi technicznych?",
      faqMoreLink: "Przeczytaj pełne FAQ na GitHubie ↗",
      footerPrivacy: "Polityka prywatności",
      footerNote: "Bez subskrypcji • Windows 10 & 11 • Local-first",
      ariaZoom: "Powiększ podgląd",
      ariaBa: "Porównanie przed i po",
      ariaPrev: "Poprzedni zrzut",
      ariaNext: "Następny zrzut",
      ariaClose: "Zamknij podgląd",
      ariaZoomIn: "Przybliż",
      ariaZoomOut: "Oddal",
      ariaZoomReset: "Resetuj powiększenie",
      ariaMenu: "Otwórz menu",
      ariaCompareFilter: "Filtr tabeli porównawczej",
      ariaIncluded: "Dostępne",
      ariaNotIncluded: "Niedostępne"
    },
    en: {
      pageTitle: "Folden - Lightweight Desktop Organizer for Windows 10 & 11",
      navBeforeAfter: "Before / After",
      navFeatures: "Features",
      navThemes: "Themes",
      navPerformance: "Performance",
      navSecurity: "VirusTotal",
      navPricing: "Free vs Pro",
      navFaq: "FAQ",
      navBetaKey: "I have a Beta key",
      navCta: "Join the Beta",
      heroEyebrow: "Desktop Organizer for Windows 10 / 11 • 0.0% CPU idle",
      heroHeading: "Keep your desktop tidy in translucent glass panels",
      heroLead: "Folden organizes shortcuts, files, and live disk folders into independently customizable panels: adjust Folden, text & content colors, Acrylic/Aero blur or custom wallpaper, settings icon, scrollbar visibility, and view modes. Uses 0.0% CPU when idle and summons with Alt + ~.",
      heroBtnBeta: "Request a Beta key",
      heroBtnHaveKey: "I have a Beta key",
      heroBtnCompare: "See Before / After",
      pillCpu: "0.0% CPU idle",
      pillWin: "Windows 10 (1809+) & Windows 11 • .NET 4.7.2 • EN / PL",
      pillLocal: "Local-first • Setup + Portable",
      zoomHint: "🔍 Click to enlarge",
      baTitle: "Turn icon clutter into a calm workspace",
      baSub: "Drag the slider to compare the exact same Windows desktop before Folden and after grouping items into snapped panels.",
      baBefore: "Before Folden",
      baAfter: "With Folden",
      featTitle: "Built for fast everyday Windows workflows",
      featSub: "Every feature stays out of your way until needed - summon panels on demand and roll them up in a double-click.",
      f1Tag: "Quick Flop • Alt + ~",
      f1Title: "Summon your desktop above any app",
      f1Text: "Press Alt + ~ anywhere in Windows - all Foldens float cleanly above any open window, and tuck back onto the desktop on the next press.",
      f1Li1: "Drag and drop files straight from a Folden into open windows",
      f1Li2: "Stays protected across Win + D show-desktop shortcuts",
      f1Li3: "Customizable hotkey in Settings → System",
      f2Tag: "Full Customization • Live Preview",
      f2Title: "Tailor every single Folden from the ground up",
      f2Text: "Customize each Folden independently over your wallpaper: background, title-bar, text & content colors, transparency, Acrylic/Aero blur or custom background image, Neon Glow, typography, icon size, borders, and shadows.",
      f2Li1: "Customize the settings icon (color, size, transparency), scrollbar visibility & 4 title-bar positions",
      f2Li2: "Per-Folden view modes (Icons-only, Icons + names, Details) and fast Ctrl + K settings search",
      f2Li3: "20 starter themes + custom .json presets and one-click Style Painter (Shift + Click)",
      f3Tag: "3 View Modes • Folden Connections",
      f3Title: "Icons, Details, and live disk folders",
      f3Text: "Set each Folden independently to Icons + names grid, sortable Details columns, or a compact Icons-only dock with hover tooltips.",
      f3Li1: "Link real disk directories and browse subfolders with back arrow <",
      f3Li2: "Type anytime to filter items live + preview files with QuickLook (Space)",
      f3Li3: "Safe OneDrive cloud-file handling without triggering downloads",
      f4Tag: "Automation • Dynamic View",
      f4Title: "Safe automatic file routing rules",
      f4Text: "Watch folders like Downloads or Desktop by extension and file age. Auto-move matching items or mirror them live using Dynamic View without moving files on disk.",
      f4Li1: "Automatically skips incomplete browser downloads",
      f4Li2: "Blocks unsafe self-routing loops",
      f4Li3: "Optional file age filter in hours, days, or weeks",
      f5Tag: "UX Details • Style Painter",
      f5Title: "Fluent menus, Roll-up, and Style Painter",
      f5Text: "A crisp dark context menu gives one-click access to views, sorting, smooth title-bar roll-up, position locking, and Style Painter with Ctrl + Z undo.",
      f5Li1: "Hold Shift while clicking to paint multiple Foldens in one pass",
      f5Li2: "Magnetic snapping to screen edges, keyboard navigation & native Explorer menu (Shift + RMB)",
      f5Li3: "Virtual Desktops & separate layouts remembered per monitor setup",
      themesTitle: "Full style freedom, 20 presets & 4 title-bar sides",
      themesSub: "Built-in themes are just a starting point — customize every Folden color, text, settings icon, opacity, scrollbar, and title-bar edge (Top, Bottom, Left, Right) to match your wallpaper.",
      themesDarkBtn: "Dark wallpapers (6)",
      themesLightBtn: "Light wallpapers (6)",
      perfTitle: "Lightweight performance verified in Task Manager",
      perfSub: "Folden uses zero background CPU while idle and stays local-first - your files and desktop layout never leave your PC.",
      statCpu: "Idle CPU usage",
      statRam: "RAM footprint",
      statDisk: "Background disk I/O",
      statPort: "No-admin Setup or .zip",
      perfPrivacy: "Export local .foldenbackup snapshots anytime, keep redacted diagnostic logs on disk, and rely on minimal HTTPS calls strictly for optional licensing and SHA-256 verified updates.",
      secTitle: "Security & VirusTotal verification (v3.7.5-beta)",
      secSub: "Transparent scan results for the Portable package, main executable, and Setup.exe installer with full SHA-256 checksums.",
      vtOpenLink: "Open on VirusTotal ↗",
      priceTitle: "Clear Free & Pro model",
      priceSub: "Non-destructive Freemium with an optional 14-day Pro Trial (started manually in Settings). No subscription.",
      compareFilterAll: "All features (22)",
      compareFilterPro: "Pro differences only (16)",
      compareColFeature: "Feature",
      freeBadge: "Always free",
      proBadge: "1 or 3 PCs • One-time 3.x",
      compareFootnote: "Non-destructive downgrade: if your 14-day Trial ends or Pro is deactivated, your files and saved settings stay safely on disk - Pro features simply pause until re-activated.",
      ctaTitle: "Try Folden Pro now in Closed Beta",
      ctaSub: "Pre-release Beta builds are free for testing under the Beta EULA. Request a Beta key or inspect 3.x license tiers.",
      ctaBtnBeta: "Request a Beta key",
      ctaBtnBuy: "Pro license tiers",
      faqTitle: "Frequently asked questions",
      faqSub: "Key answers on file safety, privacy, server communication, architecture, and licensing.",
      faqTabPrivacy: "Files & Privacy",
      faqTabTech: "Architecture & Security",
      faqTabLicensing: "Licensing & Offline",
      faqMoreHint: "Looking for the full technical Q&A?",
      faqMoreLink: "Read the full FAQ on GitHub ↗",
      footerPrivacy: "Privacy Policy",
      footerNote: "No subscription • Windows 10 & 11 • Local-first",
      ariaZoom: "Expand preview",
      ariaBa: "Before and after comparison",
      ariaPrev: "Previous screenshot",
      ariaNext: "Next screenshot",
      ariaClose: "Close preview",
      ariaZoomIn: "Zoom in",
      ariaZoomOut: "Zoom out",
      ariaZoomReset: "Reset zoom",
      ariaMenu: "Toggle menu",
      ariaCompareFilter: "Comparison table filter",
      ariaIncluded: "Included",
      ariaNotIncluded: "Not included"
    }
  };

  function detectInitialLang() {
    try {
      var qs = new URLSearchParams(window.location.search).get("lang");
      if (qs === "pl" || qs === "en") {
        localStorage.setItem("folden_lang", qs);
        return qs;
      }
      var saved = localStorage.getItem("folden_lang");
      if (saved === "pl" || saved === "en") return saved;
    } catch (e) {}
    var navLang = String(navigator.language || "en").toLowerCase();
    return navLang.indexOf("pl") === 0 ? "pl" : "en";
  }

  var state = {
    lang: detectInitialLang(),
    themeVariant: "dark",
    vtTab: "portable",
    compareFilter: "all",
    faqTab: "privacy",
    lightboxIndex: -1
  };

  function renderLanguage() {
    var dict = I18N[state.lang] || I18N.pl;
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    var langBtns = document.querySelectorAll("[data-set-lang]");
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].classList.toggle("active", langBtns[j].getAttribute("data-set-lang") === state.lang);
    }

    var workerLinks = document.querySelectorAll('a[href*="folden-license.folden.workers.dev"]');
    for (var w = 0; w < workerLinks.length; w++) {
      try {
        var u = new URL(workerLinks[w].href);
        u.searchParams.set("lang", state.lang);
        workerLinks[w].href = u.toString();
      } catch (e) {}
    }

    var shotFrames = document.querySelectorAll(".shot-frame[data-lightbox-index]");
    for (var s = 0; s < shotFrames.length; s++) {
      shotFrames[s].setAttribute("aria-label", dict.ariaZoom);
    }
    if (baRange) baRange.setAttribute("aria-label", dict.ariaBa);
    var navToggle = document.getElementById("navToggleBtn");
    if (navToggle) navToggle.setAttribute("aria-label", dict.ariaMenu);
    var compareFilterBar = document.getElementById("compareFilterBar");
    if (compareFilterBar) compareFilterBar.setAttribute("aria-label", dict.ariaCompareFilter);
    var lbZoomOut = document.getElementById("lbZoomOutBtn");
    if (lbZoomOut) lbZoomOut.setAttribute("aria-label", dict.ariaZoomOut);
    var lbZoomReset = document.getElementById("lbZoomResetBtn");
    if (lbZoomReset) lbZoomReset.setAttribute("aria-label", dict.ariaZoomReset);
    var lbZoomIn = document.getElementById("lbZoomInBtn");
    if (lbZoomIn) lbZoomIn.setAttribute("aria-label", dict.ariaZoomIn);
    if (lbPrevBtn) lbPrevBtn.setAttribute("aria-label", dict.ariaPrev);
    if (lbNextBtn) lbNextBtn.setAttribute("aria-label", dict.ariaNext);
    if (lbCloseBtn) lbCloseBtn.setAttribute("aria-label", dict.ariaClose);

    renderThemeGallery();
    renderVt();
    renderCompareTable();
    renderFaq();
    if (baRange) updateBaBadges(Number(baRange.value));

    if (state.lightboxIndex >= 0) {
      renderLightbox();
    }
  }

  function renderThemeGallery() {
    var isLight = state.themeVariant === "light";
    var img = document.getElementById("themeGalleryImg");
    var btn = document.getElementById("themeGalleryBtn");
    var tagsWrap = document.getElementById("presetTags");

    if (img) {
      img.src = isLight
        ? "./assets/screenshots/06b-presets-light.webp"
        : "./assets/screenshots/06-presets-dark.webp";
    }
    if (btn) {
      btn.setAttribute("data-lightbox-index", isLight ? "7" : "6");
    }

    var segBtns = document.querySelectorAll("[data-theme-variant]");
    for (var i = 0; i < segBtns.length; i++) {
      var isSel = segBtns[i].getAttribute("data-theme-variant") === state.themeVariant;
      segBtns[i].classList.toggle("active", isSel);
      segBtns[i].setAttribute("aria-selected", isSel ? "true" : "false");
    }

    if (tagsWrap) {
      var list = isLight ? LIGHT_PRESETS : DARK_PRESETS;
      tagsWrap.innerHTML = "";
      for (var k = 0; k < list.length; k++) {
        var span = document.createElement("span");
        span.className = "preset-tag";
        span.textContent = list[k];
        tagsWrap.appendChild(span);
      }
    }
  }

  function renderVt() {
    var scan = VT_SCANS[state.vtTab] || VT_SCANS.portable;
    var badge = document.getElementById("vtStatusBadge");
    var meta = document.getElementById("vtFileMeta");
    var sha = document.getElementById("vtSha");
    var link = document.getElementById("vtReportLink");
    var shotBtn = document.getElementById("vtShotBtn");
    var shotImg = document.getElementById("vtShotImg");
    var noteBox = document.getElementById("vtNoteBox");

    if (badge) {
      badge.className = "vt-badge " + scan.badgeKind;
      badge.textContent = state.lang === "pl" ? scan.badgePl : scan.badgeEn;
    }
    if (meta) meta.textContent = scan.meta;
    if (sha) sha.textContent = "SHA-256: " + scan.sha256;
    if (link) link.href = scan.vtUrl;
    if (shotBtn) shotBtn.setAttribute("data-lightbox-index", String(scan.slideIndex));
    if (shotImg) shotImg.src = scan.src;
    if (noteBox) noteBox.textContent = state.lang === "pl" ? scan.notePl : scan.noteEn;

    var vtBtns = document.querySelectorAll("[data-vt-tab]");
    for (var i = 0; i < vtBtns.length; i++) {
      var isSel = vtBtns[i].getAttribute("data-vt-tab") === state.vtTab;
      vtBtns[i].classList.toggle("active", isSel);
      vtBtns[i].setAttribute("aria-selected", isSel ? "true" : "false");
    }
  }

  function buildCompareCell(spec, tierLabel, isProCol, isPl, dict) {
    var td = document.createElement("td");
    td.className = "compare-val-cell" + (isProCol ? " col-pro" : "");
    td.setAttribute("data-tier-label", tierLabel);

    var inner = document.createElement("span");
    inner.className = "compare-val-inner";

    if (spec.kind === "yes") {
      var check = document.createElement("span");
      check.className = "status-check";
      check.textContent = "✓";
      var labelText = isPl ? spec.textPl : spec.textEn;
      if (labelText) {
        check.setAttribute("aria-hidden", "true");
        inner.appendChild(check);
        var txt = document.createElement("span");
        txt.className = "status-label";
        txt.textContent = labelText;
        inner.appendChild(txt);
      } else {
        check.setAttribute("aria-label", dict.ariaIncluded);
        inner.appendChild(check);
      }
    } else if (spec.kind === "no") {
      var dash = document.createElement("span");
      dash.className = "status-dash";
      dash.textContent = "—";
      dash.setAttribute("aria-label", dict.ariaNotIncluded);
      inner.appendChild(dash);
    } else if (spec.kind === "partial" || spec.kind === "pro-chip") {
      var chip = document.createElement("span");
      chip.className = "tier-chip " + (spec.kind === "pro-chip" ? "is-pro" : "is-partial");
      chip.textContent = isPl ? spec.textPl : spec.textEn;
      inner.appendChild(chip);
    }

    td.appendChild(inner);
    return td;
  }

  function renderCompareTable() {
    var tbody = document.getElementById("compareTableBody");
    var isPl = state.lang === "pl";
    var dict = I18N[state.lang] || I18N.pl;
    var onlyPro = state.compareFilter === "pro";

    var filterBtns = document.querySelectorAll("[data-compare-filter]");
    for (var f = 0; f < filterBtns.length; f++) {
      var isSel = filterBtns[f].getAttribute("data-compare-filter") === state.compareFilter;
      filterBtns[f].classList.toggle("active", isSel);
      filterBtns[f].setAttribute("aria-selected", isSel ? "true" : "false");
    }

    if (!tbody) return;
    tbody.innerHTML = "";

    for (var c = 0; c < COMPARE_CATEGORIES.length; c++) {
      var cat = COMPARE_CATEGORIES[c];
      var visibleRows = [];
      for (var r = 0; r < cat.rows.length; r++) {
        if (!onlyPro || cat.rows[r].diff) {
          visibleRows.push(cat.rows[r]);
        }
      }
      if (!visibleRows.length) continue;

      var catTr = document.createElement("tr");
      catTr.className = "compare-cat-row";
      var catTh = document.createElement("th");
      catTh.setAttribute("scope", "colgroup");
      catTh.setAttribute("colspan", "3");
      catTh.textContent = isPl ? cat.titlePl : cat.titleEn;
      catTr.appendChild(catTh);
      tbody.appendChild(catTr);

      for (var v = 0; v < visibleRows.length; v++) {
        var row = visibleRows[v];
        var tr = document.createElement("tr");
        tr.className = "compare-row";

        var featTh = document.createElement("th");
        featTh.setAttribute("scope", "row");
        featTh.className = "compare-feat-cell";

        var nameSpan = document.createElement("span");
        nameSpan.className = "compare-feat-name";
        nameSpan.textContent = isPl ? row.namePl : row.nameEn;
        featTh.appendChild(nameSpan);

        var descText = isPl ? row.descPl : row.descEn;
        if (descText) {
          var descSpan = document.createElement("span");
          descSpan.className = "compare-feat-desc";
          descSpan.textContent = descText;
          featTh.appendChild(descSpan);
        }

        tr.appendChild(featTh);
        tr.appendChild(buildCompareCell(row.free, "Free", false, isPl, dict));
        tr.appendChild(buildCompareCell(row.pro, "Pro", true, isPl, dict));
        tbody.appendChild(tr);
      }
    }
  }

  function renderFaq() {
    var list = FAQ_ITEMS[state.faqTab] || FAQ_ITEMS.privacy;
    var wrap = document.getElementById("faqList");
    var fullLink = document.getElementById("faqFullLink");
    var isPl = state.lang === "pl";

    if (fullLink) {
      fullLink.href = isPl
        ? "https://github.com/Dominadio/Folden.app/blob/main/FAQ.pl.md"
        : "https://github.com/Dominadio/Folden.app/blob/main/FAQ.md";
    }

    var faqBtns = document.querySelectorAll("[data-faq-tab]");
    for (var i = 0; i < faqBtns.length; i++) {
      var isSel = faqBtns[i].getAttribute("data-faq-tab") === state.faqTab;
      faqBtns[i].classList.toggle("active", isSel);
      faqBtns[i].setAttribute("aria-selected", isSel ? "true" : "false");
    }

    if (!wrap) return;
    wrap.innerHTML = "";
    for (var j = 0; j < list.length; j++) {
      var item = list[j];
      var details = document.createElement("details");
      details.className = "faq-item";
      if (j === 0) details.open = true;

      var summary = document.createElement("summary");
      summary.textContent = isPl ? item.qPl : item.qEn;

      var answer = document.createElement("p");
      answer.className = "faq-answer";
      answer.textContent = isPl ? item.aPl : item.aEn;

      details.appendChild(summary);
      details.appendChild(answer);
      wrap.appendChild(details);
    }
  }

  var LB_MIN_ZOOM = 1;
  var LB_MAX_ZOOM = 4;
  var lbZoom = 1;
  var lbTx = 0;
  var lbTy = 0;
  var lbMedia = document.getElementById("lightboxMedia");
  var lbImgEl = document.getElementById("lightboxImg");
  var lbZoomResetBtn = document.getElementById("lbZoomResetBtn");
  var lbZoomInBtn = document.getElementById("lbZoomInBtn");
  var lbZoomOutBtn = document.getElementById("lbZoomOutBtn");
  var lbPointers = new Map();
  var lbPinchStartDist = 0;
  var lbPinchStartZoom = 1;
  var lbDragMoved = false;
  var lbHadPinch = false;
  var lbDownPoint = null;
  var lbLastSinglePoint = null;

  function clampLightboxPan() {
    if (!lbMedia || !lbImgEl) return;
    var mw = lbMedia.clientWidth;
    var mh = lbMedia.clientHeight;
    var bw = lbImgEl.offsetWidth || mw;
    var bh = lbImgEl.offsetHeight || mh;
    var maxTx = Math.max(0, (bw * lbZoom - mw) / 2);
    var maxTy = Math.max(0, (bh * lbZoom - mh) / 2);
    lbTx = Math.max(-maxTx, Math.min(maxTx, lbTx));
    lbTy = Math.max(-maxTy, Math.min(maxTy, lbTy));
  }

  function applyLightboxTransform() {
    clampLightboxPan();
    if (lbImgEl) {
      lbImgEl.style.transform = "translate3d(" + lbTx.toFixed(1) + "px, " + lbTy.toFixed(1) + "px, 0) scale(" + lbZoom.toFixed(4) + ")";
    }
    if (lbMedia) {
      lbMedia.classList.toggle("is-zoomed", lbZoom > 1.01);
    }
    if (lbZoomResetBtn) {
      lbZoomResetBtn.textContent = String(Math.round(lbZoom * 100)) + "%";
    }
    if (lbZoomOutBtn) lbZoomOutBtn.disabled = lbZoom <= LB_MIN_ZOOM + 0.01;
    if (lbZoomInBtn) lbZoomInBtn.disabled = lbZoom >= LB_MAX_ZOOM - 0.01;
  }

  function resetLightboxZoom() {
    lbZoom = 1;
    lbTx = 0;
    lbTy = 0;
    applyLightboxTransform();
  }

  function zoomLightboxTo(nextScale, clientX, clientY) {
    var clamped = Math.max(LB_MIN_ZOOM, Math.min(LB_MAX_ZOOM, nextScale));
    if (clamped <= 1.02) {
      resetLightboxZoom();
      return;
    }
    if (lbMedia && typeof clientX === "number" && typeof clientY === "number") {
      var rect = lbMedia.getBoundingClientRect();
      var px = clientX - (rect.left + rect.width / 2);
      var py = clientY - (rect.top + rect.height / 2);
      var ratio = clamped / lbZoom;
      lbTx = px - (px - lbTx) * ratio;
      lbTy = py - (py - lbTy) * ratio;
    }
    lbZoom = clamped;
    applyLightboxTransform();
  }

  function getPinchMetrics() {
    var pts = Array.from(lbPointers.values());
    var dx = pts[1].x - pts[0].x;
    var dy = pts[1].y - pts[0].y;
    return {
      dist: Math.hypot(dx, dy),
      midX: (pts[0].x + pts[1].x) / 2,
      midY: (pts[0].y + pts[1].y) / 2
    };
  }

  if (lbImgEl) {
    lbImgEl.addEventListener("load", function () {
      applyLightboxTransform();
    });
  }

  if (lbMedia) {
    lbMedia.addEventListener("wheel", function (ev) {
      if (state.lightboxIndex < 0) return;
      ev.preventDefault();
      var factor = ev.deltaY < 0 ? 1.2 : 1 / 1.2;
      zoomLightboxTo(lbZoom * factor, ev.clientX, ev.clientY);
    }, { passive: false });

    lbMedia.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      try { lbMedia.setPointerCapture(ev.pointerId); } catch (e) {}
      lbPointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (lbPointers.size === 1) {
        lbDragMoved = false;
        lbHadPinch = false;
        lbDownPoint = { x: ev.clientX, y: ev.clientY };
        lbLastSinglePoint = { x: ev.clientX, y: ev.clientY };
        if (lbZoom > 1.01) lbMedia.classList.add("is-dragging");
      } else if (lbPointers.size === 2) {
        lbHadPinch = true;
        lbMedia.classList.remove("is-dragging");
        var m = getPinchMetrics();
        lbPinchStartDist = m.dist || 1;
        lbPinchStartZoom = lbZoom;
      }
    });

    lbMedia.addEventListener("pointermove", function (ev) {
      if (!lbPointers.has(ev.pointerId)) return;
      lbPointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (lbPointers.size === 2) {
        var m = getPinchMetrics();
        if (lbPinchStartDist > 0) {
          zoomLightboxTo(lbPinchStartZoom * (m.dist / lbPinchStartDist), m.midX, m.midY);
        }
      } else if (lbPointers.size === 1 && lbLastSinglePoint) {
        var dx = ev.clientX - lbLastSinglePoint.x;
        var dy = ev.clientY - lbLastSinglePoint.y;
        if (lbDownPoint && Math.hypot(ev.clientX - lbDownPoint.x, ev.clientY - lbDownPoint.y) > 6) {
          lbDragMoved = true;
        }
        if (lbZoom > 1.01) {
          lbTx += dx;
          lbTy += dy;
          applyLightboxTransform();
        }
        lbLastSinglePoint = { x: ev.clientX, y: ev.clientY };
      }
    });

    function onPointerEnd(ev) {
      if (!lbPointers.has(ev.pointerId)) return;
      var wasSingleTap = lbPointers.size === 1 && !lbDragMoved && !lbHadPinch && ev.type === "pointerup";
      lbPointers.delete(ev.pointerId);
      try { lbMedia.releasePointerCapture(ev.pointerId); } catch (e) {}
      if (lbPointers.size === 1) {
        var rem = Array.from(lbPointers.values())[0];
        lbLastSinglePoint = { x: rem.x, y: rem.y };
      } else {
        lbLastSinglePoint = null;
        lbMedia.classList.remove("is-dragging");
      }
      if (wasSingleTap) {
        if (lbZoom > 1.05) {
          resetLightboxZoom();
        } else {
          zoomLightboxTo(2.25, ev.clientX, ev.clientY);
        }
      }
    }

    lbMedia.addEventListener("pointerup", onPointerEnd);
    lbMedia.addEventListener("pointercancel", onPointerEnd);
  }

  function renderLightbox() {
    var modal = document.getElementById("lightboxModal");
    if (!modal) return;
    if (state.lightboxIndex < 0) {
      modal.classList.add("hidden");
      document.body.classList.remove("lb-open");
      return;
    }
    var idx = ((state.lightboxIndex % SLIDES.length) + SLIDES.length) % SLIDES.length;
    state.lightboxIndex = idx;
    var slide = SLIDES[idx];
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    var cnt = document.getElementById("lbCounter");
    var text = state.lang === "pl" ? slide.pl : slide.en;
    if (img) {
      img.src = slide.src;
      img.alt = text;
    }
    if (cap) cap.textContent = text;
    if (cnt) cnt.textContent = String(idx + 1) + " / " + String(SLIDES.length);
    modal.classList.remove("hidden");
    document.body.classList.add("lb-open");
    applyLightboxTransform();
  }

  function openLightbox(idx) {
    state.lightboxIndex = Number(idx) || 0;
    resetLightboxZoom();
    renderLightbox();
  }

  function closeLightbox() {
    state.lightboxIndex = -1;
    resetLightboxZoom();
    renderLightbox();
  }

  var baRange = document.getElementById("baRange");
  var baSlider = document.getElementById("baSlider");
  var baBadgeLeft = document.getElementById("baBadgeLeft");
  var baBadgeRight = document.getElementById("baBadgeRight");

  function updateBaBadges(percent) {
    if (!baSlider) return;
    var w = baSlider.clientWidth;
    if (!w) return;
    var dividerX = (percent / 100) * w;
    if (baBadgeLeft) {
      var leftRightEdge = baBadgeLeft.offsetLeft + baBadgeLeft.offsetWidth;
      baBadgeLeft.classList.toggle("is-hidden", dividerX < leftRightEdge);
    }
    if (baBadgeRight) {
      var rightLeftEdge = baBadgeRight.offsetLeft;
      baBadgeRight.classList.toggle("is-hidden", dividerX > rightLeftEdge);
    }
  }

  if (baRange && baSlider) {
    baRange.addEventListener("input", function () {
      var val = Number(baRange.value);
      baSlider.style.setProperty("--pos", String(val) + "%");
      updateBaBadges(val);
    });
    window.addEventListener("resize", function () {
      updateBaBadges(Number(baRange.value));
    });
  }

  document.addEventListener("click", function (ev) {
    var langBtn = ev.target.closest("[data-set-lang]");
    if (langBtn) {
      state.lang = langBtn.getAttribute("data-set-lang") === "en" ? "en" : "pl";
      try {
        localStorage.setItem("folden_lang", state.lang);
      } catch (e) {}
      renderLanguage();
      return;
    }

    var themeBtn = ev.target.closest("[data-theme-variant]");
    if (themeBtn) {
      state.themeVariant = themeBtn.getAttribute("data-theme-variant") === "light" ? "light" : "dark";
      renderThemeGallery();
      return;
    }

    var vtBtn = ev.target.closest("[data-vt-tab]");
    if (vtBtn) {
      var key = vtBtn.getAttribute("data-vt-tab");
      state.vtTab = VT_SCANS[key] ? key : "portable";
      renderVt();
      return;
    }

    var compareBtn = ev.target.closest("[data-compare-filter]");
    if (compareBtn) {
      state.compareFilter = compareBtn.getAttribute("data-compare-filter") === "pro" ? "pro" : "all";
      renderCompareTable();
      return;
    }

    var faqBtn = ev.target.closest("[data-faq-tab]");
    if (faqBtn) {
      var faqKey = faqBtn.getAttribute("data-faq-tab");
      state.faqTab = FAQ_ITEMS[faqKey] ? faqKey : "privacy";
      renderFaq();
      return;
    }

    var lbTrigger = ev.target.closest("[data-lightbox-index]");
    if (lbTrigger) {
      openLightbox(Number(lbTrigger.getAttribute("data-lightbox-index")) || 0);
      return;
    }

    if (ev.target && ev.target.id === "lightboxModal") {
      closeLightbox();
    }
  });

  var lbPrevBtn = document.getElementById("lbPrevBtn");
  var lbNextBtn = document.getElementById("lbNextBtn");
  var lbCloseBtn = document.getElementById("lbCloseBtn");
  var navToggleBtn = document.getElementById("navToggleBtn");
  var mainNavLinks = document.getElementById("mainNavLinks");

  if (navToggleBtn && mainNavLinks) {
    navToggleBtn.addEventListener("click", function () {
      var isOpen = mainNavLinks.classList.toggle("is-open");
      navToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    mainNavLinks.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) {
        mainNavLinks.classList.remove("is-open");
        navToggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (lbZoomInBtn) lbZoomInBtn.addEventListener("click", function () { zoomLightboxTo(lbZoom * 1.35); });
  if (lbZoomOutBtn) lbZoomOutBtn.addEventListener("click", function () { zoomLightboxTo(lbZoom / 1.35); });
  if (lbZoomResetBtn) lbZoomResetBtn.addEventListener("click", resetLightboxZoom);
  if (lbPrevBtn) lbPrevBtn.addEventListener("click", function () { openLightbox(state.lightboxIndex - 1); });
  if (lbNextBtn) lbNextBtn.addEventListener("click", function () { openLightbox(state.lightboxIndex + 1); });
  if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeLightbox);

  window.addEventListener("resize", function () {
    if (state.lightboxIndex >= 0) applyLightboxTransform();
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && mainNavLinks && mainNavLinks.classList.contains("is-open")) {
      mainNavLinks.classList.remove("is-open");
      if (navToggleBtn) navToggleBtn.setAttribute("aria-expanded", "false");
    }
    if (state.lightboxIndex < 0) return;
    if (ev.key === "Escape") closeLightbox();
    else if (ev.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
    else if (ev.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    else if (ev.key === "+" || ev.key === "=") { ev.preventDefault(); zoomLightboxTo(lbZoom * 1.35); }
    else if (ev.key === "-" || ev.key === "_") { ev.preventDefault(); zoomLightboxTo(lbZoom / 1.35); }
    else if (ev.key === "0") { ev.preventDefault(); resetLightboxZoom(); }
  });

  renderThemeGallery();
  renderVt();
  renderLanguage();
})();
