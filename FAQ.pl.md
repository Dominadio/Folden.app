# Folden - Najczęściej zadawane pytania (FAQ)

[English](FAQ.md) | Polski · Folden v3.8.6 · Windows 10 / 11 (x64/x86) · [Folden.app](https://dominadio.github.io/Folden.app/pl/) · [GitHub Releases](https://github.com/Dominadio/Folden.app/releases)

---

## Spis treści

1. [Podstawy i codzienne użytkowanie](#1-podstawy-i-codzienne-użytkowanie)
2. [Bezpieczeństwo plików i OneDrive](#2-bezpieczeństwo-plików-i-onedrive)
3. [Prywatność i komunikacja z serwerem](#3-prywatność-i-komunikacja-z-serwerem)
4. [Bezpieczeństwo systemu, Antywirusy i VirusTotal](#4-bezpieczeństwo-systemu-antywirusy-i-virustotal)
5. [Architektura i wydajność](#5-architektura-i-wydajność)
6. [Licencjonowanie, Beta, Free vs Pro i praca offline](#6-licencjonowanie-beta-free-vs-pro-i-praca-offline)
7. [Rozwiązywanie problemów i kontakt](#7-rozwiązywanie-problemów-i-kontakt)

---

## 1. Podstawy i codzienne użytkowanie

### Czym jest Folden?
Folden to lekki organizer pulpitu dla Windows 10 i Windows 11. Pozwala grupować skróty, pliki oraz foldery z dysku w półprzezroczyste panele przypięte bezpośrednio do pulpitu. Obsługuje efekty szkła Acrylic i Aero, zwijanie do belki, szybkie wysuwanie ponad okna skrótem `Alt + ~`, trzy tryby widoku oraz automatyczne Reguły plików.

### Czym różni się zwykły panel Folden, Połączenie Folden i Widok dynamiczny?
- **Zwykły panel Folden** przechowuje lekkie skróty do plików, folderów i aplikacji. Oryginalne pliki zostają na swoim miejscu na dysku. Usunięcie elementu ze zwykłego panelu kasuje sam skrót i nie rusza oryginału. Jeśli natomiast umieścisz w nim fizyczny plik osobisty, Folden zawsze zapyta o przeniesienie do Kosza.
- **Połączenie Folden** podpina panel bezpośrednio pod wybrany folder na dysku, na przykład `Projekty`, `Pobrane` albo folder w chmurze. Zawartość odświeża się na bieżąco, możesz wchodzić w podfoldery dwuklikiem w tym samym oknie i wracać wyżej przyciskiem `<` lub `Backspace`, a połączenie da się w każdej chwili odpiąć bez usuwania plików.
- **Widok dynamiczny** w Regułach plików wyświetla pasujące pliki ze wskazanego folderu źródłowego, na przykład ostatnie zrzuty ekranu lub faktury PDF, bez fizycznego przenoszenia ich z pierwotnego miejsca.

### Czym różni się Instalator od wersji Portable? Czy potrzebuję uprawnień administratora?
- **Instalator (`Setup.exe`)** domyślnie instaluje program dla bieżącego użytkownika, bez uprawnień administratora. Pozwala opcjonalnie włączyć autostart z Windows i płynnie aktualizować program z zachowaniem układu.
- **Wersja Portable (`Portable.zip`)** działa od razu po wypakowaniu z dowolnego folderu lub pendrive’a. Wszystkie panele Folden, presety, kopie zapasowe, ustawienia i logi trafiają wyłącznie do lokalnego folderu `Data\` obok `Folden.exe`. Program nie tworzy wtedy żadnych wpisów w rejestrze Windows, a autostart jest wyłączony.

### Czy panele Folden przeszkadzają w grach lub aplikacjach pełnoekranowych?
Nie. W normalnym trybie panele leżą w warstwie pulpitu, czyli pod oknami wszystkich uruchomionych aplikacji i gier. Ponad otwarte okna wysuwają się wyłącznie na żądanie skrótem **Quick Flop** (`Alt + ~`), który możesz zmienić albo całkiem wyłączyć w **Ustawienia -> System**. Dodatkowo skrót `Win + D` nie chowa paneli, więc pulpit pozostaje od razu gotowy do pracy.

### Jak zabezpieczyć układ albo przenieść go na inny komputer?
W **Ustawienia -> System** możesz w dowolnej chwili wyeksportować całą konfigurację do jednego pliku `.foldenbackup`, a później zaimportować ją na tym samym lub nowym komputerze. Oprócz tego Folden automatycznie zapisuje lokalne kopie zapasowe okresowo oraz przed każdym importem.

---

## 2. Bezpieczeństwo plików i OneDrive

### Czy Folden może usunąć lub uszkodzić moje pliki?
Ochrona danych użytkownika jest wpisana w działanie każdej operacji w programie:
- **Zwykłe panele Folden** pracują na skrótach, więc nie duplikują ani nie modyfikują oryginalnych plików.
- **Usuwanie panelu Folden** nie kasuje danych osobistych. Jeśli w folderze roboczym zwykłego panelu znajdują się pliki użytkownika lub jego własne skróty, Folden najpierw przenosi je z powrotem na Pulpit, automatycznie rozwiązując kolizje nazw, i usuwa wyłącznie pliki techniczne. Jeśli z jakiegoś powodu nie uda się zapisać pliku na Pulpicie, katalog zostaje zachowany w całości, a aplikacja wyświetla wyraźne ostrzeżenie.
- **Odinstalowanie programu** korzysta z tej samej białej listy plików technicznych i nigdy nie wykonuje ślepego, rekurencyjnego kasowania katalogów z danymi użytkownika.
- **Usuwanie fizycznych plików** w Połączeniu Folden lub Widoku dynamicznym zawsze wymaga potwierdzenia i kieruje pliki przez systemowy mechanizm Windows do **Kosza**. Jeśli Kosz jest niedostępny, operacja jest przerywana zamiast po cichu kasować plik na stałe. Trwałe usunięcie przez `Shift + Delete` wymaga osobnego potwierdzenia z domyślnie zaznaczoną opcją „Nie”.

### Jak działają automatyczne Reguły plików? Czy nie uszkodzą pobieranego pliku?
Silnik Reguł plików ma kilka warstw zabezpieczeń:
- Pomija tymczasowe rozszerzenia i niedokończone pobierania przeglądarek takie jak `.crdownload`, `.part`, `.tmp`, `.partial`, `.download` oraz pliki blokad Office `~$*`.
- Przed przeniesieniem lub skopiowaniem sprawdza, czy inny proces nie zapisuje jeszcze pliku ani nie trzyma na nim blokady. Gdy plik jest zajęty, ponawia próbę z opóźnieniem.
- Wykrywa i blokuje niebezpieczne **pętle reguł**, gdzie pliki krążyłyby między folderami.
- Domyślnie ignoruje pliki systemowe, ukryte i zaczynające się od kropki, na przykład `.env` czy `.gitignore`. Przy konflikcie nazw dopisuje sufiks `(2)`, `(3)` zamiast nadpisywać plik.
- Prowadzi lokalny dziennik przetworzonych wpisów, więc po restarcie komputera te same pliki nie są przerzucane ponownie.

### Jak Folden zachowuje się przy plikach OneDrive „tylko w chmurze”?
Folden rozpoznaje pliki chmurowe OneDrive typu Files On-Demand:
- **Nie wymusza ich pobierania** - ikony i miniatury pobiera z lokalnej pamięci podręcznej systemu Windows bez odczytu zawartości pliku.
- **Nie zmienia atrybutów synchronizacji** i nie rusza stanu przypięcia pliku w chmurze.
- W Regułach plików pozycje dostępne wyłącznie w chmurze są pomijane przez fizyczne przenoszenie, ale można je bez problemu podglądać w **Widoku dynamicznym**.

---

## 3. Prywatność i komunikacja z serwerem

### Czy Folden wysyła na serwer moje pliki, nazwy folderów lub układ pulpitu?
**Nigdy.** Folden działa w modelu **local-first**. Twoje pliki, zawartość folderów, nazwy i układ paneli Folden, własne motywy, reguły oraz schowek nigdy nie opuszczają komputera. Lokalne logi diagnostyczne nigdy nie są wysyłane automatycznie (zredagowany wycinek może zostać dołączony wyłącznie wtedy, gdy sam otworzysz formularz zgłaszania błędu i zaznaczysz pole opt-in, domyślnie odznaczone, z podglądem tekstu).

### Kiedy dokładnie Folden łączy się z internetem i jakie dane wysyła?
Cała komunikacja idzie wyłącznie po szyfrowanym **HTTPS** z TLS 1.2+ do backendu Folden w infrastrukturze Cloudflare (`folden-license.folden.workers.dev`) i obejmuje tylko niezbędne minimum techniczne:

| Zdarzenie | Kiedy występuje | Co jest przesyłane |
| :--- | :--- | :--- |
| **Aktualizacje i status urządzenia** | Maksymalnie raz na 24 h przy włączonej komunikacji w tle (oraz auto-aktualizacjach dla sprawdzania wersji) albo na ręczne kliknięcie w Ustawieniach | Jednokierunkowy hash **SHA-256** identyfikatora sprzętowego bez surowego ID, wersja aplikacji, kanał `stable` lub `beta` oraz wybrany język interfejsu (`PL`/`EN`). |
| **14-dniowy Trial** | Wyłącznie po ręcznym uruchomieniu Triala albo przy pasywnym sprawdzeniu statusu, gdy włączona jest komunikacja w tle | Hash **SHA-256** identyfikatora sprzętowego, wersja aplikacji, kanał. |
| **Aktywacja, przeniesienie, walidacja lub dezaktywacja licencji** | Ręcznie w **Ustawienia -> Licencja** oraz okresowa walidacja w tle co 14 dni dla aktywnego klucza przy włączonej komunikacji w tle | Klucz licencyjny, techniczny identyfikator instancji, hash **SHA-256** identyfikatora sprzętowego, wersja aplikacji. Przy aktywacji i przenoszeniu także nazwa komputera Windows, żeby łatwo rozpoznać własne maszyny. |
| **Pobieranie aktualizacji** | Wyłącznie na żądanie użytkownika | Kanał, wersja i hash SHA-256. Wydania stabilne (`stable`) pobierają się publicznie bez klucza. Gdy wymagana jest autoryzacja (kanał **Beta**), przesyłany jest wyłącznie jednokierunkowy **hash SHA-256** klucza oraz krótkotrwały podpis czasowy **HMAC-SHA256** (`+/-900 s`, albo tymczasowy `download_token` na stronie WWW) **wyłącznie po HTTPS do zaufanego serwera Folden** (nigdy surowy klucz i nigdy przy przekierowaniach do zewnętrznych domen). |
| **Zgłaszanie błędu / Feedback w aplikacji** | Wyłącznie po ręcznym wysłaniu z **Ustawienia -> Pomoc** lub menu zasobnika | Kategoria, temat, opis, opcjonalny e-mail do kontaktu, metadane techniczne (wersja aplikacji, kanał, typ licencji, wersja Windows, język, tryb Portable, jednokierunkowy hash **SHA-256** urządzenia) oraz (**wyłącznie jeśli sam zaznaczysz opcję opt-in**) zredagowany wycinek lokalnych logów diagnostycznych (z podglądem przed wysłaniem). |

### Czy mogę całkowicie wyłączyć ruch sieciowy w tle?
Tak. W **Ustawienia -> System** działają dwa niezależne przełączniki: **Automatyczne sprawdzanie aktualizacji** odpowiada wyłącznie za automatyczne sprawdzanie nowych wersji, natomiast wyłączenie **Komunikacji w tle** (tryb offline) zatrzymuje **cały ruch sieciowy w tle** we wszystkich 4 pętlach: sprawdzanie aktualizacji, synchronizację statusu urządzenia, pasywne sprawdzanie Triala oraz okresową 14-dniową walidację klucza Pro lub Beta. Po wyłączeniu komunikacji w tle Folden łączy się z siecią wyłącznie wtedy, gdy ręcznie wywołasz akcję w Ustawieniach, na przykład sprawdzenie lub pobranie aktualizacji, start Triala, aktywację albo przeniesienie licencji czy wysłanie zgłoszenia.

### Czy Folden zbiera telemetrię albo statystyki użycia?
Folden nie zawiera **reklam**, **zewnętrznych SDK analitycznych**, **śledzenia zachowań** ani **automatycznego wysyłania raportów błędów**. Dane operacyjne po stronie serwera ograniczają się do technicznego minimum na potrzeby ochrony przed nadużyciami i oceny kondycji wydań:
- Zbiorcze liczniki pobrań wydań oraz logi bezpieczeństwa do limitowania żądań.
- Nieosobowe metadane sieciowe z warstwy Cloudflare (`kraj` i `ASN`) pozwalające odróżnić realne urządzenia od automatycznych skanerów.
- Minimalne znaczniki daty dziennej kontaktu w UTC (`device_daily_activity`), powiązane wyłącznie z jednokierunkowym hashem SHA-256 urządzenia na potrzeby zbiorczych trendów `DAU/WAU/MAU`, automatycznie usuwane po 90 dniach.

### Jak chroniony jest mój adres IP i identyfikator sprzętowy?
- **Identyfikator komputera:** przed wysłaniem aplikacja liczy jednokierunkowy skrót kryptograficzny **SHA-256** z systemowego identyfikatora maszyny Windows. Surowy identyfikator nigdy nie jest wysyłany.
- **Adres IP:** w bazie aplikacji serwer zapisuje wyłącznie solony, jednokierunkowy skrót kryptograficzny (**HMAC-SHA256**) adresu IP na potrzeby limitowania żądań i ochrony przed nadużyciami. Surowe adresy IP nie trafiają do bazy aplikacji, parametry query string są redagowane w logach Cloudflare, a standardowe metadane połączenia są przetwarzane wyłącznie tranzytowo.

### Czy lokalne logi w `Logs\` są bezpieczne przy zgłaszaniu błędu?
Logi `folden-RRRR-MM-DD.log` oraz `crash.log` zapisują się wyłącznie na Twoim dysku i **nigdy nie są wysyłane automatycznie** (checkbox w formularzu Feedback jest domyślnie odznaczony). Przed podglądem lub dobrowolnym wysłaniem Folden automatycznie usuwa nazwę komputera i użytkownika, ścieżki `%USERPROFILE%`, innych dysków i udziałów sieciowych UNC, nazwy własnych paneli Folden, adresy e-mail (poza adresem wsparcia) oraz klucze licencyjne, rotuje pliki po `2 MB` i usuwa archiwalne logi po 14 dniach. Możesz je podejrzeć albo wyczyścić jednym kliknięciem w **Ustawienia -> System -> Diagnostyka i logi**.

---

## 4. Bezpieczeństwo systemu, Antywirusy i VirusTotal

### Dlaczego Windows SmartScreen wyświetla ostrzeżenie i jak bezpiecznie uruchomić Folden?
Rozwijam Folden niezależnie i nie posiadam jeszcze płatnego certyfikatu **EV Code Signing**. Dlatego przy nowych wydaniach Windows Defender SmartScreen pokazuje standardowe okno *„System Windows ochronił ten komputer / Nieznany wydawca”*, dopóki plik nie zbuduje reputacji pobrań w usługach Microsoftu.

Aby bezpiecznie uruchomić aplikację po sprawdzeniu sumy SHA-256 / raportu VirusTotal:
1. Kliknij **Więcej informacji** w oknie SmartScreen.
2. Upewnij się, że nazwa pliku to `Folden-v*-Setup.exe` lub `Folden.exe`.
3. Kliknij **Uruchom mimo to**.

### Dlaczego pojedyncze skanery na VirusTotal mogą zgłaszać fałszywy alarm?
Ponieważ niepodpisane pliki niezależnych projektów oraz wrapper instalatora **Inno Setup** nie mają płatnego certyfikatu EV Code Signing, pojedyncze silniki heurystyczne/ML potrafią oznaczyć `Setup.exe`. W bazowym skanie wydania **`v3.8.6`** paczka **`Portable.zip`** uzyskała czysty wynik **`0 / 67`**, **`Folden.exe`** uzyskał czysty wynik **`0 / 70`**, a **`Setup.exe`** uzyskał **`4 / 70`** (fałszywe alarmy ML/heurystyczne *Arctic Wolf*, *DeepInstinct*, *SecureAge* oraz *Skyhigh (SWG)* na niepodpisanym wrapperze Inno Setup). Główne silniki antywirusowe (*BitDefender*, *ESET-NOD32*, *Avast*, *AVG*, *CrowdStrike Falcon*, *Fortinet* i *Google*) raportowały brak zagrożeń. Przy każdym wydaniu publikuję sumy kontrolne **SHA-256** (`SHA256SUMS.txt`) oraz bezpośrednie linki i zrzuty raportów VirusTotal na [Folden.app](https://dominadio.github.io/Folden.app/pl/#security). Jeśli wolisz uniknąć instalatora, paczka **Portable** działa bez instalacji.

### Jak zweryfikować autentyczność pobranego pliku?
- Każde wydanie ma opublikowaną sumę kontrolną **SHA-256**, którą łatwo sprawdzisz lokalnie poleceniem PowerShell: `Get-FileHash <plik> -Algorithm SHA256`.
- Wbudowany aktualizator sam weryfikuje **SHA-256** pobranej paczki i powtarza kontrolę tuż przed jej uruchomieniem. Przy niezgodności natychmiast usuwa plik i przerywa instalację.
- Aktualizator blokuje także przekierowania z HTTPS na nieszyfrowany HTTP oraz zabezpiecza rozpakowywanie paczki Portable przed atakami typu *ZipSlip*.

### Czy Folden instaluje sterowniki jądra, usługi systemowe albo wstrzykuje kod do Eksploratora Windows?
**Nie.** Folden nie instaluje żadnych sterowników jądra ani usług systemowych Windows, nie wstrzykuje bibliotek DLL do `explorer.exe` ani do innych procesów i nie modyfikuje plików systemowych. Działa jako zwykły, odizolowany proces w przestrzeni użytkownika `Folden.exe`, korzystając wyłącznie z oficjalnych mechanizmów Windows dla okien, powłoki Shell/COM oraz kompozytora DWM.

### Czy Folden wchodzi w konflikt z systemami anti-cheat w grach?
Nie. Ponieważ nie używa sterowników jądra, nie podpina nakładek pod DirectX czy Vulkan w procesach gier i nie czyta pamięci innych aplikacji, nie koliduje z systemami takimi jak Vanguard, Easy Anti-Cheat czy BattlEye.

### Dlaczego opcja „Natychmiastowy start” może wyświetlić monit UAC?
Zwykły autostart działa dla bieżącego użytkownika i nie wymaga uprawnień administratora. Dopiero opcjonalny **Natychmiastowy start** zakłada zadanie w Harmonogramie zadań Windows, przypisane wyłącznie do bieżącego konta z najniższym poziomem uprawnień `LeastPrivilege`, żeby aplikacja szybciej startowała po zalogowaniu. Anulowanie monitu UAC bezpiecznie zostawia program przy standardowym starcie.

---

## 5. Architektura i wydajność

### Na jakim stosie technologicznym zbudowany jest Folden?
- **Aplikacja i rdzeń:** C# oraz **.NET Framework 4.7.2**, wbudowany domyślnie w Windows 10 i 11, bez ciężkiego środowiska Electron czy Chromium.
- **Interfejs i renderowanie:** lekkie natywne okna pulpitu oparte o Win32, GDI+ i kompozycję Desktop Window Manager oraz panel ustawień w **WPF Fluent UI**, oddzielone czystymi kontraktami od niezależnego rdzenia logiki.
- **Backend licencji i aktualizacji:** lekka, bezserwerowa architektura na **Cloudflare Workers** komunikująca się wyłącznie po HTTPS.

### Jak Folden osiąga `0.0% CPU` w spoczynku?
Program działa w modelu ściśle sterowanym zdarzeniami, bez ciągłego odpytywania w tle:
- Autozwijanie po zjechaniu kursora reaguje na natywne zdarzenia myszy zamiast sprawdzać pozycję kursora w pętli.
- Timery animacji dopasowują się do odświeżania ekranu, działają wyłącznie podczas ruchu i natychmiast się zatrzymują po zakończeniu przejścia.
- Monitorowanie pulpitów wirtualnych uruchamia się tylko wtedy, gdy przynajmniej jeden panel Folden jest przypisany do wybranego pulpitu.
- Obserwacja folderów korzysta z systemowych powiadomień systemu plików z buforowaniem zmian, a miniatury i metadane ładują się asynchronicznie poza wątkiem UI i trafiają do pamięci podręcznej.
- W trybie Szczegóły rysowane są wyłącznie widoczne wiersze, a wyznaczanie klikniętego elementu działa w czasie stałym `O(1)`.

### Jak Folden osadza panele na pulpicie i renderuje rozmycie oraz Kolorową poświatę?
- Panele działają jako okna narzędziowe ukryte z `Alt + Tab` i zakotwiczone na spodzie hierarchii pulpitu: nad ikonami pulpitu, ale pod normalnymi oknami aplikacji. Nie wymaga to ingerencji w proces Eksploratora Windows.
- Rozmycie Acrylic i Aero oraz zaokrąglone rogi w Windows 11 są renderowane sprzętowo przez kompozytor **DWM**.
- Cień pod oknem i **Kolorowa poświata** powstają na osobnej, nieinteraktywnej warstwie okiennej pod panelem Folden, więc efekty świetlne nie ucinają się na zaokrąglonych krawędziach ani na masce rozmycia.

### Jak obsługiwane są operacje na plikach, długie ścieżki i dowiązania?
- Folden ma włączoną obsługę długich ścieżek `longPathAware` powyżej 260 znaków.
- Przenoszenie, kopiowanie, zmiany nazw i usuwanie do Kosza korzystają ze współczesnego interfejsu **COM Shell `IFileOperation`**, zachowując pełną zgodność z Eksploratorem Windows.
- Przy przenoszeniu między różnymi partycjami program kopiuje pliki, weryfikuje ich obecność i rozmiar w miejscu docelowym, a dopiero potem bezpiecznie usuwa źródło. Jeśli którykolwiek krok zawiedzie, częściowa kopia jest usuwana, a oryginał pozostaje nienaruszony.
- Program odróżnia katalogi chmurowe OneDrive od dowiązań symbolicznych i punktów połączeń NTFS, zapobiegając nieskończonej rekurencji i przerywając przenoszenie bez kasowania oryginału przy pominiętych dowiązaniach.

### Jak Folden radzi sobie z wieloma monitorami, różnym DPI i pulpitami wirtualnymi?
- **PerMonitorV2 DPI:** panele skalują się ostro i liniowo przy przeciąganiu między ekranami o różnym skalowaniu, na przykład 100% i 150%.
- **Profile monitorów:** program zapamiętuje osobne układy dla różnych konfiguracji ekranów, na przykład sam laptop kontra biurko z dwoma monitorami, i pilnuje, by okna nie gubiły się poza obszarem roboczym.
- **Pulpity wirtualne:** korzystają z oficjalnych interfejsów Windows 10 i 11 z automatycznym odtwarzaniem stanu po ewentualnym restarcie `explorer.exe`.

### Jak chroniona jest konfiguracja przed uszkodzeniem przy nagłym zaniku zasilania?
Metadane paneli Folden, presety, dziennik reguł i pliki `.foldenbackup` są zapisywane **atomowo**: najpierw do pliku tymczasowego z wymuszeniem zrzutu na dysk, a potem przez atomową podmianę z zachowaniem zapasowej kopii `.bak`. Jeśli główny plik ucierpi podczas awarii prądu, Folden automatycznie odzyskuje układ z kopii `.bak` przy kolejnym starcie.

### Czy kod źródłowy jest otwarty? Jakie jest pochodzenie projektu?
Folden jest oprogramowaniem własnościowym, które tworzę niezależnie jako **Dominadio**. Wybrane niskopoziomowe koncepcje i komponenty, w tym dziedzictwo architektoniczne otwartego projektu *NoFences 1.8* na licencji MIT, *ShellContextMenu* na licencji CPOL 1.02 oraz *Google Material Icons* (Apache License 2.0), są używane zgodnie z ich licencjami i opisane w pliku [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

---

## 6. Licencjonowanie, Beta, Free vs Pro i praca offline

### Jak działa model Free vs Pro oraz 14-dniowy Trial?
- **Folden Free** jest darmowy bez limitu czasu i obejmuje nielimitowaną liczbę zwykłych paneli Folden, widok *Ikony + nazwy*, 4 motywy bazowe, własne kolory tła i ramki, ręczne zwijanie, tryb Portable, kopie `.foldenbackup` oraz wbudowany aktualizator.
- **14-dniowy Trial Pro** jest całkowicie opcjonalny. Uruchamiasz go ręcznie w **Ustawienia -> Licencja**, bez podawania karty płatniczej.
- **Folden Pro** odblokowuje wszystkie 20 motywów i własne presety `.json`, rozmycie Acrylic i Aero, Kolorową poświatę, osobny styl zwiniętej belki, pełną typografię nagłówka i własny kolor nazw plików, Połączenie Folden, Reguły plików i Widok dynamiczny, widoki *Szczegóły* oraz *Tylko ikony*, Quick Flop, Pulpity wirtualne, Profile monitorów i Malarza stylów.

### Czy po końcu Triala albo dezaktywacji Pro stracę pliki lub ustawienia?
**Nie.** Przejście na tryb Free odbywa się bez utraty danych. Pliki na dysku i zapisana konfiguracja paneli Folden zostają w całości zachowane, a funkcje Pro zostają zablokowane na czas pracy w trybie Free. Rozmycie przełącza się wtedy na czyste tło, a widok wraca do *Ikony + nazwy*. Ponowna aktywacja Pro od razu przywraca poprzedni wygląd i reguły.

### Co się dzieje bez internetu albo przy chwilowej awarii serwera licencji?
Aktywna licencja Pro oraz Beta działa według polityki **soft-offline**:
- Po aktywacji na komputerze aplikacja nie wymaga stałego dostępu do sieci.
- Okresowa weryfikacja w tle odbywa się co 14 dni, ale brak internetu lub awaria serwera **nigdy nie wyłącza aktywnej licencji Pro**. Program po prostu ponowi sprawdzenie, gdy połączenie wróci.

### Czy mogę przenieść licencję na nowy komputer lub po reinstalacji Windows?
Tak. Możesz dezaktywować klucz na starym komputerze w **Ustawienia -> Licencja** albo skorzystać z samoobsługowego przeniesienia licencji w aplikacji, jeśli limit urządzeń jest już zajęty po awarii lub formacie. Przenoszenie na inny komputer ma rozsądny limit anty-nadużyciowy (do 3 przeniesień na 365 dni z 14-dniową karencją); ponowna aktywacja na tym samym komputerze po dezaktywacji nie zużywa limitu, a w nietypowych sytuacjach zawsze pomogę przez e-mail wsparcia.

### Jak działa bezpłatny Program Beta i zakup Pro 4.x?
- **Wydania stabilne (`v3.8.5`+)** są dostępne publicznie na GitHub Releases i [Folden.app](https://dominadio.github.io/Folden.app/pl/). Możesz korzystać z wersji **Folden Free** bez limitu czasu oraz opcjonalnie uruchomić **14-dniowy Trial Pro** w Ustawieniach bez podawania karty płatniczej.
- **Zakup online Pro 4.x** jest dostępny na stronie **[wariantów Pro](https://folden-license.folden.workers.dev/buy?lang=pl)**: to jednorazowa, wieczysta licencja na całą serię 4.x dla 1 lub 3 urządzeń, obsługiwana przez sprzedawcę **Polar.sh** z **14-dniową gwarancją zwrotu bez pytań**. Obecna seria `3.8.x` aktualizuje się automatycznie do wydania `4.0` przez wbudowany aktualizator.
- **Bezpłatny Program Beta:** na stronie [folden-license.folden.workers.dev?lang=pl](https://folden-license.folden.workers.dev?lang=pl) możesz zapisać się po imienny klucz Beta odblokowujący funkcje Pro w testach oraz pobieranie wczesnych wydań z kanału Beta (na warunkach dołączonej Umowy Licencyjnej). Klucze Beta są imienne, poufne i nie wolno ich udostępniać ani redystrybuować; nie zamieniają się automatycznie w płatną licencję Pro, chyba że zostaną przyznane osobno.

### Kiedy może zadziałać zdalna blokada urządzenia i co wtedy z moimi plikami?
Zdalna blokada jest zastrzeżona wyłącznie dla poważnych nadużyć, takich jak publiczne rozpowszechnianie poufnych kluczy Beta, ataki na API czy próby obchodzenia mechanizmów licencyjnych. Zwykłe cofnięcie klucza po prostu przełącza program w tryb Free. Nawet w razie blokady **Folden nigdy nie usuwa, nie szyfruje ani nie ogranicza dostępu do Twoich plików na dysku**.

---

## 7. Rozwiązywanie problemów i kontakt

### Dlaczego rozmycie Acrylic lub Aero nie działa na moim komputerze?
Rozmycie generuje sprzętowo system Windows przez DWM i potrafi je tymczasowo wyłączyć w kilku sytuacjach:
- włączony jest **Tryb oszczędzania baterii** w Windows,
- w ustawieniach Windows pod **Personalizacja -> Kolory** wyłączone są **Efekty przezroczystości**,
- pracujesz przez **Pulpit zdalny RDP** albo w środowisku bez sprzętowej akceleracji 3D, na przykład na części maszyn wirtualnych.

Folden automatycznie przełącza się wtedy na czyste, półprzezroczyste tło i w oknie Ustawień pokazuje dokładny powód braku rozmycia.

### Co zrobić, jeśli po zmianie monitorów lub restarcie `explorer.exe` panel Folden jest poza ekranem?
Folden sam nasłuchuje restartów `explorer.exe` oraz zmian rozdzielczości i przywraca panele na pulpit. Jeśli mimo to chcesz szybko zebrać okna w jedno miejsce, kliknij prawym przyciskiem myszy ikonę Folden w zasobniku i wybierz wyśrodkowanie lub przywołanie paneli na bieżący ekran.

### Czy Folden działa z QuickLook?
Tak. Gdy masz zainstalowany **QuickLook** ze sklepu Microsoft Store, Scoop lub dostępny w `PATH`, zaznaczenie pliku w panelu Folden i wciśnięcie **`Spacji`** od razu otwiera podgląd - także dla skrótów w zwykłym panelu.

### Czy Folden działa z animowanymi tapetami?
Tak. Panele Folden są zakotwiczone w warstwie pulpitu nad statycznymi i animowanymi tapetami bez wstrzykiwania kodu do `explorer.exe`. Przezroczystość, sprzętowe rozmycie Acrylic i Aero, Kolorowa poświata, Quick Flop (`Alt + ~`) oraz ochrona widoczności przy `Win + D` działają płynnie.

### Gdzie zgłaszać błędy, pytania techniczne lub kwestie bezpieczeństwa?
- **Kontakt i wsparcie:** [folden.app@proton.me](mailto:folden.app@proton.me), dostępne również bezpośrednio w **Ustawienia -> Pomoc**.
- **Polityka prywatności:** [folden-license.folden.workers.dev/privacy?lang=pl](https://folden-license.folden.workers.dev/privacy?lang=pl).
- **Umowa Licencyjna (EULA):** [folden-license.folden.workers.dev/eula?lang=pl](https://folden-license.folden.workers.dev/eula?lang=pl).
- **Zgłaszanie błędów:** opisz krótko kroki i opcjonalnie dołącz zanonimizowany fragment dziennika z **Ustawienia -> System -> Diagnostyka i logi**.
- **Bezpieczeństwo i Responsible Disclosure:** napisz na powyższy adres z dopiskiem `[Security]` w temacie wiadomości.
