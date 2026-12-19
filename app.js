(function () {
  var DARK_PRESETS = [
    "Stealth Dark OLED",
    "Clean Semitransparent",
    "Frosted Glass Classic",
    "Tokyo Night",
    "Cyberpunk Neon",
    "Sunset Coral"
  ];
  var LIGHT_PRESETS = [
    "Paper Snow",
    "Minimalist White Glass",
    "Frosted Graphite",
    "Pastel Rose Quartz",
    "Warm Alabaster",
    "Sky Daylight Glass"
  ];

  var SLIDES = [
    {
      src: "./assets/screenshots/01-hero-desktop.webp",
      pl: "Główny pulpit Windows 11 z panelami Desktop (Tylko ikony), Games oraz zwiniętymi belkami Roll-up (Projects, Downloads, Media, Archive).",
      en: "Main Windows 11 desktop with Desktop (Icons-only), Games, and sleek rolled-up bars (Projects, Downloads, Media, Archive)."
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
      pl: "Menedżer zadań Windows potwierdzający 0% zużycia CPU i ~27,5 MB RAM w stanie spoczynku.",
      en: "Windows Task Manager confirming 0% CPU and ~27.5 MB RAM usage while idle."
    },
    {
      src: "./assets/screenshots/vt-portable-zip.webp?v=3.8.4",
      pl: "VirusTotal (Folden-v3.8.4-Portable.zip): 0 / 66 wykryć (czysty wynik ze wszystkich silników).",
      en: "VirusTotal (Folden-v3.8.4-Portable.zip): 0 / 66 detections (clean across all security vendors)."
    },
    {
      src: "./assets/screenshots/vt-folden-exe.webp?v=3.8.4",
      pl: "VirusTotal (Folden.exe v3.8.4): 0 / 69 wykryć (czysty wynik ze wszystkich silników).",
      en: "VirusTotal (Folden.exe v3.8.4): 0 / 69 detections (clean across all security vendors)."
    },
    {
      src: "./assets/screenshots/vt-setup-exe.webp?v=3.8.4",
      pl: "VirusTotal (Folden-v3.8.4-Setup.exe): 4 / 69 (fałszywe alarmy heurystyczne/ML dla niepodpisanego instalatora Inno Setup: Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG; Defender, ESET, BitDefender, Avast, AVG i CrowdStrike: czysty).",
      en: "VirusTotal (Folden-v3.8.4-Setup.exe): 4 / 69 (heuristic/ML false positives on unsigned Inno Setup wrapper: Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG; Defender, ESET, BitDefender, Avast, AVG, and CrowdStrike report Undetected)."
    }
  ];

  var VT_SCANS = {
    portable: {
      src: "./assets/screenshots/vt-portable-zip.webp?v=3.8.4",
      sha256: "c4eae622b48a1a8760613e5a1bb7898f239d7491ff6099b67eec6291c05c2cb1",
      vtUrl: "https://www.virustotal.com/gui/file/c4eae622b48a1a8760613e5a1bb7898f239d7491ff6099b67eec6291c05c2cb1",
      meta: "Folden-v3.8.4-Portable.zip • 703.09 KB",
      slideIndex: 9,
      badgeKind: "ok",
      badgePl: "0 / 66 - Czysty",
      badgeEn: "0 / 66 - Clean",
      notePl: "Kompletna paczka Portable (.zip) gotowa do uruchomienia bez instalacji uzyskała czysty wynik 0 / 66 ze wszystkich silników antywirusowych.",
      noteEn: "The zero-install Portable (.zip) package achieved a clean 0 / 66 result across all security vendors."
    },
    exe: {
      src: "./assets/screenshots/vt-folden-exe.webp?v=3.8.4",
      sha256: "56d98be3b76dba18eb3fe2110fb0f72059551090f89228981e412532dfcb9ec2",
      vtUrl: "https://www.virustotal.com/gui/file/56d98be3b76dba18eb3fe2110fb0f72059551090f89228981e412532dfcb9ec2",
      meta: "Folden.exe • 750.50 KB",
      slideIndex: 10,
      badgeKind: "ok",
      badgePl: "0 / 69 - Czysty",
      badgeEn: "0 / 69 - Clean",
      notePl: "Główny plik wykonywalny Folden.exe uzyskał w 100% czysty wynik 0 / 69 ze wszystkich 69 silników antywirusowych (w tym Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, CrowdStrike Falcon, Arctic Wolf i DeepInstinct).",
      noteEn: "The main Folden.exe executable achieved a 100% clean 0 / 69 result across all 69 security vendors (including Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, CrowdStrike Falcon, Arctic Wolf, and DeepInstinct)."
    },
    setup: {
      src: "./assets/screenshots/vt-setup-exe.webp?v=3.8.4",
      sha256: "08d892190a589f07f4befb79293efd7569c0614b4a2b182ab52fd62be254c508",
      vtUrl: "https://www.virustotal.com/gui/file/08d892190a589f07f4befb79293efd7569c0614b4a2b182ab52fd62be254c508",
      meta: "Folden-v3.8.4-Setup.exe • 2.50 MB",
      slideIndex: 11,
      badgeKind: "warn",
      badgePl: "4 / 69 - Fałszywe alarmy Inno Setup",
      badgeEn: "4 / 69 - Inno Setup false positives",
      notePl: "Instalator nie ma jeszcze płatnego certyfikatu EV Code Signing, dlatego 4 silniki ML/heurystyczne (Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG) oznaczają sam wrapper Inno Setup. Główne silniki (Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, Malwarebytes, CrowdStrike Falcon) zgłaszają brak zagrożeń, a zarówno Folden.exe (0 / 69), jak i Portable.zip (0 / 66) są w 100% czyste.",
      noteEn: "The installer is not yet EV code-signed, so 4 generic ML/heuristic engines (Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG) flag the Inno Setup wrapper. Major engines (Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, Malwarebytes, CrowdStrike Falcon) report Undetected, and both Folden.exe (0 / 69) and Portable.zip (0 / 66) score 100% clean."
    }
  };

  var FAQ_ITEMS = {
    privacy: [
      {
        qPl: "Czy Folden wysyła moje pliki, nazwy folderów lub układ pulpitu na serwer?",
        aPl: "Nigdy. Folden działa w modelu local-first. Twoje pliki, zawartość folderów, nazwy i układ Foldenów, własne motywy oraz reguły nigdy nie opuszczają komputera, a lokalne logi nigdy nie są wysyłane automatycznie (jedynie dobrowolnie po zaznaczeniu opt-in w formularzu błędu).",
        qEn: "Does Folden upload my files, folder names, or desktop layout?",
        aEn: "Never. Folden is local-first. Your personal files, folder contents, Folden names and layouts, custom themes, and rules never leave your PC, and local logs are never uploaded automatically (only voluntarily if you opt in inside the Feedback dialog)."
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
        aPl: "Nie ma żadnej telemetrii, reklam ani automatycznego wysyłania raportów błędów. Lokalne logi w folderze Logs zostają na dysku, same czyszczą się po 14 dniach i automatycznie usuwają nazwę komputera, użytkownika, ścieżki %USERPROFILE%/dysków/UNC, nazwy Foldenów, e-maile oraz klucze licencyjne (a przy ręcznym Feedbacku checkbox logów jest domyślnie odznaczony z podglądem).",
        qEn: "Does Folden collect telemetry, and what is stored in local logs?",
        aEn: "There is no telemetry, no ads, and no automatic crash-report uploads. Local logs under Logs stay on disk, prune themselves after 14 days, and automatically redact machine/user names, %USERPROFILE%/drive/UNC paths, Folden names, emails, and license keys (and manual Feedback keeps logs unchecked by default with preview)."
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
        qPl: "Czy Folden działa poprawnie z Wallpaper Engine?",
        aPl: "Tak. Foldeny działają jako lekkie okna zakotwiczone w warstwie pulpitu nad animowaną tapetą, bez wstrzykiwania kodu do explorer.exe. Przezroczystość, rozmycie Acrylic i Aero, poświata neonowa, Quick Flop (Alt + ~) oraz ochrona widoczności przy Win + D współpracują poprawnie z Wallpaper Engine.",
        qEn: "Does Folden work properly with Wallpaper Engine?",
        aEn: "Yes. Foldens run as lightweight desktop-layer windows anchored above live wallpapers without injecting code into explorer.exe. Transparency, Acrylic/Aero blur, Neon Glow, Quick Flop (Alt + ~), and Win + D visibility protection all work smoothly alongside Wallpaper Engine."
      },
      {
        qPl: "Jak Folden osiąga 0.0% CPU w spoczynku?",
        aPl: "Aplikacja jest zbudowana w C# na wbudowanym w Windows .NET Framework 4.7.2, bez ciężkiego silnika Electron czy Chromium. Działa w modelu sterowanym zdarzeniami: brak pętli pollingowych w tle, timery animacji zatrzymują się od razu po zakończeniu ruchu, a rozmycie Acrylic i Aero renderuje sprzętowo systemowy kompozytor DWM.",
        qEn: "How does Folden achieve 0.0% idle CPU usage?",
        aEn: "Folden is built in C# on Windows' built-in .NET Framework 4.7.2 with no Electron or Chromium overhead. It is strictly event-driven with no background polling loops: animation timers stop the moment transitions finish, and Acrylic/Aero blur is hardware-composited by Windows DWM."
      },
      {
        qPl: "Dlaczego Windows SmartScreen może wyświetlić ostrzeżenie przy pierwszym uruchomieniu?",
        aPl: "Folden to niezależny projekt, który nie ma jeszcze płatnego certyfikatu EV Code Signing. Dla świeżo opublikowanych plików wykonywalnych Windows Defender SmartScreen potrafi pokazać standardowe okno „System Windows ochronił ten komputer” (nieznany wydawca). Wystarczy kliknąć „Więcej informacji” → „Uruchom mimo to”. Przed uruchomieniem możesz zweryfikować sumę SHA-256 pliku poleceniem PowerShell Get-FileHash i porównać ją z oficjalnym plikiem SHA256SUMS.txt oraz wynikami VirusTotal powyżej.",
        qEn: "Why might Windows SmartScreen show a warning on first launch?",
        aEn: "Folden is an independent project without a paid EV Code Signing certificate yet. For newly published executables without broad download reputation, Windows Defender SmartScreen may display its standard \"Windows protected your PC\" (Unknown publisher) prompt. Click \"More info\" → \"Run anyway\" to proceed. You can verify the file's SHA-256 checksum beforehand with PowerShell Get-FileHash against the official SHA256SUMS.txt and the VirusTotal reports above."
      },
      {
        qPl: "Dlaczego na VirusTotal pojawiają się pojedyncze fałszywe alarmy dla Setup.exe (4/69), skoro Folden.exe (0/69) i Portable.zip (0/66) są czyste?",
        aPl: "Folden nie ma jeszcze płatnego certyfikatu EV Code Signing, dlatego kilka silników ML/heurystycznych (Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG) potrafi oznaczyć sam wrapper instalatora Inno Setup. Wszystkie główne antywirusy (Windows Defender, ESET-NOD32, BitDefender, Avast, AVG, Malwarebytes i CrowdStrike Falcon) raportują brak zagrożeń, a zarówno Folden.exe (0 / 69), jak i pełna paczka Portable.zip (0 / 66) są w 100% czyste. Wbudowany aktualizator dodatkowo sprawdza sumy SHA-256 każdej pobranej paczki.",
        qEn: "Why does Setup.exe (4/69) show isolated VirusTotal flags while Folden.exe (0/69) and Portable.zip (0/66) are clean?",
        aEn: "Folden is not yet signed with a paid EV Code Signing certificate, so a few generic ML/heuristic engines (Arctic Wolf, DeepInstinct, SecureAge, Skyhigh SWG) occasionally flag the Inno Setup installer wrapper. All major vendors (Windows Defender, ESET-NOD32, BitDefender, Avast, AVG, Malwarebytes, and CrowdStrike Falcon) report Undetected, while both Folden.exe (0 / 69) and Portable.zip (0 / 66) score 100% clean. The built-in updater also verifies SHA-256 checksums for every download."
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
      titlePl: "Wygląd, szkło i presety",
      titleEn: "Appearance, glass & presets",
      rows: [
        {
          namePl: "Wbudowane i własne presety",
          descPl: "Zapisywanie własnych presetów oraz import i eksport stylów w formacie .json",
          nameEn: "Built-in & custom presets",
          descEn: "Save your own presets plus import and export .json style files",
          diff: true,
          free: { kind: "partial", textPl: "4 bazowe", textEn: "4 starter presets" },
          pro: { kind: "pro-chip", textPl: "Wszystkie 20 + .json", textEn: "All 20 + .json" }
        },
        {
          namePl: "Kolory, przezroczystość, obramowania i rozmiar ikon",
          descPl: "Zaokrąglenie rogów, cień, pasek przewijania i przycisk ustawień",
          nameEn: "Colors, opacity, borders & icon size",
          descEn: "Corner radius, drop shadow, scrollbar visibility, and settings button",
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
          namePl: "Malarz stylów",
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
          namePl: "Połączenia Foldenu",
          descPl: "Podpinanie folderów z dysku, przeglądanie podfolderów i powrót strzałką <",
          nameEn: "Folden Connections",
          descEn: "Link real disk folders, browse subfolders, and return with <",
          diff: true,
          free: { kind: "no" },
          pro: { kind: "yes" }
        },
        {
          namePl: "Reguły plików i Widok dynamiczny",
          descPl: "Obserwacja folderów wg rozszerzeń i wieku: przenoszenie lub podgląd na żywo",
          nameEn: "File rules & Dynamic View",
          descEn: "Watch folders by extension and file age: auto-move or mirror live",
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
          namePl: "Zwijanie do belki",
          descPl: "Dwuklik belki (Free) lub automatyczne zwijanie po zjechaniu kursora (Pro)",
          nameEn: "Collapse to bar",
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
      skipToContent: "Przejdź do treści",
      pageTitle: "Folden - lekki organizer pulpitu dla Windows 10 i 11",
      navBeforeAfter: "Przed / Po",
      navFeatures: "Funkcje",
      navThemes: "Presety",
      navPerformance: "Wydajność",
      navSecurity: "VirusTotal",
      navPricing: "Free vs Pro",
      navFaq: "FAQ",
      navBetaProgram: "Program Beta",
      navCta: "Pobierz v3.8.4",
      heroEyebrow: "Folden v3.8.4 Stable • Windows 10 / 11 • 0.0% CPU w spoczynku",
      heroHeading: "Porządek na pulpicie w\u00A0półprzezroczystych Foldenach",
      heroLead: "Grupuj skróty, pliki i\u00A0foldery z\u00A0dysku w\u00A0osobno stylowanych Foldenach ze szkłem Acrylic i\u00A0Aero. W\u00A0spoczynku zużywa 0.0% CPU, a\u00A0skrót Alt\u00A0+\u00A0~ przywołuje pulpit nad każde okno.",
      heroBtnSetup: "Pobierz Setup.exe (v3.8.4)",
      heroBtnPortable: "Wersja Portable (.zip)",
      heroReleasesLink: "GitHub Releases & SHA256SUMS.txt ↗",
      heroBtnCompare: "Zobacz porównanie Przed / Po",
      ssSummary: "Windows SmartScreen przy pierwszym uruchomieniu? Zobacz jak uruchomić",
      ssIntro: "Folden to niezależny projekt bez płatnego certyfikatu EV Code Signing, więc Windows może wyświetlić komunikat „System Windows ochronił ten komputer” przy świeżym wydaniu.",
      ssStep1: "Kliknij „Więcej informacji” w oknie SmartScreen.",
      ssStep2: "Kliknij „Uruchom mimo to”, aby uruchomić instalator lub Folden.exe.",
      ssStep3Prefix: "Chcesz zweryfikować plik przed uruchomieniem? Użyj",
      ssStep3Code: "Get-FileHash <plik> -Algorithm SHA256",
      ssStep3Mid: "i porównaj z wynikami w sekcji",
      ssStep3Link: "VirusTotal i SHA-256 ↓",
      heroBetaPrefix: "Wersja Free i opcjonalny 14-dniowy Trial Pro. Sprzedaż Pro 4.x ruszy wkrótce (seria 3.8.x zaktualizuje się automatycznie do 4.0). Chcesz przetestować funkcje Pro i wydania Beta za darmo?",
      heroBetaSignupLink: "Zapisz się po klucz beta →",
      heroHaveKeyLink: "Mam klucz beta →",
      pillCpu: "0.0% CPU w spoczynku",
      pillWin: "Windows 10 (1809+) & Windows 11 • .NET 4.7.2 • PL / EN",
      pillLocal: "Local-first • Setup + Portable",
      zoomHint: "Kliknij, aby powiększyć",
      baTitle: "Z\u00A0chaosu ikon w\u00A0uporządkowany pulpit",
      baSub: "Przesuń suwak, aby porównać ten sam pulpit Windows przed uruchomieniem Foldena i po ułożeniu ikon w zadokowanych Foldenach.",
      baBefore: "Przed Foldenem",
      baAfter: "Z\u00A0Foldenem",
      featTitle: "Zaprojektowany do szybkiej pracy na Windows",
      featSub: "Wszystko schodzi z\u00A0drogi, gdy tego nie potrzebujesz. Foldeny przywołujesz skrótem i\u00A0zwijasz dwuklikiem.",
      f1Tag: "Quick Flop • Alt + ~",
      f1Title: "Przywołaj pulpit nad dowolne okno",
      f1Text: "Naciśnij Alt\u00A0+\u00A0~ w\u00A0dowolnym miejscu, aby wysunąć wszystkie Foldeny nad otwarte okna. Kolejne naciśnięcie chowa je z\u00A0powrotem na pulpit.",
      f1Li1: "Przeciągaj pliki bezpośrednio z Foldena do otwartych aplikacji",
      f1Li2: "Ochrona widoczności przy Win + D oraz pełna kompatybilność z Wallpaper Engine",
      f1Li3: "Konfigurowalny skrót klawiszowy w Ustawienia → System",
      f2Tag: "Pełna personalizacja • Podgląd na żywo",
      f2Title: "Dowolny wygląd każdego Foldena od zera",
      f2Text: "Każdy Folden dostosujesz niezależnie z podglądem na żywo na tapecie: kolory tła, belki, tekstu i treści, przezroczystość, rozmycie Acrylic/Aero lub własny obraz tła, poświatę neonową, czcionki, rozmiar ikon oraz obramowania.",
      f2Li1: "Konfigurowalny przycisk ustawień, pasek przewijania i\u00A04 krawędzie belki tytułowej",
      f2Li2: "Niezależny tryb wyświetlania (Tylko ikony, Ikony + nazwy, Szczegóły) i wyszukiwarka Ctrl + K",
      f2Li3: "20 presetów na start, własne presety .json i\u00A0Malarz stylów",
      f3Tag: "3 tryby widoku • Połączenia Foldenu",
      f3Title: "3 tryby widoku i\u00A0Połączenia Foldenu",
      f3Text: "Każdy Folden może mieć własny tryb wyświetlania: siatkę Ikony + nazwy, listę Szczegóły z kolumnami i sortowaniem albo kompaktowy dok Tylko ikony z podpowiedzią po najechaniu.",
      f3Li1: "Podpinaj fizyczne foldery dyskowe, wchodź w podfoldery dwuklikiem i wracaj strzałką <",
      f3Li2: "Filtr na żywo z klawiatury oraz podgląd QuickLook (Spacja)",
      f3Li3: "Bezpieczna obsługa plików OneDrive bez wymuszania pobierania",
      f4Tag: "Automatyzacja • Widok dynamiczny",
      f4Title: "Automatyczne reguły plików bez ryzyka",
      f4Text: "Obserwuj Pobrane lub Pulpit według rozszerzeń i\u00A0wieku plików. Przenoś je automatycznie albo pokazuj na żywo w\u00A0Widoku dynamicznym bez ruszania oryginałów.",
      f4Li1: "Automatyczne pomijanie niedokończonych pobrań z przeglądarki",
      f4Li2: "Blokada niebezpiecznych pętli reguł plików",
      f4Li3: "Filtr maksymalnego wieku plików w godzinach, dniach lub tygodniach",
      f5Tag: "Detale UX • Malarz stylów",
      f5Title: "Menu Fluent, zwijanie do belki i\u00A0Malarz stylów",
      f5Text: "Spójne ciemne menu kontekstowe pod prawym przyciskiem myszy daje błyskawiczny dostęp do sortowania, zwijania do belki, blokowania pozycji i\u00A0Malarza stylów z obsługą Ctrl + Z.",
      f5Li1: "Shift + Klik maluje tym samym stylem wiele Foldenów naraz",
      f5Li2: "Magnetyczne przyciąganie do krawędzi, nawigacja klawiaturą i menu Windows (Shift + PPM)",
      f5Li3: "Pulpity wirtualne i profile układów zapamiętywane osobno dla konfiguracji monitorów",
      themesTitle: "Pełna swoboda stylów, 20 presetów i\u00A04 pozycje belki",
      themesSub: "Gotowe presety to tylko punkt wyjścia. Każdy kolor Foldena, tekst, przycisk ustawień, przezroczystość, pasek przewijania i pozycję belki (góra, dół, lewo, prawo) ustawisz pod swoją tapetę.",
      themesDarkBtn: "Ciemne tapety · 6",
      themesLightBtn: "Jasne tapety · 6",
      perfTitle: "Lekkość potwierdzona w\u00A0Menedżerze zadań",
      perfSub: "Folden nie obciąża procesora w\u00A0spoczynku i\u00A0działa lokalnie. Twoje pliki i\u00A0układ pulpitu nigdy nie opuszczają urządzenia.",
      statCpu: "CPU w spoczynku",
      statRam: "Pamięci RAM",
      statDisk: "Użycia dysku w tle",
      statPort: "Setup bez admina lub .zip",
      perfPrivacy: "Kopie zapasowe konfiguracji (.foldenbackup) zapisujesz lokalnie, logi diagnostyczne maskują ścieżki %USERPROFILE% i klucze, a komunikacja sieciowa ogranicza się wyłącznie do opcjonalnej licencji i aktualizacji SHA-256.",
      secTitle: "Bezpieczeństwo i\u00A0skany VirusTotal (v3.8.4)",
      secSub: "Transparentne wyniki skanów dla wydania v3.8.4 (Portable, Folden.exe i Setup.exe) wraz z sumami SHA-256.",
      vtCopySha: "Kopiuj SHA-256",
      vtCopiedSha: "Skopiowano ✓",
      vtOpenLink: "Otwórz w VirusTotal ↗",
      secSsTitle: "Windows Defender SmartScreen: dlaczego może się pojawić?",
      secSsBody: "Folden jest rozwijany niezależnie i nie jest jeszcze podpisany płatnym certyfikatem EV Code Signing, dlatego system Windows może wyświetlić ostrzeżenie „Nieznany wydawca” dla świeżo opublikowanego instalatora lub pliku wykonywalnego. Aby uruchomić program, kliknij „Więcej informacji” → „Uruchom mimo to”. Przed uruchomieniem możesz porównać lokalną sumę SHA-256 (Get-FileHash) z oficjalnym plikiem SHA256SUMS.txt i powyższymi raportami VirusTotal.",
      priceTitle: "Przejrzysty model Free i\u00A0Pro",
      priceSub: "Niedestrukcyjny Freemium z opcjonalnym 14-dniowym okresem próbnym Pro (uruchamianym ręcznie w Ustawieniach). Bez subskrypcji.",
      compareFilterAll: "Wszystkie funkcje · 22",
      compareFilterPro: "Tylko w\u00A0Pro · 16",
      compareColFeature: "Funkcja",
      freeBadge: "Zawsze za darmo",
      proBadge: "1 lub 3 urządzenia • Jednorazowo 4.x",
      compareFootnote: "Bez utraty danych: po zakończeniu 14-dniowego Triala lub dezaktywacji Pro Twoje pliki i ustawienia zostają na dysku. Funkcje Pro po prostu się wstrzymują do ponownej aktywacji.",
      ctaTitle: "Pobierz Stable v3.8.4 lub testuj Pro bezpłatnie w\u00A0programie Beta",
      ctaSub: "Korzystaj z darmowej wersji Free i opcjonalnego 14-dniowego Triala Pro. Zakup Pro 4.x przez Polar.sh z 14-dniową gwarancją zwrotu ruszy wkrótce (seria 3.8.x zaktualizuje się automatycznie do 4.0). Do tego czasu możesz też odebrać darmowy klucz Beta.",
      ctaBtnDownload: "Pobierz v3.8.4",
      ctaBtnBeta: "Poproś o klucz beta",
      ctaBtnBuy: "Warianty Pro",
      faqTitle: "Najczęściej zadawane pytania",
      faqSub: "Najważniejsze odpowiedzi o bezpieczeństwie plików, prywatności, komunikacji z serwerem, architekturze i licencjonowaniu.",
      faqTabPrivacy: "Pliki i prywatność",
      faqTabTech: "Architektura i bezpieczeństwo",
      faqTabLicensing: "Licencja i offline",
      faqMoreHint: "Szukasz szczegółowych odpowiedzi technicznych?",
      faqMoreLink: "Przeczytaj pełne FAQ na GitHubie ↗",
      footerPrivacy: "Polityka prywatności",
      footerEula: "Umowa licencyjna (EULA)",
      footerNote: "Bez subskrypcji • Windows 10 & 11 • Local-first",
      ariaNavMain: "Nawigacja główna",
      ariaNavFooter: "Linki w stopce",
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
      ariaNotIncluded: "Niedostępne",
      altHero: "Pulpit Windows zorganizowany półprzezroczystymi Foldenami",
      altBaAfter: "Pulpit Windows uporządkowany Foldenami",
      altBaBefore: "Pulpit Windows przed uporządkowaniem w Foldenie",
      altF1: "Quick Flop Alt + ~ ponad otwartym oknem VS Code",
      altF2: "Okno ustawień Folden Wygląd obok Foldena na tapecie",
      altF3: "Trzy tryby widoku Folden oraz nawigacja po podfolderach",
      altF4: "Reguły plików i Widok dynamiczny w Foldenie",
      altF5: "Menu kontekstowe Fluent oraz dolny dok Tools",
      altThemeGallery: "Galeria presetów Folden",
      altPerf: "Menedżer zadań Windows pokazujący 0% CPU i 27,5 MB RAM dla procesu Folden",
      altVt: "Wynik skanu VirusTotal dla paczki Folden"
    },
    en: {
      skipToContent: "Skip to content",
      pageTitle: "Folden - lightweight desktop organizer for Windows 10 & 11",
      navBeforeAfter: "Before / After",
      navFeatures: "Features",
      navThemes: "Presets",
      navPerformance: "Performance",
      navSecurity: "VirusTotal",
      navPricing: "Free vs Pro",
      navFaq: "FAQ",
      navBetaProgram: "Beta Program",
      navCta: "Download v3.8.4",
      heroEyebrow: "Folden v3.8.4 Stable • Windows 10 / 11 • 0.0% CPU idle",
      heroHeading: "Keep your desktop tidy in translucent glass Foldens",
      heroLead: "Group shortcuts, files, and disk folders in individually styled Acrylic and Aero Foldens. Uses 0.0% CPU while idle and summons above any window with Alt\u00A0+\u00A0~.",
      heroBtnSetup: "Download Setup.exe (v3.8.4)",
      heroBtnPortable: "Portable build (.zip)",
      heroReleasesLink: "GitHub Releases & SHA256SUMS.txt ↗",
      heroBtnCompare: "See Before / After",
      ssSummary: "Windows SmartScreen on first launch? See how to run it",
      ssIntro: "Folden is an independent project without a paid EV Code Signing certificate, so Windows may show \"Windows protected your PC\" on a freshly published release.",
      ssStep1: "Click \"More info\" in the SmartScreen prompt.",
      ssStep2: "Click \"Run anyway\" to launch the installer or Folden.exe.",
      ssStep3Prefix: "Want to verify the file first? Run",
      ssStep3Code: "Get-FileHash <file> -Algorithm SHA256",
      ssStep3Mid: "and compare against",
      ssStep3Link: "VirusTotal & SHA-256 ↓",
      heroBetaPrefix: "Free edition and opt-in 14-day Pro Trial. Pro 4.x checkout is coming soon (3.8.x builds update automatically to 4.0). Want to test Pro features and Beta builds for free?",
      heroBetaSignupLink: "Request a Beta key →",
      heroHaveKeyLink: "I have a Beta key →",
      pillCpu: "0.0% CPU idle",
      pillWin: "Windows 10 (1809+) & Windows 11 • .NET 4.7.2 • EN / PL",
      pillLocal: "Local-first • Setup + Portable",
      zoomHint: "Click to enlarge",
      baTitle: "Turn icon clutter into a calm workspace",
      baSub: "Drag the slider to compare the exact same Windows desktop before Folden and after grouping items into snapped Foldens.",
      baBefore: "Before Folden",
      baAfter: "With Folden",
      featTitle: "Built for fast everyday Windows workflows",
      featSub: "Everything stays out of your way until you need it. Summon Foldens with a shortcut and collapse them with a double-click.",
      f1Tag: "Quick Flop • Alt + ~",
      f1Title: "Summon your desktop above any app",
      f1Text: "Press Alt\u00A0+\u00A0~ anywhere in Windows to float all Foldens above open windows. Press it again to tuck them back onto the desktop.",
      f1Li1: "Drag and drop files straight from a Folden into open windows",
      f1Li2: "Stays protected across Win + D and works smoothly with Wallpaper Engine",
      f1Li3: "Customizable hotkey in Settings → System",
      f2Tag: "Full customization • Live preview",
      f2Title: "Tailor every single Folden from the ground up",
      f2Text: "Customize each Folden independently over your wallpaper: background, title-bar, text & content colors, transparency, Acrylic/Aero blur or custom background image, Neon Glow, typography, icon size, borders, and shadows.",
      f2Li1: "Customizable settings button, scrollbar visibility, and 4 title-bar edges",
      f2Li2: "Per-Folden view modes (Icons-only, Icons + names, Details) and fast Ctrl + K settings search",
      f2Li3: "20 starter presets, custom .json presets, and one-click Style Painter",
      f3Tag: "3 view modes • Folden Connections",
      f3Title: "3 view modes and Folden Connections",
      f3Text: "Set each Folden independently to Icons + names grid, sortable Details columns, or a compact Icons-only dock with hover tooltips.",
      f3Li1: "Link real disk directories, double-click subfolders to open them, and return with <",
      f3Li2: "Type anytime to filter items live + preview files with QuickLook (Space)",
      f3Li3: "Safe OneDrive cloud-file handling without triggering downloads",
      f4Tag: "Automation • Dynamic View",
      f4Title: "Safe automatic file rules",
      f4Text: "Watch Downloads or Desktop by extension and age. Auto-move matching files or mirror them live in Dynamic View without moving originals.",
      f4Li1: "Automatically skips incomplete browser downloads",
      f4Li2: "Blocks unsafe self-routing loops",
      f4Li3: "Optional file age filter in hours, days, or weeks",
      f5Tag: "UX details • Style Painter",
      f5Title: "Fluent menus, collapse to bar, and Style Painter",
      f5Text: "A crisp dark context menu gives one-click access to views, sorting, smooth title-bar collapse, position locking, and Style Painter with Ctrl + Z undo.",
      f5Li1: "Hold Shift while clicking to paint multiple Foldens in one pass",
      f5Li2: "Magnetic snapping to screen edges, keyboard navigation & native Explorer menu (Shift + Right-click)",
      f5Li3: "Virtual Desktops & separate layouts remembered per monitor setup",
      themesTitle: "Full style freedom, 20 presets & 4 title-bar sides",
      themesSub: "Built-in presets are just a starting point. Customize every Folden color, text, settings button, opacity, scrollbar, and title-bar edge (Top, Bottom, Left, Right) to match your wallpaper.",
      themesDarkBtn: "Dark wallpapers · 6",
      themesLightBtn: "Light wallpapers · 6",
      perfTitle: "Lightweight performance verified in Task Manager",
      perfSub: "Folden uses zero CPU while idle and works locally. Your files and desktop layout never leave your device.",
      statCpu: "Idle CPU usage",
      statRam: "RAM footprint",
      statDisk: "Background disk I/O",
      statPort: "No-admin Setup or .zip",
      perfPrivacy: "Export local .foldenbackup snapshots anytime, keep redacted diagnostic logs on disk, and rely on minimal HTTPS calls strictly for optional licensing and SHA-256 verified updates.",
      secTitle: "Security & VirusTotal verification (v3.8.4)",
      secSub: "Transparent scan results for v3.8.4 (Portable, Folden.exe, and Setup.exe) with full SHA-256 checksums.",
      vtCopySha: "Copy SHA-256",
      vtCopiedSha: "Copied ✓",
      vtOpenLink: "Open on VirusTotal ↗",
      secSsTitle: "Windows Defender SmartScreen: why might it appear?",
      secSsBody: "Folden is independently developed and is not yet signed with a paid EV Code Signing certificate, so Windows may display an \"Unknown publisher\" notice for a fresh installer or executable. To launch the app, click \"More info\" → \"Run anyway\". You can verify the local SHA-256 checksum (Get-FileHash) against the official SHA256SUMS.txt and the VirusTotal reports above.",
      priceTitle: "Clear Free & Pro model",
      priceSub: "Free forever with an optional 14-day Pro Trial (started manually in Settings). No subscription.",
      compareFilterAll: "All features · 22",
      compareFilterPro: "Pro only · 16",
      compareColFeature: "Feature",
      freeBadge: "Always free",
      proBadge: "1 or 3 devices • One-time 4.x",
      compareFootnote: "Your files stay safe: if your 14-day Trial ends or Pro is deactivated, your files and saved settings remain on disk. Pro features simply pause until re-activated.",
      ctaTitle: "Download Stable v3.8.4 or test Pro free in the Beta program",
      ctaSub: "Use the Free edition and opt-in 14-day Pro Trial today. Pro 4.x checkout via Polar.sh with a 14-day refund policy is coming soon (current 3.8.x builds update automatically to 4.0). You can also grab a free Beta key in the meantime.",
      ctaBtnDownload: "Download v3.8.4",
      ctaBtnBeta: "Request a Beta key",
      ctaBtnBuy: "Pro tiers",
      faqTitle: "Frequently asked questions",
      faqSub: "Key answers on file safety, privacy, server communication, architecture, and licensing.",
      faqTabPrivacy: "Files & privacy",
      faqTabTech: "Architecture & security",
      faqTabLicensing: "Licensing & offline",
      faqMoreHint: "Looking for the full technical Q&A?",
      faqMoreLink: "Read the full FAQ on GitHub ↗",
      footerPrivacy: "Privacy Policy",
      footerEula: "License (EULA)",
      footerNote: "No subscription • Windows 10 & 11 • Local-first",
      ariaNavMain: "Main navigation",
      ariaNavFooter: "Footer links",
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
      ariaNotIncluded: "Not included",
      altHero: "Windows desktop organized with translucent Foldens",
      altBaAfter: "Windows desktop organized with Foldens",
      altBaBefore: "Windows desktop before organizing with Folden",
      altF1: "Quick Flop Alt + ~ above an open VS Code window",
      altF2: "Folden Appearance settings window next to a styled Folden",
      altF3: "Three Folden view modes and subfolder navigation",
      altF4: "File rules and Dynamic View inside Folden",
      altF5: "Fluent context menu and bottom Tools dock",
      altThemeGallery: "Folden preset gallery",
      altPerf: "Windows Task Manager showing 0% CPU and 27.5 MB RAM for Folden",
      altVt: "VirusTotal scan result for Folden package"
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

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var a = 0; a < altNodes.length; a++) {
      var altKey = altNodes[a].getAttribute("data-i18n-alt");
      if (dict[altKey] !== undefined) {
        altNodes[a].setAttribute("alt", dict[altKey]);
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var r = 0; r < ariaNodes.length; r++) {
      var ariaKey = ariaNodes[r].getAttribute("data-i18n-aria-label");
      if (dict[ariaKey] !== undefined) {
        ariaNodes[r].setAttribute("aria-label", dict[ariaKey]);
      }
    }

    var langBtns = document.querySelectorAll("[data-set-lang]");
    for (var j = 0; j < langBtns.length; j++) {
      var isLangActive = langBtns[j].getAttribute("data-set-lang") === state.lang;
      langBtns[j].classList.toggle("active", isLangActive);
      langBtns[j].setAttribute("aria-pressed", isLangActive ? "true" : "false");
    }

    var copyShaBtn = document.getElementById("vtCopyShaBtn");
    if (copyShaBtn) {
      copyShaBtn.classList.remove("is-copied");
      copyShaBtn.textContent = dict.vtCopySha;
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

  var themeSwitchToken = 0;
  function renderThemeGallery() {
    var isLight = state.themeVariant === "light";
    var img = document.getElementById("themeGalleryImg");
    var btn = document.getElementById("themeGalleryBtn");
    var tagsWrap = document.getElementById("presetTags");
    var nextSrc = isLight
      ? "./assets/screenshots/06b-presets-light.webp"
      : "./assets/screenshots/06-presets-dark.webp";

    if (img) {
      var curAttr = img.getAttribute("src") || "";
      if (curAttr !== nextSrc) {
        var token = ++themeSwitchToken;
        img.classList.add("is-switching");
        var loader = new Image();
        loader.src = nextSrc;
        var finishSwap = function () {
          if (token !== themeSwitchToken) return;
          img.src = nextSrc;
          requestAnimationFrame(function () {
            img.classList.remove("is-switching");
          });
        };
        if (typeof loader.decode === "function") {
          loader.decode().then(finishSwap, finishSwap);
        } else {
          img.src = nextSrc;
          img.classList.remove("is-switching");
        }
      }
    }
    if (btn) {
      btn.setAttribute("data-lightbox-index", isLight ? "7" : "6");
      btn.classList.toggle("is-light-theme", isLight);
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
      dash.textContent = "-";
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
      filterBtns[f].setAttribute("aria-pressed", isSel ? "true" : "false");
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

  var lastLbTrigger = null;

  function openLightbox(idx, triggerEl) {
    if (triggerEl) {
      lastLbTrigger = triggerEl;
    } else if (state.lightboxIndex < 0 && document.activeElement && document.activeElement !== document.body) {
      lastLbTrigger = document.activeElement;
    }
    state.lightboxIndex = Number(idx) || 0;
    resetLightboxZoom();
    renderLightbox();
    if (lbCloseBtn) {
      try {
        lbCloseBtn.focus({ preventScroll: true });
      } catch (e) {
        lbCloseBtn.focus();
      }
    }
  }

  function closeLightbox() {
    state.lightboxIndex = -1;
    resetLightboxZoom();
    renderLightbox();
    if (lastLbTrigger && typeof lastLbTrigger.focus === "function") {
      try {
        lastLbTrigger.focus({ preventScroll: true });
      } catch (e) {
        lastLbTrigger.focus();
      }
    }
    lastLbTrigger = null;
  }

  var baRange = document.getElementById("baRange");
  var baSlider = document.getElementById("baSlider");
  var baBadgeLeft = document.getElementById("baBadgeLeft");
  var baBadgeRight = document.getElementById("baBadgeRight");
  var baUserInteracted = false;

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

  function setBaPosition(percent) {
    if (!baSlider || !baRange) return;
    baRange.value = String(percent);
    baSlider.style.setProperty("--pos", String(percent) + "%");
    updateBaBadges(percent);
  }

  if (baRange && baSlider) {
    baRange.addEventListener("input", function () {
      baUserInteracted = true;
      var val = Number(baRange.value);
      baSlider.style.setProperty("--pos", String(val) + "%");
      updateBaBadges(val);
    });
    baRange.addEventListener("focus", function () {
      try {
        if (baRange.matches(":focus-visible")) baSlider.classList.add("is-focused");
      } catch (e) {
        baSlider.classList.add("is-focused");
      }
    });
    baRange.addEventListener("blur", function () {
      baSlider.classList.remove("is-focused");
    });
    window.addEventListener("resize", function () {
      updateBaBadges(Number(baRange.value));
    });

    var prefersReduced = false;
    try {
      prefersReduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {}

    if (!prefersReduced && typeof IntersectionObserver === "function") {
      var baObserver = new IntersectionObserver(function (entries) {
        for (var eIdx = 0; eIdx < entries.length; eIdx++) {
          if (entries[eIdx].isIntersecting && !baUserInteracted) {
            baObserver.disconnect();
            var keyframes = [
              { t: 0, v: 50 },
              { t: 220, v: 44 },
              { t: 500, v: 56 },
              { t: 750, v: 50 }
            ];
            var start = performance.now();
            var tickImpulse = function (now) {
              if (baUserInteracted) return;
              var elapsed = now - start;
              if (elapsed >= 750) {
                setBaPosition(50);
                return;
              }
              var segIdx = 0;
              while (segIdx < keyframes.length - 2 && elapsed > keyframes[segIdx + 1].t) {
                segIdx++;
              }
              var k0 = keyframes[segIdx];
              var k1 = keyframes[segIdx + 1];
              var p = Math.min(1, Math.max(0, (elapsed - k0.t) / (k1.t - k0.t)));
              var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
              setBaPosition(Math.round(k0.v + (k1.v - k0.v) * eased));
              requestAnimationFrame(tickImpulse);
            };
            requestAnimationFrame(tickImpulse);
            break;
          }
        }
      }, { threshold: 0.45 });
      baObserver.observe(baSlider);
    }
  }

  document.addEventListener("click", function (ev) {
    if (mainNavLinks && navToggleBtn && mainNavLinks.classList.contains("is-open") && !ev.target.closest(".site-header")) {
      mainNavLinks.classList.remove("is-open");
      navToggleBtn.setAttribute("aria-expanded", "false");
    }

    var langBtn = ev.target.closest("[data-set-lang]");
    if (langBtn) {
      state.lang = langBtn.getAttribute("data-set-lang") === "en" ? "en" : "pl";
      try {
        localStorage.setItem("folden_lang", state.lang);
        var url = new URL(window.location.href);
        url.searchParams.set("lang", state.lang);
        window.history.replaceState(null, "", url.toString());
      } catch (e) {}
      renderLanguage();
      if (mainNavLinks && navToggleBtn && mainNavLinks.classList.contains("is-open")) {
        mainNavLinks.classList.remove("is-open");
        navToggleBtn.setAttribute("aria-expanded", "false");
      }
      return;
    }

    var copyShaBtn = ev.target.closest("#vtCopyShaBtn");
    if (copyShaBtn) {
      var scan = VT_SCANS[state.vtTab] || VT_SCANS.portable;
      var dict = I18N[state.lang] || I18N.pl;
      if (scan && scan.sha256 && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(scan.sha256).then(function () {
          copyShaBtn.classList.add("is-copied");
          copyShaBtn.textContent = dict.vtCopiedSha;
          setTimeout(function () {
            copyShaBtn.classList.remove("is-copied");
            copyShaBtn.textContent = (I18N[state.lang] || I18N.pl).vtCopySha;
          }, 1800);
        }).catch(function () {});
      }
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

    var dlTrigger = ev.target.closest("[data-download-trigger]");
    if (dlTrigger) {
      var ssHelper = document.getElementById("smartscreenHelper");
      if (ssHelper) ssHelper.open = true;
      return;
    }

    var lbTrigger = ev.target.closest("[data-lightbox-index]");
    if (lbTrigger) {
      openLightbox(Number(lbTrigger.getAttribute("data-lightbox-index")) || 0, lbTrigger);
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
      if (navToggleBtn) {
        navToggleBtn.setAttribute("aria-expanded", "false");
        navToggleBtn.focus();
      }
    }

    if (state.lightboxIndex >= 0) {
      if (ev.key === "Tab") {
        var modal = document.getElementById("lightboxModal");
        if (modal) {
          var focusables = Array.prototype.filter.call(
            modal.querySelectorAll("button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])"),
            function (el) { return el.offsetParent !== null; }
          );
          if (focusables.length > 0) {
            var firstEl = focusables[0];
            var lastEl = focusables[focusables.length - 1];
            if (ev.shiftKey && (document.activeElement === firstEl || !modal.contains(document.activeElement))) {
              ev.preventDefault();
              lastEl.focus();
            } else if (!ev.shiftKey && (document.activeElement === lastEl || !modal.contains(document.activeElement))) {
              ev.preventDefault();
              firstEl.focus();
            }
          }
        }
        return;
      }
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      else if (ev.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
      else if (ev.key === "+" || ev.key === "=") { ev.preventDefault(); zoomLightboxTo(lbZoom * 1.35); }
      else if (ev.key === "-" || ev.key === "_") { ev.preventDefault(); zoomLightboxTo(lbZoom / 1.35); }
      else if (ev.key === "0") { ev.preventDefault(); resetLightboxZoom(); }
      return;
    }

    var focusedTab = ev.target && ev.target.closest ? ev.target.closest('[role="tab"]') : null;
    if (focusedTab && (ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
      var tabList = focusedTab.closest('[role="tablist"]');
      if (tabList) {
        var tabs = Array.prototype.slice.call(tabList.querySelectorAll('[role="tab"]'));
        var curIdx = tabs.indexOf(focusedTab);
        if (curIdx >= 0 && tabs.length > 1) {
          ev.preventDefault();
          var nextIdx = ev.key === "ArrowRight" ? (curIdx + 1) % tabs.length : (curIdx - 1 + tabs.length) % tabs.length;
          tabs[nextIdx].focus();
          tabs[nextIdx].click();
        }
      }
    }
  });

  renderThemeGallery();
  renderVt();
  renderLanguage();

  // Preload alternate preset gallery screenshot on hover/focus for instant tab switching
  var preloadedThemeSrcs = {};
  var themeTabBtns = document.querySelectorAll("[data-theme-variant]");
  function preloadThemeVariant(btn) {
    var variant = btn.getAttribute("data-theme-variant");
    var targetSrc = variant === "light"
      ? "./assets/screenshots/06b-presets-light.webp"
      : "./assets/screenshots/06-presets-dark.webp";
    if (preloadedThemeSrcs[targetSrc]) return;
    preloadedThemeSrcs[targetSrc] = true;
    var imgPreload = new Image();
    imgPreload.src = targetSrc;
  }
  for (var t = 0; t < themeTabBtns.length; t++) {
    themeTabBtns[t].addEventListener("pointerenter", function () { preloadThemeVariant(this); });
    themeTabBtns[t].addEventListener("focus", function () { preloadThemeVariant(this); });
  }

  // Lightweight live version sync from Worker (non-blocking, static fallback remains intact)
  if (typeof fetch === "function") {
    fetch("https://folden-license.folden.workers.dev/v1/site/config", { mode: "cors", credentials: "omit" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (cfg) {
        if (!cfg || !cfg.ok) return;
        var ver = cfg.stable_release && cfg.stable_release.version ? String(cfg.stable_release.version).trim() : "";
        if (ver && /^[0-9]+\.[0-9]+\.[0-9]+(?:-[a-zA-Z0-9.]+)?$/.test(ver) && ver !== "3.8.4") {
          var vTag = "v" + ver;
          var pills = document.querySelectorAll(".version-pill");
          for (var p = 0; p < pills.length; p++) pills[p].textContent = vTag;
          I18N.pl.navCta = "Pobierz " + vTag;
          I18N.pl.heroEyebrow = "Folden " + vTag + " Stable • Windows 10 / 11 • 0.0% CPU w spoczynku";
          I18N.pl.heroBtnSetup = "Pobierz Setup.exe (" + vTag + ")";
          I18N.pl.ctaTitle = "Pobierz Stable " + vTag + " lub testuj Pro bezpłatnie w\u00A0programie Beta";
          I18N.pl.ctaBtnDownload = "Pobierz " + vTag;
          I18N.en.navCta = "Download " + vTag;
          I18N.en.heroEyebrow = "Folden " + vTag + " Stable • Windows 10 / 11 • 0.0% CPU idle";
          I18N.en.heroBtnSetup = "Download Setup.exe (" + vTag + ")";
          I18N.en.ctaTitle = "Download Stable " + vTag + " or test Pro for free in the Beta Program";
          I18N.en.ctaBtnDownload = "Download " + vTag;
          renderLanguage();
        }
      })
      .catch(function () {});
  }
})();
