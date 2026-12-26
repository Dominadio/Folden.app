# Folden 3.8.6

> Lightweight desktop organizer for Windows 10 and 11 (0% idle CPU). Group shortcuts, files, and live disk folders into translucent Acrylic/Aero panels on your desktop, with roll-up animations, Quick Flop (`Alt + ~`), Folden Connections, and file rules.

English | [Polski](README.pl.md) · Windows 10 / 11 (x64/x86) · v3.8.6 · [Folden.app](https://dominadio.github.io/Folden.app/) · [GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.6) · [Folden Portal](https://folden-license.folden.workers.dev)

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
| **Task Manager (Visible · 0% CPU · ~27.7 MB\*)** | **Task Manager (Covered · 0% CPU · ~3.1 MB\*)** |
| ![Task Manager 0% CPU, ~27.7 MB RAM, 0 MB/s disk](./assets/screenshots/09-idle-performance-en.png) | ![Task Manager 0% CPU, ~3.1 MB RAM, 0 MB/s disk](./assets/screenshots/09b-idle-background-en.png) |

*\*Sample measurement on a 6-panel Windows 11 desktop; actual RAM varies with panel count, icons, blur, and custom backgrounds.*

</details>

---

## Getting Started & Download

### System Requirements
- **Windows 10** (version 1809 or newer) or **Windows 11** (64-bit or 32-bit).
- **.NET Framework 4.7.2 or newer** (pre-installed on Windows 10 and Windows 11).

### Download Folden `v3.8.6` (Stable: Free + 14-Day Pro Trial)
Public Stable packages are published directly on **[GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.6)** and on **[Folden.app](https://dominadio.github.io/Folden.app/)**:
- **Installer (`Folden-v3.8.6-Setup.exe`):** per-user installation without administrator rights, optional **Start with Windows**, and clean in-place updates.
- **Portable (`Folden-v3.8.6-Portable.zip`):** extract anywhere and run `Folden.exe`. Thanks to the included `portable.flag`, all Foldens, presets, backups, settings, and logs stay inside `Data\` with zero Windows Registry changes.
- **Checksums (`SHA256SUMS.txt`):** official SHA-256 hashes published alongside every release (`Get-FileHash <file> -Algorithm SHA256`).

> **Windows Defender SmartScreen note:** Folden is an independent project without a paid EV Code Signing certificate yet, so Windows may show a standard *"Windows protected your PC"* notice on a fresh release. Click **More info** -> **Run anyway**, and optionally verify the local SHA-256 checksum against `SHA256SUMS.txt` and VirusTotal below.

### Pro 4.x Licensing & Free Beta Program
Online checkout for **Folden Pro 4.x** via Polar.sh is available on **[buy](https://folden-license.folden.workers.dev/buy?lang=en)** (one-time purchase, no subscription, 14-day full refund policy). Current `3.8.x` installations update automatically to `4.0` via the built-in updater. You can also start with **Free** and the optional **14-day Pro Trial**, or request a free **Beta key** at **[folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)**.

### First Steps
1. **Create a Folden:** Double-click the Folden icon in the Windows system tray (near the clock), or right-click the tray icon / any Folden title bar and choose **New Folden**.
2. **Add items:** Drag and drop files, folders, or shortcuts from your Desktop or File Explorer directly into a Folden.
3. **Customize:** Click the gear icon on a Folden's title bar (or right-click -> **Folden settings...**) to tune glass blur, themes, view modes, folder connections, and File rules.

---

## Key Features

- **Quick Flop (`Alt + ~`) & Quick Hide** - Press `Alt + ~` (or ``Alt + ` ``) anywhere in Windows to bring all Foldens above open windows and drag files directly into active apps; press again to return them to the desktop (`Win + D` keeps Foldens visible).
- **Frosted Glass, Themes & Live Preview** - Choose **Acrylic** *(Pro)*, **Aero** *(Pro)*, or **None** (clean transparency), adjust full-alpha background & border colors with the built-in **screen eyedropper** (9x9 loupe), custom background images *(Pro)*, borders, corner rounding (`0-30 px`), drop shadows & **Colored glow** *(Pro, spread `6-32 px`)*, separate **collapsed bar styling** *(Pro)*, header typography & custom file name color *(Pro)*, and title bar placement (**Top**, **Bottom**, or **Left** / **Right** *(Pro)*). The Settings window features live Acrylic blur and a quick **Folden switcher**.
- **20 Built-in Presets & Style Painter** - Switch looks in one click across 20 built-in themes (4 Free + 16 Pro, including *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Frosted Graphite*, *Frosted Glass Classic*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Daylight Frost*, *Sky Daylight Glass*, and more), save custom presets, export/import `.json` styles, and paint looks across Foldens with **Style Painter** (`Shift` for multi-paint, `Ctrl + Z` to undo).
- **3 Display Modes (Icons + names, Details & Icons only)** - Mix an icon grid (**Icons + names**), a sortable **Details** list *(Pro)* with configurable *Type*, *Size*, and *Date modified* columns (drag/resize or double-click dividers to auto-fit), and a compact **Icons only** *(Pro)* dock.
- **Folden Connections (Live Disk Folders)** - Link any Folden directly to a real directory on disk *(Pro)*, double-click subfolders to open them inside the same window and return to the parent folder with `<`, optionally show dotfiles (`.gitignore`, `.env`), and safely detach at any time without deleting files.
- **File Rules & Dynamic View** - Watch folders like *Downloads* or *Desktop* by file extension and age filter *(Pro)*. Automatically **move** or **copy** matching files, or mirror them live using **Dynamic View** without touching original locations; incomplete browser downloads and unsafe loops are blocked automatically.
- **Smooth Roll-Up, Smart Snapping & Display Profiles** - Double-click a title bar or enable hover auto-collapse *(Pro)* for smooth roll-up animations with optional **separate collapsed-bar styling** *(Pro)*. Panels snap magnetically to edges and each other with **smart alignment guides** (`Shift` + drag for 1 px free placement), lock in place, remember layouts per monitor setup *(Pro)*, and scale across DPIs.
- **Virtual Desktops (Windows 10 & 11)** - Pin a Folden to all virtual desktops or a specific desktop *(Pro)*, and summon any Folden from the system tray.
- **Data Safety, OneDrive Protection & Backups** - Standard Foldens store lightweight shortcuts without touching original files, cloud-only OneDrive files never trigger forced downloads, deletions from live folders confirm before moving to the Recycle Bin, and full backups export/restore via `.foldenbackup`.
- **Built-in Updater & Bilingual UI** - Automatic or manual SHA-256 verified updates (Stable & Beta channels, Setup & Portable aware) plus full **English** and **Polish** localization.

---

## Security & VirusTotal Verification (`v3.8.6`)

| File | Size | VirusTotal Score | SHA-256 & Report |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.8.6-Portable.zip`** | `843.69 KB` | **0 / 67** (Clean) | [`f96fc28933d29dd8c810312eb6a463bf3dc46f9aafa66fa2a523a998c8a5a998`](https://www.virustotal.com/gui/file/f96fc28933d29dd8c810312eb6a463bf3dc46f9aafa66fa2a523a998c8a5a998) |
| **`Folden.exe`** | `861.50 KB` | **0 / 70** (Clean) | [`d2b21bf03a8d9252311ded34843a85fdc103f3241f0c8247f1007bc77fe49552`](https://www.virustotal.com/gui/file/d2b21bf03a8d9252311ded34843a85fdc103f3241f0c8247f1007bc77fe49552) |
| **`Folden-v3.8.6-Setup.exe`** | `2.58 MB` | **4 / 70** *(False positives)* | [`fd0c5d9076ab5c0cb1a39a01606cdbe19f9acb8da82c84c5d41e8d4f18324833`](https://www.virustotal.com/gui/file/fd0c5d9076ab5c0cb1a39a01606cdbe19f9acb8da82c84c5d41e8d4f18324833) |

> **About scan notes & SmartScreen:** Folden is an independent project without a paid EV Code Signing certificate yet, so 4 heuristic engines (*Arctic Wolf*, *DeepInstinct*, *SecureAge*, *Skyhigh (SWG)*) flag the unsigned **Inno Setup** wrapper (`Setup.exe`: `4/70`). Major security vendors (*BitDefender*, *ESET-NOD32*, *Avast*, *AVG*, *CrowdStrike Falcon*, *Fortinet*, *Google*) report **Undetected**, and both `Folden.exe` (`0/70`) and `Portable.zip` (`0/67`) are 100% clean.

<details>
<summary><strong>View VirusTotal scan screenshots (v3.8.6)</strong></summary>

- **`Folden-v3.8.6-Portable.zip` (0 / 67):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (0 / 70):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.8.6-Setup.exe` (4 / 70):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## Free vs Pro Edition

Folden is free to use with an **opt-in 14-day Pro Trial** (started manually in **Settings → License**):

| Capability | Folden Free | Folden Pro / Active Trial / Beta |
| :--- | :--- | :--- |
| **Standard Foldens & Layout** | Unlimited Foldens, Icons + names view, Top/Bottom title bar, manual roll-up | All Free features + **Details** & **Icons only** views, **Left/Right** title bars, **Virtual Desktops**, **Multi-monitor profiles** |
| **Themes & Visuals** | **4 built-in core themes**, custom background & border colors, transparency (no blur), borders, corner rounding (`0-30 px`), drop shadows, color eyedropper | **All 20 built-in themes** (16 Pro), custom & `.json` presets, **Acrylic** & **Aero** blur, **Colored glow** (`6-32 px`), **separate collapsed bar styling**, custom background images, custom header typography & file name color, **Style Painter** |
| **Automation & Shortcuts** | Portable mode, `.foldenbackup` export/restore, built-in update checker | **Folden Connections** (live disk folders), **File rules & Dynamic View**, hover auto-collapse, animation physics, **Quick Flop (`Alt + ~`)** |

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
| **Style Painter & Undo** | Right-click -> `Style Painter` / `Ctrl + Z` | Paint copied look onto other Foldens (`Shift` = multi-paint). |
| **Windows Explorer Menu** | `Shift` + `Right-click` on item | Open the full native Windows shell context menu. |

---

## Privacy & Local-First Design

Folden is a **local-first** Windows desktop application. It never automatically uploads, collects, or inspects your personal files, folder contents, desktop layout, or local diagnostic logs in `Logs\` (`folden-YYYY-MM-DD.log` / `crash.log`). A redacted log excerpt is attached only if you open the voluntary Feedback dialog and explicitly check the opt-in box (unchecked by default, with live preview).

HTTPS communication with the Folden backend (`folden-license.folden.workers.dev` on Cloudflare Workers / D1) stays strictly limited to the technical minimum:
- **Update checks, device status & service notices (at most once every 24 h when enabled, or manual):** Sends a one-way **SHA-256** hardware ID (never the raw Windows machine ID), app version, update channel (`stable`/`beta`), and UI language (`PL`/`EN`).
- **14-day Trial & licensing (background validation every 14 days for active keys):** Sends the SHA-256 hardware ID, app version, channel, and UI language; during activation, transfer, validation, or deactivation, also sends your license key, technical instance ID, and Windows computer display name (so you can recognize your own PCs).
- **Protected downloads & Beta updates:** Stable releases download publicly without a key. For Beta authorization, Folden sends only the one-way **SHA-256 hash** of the key plus a short-lived **HMAC-SHA256** timestamped proof (`+/-900 s`) and instance ID strictly over HTTPS to the Folden server.
- **Two independent network toggles in Settings -> System:** **Automatic update checks** controls only background version checks, while **Background communication** (offline mode when disabled) stops 100% of background network loops (automatic update checks, device status sync, passive Trial checks, and 14-day Pro/Beta key validation).
- **Minimal server metrics & local redaction:** Folden includes zero ads and zero third-party tracking SDKs. For abuse prevention and release health (`DAU/WAU/MAU`), the server stores salted `HMAC-SHA256` IP hashes (never raw IPs in the app database), non-personal Cloudflare edge metadata (`country`, `ASN`), and UTC day-only contact markers (auto-purged after 90 days). Local logs automatically redact machine/user names, `%USERPROFILE%`, drive/UNC paths, Folden names, emails, and license keys. See the [Privacy Policy](https://folden-license.folden.workers.dev/privacy?lang=en) and [EULA](https://folden-license.folden.workers.dev/eula?lang=en).

---

## Support & License

- **Website:** [dominadio.github.io/Folden.app](https://dominadio.github.io/Folden.app/)
- **FAQ & Technical Q&A:** [FAQ.md](FAQ.md) ([Polski](FAQ.pl.md))
- **Privacy Policy:** [folden-license.folden.workers.dev/privacy](https://folden-license.folden.workers.dev/privacy?lang=en)
- **End-User License Agreement (EULA):** [folden-license.folden.workers.dev/eula?lang=en](https://folden-license.folden.workers.dev/eula?lang=en) · [LICENSE](LICENSE) ([Polski](LICENSE_PL.txt))
- **Third-Party OSS Notices:** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- **Folden Portal & Licensing:** [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)
- **Contact & Support:** [folden.app@proton.me](mailto:folden.app@proton.me) (also available in **Settings -> Help**).

Folden 3.8.6 is proprietary software I develop independently under the name **Dominadio**, distributed under the End-User License Agreement (EULA) in [LICENSE](LICENSE) (covering Free, 14-day Trial, Commercial Pro 4.x with a 14-day refund policy, and Beta testing).
