# Folden 3.8.4 ⚡

> **Lightweight desktop organizer for Windows (0.0% CPU idle).**  
> Group shortcuts, files, and live disk folders into translucent, customizable desktop panels ("Foldens").  
> Featuring frosted glass effects (Acrylic & Aero), smooth roll-up animations, Quick Flop (`Alt + ~`), Folden Connections, automatic file rules, and Neon Glow lighting.

[![Language: English](https://img.shields.io/badge/Language-English-blue)](#) [![Language: Polski](https://img.shields.io/badge/J%C4%99zyk-Polski-red)](README.pl.md)
![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011%20(x64%2Fx86)-0078D7?logo=windows)
![Version](https://img.shields.io/badge/Version-3.8.4%20Stable-34d399)
[![Website](https://img.shields.io/badge/Website-Folden.app-5c9dff)](https://dominadio.github.io/Folden.app/)
[![Download](https://img.shields.io/badge/Download-GitHub%20Releases-2e6ce6)](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.4)
[![Beta Program](https://img.shields.io/badge/Beta%20Program-Request%20Key-7b61ff)](https://folden-license.folden.workers.dev)

![Folden Desktop Organizer on Windows 11](./assets/screenshots/01-hero-desktop.webp)

---

## 📸 Showcase

| Quick Flop (`Alt + ~`) over VS Code | Fluent UI Settings & Live Preview |
| :---: | :---: |
| ![Quick Flop overlay](./assets/screenshots/02-quick-flop.webp) | ![Settings Appearance](./assets/screenshots/03-settings-appearance.webp) |
| **3 Display Modes & Live Folders** | **Auto-Routing Rules & Dynamic View** |
| ![3 View Modes & Subfolder Navigation](./assets/screenshots/04-view-modes.webp) | ![File Rules & Dynamic View](./assets/screenshots/05-auto-rules.webp) |

<details>
<summary><strong>More screenshots: 20 Dark & Light Presets, Context Menu, and 0% Idle CPU Task Manager Proof</strong></summary>

| Dark Wallpaper Presets | Light Wallpaper Presets |
| :---: | :---: |
| ![Dark Presets Gallery](./assets/screenshots/06-presets-dark.webp) | ![Light Presets Gallery](./assets/screenshots/06b-presets-light.webp) |
| **Fluent Context Menu & Style Painter** | **0.0% CPU Idle Proof (Task Manager)** |
| ![Fluent Context Menu](./assets/screenshots/07-context-menu.webp) | ![Task Manager 0% CPU](./assets/screenshots/09-idle-performance.webp) |

</details>

---

## 🚀 Getting Started & Download

### System Requirements
- **Windows 10** (version 1809 or newer) or **Windows 11** (64-bit or 32-bit).
- **.NET Framework 4.7.2 or newer** (pre-installed on Windows 10 and Windows 11).

### Download Folden `v3.8.4` (Stable: Free + 14-Day Pro Trial)
Public Stable packages are published directly on **[GitHub Releases](https://github.com/Dominadio/Folden.app/releases/tag/v3.8.4)** and on **[Folden.app](https://dominadio.github.io/Folden.app/)**:
- **Installer (`Folden-v3.8.4-Setup.exe`):** per-user installation without administrator rights, optional **Start with Windows**, and clean in-place updates.
- **Portable (`Folden-v3.8.4-Portable.zip`):** extract anywhere and run `Folden.exe`. Thanks to the included `portable.flag`, all Foldens, presets, backups, settings, and logs stay inside `Data\` with zero Windows Registry changes.
- **Checksums (`SHA256SUMS.txt`):** official SHA-256 hashes published alongside every release (`Get-FileHash <file> -Algorithm SHA256`).

> **Windows Defender SmartScreen note:** Folden is an independent project without a paid EV Code Signing certificate yet, so Windows may show a standard *"Windows protected your PC"* notice on a fresh release. Click **More info** → **Run anyway**, and optionally verify the local SHA-256 checksum against `SHA256SUMS.txt` and VirusTotal below.

### Free Beta Program (Pro Testing & Beta Channel)
Online checkout for **Folden Pro 4.x** via Polar.sh with a 14-day refund policy is coming soon. Current `3.8.x` installations will update automatically to `4.0` via the built-in updater. In the meantime, you can use **Free** and the optional **14-day Pro Trial**, or join the free **Beta Program** at **[folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)** to request a Beta key for Pro testing and Beta-channel downloads.

### First Steps
1. **Create a Folden:** Double-click the Folden icon in the Windows system tray (near the clock), or right-click the tray icon / any Folden title bar and choose **New Folden**.
2. **Add items:** Drag and drop files, folders, or shortcuts from your Desktop or File Explorer directly into a Folden.
3. **Customize:** Click the gear icon (`⚙`) on a Folden's title bar (or right-click → **Folden Settings…**) to tune glass blur, themes, view modes, folder connections, and auto-routing rules.

---

## 🌟 Key Features

- **Quick Flop (`Alt + ~`) & Quick Hide** - Press `Alt + ~` (or ``Alt + ` ``) anywhere in Windows to summon all Foldens above open windows and drag files directly into active apps; press again to tuck them back onto the desktop (`Win + D` keeps Foldens visible).
- **Frosted Glass, Themes & Live Preview** - Choose **Acrylic** *(Pro)*, **Aero** *(Pro)*, or **None** (clean transparency), adjust tint, opacity, custom background images *(Pro)*, borders, corner rounding, drop shadows, **Neon Glow** *(Pro)*, typography *(Pro)*, and title bar placement (**Top**, **Bottom**, or **Left** / **Right** *(Pro)*).
- **20 Built-in Presets & Style Painter** - Switch looks in one click across 20 curated themes (4 Free + 16 Pro, including *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Frosted Graphite*, *Frosted Glass Classic*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Daylight Frost*, *Sky Daylight Glass*, and more), save custom presets, export/import `.json` styles, and paint looks across Foldens with `Copy style to another Folden` (`Shift` for multi-paint, `Ctrl + Z` to undo).
- **3 Display Modes (Icons + names, Details & Icons only)** - Mix an icon grid (**Icons + names**), a sortable **Details** list with configurable *Type*, *Size*, and *Date modified* columns (drag/resize or double-click dividers to auto-fit), and a compact **Icons only** dock.
- **Folden Connections (Live Disk Folders)** - Link any Folden directly to a real directory on disk, double-click subfolders to open them inside the same window and return to the parent folder with `<`, optionally show dotfiles (`.gitignore`, `.env`), and safely detach at any time without deleting files.
- **Automatic File Rules & Dynamic View** - Watch folders like *Downloads* or *Desktop* by file extension and age filter. Automatically **move** matching files or mirror them live using **Dynamic View** without touching original locations; incomplete browser downloads and unsafe loops are blocked automatically.
- **Smooth Roll-Up, Smart Snapping & Display Profiles** - Double-click a title bar or enable hover auto-collapse for smooth roll-up animations. Panels snap magnetically to edges and each other (`Shift` + drag for 1 px free placement), lock in place, remember layouts per monitor setup, and scale across DPIs.
- **Virtual Desktops (Windows 10 & 11)** - Pin a Folden to all virtual desktops or a specific desktop, and summon any Folden from the system tray.
- **Data Safety, OneDrive Protection & Backups** - Standard Foldens store lightweight shortcuts without touching original files, cloud-only OneDrive files never trigger forced downloads, deletions from live folders confirm before moving to the Recycle Bin, and full backups export/restore via `.foldenbackup`.
- **Built-in Updater & Bilingual UI** - Automatic or manual SHA-256 verified updates (Stable & Beta channels, Setup & Portable aware) plus full **English** and **Polish** localization.

---

## 🛡️ Security & VirusTotal Verification (`v3.8.4`)

| File | Size | VirusTotal Score | SHA-256 & Report |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.8.4-Portable.zip`** | `703.09 KB` | **0 / 66** (Clean) | [`c4eae622b48a1a8760613e5a1bb7898f239d7491ff6099b67eec6291c05c2cb1`](https://www.virustotal.com/gui/file/c4eae622b48a1a8760613e5a1bb7898f239d7491ff6099b67eec6291c05c2cb1) |
| **`Folden.exe`** | `750.50 KB` | **0 / 69** (Clean) | [`56d98be3b76dba18eb3fe2110fb0f72059551090f89228981e412532dfcb9ec2`](https://www.virustotal.com/gui/file/56d98be3b76dba18eb3fe2110fb0f72059551090f89228981e412532dfcb9ec2) |
| **`Folden-v3.8.4-Setup.exe`** | `2.50 MB` | **4 / 69** *(False positives)* | [`08d892190a589f07f4befb79293efd7569c0614b4a2b182ab52fd62be254c508`](https://www.virustotal.com/gui/file/08d892190a589f07f4befb79293efd7569c0614b4a2b182ab52fd62be254c508) |

> **About scan notes & SmartScreen:** Folden is an independent project and is not yet signed with a paid EV Code Signing certificate, so 4 generic ML/heuristic engines (*Arctic Wolf*, *DeepInstinct*, *SecureAge*, *Skyhigh (SWG)*) flag the unsigned **Inno Setup** wrapper (`Setup.exe`: `4/69`). All major security vendors (Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, Malwarebytes, and CrowdStrike Falcon) report **Undetected**, and both `Folden.exe` (`0/69`) and the full `Portable.zip` archive (`0/66`) are 100% clean.

<details>
<summary><strong>View VirusTotal scan screenshots (v3.8.4)</strong></summary>

- **`Folden-v3.8.4-Portable.zip` (0 / 66):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (0 / 69):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.8.4-Setup.exe` (4 / 69):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## 🧩 Free vs Pro Edition

Folden is free to use with an **opt-in 14-day Pro Trial** (started manually in **Settings → License**):

| Capability | Folden Free | Folden Pro / Active Trial / Beta |
| :--- | :--- | :--- |
| **Standard Foldens & Layout** | Unlimited Foldens, Icons + names view, Top/Bottom title bar, manual roll-up | All Free features + **Details** & **Icons only** views, **Left/Right** title bars, **Virtual Desktops**, **Multi-monitor profiles** |
| **Themes & Visuals** | **4 built-in core themes**, transparency (no blur), borders, corner rounding, drop shadows | **All 20 built-in themes** (16 Pro), custom & `.json` presets, **Acrylic** & **Aero** blur, **Neon Glow**, custom background images, custom header typography, **Style Painter** |
| **Automation & Shortcuts** | Portable mode, `.foldenbackup` export/restore, built-in update checker | **Folden Connections** (live disk folders), **Auto-Routing & Dynamic View**, hover auto-collapse, animation physics, **Quick Flop (`Alt + ~`)** |

> **Your files stay safe:** If a Trial ends or a Pro license is deactivated, your personal files and saved Folden settings stay intact on disk. Pro-only features simply pause until re-activated.

---

## ⌨️ Shortcuts & Mouse Gestures

| Action | Shortcut / Gesture | Description |
| :--- | :--- | :--- |
| **Quick Flop** | `Alt + ~` (or ``Alt + ` ``) | Temporarily brings all Foldens above open windows. |
| **Navigate Items** | `←` `↑` `↓` `→` & `Enter` | Move between items and open files or enter subfolders. |
| **Switch Between Foldens** | `Tab` / `Shift + Tab` | Jump keyboard focus between open Foldens. |
| **Multi-Select Items** | `Ctrl + Click`, `Shift + Click`, `Ctrl + A`, or drag box | Select multiple items for batch drag & drop, copy/cut, or delete. |
| **QuickLook Preview** | `Space` | Preview the hovered or selected file via QuickLook (if installed). |
| **Copy / Cut / Paste** | `Ctrl + C` / `Ctrl + X` / `Ctrl + V` | Copy, cut, and paste files between Foldens or File Explorer. |
| **Live Search Filter** | Type on keyboard / `Esc` | Filter items in real time while a Folden is active (`Esc` clears). |
| **Rename / Delete** | `F2` / `Delete` / `Shift + Delete` | Rename items or move/permanently delete with confirmation. |
| **Collapse / Expand (Roll-up)** | `Double-click` on title bar | Roll the Folden up into its title bar or expand it back. |
| **Smart Snapping / Free Move** | Drag title bar / `Shift` + Drag | Snap magnetically to edges/Foldens, or hold `Shift` for 1 px placement. |
| **Style Painter & Undo** | Right-click → `Copy style…` / `Ctrl + Z` | Paint copied look onto other Foldens (`Shift` = multi-paint). |
| **Windows Explorer Menu** | `Shift` + `Right-click` on item | Open the full native Windows shell context menu. |

---

## 🔒 Privacy & Local-First Design

Folden is a **local-first** Windows desktop application. It **never** automatically uploads, collects, or inspects your personal files, folder contents, desktop layout, or local diagnostic logs (a redacted excerpt can only be attached when you explicitly check opt-in inside the Feedback dialog).

HTTPS communication with the Folden backend (`folden-license.folden.workers.dev`) is restricted to the technical minimum needed for optional licensing (14-day background validation for active keys), 14-day Trial verification, service notices (up to once per 24 h), and SHA-256 verified updates (sending a one-way SHA-256 hardware ID derived from the Windows device identifier, app version, update channel, a SHA-256 key hash + HMAC-SHA256 timestamped proof for protected updates/downloads, and - during license activation/transfer - your license key, instance ID, and Windows computer display name). IP addresses are stored only as salted HMAC-SHA256 hashes, and local diagnostic logs in `Logs\` automatically redact machine/user names, `%USERPROFILE%`, drive/UNC paths, Folden names, emails, and license keys. See also the [Privacy Policy](https://folden-license.folden.workers.dev/privacy?lang=en) and [EULA](https://folden-license.folden.workers.dev/eula?lang=en).

---

## 💡 Support & License

- **Website:** [dominadio.github.io/Folden.app](https://dominadio.github.io/Folden.app/)
- **FAQ & Technical Q&A:** [FAQ.md](FAQ.md) ([Polski](FAQ.pl.md))
- **Privacy Policy:** [folden-license.folden.workers.dev/privacy](https://folden-license.folden.workers.dev/privacy?lang=en)
- **End-User License Agreement (EULA):** [folden-license.folden.workers.dev/eula?lang=en](https://folden-license.folden.workers.dev/eula?lang=en) · [LICENSE](LICENSE) ([Polski](LICENSE_PL.txt))
- **Third-Party OSS Notices:** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- **Beta Program & Licensing:** [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)
- **Contact & Support:** [folden.app@proton.me](mailto:folden.app@proton.me) (also available in **Settings → Help**).

Folden 3.8.4 is proprietary software developed by **Dominadio**, distributed under the End-User License Agreement (EULA) in [LICENSE](LICENSE) (covering Free, 14-day Trial, Commercial Pro 4.x with a 14-day refund policy, and Beta testing).
