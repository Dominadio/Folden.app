# Folden 3.8.6

> Lekki organizer pulpitu dla Windows 10 i 11 (0% CPU w spoczynku). Grupuj skróty, pliki oraz podpięte foldery z dysku w półprzezroczystych panelach Acrylic/Aero ze zwijaniem do belki, Quick Flop (`Alt + ~`), Połączeniami Folden i regułami plików.

[English](README.md) | Polski · Windows 10 / 11 (x64/x86) · v3.8.6 · [Folden.app](https://dominadio.github.io/Folden.app/pl/) · [GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.6) · [Folden Portal](https://folden-license.folden.workers.dev?lang=pl)

![Folden Organizer Pulpitu na Windows 11](./assets/screenshots/01-hero-desktop.webp)

---

## Podgląd działania

| Quick Flop (`Alt + ~`) ponad otwartymi oknami | Ustawienia Fluent UI i podgląd na żywo |
| :---: | :---: |
| ![Quick Flop overlay](./assets/screenshots/02-quick-flop.webp) | ![Ustawienia Wyglądu](./assets/screenshots/03-settings-appearance.webp) |
| **3 tryby widoku i podpięte foldery** | **Reguły plików i Widok dynamiczny** |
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
| **Menedżer zadań (Widoczne · 0% CPU · ok. 27,7 MB\*)** | **Menedżer zadań (Przykryte · 0% CPU · ok. 3,1 MB\*)** |
| ![Menedżer zadań 0% CPU, ok. 27,7 MB RAM, 0 MB/s dysku](./assets/screenshots/09-idle-performance-en.png) | ![Menedżer zadań 0% CPU, ok. 3,1 MB RAM, 0 MB/s dysku](./assets/screenshots/09b-idle-background-en.png) |

*\*Przykładowy pomiar dla 6 paneli na Windows 11; realne zużycie RAM zależy od liczby paneli, ikon, rozmycia i własnych teł.*

</details>

---

## Pierwsze kroki i pobieranie

### Wymagania systemowe
- **Windows 10** (wersja 1809 lub nowsza) albo **Windows 11** (64-bit lub 32-bit).
- **.NET Framework 4.7.2 lub nowszy** (wbudowany domyślnie w Windows 10 i Windows 11).

### Pobierz Folden `v3.8.6` (Stable: Free + 14-dniowy Trial Pro)
Publiczne paczki Stable publikuję bezpośrednio w **[GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.6)** oraz na stronie **[Folden.app](https://dominadio.github.io/Folden.app/pl/)**:
- **Instalator (`Folden-v3.8.6-Setup.exe`):** instalacja dla bieżącego użytkownika bez uprawnień administratora, opcjonalny **Autostart z Windows** oraz aktualizacje z zachowaniem układu.
- **Wersja Portable (`Folden-v3.8.6-Portable.zip`):** wypakuj w dowolne miejsce i uruchom `Folden.exe`. Dzięki dołączonemu plikowi `portable.flag` wszystkie panele Folden, presety, kopie zapasowe, ustawienia i logi pozostają w folderze `Data\` bez wpisów w rejestrze Windows.
- **Sumy kontrolne (`SHA256SUMS.txt`):** oficjalne skróty SHA-256 publikowane przy każdym wydaniu (`Get-FileHash <plik> -Algorithm SHA256`).

> **Wskazówka Windows Defender SmartScreen:** Folden to niezależny projekt bez płatnego certyfikatu EV Code Signing, więc Windows może pokazać standardowe okno *„System Windows ochronił ten komputer”* przy świeżo opublikowanym pliku. Kliknij **Więcej informacji** → **Uruchom mimo to**, a opcjonalnie porównaj sumę SHA-256 z `SHA256SUMS.txt` i poniższymi skanami VirusTotal.

### Licencja Pro 4.x i Bezpłatny Program Beta
Licencja **Folden Pro 4.x** (jednorazowa płatność bez subskrypcji, 14-dniowa gwarancja pełnego zwrotu) jest obsługiwana przez Polar.sh na stronie **[wariantów Pro](https://folden-license.folden.workers.dev/buy?lang=pl)**. Obecna seria `3.8.x` zaktualizuje się automatycznie do wydania `4.0`. Możesz też zacząć od wersji **Free** i opcjonalnego **14-dniowego Triala Pro** albo odebrać darmowy klucz w **[Folden Portal (Program Beta)](https://folden-license.folden.workers.dev?lang=pl)**.

### Szybki start
1. **Utwórz panel Folden:** Kliknij dwukrotnie ikonę Folden w zasobniku systemowym (obok zegarka) lub kliknij prawym przyciskiem myszy ikonę w zasobniku / belkę dowolnego panelu i wybierz **Nowy Folden**.
2. **Dodaj elementy:** Przeciągnij i upuść dowolne pliki, foldery lub skróty z pulpitu albo Eksploratora Plików bezpośrednio do panelu Folden.
3. **Dostosuj wygląd:** Kliknij ikonę zębatki na belce (lub PPM → **Ustawienia Folden…**), aby skonfigurować rozmycie szkła, motywy, tryby widoku, połączenia z folderami i reguły plików.

---

## Najważniejsze funkcje

- **Quick Flop (`Alt + ~`) i szybkie ukrywanie** - Naciśnij `Alt + ~` (lub ``Alt + ` ``) w dowolnym miejscu w Windows, aby wysunąć wszystkie panele Folden ponad otwarte okna i przeciągać pliki prosto do aplikacji; naciśnij ponownie, aby schować je z powrotem na pulpit (skrót `Win + D` chroni widoczność paneli).
- **Efekty szkła, motywy i podgląd na żywo** - Wybieraj spośród stylów tła **Akryl** *(Pro)*, **Aero** *(Pro)* lub **Brak** (czysta przezroczystość), dopasuj kolory tła i ramki z pełnym kanałem **Alpha** oraz wbudowaną **pipetą ekranową** (lupa 9x9), własny obraz tła *(Pro)*, obramowanie, zaokrąglenie rogów (`0-30 px`), cień oraz **Kolorową poświatę** *(Pro, rozproszenie `6-32 px`)*, **osobny styl zwiniętej belki** *(Pro)*, typografię nagłówka i kolor nazw plików *(Pro)* oraz położenie belki tytułowej (**Góra**, **Dół**, **Lewo**, **Prawo** *(Pro)*). Okno Ustawień ma żywe tło Acrylic i szybki **przełącznik paneli Folden**.
- **20 gotowych presetów i Malarz stylów** - Zmieniaj wygląd jednym kliknięciem dzięki 20 wbudowanym motywom (4 darmowe bazowe + 16 Pro, m.in. *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Frosted Graphite*, *Frosted Glass Classic*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Daylight Frost*, *Sky Daylight Glass*), zapisuj własne presety `.json` i maluj stylem inne panele Folden przez **Malarza stylów** (`Shift` = maluj wiele, `Ctrl + Z` = cofnij).
- **3 tryby widoku (Ikony + nazwy, Szczegóły i Tylko ikony)** - Łącz siatkę ikon z nazwami, sortowalną listę **Szczegóły** *(Pro)* (konfigurowalne kolumny *Typ*, *Rozmiar*, *Data modyfikacji*, przeciąganie i dwuklik auto-fit) oraz kompaktowy dok **Tylko ikony** *(Pro)*.
- **Połączenie Folden (foldery z dysku na żywo)** - Podepnij dowolny panel Folden pod fizyczny katalog na dysku *(Pro)*, wchodź w podfoldery dwuklikiem w tym samym oknie i wracaj do folderu nadrzędnego strzałką `<`, opcjonalnie pokazuj pliki ukryte (`.gitignore`, `.env`) i odpinaj połączenie w dowolnym momencie bez usuwania plików.
- **Reguły plików i Widok dynamiczny** - Obserwuj foldery takie jak *Pobrane* lub *Pulpit* według rozszerzeń i wieku plików *(Pro)*. Automatycznie **przenoś** albo **kopiuj** pasujące pliki, bądź wyświetlaj je na żywo w trybie **Widok dynamiczny** bez przenoszenia z folderu źródłowego; niedokończone pobierania i pętle są blokowane automatycznie.
- **Zwijanie (Roll-up), magnetyczne dokowanie i profile monitorów** - Dwuklik belki lub autozwijanie kursorem *(Pro)* zwija panel Folden do samej belki z opcjonalnym **osobnym stylem zwiniętej belki** *(Pro)*. Okna magnetycznie przyciągają się do krawędzi z **inteligentnymi prowadnicami wyrównania** (`Shift` + przeciąganie dla swobodnego ruchu co 1 px), zapamiętują układy dla różnych konfiguracji monitorów *(Pro)* i skalują się przy zmianie DPI.
- **Pulpity wirtualne (Windows 10 i 11)** - Wyświetlaj panel Folden na wszystkich pulpitach wirtualnych lub przypisz go do wybranego pulpitu *(Pro)* i przywołuj z menu zasobnika.
- **Bezpieczeństwo danych, ochrona OneDrive i kopie zapasowe** - Zwykłe panele Folden przechowują lekkie skróty bez naruszania oryginałów, pliki OneDrive „tylko w chmurze” nie wymuszają pobierania, usuwanie z podpiętych folderów zawsze pyta przed przeniesieniem do Kosza, a konfigurację zapiszesz w plikach `.foldenbackup`.
- **Wbudowany aktualizator i interfejs PL/EN** - Automatyczne lub ręczne aktualizacje z weryfikacją sumy SHA-256 (kanały Stable i Beta, Setup i Portable) oraz pełna lokalizacja polska i angielska.

---

## Bezpieczeństwo i weryfikacja VirusTotal (`v3.8.6`)

| Plik | Rozmiar | Wynik VirusTotal | SHA-256 i raport |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.8.6-Portable.zip`** | `843.69 KB` | **0 / 67** (Czysty) | [`f96fc28933d29dd8c810312eb6a463bf3dc46f9aafa66fa2a523a998c8a5a998`](https://www.virustotal.com/gui/file/f96fc28933d29dd8c810312eb6a463bf3dc46f9aafa66fa2a523a998c8a5a998) |
| **`Folden.exe`** | `861.50 KB` | **0 / 70** (Czysty) | [`d2b21bf03a8d9252311ded34843a85fdc103f3241f0c8247f1007bc77fe49552`](https://www.virustotal.com/gui/file/d2b21bf03a8d9252311ded34843a85fdc103f3241f0c8247f1007bc77fe49552) |
| **`Folden-v3.8.6-Setup.exe`** | `2.58 MB` | **4 / 70** *(Fałszywe alarmy)* | [`fd0c5d9076ab5c0cb1a39a01606cdbe19f9acb8da82c84c5d41e8d4f18324833`](https://www.virustotal.com/gui/file/fd0c5d9076ab5c0cb1a39a01606cdbe19f9acb8da82c84c5d41e8d4f18324833) |

> **Wyjaśnienie skanów i SmartScreen:** Folden jest projektem niezależnym i nie posiada jeszcze płatnego certyfikatu EV Code Signing, dlatego 4 silniki ML/heurystyczne (*Arctic Wolf*, *DeepInstinct*, *SecureAge*, *Skyhigh (SWG)*) oznaczają sam wrapper instalatora **Inno Setup** (`Setup.exe`: `4/70`). Główne silniki antywirusowe (*BitDefender*, *ESET-NOD32*, *Avast*, *AVG*, *CrowdStrike Falcon*, *Fortinet*, *Google*) zgłaszają brak zagrożeń, a zarówno `Folden.exe` (`0/70`), jak i pełna paczka `Portable.zip` (`0/67`) są w 100% czyste.

<details>
<summary><strong>Pokaż zrzuty ekranu ze skanów VirusTotal (v3.8.6)</strong></summary>

- **`Folden-v3.8.6-Portable.zip` (0 / 67):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (0 / 70):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.8.6-Setup.exe` (4 / 70):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## Wersja Free vs Pro

Folden działa w modelu Freemium bez utraty danych, z **opcjonalnym, jednorazowym 14-dniowym okresem próbnym Pro** (uruchamianym ręcznie w **Ustawienia → Licencja**):

| Obszar | Folden Free | Folden Pro / Aktywny Trial / Beta |
| :--- | :--- | :--- |
| **Standardowe panele i układ** | Nielimitowane panele Folden, widok Ikony + nazwy, belka góra/dół, ręczne zwijanie | Wszystko z Free + widoki **Szczegóły** i **Tylko ikony**, belka **Lewo/Prawo**, **Pulpity wirtualne**, **Profile monitorów** |
| **Motywy i efekty wizualne** | **4 motywy bazowe**, własne kolory tła i ramki, przezroczystość (bez rozmycia), obramowanie, zaokrąglenie rogów (`0-30 px`), cień, pipeta kolorów | **Wszystkie 20 wbudowanych motywów** (16 Pro), własne presety i `.json`, rozmycie **Akryl** i **Aero**, **Kolorowa poświata** (`6-32 px`), **osobny styl zwiniętej belki**, własny obraz tła, typografia nagłówka i własny kolor nazw plików, **Malarz stylów** |
| **Automatyzacja i skróty** | Tryb Portable, kopie `.foldenbackup`, wbudowane sprawdzanie aktualizacji | **Połączenie Folden** (foldery z dysku), **Reguły plików i Widok dynamiczny**, autozwijanie kursorem, fizyka animacji, **Quick Flop (`Alt + ~`)** |

> **Bez utraty danych:** Gdy Trial wygaśnie lub dezaktywujesz licencję Pro, Twoje pliki i ustawienia paneli Folden zostają na dysku. Funkcje Pro zostają wyłączone do czasu ponownej aktywacji.

---

## Skróty klawiszowe i gesty myszy

| Akcja | Skrót / Gest | Opis |
| :--- | :--- | :--- |
| **Quick Flop** | `Alt + ~` (lub ``Alt + ` ``) | Tymczasowo wysuwa wszystkie panele Folden ponad otwarte okna. |
| **Nawigacja po elementach** | `←` `↑` `↓` `→` i `Enter` | Poruszanie się po plikach i otwieranie elementów / podfolderów. |
| **Przełączanie paneli** | `Tab` / `Shift + Tab` | Przenosi fokus klawiatury między otwartymi panelami Folden. |
| **Wielokrotne zaznaczanie** | `Ctrl + Klik`, `Shift + Klik`, `Ctrl + A` lub ramka | Zaznacza wiele elementów do przeciągania, kopiowania lub usuwania. |
| **Podgląd QuickLook** | `Spacja` | Otwiera szybki podgląd wskazanego pliku w QuickLook (jeśli zainstalowany). |
| **Kopiuj / Wytnij / Wklej** | `Ctrl + C` / `Ctrl + X` / `Ctrl + V` | Kopiowanie, wycinanie i wklejanie między panelami Folden a Eksploratorem. |
| **Filtr na żywo** | `Ctrl + F` lub wpisywanie z klawiatury / `Esc` | Otwiera filtr wyszukiwania na żywo (rozwija zwinięty panel) i filtruje elementy (`Esc` czyści). |
| **Zmiana nazwy / Usuwanie** | `F2` / `Delete` / `Shift + Delete` | Zmiana nazwy lub przeniesienie do Kosza / trwałe usunięcie po potwierdzeniu. |
| **Zwiń / Rozwiń (Roll-up)** | `Podwójny klik LPM` na belce | Zwija panel Folden do samej belki tytułowej lub rozwija go z powrotem. |
| **Dokowanie / Swobodny ruch** | Przeciąganie belki / `Shift` + Przeciąganie | Przyciąga do krawędzi i paneli z prowadnicami wyrównania lub omija dokowanie z `Shift`. |
| **Malarz stylów i Cofnij** | PPM → `Malarz stylów` / `Ctrl + Z` | Nakłada skopiowany wygląd na inne panele Folden (`Shift` = maluj wiele). |
| **Menu systemowe Windows** | `Shift` + `PPM` na element | Otwiera pełne menu kontekstowe Eksploratora Windows. |

---

## Prywatność i działanie lokalne (Local-first)

Folden to aplikacja działająca lokalnie (**local-first**). Program nigdy automatycznie nie wysyła, nie gromadzi ani nie przegląda Twoich plików osobistych, zawartości folderów, układu pulpitu ani lokalnych logów w `Logs\` (`folden-RRRR-MM-DD.log` / `crash.log`). Zredagowany wycinek logów można wysłać wyłącznie po ręcznym zaznaczeniu opt-in w formularzu błędu (z podglądem treści).

Komunikacja HTTPS z backendem Folden (`folden-license.folden.workers.dev` na Cloudflare Workers / D1) ogranicza się do niezbędnego minimum technicznego:
- **Sprawdzanie aktualizacji, status urządzenia i komunikaty serwisowe (maks. raz na 24 h przy włączonej komunikacji lub ręcznie):** Wysyła jednokierunkowy hash **SHA-256** identyfikatora urządzenia Windows (nigdy surowy identyfikator), wersję aplikacji, kanał (`stable`/`beta`) i język interfejsu (`PL`/`EN`).
- **14-dniowy Trial i licencje (walidacja w tle co 14 dni dla aktywnych kluczy):** Wysyła hash SHA-256 identyfikatora urządzenia, wersję, kanał i język; przy aktywacji, przenoszeniu, walidacji lub dezaktywacji również klucz licencyjny, techniczne ID instancji oraz nazwę komputera Windows (do rozpoznawania własnych urządzeń).
- **Chronione pobieranie i wydania Beta:** Wydania `stable` pobierają się publicznie bez klucza. Dla kanału Beta przesyłany jest wyłącznie jednokierunkowy **hash SHA-256** klucza oraz krótkotrwały podpis czasowy **HMAC-SHA256** (`+/-900 s`) i ID instancji wyłącznie po HTTPS do serwera Folden.
- **Dwa niezależne przełączniki w Ustawienia → System:** **Automatyczne sprawdzanie aktualizacji** kontroluje wyłącznie sprawdzanie nowych wersji, natomiast **Komunikacja w tle** (wyłączenie włącza tryb offline) całkowicie zatrzymuje ruch sieciowy w tle (aktualizacje, synchronizację urządzenia, pasywne sprawdzanie Triala oraz okresową 14-dniową walidację klucza Pro/Beta).
- **Minimalne metryki serwera i redakcja lokalna:** Folden nie zawiera reklam ani zewnętrznych SDK analitycznych. Dla ochrony przed nadużyciami i statystyk kondycji wydań (`DAU/WAU/MAU`) serwer zapisuje solone hashe `HMAC-SHA256` adresów IP (bez surowych IP w bazie aplikacji), nieosobowe metadane Cloudflare (`kraj`, `ASN`) oraz dzienne znaczniki daty kontaktu w UTC (automatycznie usuwane po 90 dniach). Lokalne logi automatycznie maskują nazwy maszyny/użytkownika, ścieżki `%USERPROFILE%`, dysków/UNC, nazwy paneli Folden, e-maile i klucze licencyjne. Zobacz też [Politykę prywatności](https://folden-license.folden.workers.dev/privacy?lang=pl) oraz [EULA](https://folden-license.folden.workers.dev/eula?lang=pl).

---

## Wsparcie i licencja

- **Strona projektu:** [dominadio.github.io/Folden.app/pl/](https://dominadio.github.io/Folden.app/pl/)
- **FAQ i pytania techniczne:** [FAQ.pl.md](FAQ.pl.md) ([English](FAQ.md))
- **Polityka prywatności:** [folden-license.folden.workers.dev/privacy?lang=pl](https://folden-license.folden.workers.dev/privacy?lang=pl)
- **Umowa Licencyjna (EULA):** [folden-license.folden.workers.dev/eula?lang=pl](https://folden-license.folden.workers.dev/eula?lang=pl) · [LICENSE_PL.txt](LICENSE_PL.txt) ([English](LICENSE))
- **Licencje zewnętrzne (OSS):** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- **Folden Portal i licencje:** [folden-license.folden.workers.dev?lang=pl](https://folden-license.folden.workers.dev?lang=pl)
- **Kontakt i wsparcie:** [folden.app@proton.me](mailto:folden.app@proton.me) (dostępny także w **Ustawienia → Pomoc**).

Folden 3.8.6 jest oprogramowaniem własnościowym, które rozwijam niezależnie jako **Dominadio**, udostępnianym na warunkach Umowy Licencyjnej Użytkownika Końcowego (EULA) w pliku [LICENSE_PL.txt](LICENSE_PL.txt) (obejmującej wersję Free, 14-dniowy Trial, licencje komercyjne Pro 4.x z 14-dniową gwarancją zwrotu oraz testy Beta).
