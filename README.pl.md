# Folden 3.8.2 ⚡

> **Lekki organizer pulpitu dla systemu Windows (0.0% CPU w spoczynku).**  
> Grupuj skróty, pliki oraz żywe foldery z dysku w konfigurowalne, półprzezroczyste panele bezpośrednio na pulpicie („Foldeny”).  
> Wyposażony w efekty szkła i rozmycia (Akryl i Aero), płynne animacje zwijania, Quick Flop (`Alt + ~`), Połączenia Foldenu, automatyczne reguły plików oraz poświatę neonową.

[![Language: English](https://img.shields.io/badge/Language-English-blue)](README.md) [![Language: Polski](https://img.shields.io/badge/J%C4%99zyk-Polski-red)](#)
![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011%20(x64%2Fx86)-0078D7?logo=windows)
![Wersja](https://img.shields.io/badge/Wersja-3.8.2%20Stable-34d399)
[![Strona](https://img.shields.io/badge/Strona-Folden.app-5c9dff)](https://dominadio.github.io/Folden.app/)
[![Pobierz](https://img.shields.io/badge/Pobierz-GitHub%20Releases-2e6ce6)](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.2)
[![Program Beta](https://img.shields.io/badge/Program%20Beta-Popro%C5%9B%20o%20klucz-7b61ff)](https://folden-license.folden.workers.dev)

![Folden Organizer Pulpitu na Windows 11](./assets/screenshots/01-hero-desktop.webp)

---

## 📸 Podgląd działania

| Quick Flop (`Alt + ~`) ponad VS Code | Ustawienia Fluent UI i podgląd na żywo |
| :---: | :---: |
| ![Quick Flop overlay](./assets/screenshots/02-quick-flop.webp) | ![Ustawienia Wyglądu](./assets/screenshots/03-settings-appearance.webp) |
| **3 tryby widoku i żywe foldery** | **Automatyczne reguły i Widok dynamiczny** |
| ![3 tryby widoku i nawigacja w podfolderach](./assets/screenshots/04-view-modes.webp) | ![Reguły plików i Widok dynamiczny](./assets/screenshots/05-auto-rules.webp) |

<details>
<summary><strong>Więcej zrzutów: 20 motywów Dark i Light, Menu kontekstowe oraz dowód 0% CPU w Menedżerze zadań</strong></summary>

| Ciemne tapety i motywy | Jasne tapety i motywy |
| :---: | :---: |
| ![Galeria ciemnych motywów](./assets/screenshots/06-presets-dark.webp) | ![Galeria jasnych motywów](./assets/screenshots/06b-presets-light.webp) |
| **Menu kontekstowe Fluent i Malarz stylów** | **0.0% CPU w spoczynku (Menedżer zadań)** |
| ![Menu kontekstowe Fluent](./assets/screenshots/07-context-menu.webp) | ![Menedżer zadań 0% CPU](./assets/screenshots/09-idle-performance.webp) |

</details>

---

## 🚀 Pierwsze kroki i pobieranie

### Wymagania systemowe
- **Windows 10** (wersja 1809 lub nowsza) albo **Windows 11** (64-bit lub 32-bit).
- **.NET Framework 4.7.2 lub nowszy** (wbudowany domyślnie w Windows 10 i Windows 11).

### Pobierz Folden `v3.8.2` (Stable — Free + 14-dniowy Trial Pro)
Publiczne paczki Stable są publikowane bezpośrednio w **[GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.2)** oraz na stronie **[Folden.app](https://dominadio.github.io/Folden.app/)**:
- **Instalator (`Folden-v3.8.2-Setup.exe`)** — instalacja dla bieżącego użytkownika bez uprawnień administratora, opcjonalny **Autostart z Windows** oraz bezproblemowe aktualizacje z zachowaniem układu.
- **Wersja Portable (`Folden-v3.8.2-Portable.zip`)** — wypakuj w dowolne miejsce i uruchom `Folden.exe`; dzięki dołączonemu plikowi `portable.flag` wszystkie Foldeny, presety, kopie zapasowe, ustawienia i logi pozostają w folderze `Data\` bez wpisów w rejestrze Windows.
- **Sumy kontrolne (`SHA256SUMS.txt`)** — oficjalne skróty SHA-256 publikowane przy każdym wydaniu (`Get-FileHash <plik> -Algorithm SHA256`).

> **Wskazówka Windows Defender SmartScreen:** Folden to niezależny projekt bez płatnego certyfikatu EV Code Signing, więc Windows może pokazać standardowe okno *„System Windows ochronił ten komputer”* przy świeżo opublikowanym pliku. Kliknij **Więcej informacji** → **Uruchom mimo to**, a opcjonalnie porównaj sumę SHA-256 z `SHA256SUMS.txt` i poniższymi skanami VirusTotal.

### Bezpłatny Program Beta (testy Pro i kanał Beta)
Sprzedaż online licencji Folden Pro 3.x (przez Polar.sh z 14-dniową gwarancją zwrotu) ruszy wkrótce. W międzyczasie możesz korzystać z wersji **Free + opcjonalnego 14-dniowego Triala Pro** albo zapisać się do bezpłatnego **Programu Beta** na **[folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)**, aby odebrać klucz testowy odblokowujący funkcje Pro i pobieranie wydań z kanału Beta.

### Szybki start
1. **Utwórz nowy Folden:** Kliknij dwukrotnie ikonę Folden w zasobniku systemowym (obok zegarka) lub kliknij prawym przyciskiem myszy ikonę w zasobniku / belkę dowolnego Foldena i wybierz **Nowy Folden**.
2. **Dodaj elementy:** Przeciągnij i upuść dowolne pliki, foldery lub skróty z pulpitu albo Eksploratora Plików bezpośrednio do Foldena.
3. **Dostosuj wygląd:** Kliknij ikonę zębatki (`⚙`) na belce Foldena (lub PPM → **Ustawienia Foldena…**), aby skonfigurować rozmycie szkła, motywy, tryby widoku, połączenia z folderami i reguły plików.

---

## 🌟 Najważniejsze funkcje

- **Quick Flop (`Alt + ~`) i szybkie ukrywanie** - Naciśnij `Alt + ~` (lub ``Alt + ` ``) w dowolnym miejscu w Windows, aby wysunąć wszystkie Foldeny ponad otwarte okna i przeciągać pliki prosto do aplikacji; naciśnij ponownie, aby schować je z powrotem na pulpit (skrót `Win + D` chroni widoczność Foldenów).
- **Efekty szkła, motywy i podgląd na żywo** - Wybieraj spośród stylów tła **Akryl** *(Pro)*, **Aero** *(Pro)* lub **Brak** (czysta przezroczystość), dopasuj kolory, krycie, własny obraz tła *(Pro)*, obramowanie, zaokrąglenie rogów, cień, **poświatę neonową** *(Pro)*, typografię *(Pro)* i położenie belki tytułowej (**Góra**, **Dół**, **Lewo**, **Prawo** *(Pro)*).
- **20 gotowych presetów i Malarz stylów** - Zmieniaj wygląd jednym kliknięciem dzięki 20 wbudowanym motywom (4 darmowe bazowe + 16 Pro, m.in. *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Apple macOS Frost*, *Aero Glass Frosted*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Cupertino Daylight*, *Sky Daylight Glass*), zapisuj własne presety `.json` i maluj stylem inne Foldeny (**Kopiuj styl do innego Foldena**, `Shift` = maluj wiele, `Ctrl + Z` = cofnij).
- **3 tryby widoku (Ikony + nazwy, Szczegóły i Tylko ikony)** - Łącz siatkę ikon z nazwami, sortowalną listę **Szczegóły** (konfigurowalne kolumny *Typ*, *Rozmiar*, *Data modyfikacji*, przeciąganie i dwuklik auto-fit) oraz kompaktowy dok **Tylko ikony**.
- **Połączenie Foldenu (żywe foldery z dysku)** - Podepnij dowolny Folden pod fizyczny katalog na dysku, wchodź w podfoldery dwuklikiem w tym samym oknie i wracaj do folderu nadrzędnego strzałką `<`, opcjonalnie pokazuj pliki ukryte (`.gitignore`, `.env`) i odpinaj połączenie w dowolnym momencie bez usuwania plików.
- **Automatyczne reguły plików i Widok dynamiczny** - Obserwuj foldery takie jak *Pobrane* lub *Pulpit* według rozszerzeń i wieku plików. Automatycznie **przenoś** pliki albo wyświetlaj je na żywo w trybie **Widok dynamiczny** bez przenoszenia z folderu źródłowego; niedokończone pobierania i pętle są blokowane automatycznie.
- **Płynne zwijanie (Roll-up), magnetyczne dokowanie i profile monitorów** - Dwuklik belki lub autozwijanie kursorem płynnie zwija Folden do samej belki. Okna magnetycznie przyciągają się do krawędzi (`Shift` + przeciąganie dla swobodnego ruchu co 1 px), zapamiętują układy dla różnych konfiguracji monitorów i skalują się przy zmianie DPI.
- **Pulpity wirtualne (Windows 10 i 11)** - Wyświetlaj Folden na wszystkich pulpitach wirtualnych lub przypisz go do wybranego pulpitu i przywołuj z menu zasobnika.
- **Bezpieczeństwo danych, ochrona OneDrive i kopie zapasowe** - Zwykłe Foldeny przechowują lekkie skróty bez naruszania oryginałów, pliki OneDrive „tylko w chmurze” nie wymuszają pobierania, usuwanie z żywych folderów zawsze pyta przed przeniesieniem do Kosza, a konfigurację zapiszesz w plikach `.foldenbackup`.
- **Wbudowany aktualizator i interfejs PL/EN** - Automatyczne lub ręczne aktualizacje z weryfikacją sumy SHA-256 (kanały Stable i Beta, Setup i Portable) oraz pełna lokalizacja polska i angielska.

---

## 🛡️ Bezpieczeństwo i weryfikacja VirusTotal (`v3.8.2`)

| Plik | Rozmiar | Wynik VirusTotal | SHA-256 i raport |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.8.2-Portable.zip`** | `646.97 KB` | **0 / 67** (Czysty) | [`6b7b6d57fb69528a192a5e8da27109a1382abf476fec830c763830be8c85e9a4`](https://www.virustotal.com/gui/file/6b7b6d57fb69528a192a5e8da27109a1382abf476fec830c763830be8c85e9a4) |
| **`Folden.exe`** | `715.00 KB` | **1 / 69** *(Fałszywy alarm ML)* | [`56079c54552eca7a1ea536428657f89e8c3a6b8a09f1aedea1704788b22458e9`](https://www.virustotal.com/gui/file/56079c54552eca7a1ea536428657f89e8c3a6b8a09f1aedea1704788b22458e9) |
| **`Folden-v3.8.2-Setup.exe`** | `2.45 MB` | **1 / 55** *(Fałszywy alarm Inno Setup)* | [`6477df2657fa69caea3e0ce1a76e71b7b3588b512a8338ec9add7e3b0b42a705`](https://www.virustotal.com/gui/file/6477df2657fa69caea3e0ce1a76e71b7b3588b512a8338ec9add7e3b0b42a705) |

> **Wyjaśnienie skanów i SmartScreen:** Folden jest projektem niezależnym i nie posiada jeszcze płatnego certyfikatu EV Code Signing, dlatego 1 silnik ML (*SecureAge*) oznacza niepodpisany `Folden.exe` (`1/69`), a 1 silnik heurystyczny (*Arctic Wolf*) oznacza sam wrapper instalatora **Inno Setup** (`Setup.exe`: `1/55`). Wszystkie główne antywirusy (Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, Malwarebytes, CrowdStrike Falcon) zgłaszają brak zagrożeń, a pełna paczka `Portable.zip` (`0/67`) jest w 100% czysta.

<details>
<summary><strong>Pokaż zrzuty ekranu ze skanów VirusTotal (v3.8.2)</strong></summary>

- **`Folden-v3.8.2-Portable.zip` (0 / 67):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (1 / 69):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.8.2-Setup.exe` (1 / 55):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## 🧩 Wersja Free vs Pro

Folden działa w niedestrukcyjnym modelu Freemium z **opcjonalnym, jednorazowym 14-dniowym okresem próbnym Pro** (uruchamianym ręcznie w **Ustawienia → Licencja**):

| Obszar | Folden Free | Folden Pro / Aktywny Trial / Beta |
| :--- | :--- | :--- |
| **Standardowe Foldeny i układ** | Nielimitowane Foldeny, widok Ikony + nazwy, belka góra/dół, ręczne zwijanie | Wszystko z Free + widoki **Szczegóły** i **Tylko ikony**, belka **Lewo/Prawo**, **Pulpity wirtualne**, **Profile monitorów** |
| **Motywy i efekty wizualne** | **4 motywy bazowe**, przezroczystość (bez rozmycia), obramowanie, zaokrąglenie rogów, cień | **Wszystkie 20 wbudowanych motywów** (16 Pro), własne presety i `.json`, rozmycie **Akryl** i **Aero**, **Poświata neonowa**, własny obraz tła, typografia nagłówka, **Malarz stylów** |
| **Automatyzacja i skróty** | Tryb Portable, kopie `.foldenbackup`, wbudowane sprawdzanie aktualizacji | **Połączenie Foldenu** (żywe foldery), **Auto-routing i Widok dynamiczny**, autozwijanie kursorem, fizyka animacji, **Quick Flop (`Alt + ~`)** |

> **Bezpieczna degradacja:** Gdy Trial wygaśnie lub dezaktywujesz licencję Pro, Twoje pliki i ustawienia Foldenów pozostają bezpiecznie na dysku - funkcje Pro jedynie wstrzymują działanie do czasu ponownej aktywacji.

---

## ⌨️ Skróty klawiszowe i gesty myszy

| Akcja | Skrót / Gest | Opis |
| :--- | :--- | :--- |
| **Quick Flop** | `Alt + ~` (lub ``Alt + ` ``) | Tymczasowo wysuwa wszystkie Foldeny ponad otwarte okna. |
| **Nawigacja po elementach** | `←` `↑` `↓` `→` i `Enter` | Poruszanie się po plikach i otwieranie elementów / podfolderów. |
| **Przełączanie Foldenów** | `Tab` / `Shift + Tab` | Przenosi fokus klawiatury między otwartymi Foldenami. |
| **Wielokrotne zaznaczanie** | `Ctrl + Klik`, `Shift + Klik`, `Ctrl + A` lub ramka | Zaznacza wiele elementów do przeciągania, kopiowania lub usuwania. |
| **Podgląd QuickLook** | `Spacja` | Otwiera szybki podgląd wskazanego pliku w QuickLook (jeśli zainstalowany). |
| **Kopiuj / Wytnij / Wklej** | `Ctrl + C` / `Ctrl + X` / `Ctrl + V` | Kopiowanie, wycinanie i wklejanie między Foldenami a Eksploratorem. |
| **Filtr na żywo** | Wpisywanie z klawiatury / `Esc` | Filtruje elementy w aktywnym Foldenie w czasie rzeczywistym (`Esc` czyści). |
| **Zmiana nazwy / Usuwanie** | `F2` / `Delete` / `Shift + Delete` | Zmiana nazwy lub przeniesienie do Kosza / trwałe usunięcie po potwierdzeniu. |
| **Zwiń / Rozwiń (Roll-up)** | `Podwójny klik LPM` na belce | Zwija Folden do samej belki tytułowej lub rozwija go z powrotem. |
| **Dokowanie / Swobodny ruch** | Przeciąganie belki / `Shift` + Przeciąganie | Przyciąga do krawędzi i Foldenów lub omija dokowanie z `Shift`. |
| **Malarz stylów i Cofnij** | PPM → `Kopiuj styl…` / `Ctrl + Z` | Nakłada skopiowany wygląd na inne Foldeny (`Shift` = maluj wiele). |
| **Menu systemowe Windows** | `Shift` + `PPM` na element | Otwiera pełne menu kontekstowe Eksploratora Windows. |

---

## 🔒 Prywatność i działanie lokalne (Local-first)

Folden to aplikacja działająca lokalnie (**local-first**). Program **nigdy** nie wysyła, nie gromadzi ani nie przegląda Twoich plików osobistych, zawartości folderów ani układu pulpitu.

Komunikacja HTTPS z backendem Folden (`folden-license.folden.workers.dev`) ogranicza się wyłącznie do niezbędnego minimum technicznego do obsługi opcjonalnej licencji, 14-dniowego Triala, komunikatów serwisowych oraz aktualizacji weryfikowanych przez SHA-256 (przesyłany jest jednokierunkowy hash SHA-256 identyfikatora urządzenia Windows, wersja aplikacji, kanał aktualizacji, hash SHA-256 klucza + podpis czasowy HMAC-SHA256 dla chronionych aktualizacji/pobrań oraz - przy aktywacji/przenoszeniu - klucz licencyjny, ID instancji i nazwa komputera). Lokalne logi w `Logs\` automatycznie maskują nazwy maszyny/użytkownika, ścieżki `%USERPROFILE%` i klucze licencyjne. Zobacz też [Politykę prywatności](https://folden-license.folden.workers.dev/privacy?lang=pl).

---

## 💡 Wsparcie i licencja

- **Strona projektu:** [dominadio.github.io/Folden.app](https://dominadio.github.io/Folden.app/)
- **FAQ i pytania techniczne:** [FAQ.pl.md](FAQ.pl.md) ([English](FAQ.md))
- **Polityka prywatności:** [folden-license.folden.workers.dev/privacy](https://folden-license.folden.workers.dev/privacy?lang=pl)
- **Program Beta i licencje:** [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)
- **Kontakt i wsparcie:** [folden.app@proton.me](mailto:folden.app@proton.me) (dostępny także w **Ustawienia → Pomoc**).

Folden 3.8.2 jest oprogramowaniem własnościowym autorstwa **Dominadio**, udostępnianym na warunkach Umowy Licencyjnej Użytkownika Końcowego (EULA) dołączonej do aplikacji (obejmującej wersję Free, 14-dniowy Trial, licencje komercyjne Pro 3.x z 14-dniową gwarancją zwrotu oraz testy Beta).
