# Folden 3.8.5

> Lightweight desktop organizer for Windows 10 and 11 (0% idle CPU). Group shortcuts, files, and live disk folders into translucent Acrylic/Aero panels on your desktop, with roll-up animations, Quick Flop (`Alt + ~`), Folden Connections, and file rules.

English | [Polski](README.pl.md) · Windows 10 / 11 (x64/x86) · v3.8.5 · [Folden.app](https://dominadio.github.io/Folden.app/) · [GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.5) · [Beta Portal](https://folden-license.folden.workers.dev)

![Folden Desktop Organizer on Windows 11](./assets/screenshots/01-hero-desktop.webp)

---

## Showcase

| Quick Flop (`Alt + ~`) over open windows | Fluent UI Settings & Live Preview |
| :---: | :---: |
| ![Quick Flop overlay](./assets/screenshots/02-quick-flop.webp) | ![Settings Appearance](./assets/screenshots/03-settings-appearance.webp) |
| **3 Display Modes & Live Folders** | **Auto-Routing Rules & Dynamic View** |
| ![3 View Modes & Subfolder Navigation](./assets/screenshots/04-view-modes.webp) | ![File Rules & Dynamic View](./assets/screenshots/05-auto-rules.webp) |

<details>
<summary><strong>More screenshots: 20 Presets (Dark, Light &amp; Colorful), Context Menu, Ctrl+K Search, License &amp; 0% Idle CPU Proof</strong></summary>

| Dark Wallpaper Presets | Light Wallpaper Presets |
| :---: | :---: |
| ![Dark Presets Gallery](./assets/screenshots/06-presets-dark.webp) | ![Light Presets Gallery](./assets/screenshots/06b-presets-light.webp) |
| **Colorful Presets (Alpine Fjord)** | **Fluent Context Menu &amp; Style Painter** |
| ![Colorful Presets Gallery](./assets/screenshots/06c-presets-colorful.webp) | ![Fluent Context Menu](./assets/screenshots/07-context-menu.webp) |
| **Ctrl + K Settings Search** | **License &amp; 14-Day Pro Trial** |
| ![Settings Ctrl + K Search](./assets/screenshots/03b-settings-search.webp) | ![License & 14-Day Pro Trial](./assets/screenshots/03d-settings-license.webp) |
| **Task Manager (Visible · 0% CPU · 27.7 MB)** | **Task Manager (Covered · 0% CPU · 3.1 MB)** |
| ![Task Manager 0% CPU, 27.7 MB RAM, 0 MB/s disk](./assets/screenshots/09-idle-performance-en.png) | ![Task Manager 0% CPU, 3.1 MB RAM, 0 MB/s disk](./assets/screenshots/09b-idle-background-en.png) |

</details>

---

## Getting Started & Download

### System Requirements
- **Windows 10** (version 1809 or newer) or **Windows 11** (64-bit or 32-bit).
- **.NET Framework 4.7.2 or newer** (pre-installed on Windows 10 and Windows 11).

### Download Folden `v3.8.5` (Stable: Free + 14-Day Pro Trial)
Public Stable packages are published directly on **[GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.5)** and on **[Folden.app](https://dominadio.github.io/Folden.app/)**:
- **Installer (`Folden-v3.8.5-Setup.exe`):** per-user installation without administrator rights, optional **Start with Windows**, and clean in-place updates.
- **Portable (`Folden-v3.8.5-Portable.zip`):** extract anywhere and run `Folden.exe`. Thanks to the included `portable.flag`, all Foldens, presets, backups, settings, and logs stay inside `Data\` with zero Windows Registry changes.
- **Checksums (`SHA256SUMS.txt`):** official SHA-256 hashes published alongside every release (`Get-FileHash <file> -Algorithm SHA256`).

> **Windows Defender SmartScreen note:** Folden is an independent project without a paid EV Code Signing certificate yet, so Windows may show a standard *"Windows protected your PC"* notice on a fresh release. Click **More info** → **Run anyway**, and optionally verify the local SHA-256 checksum against `SHA256SUMS.txt` and VirusTotal below.

### Free Beta Program (Pro Testing & Beta Channel)
Online checkout for **Folden Pro 4.x** via Polar.sh is available on **[buy](https://folden-license.folden.workers.dev/buy?lang=en)** (one-time purchase, no subscription, 14-day no-questions-asked refund policy). Current `3.8.x` installations update automatically to `4.0` via the built-in updater. You can also start with **Free** and the optional **14-day Pro Trial**, or request a free **Beta key** at **[folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)**.

### First Steps
1. **Create a Folden:** Double-click the Folden icon in the Windows system tray (near the clock), or right-click the tray icon / any Folden title bar and choose **New Folden**.
2. **Add items:** Drag and drop files, folders, or shortcuts from your Desktop or File Explorer directly into a Folden.
3. **Customize:** Click the gear icon on a Folden's title bar (or right-click → **Folden Settings…**) to tune glass blur, themes, view modes, folder connections, and auto-routing rules.

---

## Key Features

- **Quick Flop (`Alt + ~`) & Quick Hide** - Press `Alt + ~` (or ``Alt + ` ``) anywhere in Windows to summon all Foldens above open windows and drag files directly into active apps; press again to tuck them back onto the desktop (`Win + D` keeps Foldens visible).
- **Frosted Glass, Themes & Live Preview** - Choose **Acrylic** *(Pro)*, **Aero** *(Pro)*, or **None** (clean transparency), adjust full-alpha colors with the built-in **screen eyedropper** (9×9 loupe), custom background images *(Pro)*, borders, corner rounding (`0–30 px`), Gaussian bloom drop shadows & **Neon Glow** *(Pro, spread `6–32 px`)*, separate **collapsed bar styling**, typography *(Pro)*, and title bar placement (**Top**, **Bottom**, or **Left** / **Right** *(Pro)*). The Settings window features live Acrylic blur and a quick **Folden switcher**.
- **20 Built-in Presets & Style Painter** - Switch looks in one click across 20 built-in themes (4 Free + 16 Pro, including *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Frosted Graphite*, *Frosted Glass Classic*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Daylight Frost*, *Sky Daylight Glass*, and more), save custom presets, export/import `.json` styles, and paint looks across Foldens with `Copy style to another Folden` (`Shift` for multi-paint, `Ctrl + Z` to undo).
- **3 Display Modes (Icons + names, Details & Icons only)** - Mix an icon grid (**Icons + names**), a sortable **Details** list with configurable *Type*, *Size*, and *Date modified* columns (drag/resize or double-click dividers to auto-fit), and a compact **Icons only** dock.
- **Folden Connections (Live Disk Folders)** - Link any Folden directly to a real directory on disk, double-click subfolders to open them inside the same window and return to the parent folder with `<`, optionally show dotfiles (`.gitignore`, `.env`), and safely detach at any time without deleting files.
- **Automatic File Rules & Dynamic View** - Watch folders like *Downloads* or *Desktop* by file extension and age filter. Automatically **move** matching files or mirror them live using **Dynamic View** without touching original locations; incomplete browser downloads and unsafe loops are blocked automatically.
- **Smooth Roll-Up, Smart Snapping & Display Profiles** - Double-click a title bar or enable hover auto-collapse for smooth roll-up animations with optional **separate collapsed-bar styling**. Panels snap magnetically to edges and each other with **smart alignment guides** (`Shift` + drag for 1 px free placement), lock in place, remember layouts per monitor setup, and scale across DPIs.
- **Virtual Desktops (Windows 10 & 11)** - Pin a Folden to all virtual desktops or a specific desktop, and summon any Folden from the system tray.
- **Data Safety, OneDrive Protection & Backups** - Standard Foldens store lightweight shortcuts without touching original files, cloud-only OneDrive files never trigger forced downloads, deletions from live folders confirm before moving to the Recycle Bin, and full backups export/restore via `.foldenbackup`.
- **Built-in Updater & Bilingual UI** - Automatic or manual SHA-256 verified updates (Stable & Beta channels, Setup & Portable aware) plus full **English** and **Polish** localization.

---

## Security & VirusTotal Verification (`v3.8.5`)

| File | Size | VirusTotal Score | SHA-256 & Report |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.8.5-Portable.zip`** | `795.47 KB` | **0 / 66** (Clean) | [`c9ed2e0c21c616a9ad60c2bb4938cd04beefede4ea81d2ad5e0f822605c70c45`](https://www.virustotal.com/gui/file/c9ed2e0c21c616a9ad60c2bb4938cd04beefede4ea81d2ad5e0f822605c70c45) |
| **`Folden.exe`** | `819.00 KB` | **0 / 68** (Clean) | [`18219de519637263ce01b4bc16da069dc5a4d567fe27c26820a4c67d74f604e8`](https://www.virustotal.com/gui/file/18219de519637263ce01b4bc16da069dc5a4d567fe27c26820a4c67d74f604e8) |
| **`Folden-v3.8.5-Setup.exe`** | `2.56 MB` | **4 / 69** *(False positives)* | [`c137de8c0d7573b92139d3ae337560333c31ac2bab20371d58eb0e449c74c245`](https://www.virustotal.com/gui/file/c137de8c0d7573b92139d3ae337560333c31ac2bab20371d58eb0e449c74c245) |

> **About scan notes & SmartScreen:** Folden is an independent project and is not yet signed with a paid EV Code Signing certificate, so 4 generic ML/heuristic engines (*Arctic Wolf*, *DeepInstinct*, *SecureAge*, *Skyhigh (SWG)*) flag the unsigned **Inno Setup** wrapper (`Setup.exe`: `4/69`). Visible major security vendors (*BitDefender*, *ESET-NOD32*, *Avast*, *AVG*, *CrowdStrike Falcon*, *Fortinet*, *Google*) report **Undetected**, and both `Folden.exe` (`0/68`) and the full `Portable.zip` archive (`0/66`) are 100% clean.

<details>
<summary><strong>View VirusTotal scan screenshots (v3.8.5)</strong></summary>

- **`Folden-v3.8.5-Portable.zip` (0 / 66):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (0 / 68):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.8.5-Setup.exe` (4 / 69):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## Free vs Pro Edition

Folden is free to use with an **opt-in 14-day Pro Trial** (started manually in **Settings → License**):

| Capability | Folden Free | Folden Pro / Active Trial / Beta |
| :--- | :--- | :--- |
| **Standard Foldens & Layout** | Unlimited Foldens, Icons + names view, Top/Bottom title bar, manual roll-up | All Free features + **Details** & **Icons only** views, **Left/Right** title bars, **Virtual Desktops**, **Multi-monitor profiles** |
| **Themes & Visuals** | **4 built-in core themes**, transparency (no blur), borders, corner rounding (`0–30 px`), drop shadows, color eyedropper | **All 20 built-in themes** (16 Pro), custom & `.json` presets, **Acrylic** & **Aero** blur, **Neon Glow** (`6–32 px` bloom), custom background images, custom header typography, **Style Painter** |
| **Automation & Shortcuts** | Portable mode, `.foldenbackup` export/restore, built-in update checker | **Folden Connections** (live disk folders), **Auto-Routing & Dynamic View**, hover auto-collapse, animation physics, **Quick Flop (`Alt + ~`)** |

> **Your files stay safe:** If a Trial ends or a Pro license is deactivated, your personal files and saved Folden settings stay intact on disk. Pro-only features simply pause until re-activated.

---

## Shortcuts & Mouse Gestures

| Action | Shortcut / Gesture | Description |
| :--- | :--- | :--- |
| **Quick Flop** | `Alt + ~` (or ``Alt + ` ``) | Temporarily brings all Foldens above open windows. |
| **Navigate Items** | `←` `↑` `↓` `→` & `Enter` | Move between items and open files or enter subfolders. |
| **Switch Between Foldens** | `Tab` / `Shift + Tab` | Jump keyboard focus between open Foldens. |
| **Multi-Select Items** | `Ctrl + Click`, `Shift + Click`, `Ctrl + A`, or drag box | Select multiple items for batch drag & drop, copy/cut, or delete. |
| **QuickLook Preview** | `Space` | Preview the hovered or selected file via QuickLook (if installed). |
| **Copy / Cut / Paste** | `Ctrl + C` / `Ctrl + X` / `Ctrl + V` | Copy, cut, and paste files between Foldens or File Explorer. |
| **Live Search Filter** | `Ctrl + F` or type on keyboard / `Esc` | Open the live search filter (auto-expands if collapsed) and filter items in real time (`Esc` clears). |
| **Rename / Delete** | `F2` / `Delete` / `Shift + Delete` | Rename items or move/permanently delete with confirmation. |
| **Collapse / Expand (Roll-up)** | `Double-click` on title bar | Roll the Folden up into its title bar or expand it back. |
| **Smart Snapping / Free Move** | Drag title bar / `Shift` + Drag | Snap magnetically to edges/Foldens with smart alignment guides, or hold `Shift` for 1 px placement. |
| **Style Painter & Undo** | Right-click → `Copy style…` / `Ctrl + Z` | Paint copied look onto other Foldens (`Shift` = multi-paint). |
| **Windows Explorer Menu** | `Shift` + `Right-click` on item | Open the full native Windows shell context menu. |

---

## Privacy & Local-First Design

Folden is a **local-first** Windows desktop application. It **never** automatically uploads, collects, or inspects your personal files, folder contents, desktop layout, or local diagnostic logs (a redacted excerpt can only be attached when you explicitly check opt-in inside the Feedback dialog).

HTTPS communication with the Folden backend (`folden-license.folden.workers.dev`) is restricted to the technical minimum needed for optional licensing (14-day background validation for active keys), 14-day Trial verification, service notices (up to once per 24 h), and SHA-256 verified updates (sending a one-way SHA-256 hardware ID derived from the Windows device identifier, app version, update channel, a SHA-256 key hash + HMAC-SHA256 timestamped proof for protected updates/downloads, and - during license activation/transfer - your license key, instance ID, and Windows computer display name). IP addresses are stored only as salted HMAC-SHA256 hashes, and local diagnostic logs in `Logs\` automatically redact machine/user names, `%USERPROFILE%`, drive/UNC paths, Folden names, emails, and license keys. See also the [Privacy Policy](https://folden-license.folden.workers.dev/privacy?lang=en) and [EULA](https://folden-license.folden.workers.dev/eula?lang=en).

---

## Support & License

- **Website:** [dominadio.github.io/Folden.app](https://dominadio.github.io/Folden.app/)
- **FAQ & Technical Q&A:** [FAQ.md](FAQ.md) ([Polski](FAQ.pl.md))
- **Privacy Policy:** [folden-license.folden.workers.dev/privacy](https://folden-license.folden.workers.dev/privacy?lang=en)
- **End-User License Agreement (EULA):** [folden-license.folden.workers.dev/eula?lang=en](https://folden-license.folden.workers.dev/eula?lang=en) · [LICENSE](LICENSE) ([Polski](LICENSE_PL.txt))
- **Third-Party OSS Notices:** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- **Beta Program & Licensing:** [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)
- **Contact & Support:** [folden.app@proton.me](mailto:folden.app@proton.me) (also available in **Settings → Help**).

Folden 3.8.5 is proprietary software developed by **Dominadio**, distributed under the End-User License Agreement (EULA) in [LICENSE](LICENSE) (covering Free, 14-day Trial, Commercial Pro 4.x with a 14-day refund policy, and Beta testing).
