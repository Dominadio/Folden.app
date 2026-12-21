# Folden 3.8.5

> Lekki organizer pulpitu dla Windows 10 i 11 (0% CPU w spoczynku). Grupuj skróty, pliki i żywe foldery z dysku w półprzezroczystych panelach Acrylic/Aero, ze zwijaniem do belki, Quick Flop (`Alt + ~`), Połączeniami Foldenu i regułami plików.

[English](README.md) | Polski · Windows 10 / 11 (x64/x86) · v3.8.5 · [Folden.app](https://dominadio.github.io/Folden.app/pl/) · [GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.5) · [Portal Beta](https://folden-license.folden.workers.dev)

![Folden Organizer Pulpitu na Windows 11](./assets/screenshots/01-hero-desktop.webp)

---

## Podgląd działania

| Quick Flop (`Alt + ~`) ponad otwartymi oknami | Ustawienia Fluent UI i podgląd na żywo |
| :---: | :---: |
| ![Quick Flop overlay](./assets/screenshots/02-quick-flop.webp) | ![Ustawienia Wyglądu](./assets/screenshots/03-settings-appearance.webp) |
| **3 tryby widoku i żywe foldery** | **Automatyczne reguły i Widok dynamiczny** |
| ![3 tryby widoku i nawigacja w podfolderach](./assets/screenshots/04-view-modes.webp) | ![Reguły plików i Widok dynamiczny](./assets/screenshots/05-auto-rules.webp) |

<details>
<summary><strong>Więcej zrzutów: 20 motywów (Dark, Light i Kolorowe), Menu kontekstowe, Ctrl+K, Licencja oraz dowód 0% CPU</strong></summary>

| Ciemne tapety i motywy | Jasne tapety i motywy |
| :---: | :---: |
| ![Galeria ciemnych motywów](./assets/screenshots/06-presets-dark.webp) | ![Galeria jasnych motywów](./assets/screenshots/06b-presets-light.webp) |
| **Kolorowe motywy (Alpine Fjord)** | **Menu kontekstowe Fluent i Malarz stylów** |
| ![Galeria kolorowych motywów](./assets/screenshots/06c-presets-colorful.webp) | ![Menu kontekstowe Fluent](./assets/screenshots/07-context-menu.webp) |
| **Wyszukiwarka ustawień Ctrl + K** | **Licencja i 14-dniowy Trial Pro** |
| ![Wyszukiwarka Ctrl + K](./assets/screenshots/03b-settings-search.webp) | ![Okno Licencji i Triala 14 dni](./assets/screenshots/03d-settings-license.webp) |
| **Menedżer zadań (Widoczne · 0% CPU · 27,7 MB)** | **Menedżer zadań (Przykryte · 0% CPU · 3,1 MB)** |
| ![Menedżer zadań 0% CPU, 27,7 MB RAM, 0 MB/s dysku](./assets/screenshots/09-idle-performance-en.png) | ![Menedżer zadań 0% CPU, 3,1 MB RAM, 0 MB/s dysku](./assets/screenshots/09b-idle-background-en.png) |

</details>

---

## Pierwsze kroki i pobieranie

### Wymagania systemowe
- **Windows 10** (wersja 1809 lub nowsza) albo **Windows 11** (64-bit lub 32-bit).
- **.NET Framework 4.7.2 lub nowszy** (wbudowany domyślnie w Windows 10 i Windows 11).

### Pobierz Folden `v3.8.5` (Stable: Free + 14-dniowy Trial Pro)
Publiczne paczki Stable są publikowane bezpośrednio w **[GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.5)** oraz na stronie **[Folden.app](https://dominadio.github.io/Folden.app/pl/)**:
- **Instalator (`Folden-v3.8.5-Setup.exe`):** instalacja dla bieżącego użytkownika bez uprawnień administratora, opcjonalny **Autostart z Windows** oraz aktualizacje z zachowaniem układu.
- **Wersja Portable (`Folden-v3.8.5-Portable.zip`):** wypakuj w dowolne miejsce i uruchom `Folden.exe`. Dzięki dołączonemu plikowi `portable.flag` wszystkie Foldeny, presety, kopie zapasowe, ustawienia i logi pozostają w folderze `Data\` bez wpisów w rejestrze Windows.
- **Sumy kontrolne (`SHA256SUMS.txt`):** oficjalne skróty SHA-256 publikowane przy każdym wydaniu (`Get-FileHash <plik> -Algorithm SHA256`).

> **Wskazówka Windows Defender SmartScreen:** Folden to niezależny projekt bez płatnego certyfikatu EV Code Signing, więc Windows może pokazać standardowe okno *„System Windows ochronił ten komputer”* przy świeżo opublikowanym pliku. Kliknij **Więcej informacji** → **Uruchom mimo to**, a opcjonalnie porównaj sumę SHA-256 z `SHA256SUMS.txt` i poniższymi skanami VirusTotal.

### Bezpłatny Program Beta (testy Pro i kanał Beta)
Licencja **Folden Pro 4.x** (jednorazowa płatność bez subskrypcji, 14-dniowa gwarancja zwrotu bez pytań) jest obsługiwana przez Polar.sh na stronie **[wariantów Pro](https://folden-license.folden.workers.dev/buy?lang=pl)**. Obecna seria `3.8.x` zaktualizuje się automatycznie do wydania `4.0`. Możesz też zacząć od wersji **Free** i opcjonalnego **14-dniowego Triala Pro** albo odebrać darmowy klucz w **[Programie Beta](https://folden-license.folden.workers.dev?lang=pl)**.

### Szybki start
1. **Utwórz nowy Folden:** Kliknij dwukrotnie ikonę Folden w zasobniku systemowym (obok zegarka) lub kliknij prawym przyciskiem myszy ikonę w zasobniku / belkę dowolnego Foldena i wybierz **Nowy Folden**.
2. **Dodaj elementy:** Przeciągnij i upuść dowolne pliki, foldery lub skróty z pulpitu albo Eksploratora Plików bezpośrednio do Foldena.
3. **Dostosuj wygląd:** Kliknij ikonę zębatki na belce Foldena (lub PPM → **Ustawienia Foldena…**), aby skonfigurować rozmycie szkła, motywy, tryby widoku, połączenia z folderami i reguły plików.

---

## Najważniejsze funkcje

- **Quick Flop (`Alt + ~`) i szybkie ukrywanie** - Naciśnij `Alt + ~` (lub ``Alt + ` ``) w dowolnym miejscu w Windows, aby wysunąć wszystkie Foldeny ponad otwarte okna i przeciągać pliki prosto do aplikacji; naciśnij ponownie, aby schować je z powrotem na pulpit (skrót `Win + D` chroni widoczność Foldenów).
- **Efekty szkła, motywy i podgląd na żywo** - Wybieraj spośród stylów tła **Akryl** *(Pro)*, **Aero** *(Pro)* lub **Brak** (czysta przezroczystość), dopasuj kolory z pełnym kanałem **Alpha** i wbudowaną **pipetą ekranową** (lupa 9×9), własny obraz tła *(Pro)*, obramowanie, zaokrąglenie rogów (`0–30 px`), cień oraz **poświatę neonową** typu Gaussian bloom *(Pro, rozproszenie `6–32 px`)*, osobny **styl zwiniętej belki**, typografię *(Pro)* i położenie belki tytułowej (**Góra**, **Dół**, **Lewo**, **Prawo** *(Pro)*). Okno Ustawień ma żywe tło Acrylic i szybki **przełącznik Foldenów**.
- **20 gotowych presetów i Malarz stylów** - Zmieniaj wygląd jednym kliknięciem dzięki 20 wbudowanym motywom (4 darmowe bazowe + 16 Pro, m.in. *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Frosted Graphite*, *Frosted Glass Classic*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Daylight Frost*, *Sky Daylight Glass*), zapisuj własne presety `.json` i maluj stylem inne Foldeny (**Kopiuj styl do innego Foldena**, `Shift` = maluj wiele, `Ctrl + Z` = cofnij).
- **3 tryby widoku (Ikony + nazwy, Szczegóły i Tylko ikony)** - Łącz siatkę ikon z nazwami, sortowalną listę **Szczegóły** (konfigurowalne kolumny *Typ*, *Rozmiar*, *Data modyfikacji*, przeciąganie i dwuklik auto-fit) oraz kompaktowy dok **Tylko ikony**.
- **Połączenie Foldenu (żywe foldery z dysku)** - Podepnij dowolny Folden pod fizyczny katalog na dysku, wchodź w podfoldery dwuklikiem w tym samym oknie i wracaj do folderu nadrzędnego strzałką `<`, opcjonalnie pokazuj pliki ukryte (`.gitignore`, `.env`) i odpinaj połączenie w dowolnym momencie bez usuwania plików.
- **Automatyczne reguły plików i Widok dynamiczny** - Obserwuj foldery takie jak *Pobrane* lub *Pulpit* według rozszerzeń i wieku plików. Automatycznie **przenoś** pliki albo wyświetlaj je na żywo w trybie **Widok dynamiczny** bez przenoszenia z folderu źródłowego; niedokończone pobierania i pętle są blokowane automatycznie.
- **Zwijanie (Roll-up), magnetyczne dokowanie i profile monitorów** - Dwuklik belki lub autozwijanie kursorem zwija Folden do samej belki z opcjonalnym **osobnym stylem zwiniętej belki**. Okna magnetycznie przyciągają się do krawędzi z **inteligentnymi prowadnicami wyrównania** (`Shift` + przeciąganie dla swobodnego ruchu co 1 px), zapamiętują układy dla różnych konfiguracji monitorów i skalują się przy zmianie DPI.
- **Pulpity wirtualne (Windows 10 i 11)** - Wyświetlaj Folden na wszystkich pulpitach wirtualnych lub przypisz go do wybranego pulpitu i przywołuj z menu zasobnika.
- **Bezpieczeństwo danych, ochrona OneDrive i kopie zapasowe** - Zwykłe Foldeny przechowują lekkie skróty bez naruszania oryginałów, pliki OneDrive „tylko w chmurze” nie wymuszają pobierania, usuwanie z żywych folderów zawsze pyta przed przeniesieniem do Kosza, a konfigurację zapiszesz w plikach `.foldenbackup`.
- **Wbudowany aktualizator i interfejs PL/EN** - Automatyczne lub ręczne aktualizacje z weryfikacją sumy SHA-256 (kanały Stable i Beta, Setup i Portable) oraz pełna lokalizacja polska i angielska.

---

## Bezpieczeństwo i weryfikacja VirusTotal (`v3.8.5`)

| Plik | Rozmiar | Wynik VirusTotal | SHA-256 i raport |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.8.5-Portable.zip`** | `795.47 KB` | **0 / 66** (Czysty) | [`c9ed2e0c21c616a9ad60c2bb4938cd04beefede4ea81d2ad5e0f822605c70c45`](https://www.virustotal.com/gui/file/c9ed2e0c21c616a9ad60c2bb4938cd04beefede4ea81d2ad5e0f822605c70c45) |
| **`Folden.exe`** | `819.00 KB` | **0 / 68** (Czysty) | [`18219de519637263ce01b4bc16da069dc5a4d567fe27c26820a4c67d74f604e8`](https://www.virustotal.com/gui/file/18219de519637263ce01b4bc16da069dc5a4d567fe27c26820a4c67d74f604e8) |
| **`Folden-v3.8.5-Setup.exe`** | `2.56 MB` | **4 / 69** *(Fałszywe alarmy)* | [`c137de8c0d7573b92139d3ae337560333c31ac2bab20371d58eb0e449c74c245`](https://www.virustotal.com/gui/file/c137de8c0d7573b92139d3ae337560333c31ac2bab20371d58eb0e449c74c245) |

> **Wyjaśnienie skanów i SmartScreen:** Folden jest projektem niezależnym i nie posiada jeszcze płatnego certyfikatu EV Code Signing, dlatego 4 silniki ML/heurystyczne (*Arctic Wolf*, *DeepInstinct*, *SecureAge*, *Skyhigh (SWG)*) oznaczają sam wrapper instalatora **Inno Setup** (`Setup.exe`: `4/69`). Widoczne główne antywirusy (*BitDefender*, *ESET-NOD32*, *Avast*, *AVG*, *CrowdStrike Falcon*, *Fortinet*, *Google*) zgłaszają brak zagrożeń, a zarówno `Folden.exe` (`0/68`), jak i pełna paczka `Portable.zip` (`0/66`) są w 100% czyste.

<details>
<summary><strong>Pokaż zrzuty ekranu ze skanów VirusTotal (v3.8.5)</strong></summary>

- **`Folden-v3.8.5-Portable.zip` (0 / 66):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (0 / 68):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.8.5-Setup.exe` (4 / 69):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## Wersja Free vs Pro

Folden działa w niedestrukcyjnym modelu Freemium z **opcjonalnym, jednorazowym 14-dniowym okresem próbnym Pro** (uruchamianym ręcznie w **Ustawienia → Licencja**):

| Obszar | Folden Free | Folden Pro / Aktywny Trial / Beta |
| :--- | :--- | :--- |
| **Standardowe Foldeny i układ** | Nielimitowane Foldeny, widok Ikony + nazwy, belka góra/dół, ręczne zwijanie | Wszystko z Free + widoki **Szczegóły** i **Tylko ikony**, belka **Lewo/Prawo**, **Pulpity wirtualne**, **Profile monitorów** |
| **Motywy i efekty wizualne** | **4 motywy bazowe**, przezroczystość (bez rozmycia), obramowanie, zaokrąglenie rogów (`0–30 px`), cień, pipeta kolorów | **Wszystkie 20 wbudowanych motywów** (16 Pro), własne presety i `.json`, rozmycie **Akryl** i **Aero**, **Poświata neonowa** (bloom `6–32 px`), własny obraz tła, typografia nagłówka, **Malarz stylów** |
| **Automatyzacja i skróty** | Tryb Portable, kopie `.foldenbackup`, wbudowane sprawdzanie aktualizacji | **Połączenie Foldenu** (żywe foldery), **Auto-routing i Widok dynamiczny**, autozwijanie kursorem, fizyka animacji, **Quick Flop (`Alt + ~`)** |

> **Bez utraty danych:** Gdy Trial wygaśnie lub dezaktywujesz licencję Pro, Twoje pliki i ustawienia Foldenów zostają na dysku. Funkcje Pro po prostu się wstrzymują do czasu ponownej aktywacji.

---

## Skróty klawiszowe i gesty myszy

| Akcja | Skrót / Gest | Opis |
| :--- | :--- | :--- |
| **Quick Flop** | `Alt + ~` (lub ``Alt + ` ``) | Tymczasowo wysuwa wszystkie Foldeny ponad otwarte okna. |
| **Nawigacja po elementach** | `←` `↑` `↓` `→` i `Enter` | Poruszanie się po plikach i otwieranie elementów / podfolderów. |
| **Przełączanie Foldenów** | `Tab` / `Shift + Tab` | Przenosi fokus klawiatury między otwartymi Foldenami. |
| **Wielokrotne zaznaczanie** | `Ctrl + Klik`, `Shift + Klik`, `Ctrl + A` lub ramka | Zaznacza wiele elementów do przeciągania, kopiowania lub usuwania. |
| **Podgląd QuickLook** | `Spacja` | Otwiera szybki podgląd wskazanego pliku w QuickLook (jeśli zainstalowany). |
| **Kopiuj / Wytnij / Wklej** | `Ctrl + C` / `Ctrl + X` / `Ctrl + V` | Kopiowanie, wycinanie i wklejanie między Foldenami a Eksploratorem. |
| **Filtr na żywo** | `Ctrl + F` lub wpisywanie z klawiatury / `Esc` | Otwiera filtr wyszukiwania na żywo (rozwija zwinięty Folden) i filtruje elementy (`Esc` czyści). |
| **Zmiana nazwy / Usuwanie** | `F2` / `Delete` / `Shift + Delete` | Zmiana nazwy lub przeniesienie do Kosza / trwałe usunięcie po potwierdzeniu. |
| **Zwiń / Rozwiń (Roll-up)** | `Podwójny klik LPM` na belce | Zwija Folden do samej belki tytułowej lub rozwija go z powrotem. |
| **Dokowanie / Swobodny ruch** | Przeciąganie belki / `Shift` + Przeciąganie | Przyciąga do krawędzi i Foldenów z prowadnicami wyrównania lub omija dokowanie z `Shift`. |
| **Malarz stylów i Cofnij** | PPM → `Kopiuj styl…` / `Ctrl + Z` | Nakłada skopiowany wygląd na inne Foldeny (`Shift` = maluj wiele). |
| **Menu systemowe Windows** | `Shift` + `PPM` na element | Otwiera pełne menu kontekstowe Eksploratora Windows. |

---

## Prywatność i działanie lokalne (Local-first)

Folden to aplikacja działająca lokalnie (**local-first**). Program **nigdy** automatycznie nie wysyła, nie gromadzi ani nie przegląda Twoich plików osobistych, zawartości folderów, układu pulpitu ani lokalnych logów diagnostycznych (zredagowany wycinek można wysłać wyłącznie po ręcznym zaznaczeniu opt-in w formularzu błędu).

Komunikacja HTTPS z backendem Folden (`folden-license.folden.workers.dev`) ogranicza się wyłącznie do niezbędnego minimum technicznego do obsługi opcjonalnej licencji (walidacja w tle co 14 dni dla aktywnych kluczy), 14-dniowego Triala, komunikatów serwisowych (maks. raz na 24 h) oraz aktualizacji weryfikowanych przez SHA-256 (przesyłany jest jednokierunkowy hash SHA-256 identyfikatora urządzenia Windows, wersja aplikacji, kanał aktualizacji, hash SHA-256 klucza + podpis czasowy HMAC-SHA256 dla chronionych aktualizacji/pobrań oraz - przy aktywacji/przenoszeniu - klucz licencyjny, ID instancji i nazwa komputera). Adresy IP zapisywane są wyłącznie jako solone skróty HMAC-SHA256, a lokalne logi w `Logs\` automatycznie maskują nazwy maszyny/użytkownika, ścieżki `%USERPROFILE%`, innych dysków/UNC, nazwy Foldenów, e-maile i klucze licencyjne. Zobacz też [Politykę prywatności](https://folden-license.folden.workers.dev/privacy?lang=pl) oraz [EULA](https://folden-license.folden.workers.dev/eula?lang=pl).

---

## Wsparcie i licencja

- **Strona projektu:** [dominadio.github.io/Folden.app/pl/](https://dominadio.github.io/Folden.app/pl/)
- **FAQ i pytania techniczne:** [FAQ.pl.md](FAQ.pl.md) ([English](FAQ.md))
- **Polityka prywatności:** [folden-license.folden.workers.dev/privacy](https://folden-license.folden.workers.dev/privacy?lang=pl)
- **Umowa Licencyjna (EULA):** [folden-license.folden.workers.dev/eula?lang=pl](https://folden-license.folden.workers.dev/eula?lang=pl) · [LICENSE_PL.txt](LICENSE_PL.txt) ([English](LICENSE))
- **Licencje zewnętrzne (OSS):** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- **Program Beta i licencje:** [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)
- **Kontakt i wsparcie:** [folden.app@proton.me](mailto:folden.app@proton.me) (dostępny także w **Ustawienia → Pomoc**).

Folden 3.8.5 jest oprogramowaniem własnościowym autorstwa **Dominadio**, udostępnianym na warunkach Umowy Licencyjnej Użytkownika Końcowego (EULA) w pliku [LICENSE_PL.txt](LICENSE_PL.txt) (obejmującej wersję Free, 14-dniowy Trial, licencje komercyjne Pro 4.x z 14-dniową gwarancją zwrotu oraz testy Beta).
