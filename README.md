# Folden 3.7.5-beta ⚡

> **Lightweight desktop organizer for Windows (0.0% CPU idle).**  
> Group shortcuts, files, and live disk folders into translucent, customizable desktop panels ("Foldens").  
> Featuring frosted glass effects (Acrylic & Aero), smooth roll-up animations, Quick Flop (`Alt + ~`), Folden Connections, automatic file rules, and Neon Glow lighting.

[![Language: English](https://img.shields.io/badge/Language-English-blue)](#) [![Language: Polski](https://img.shields.io/badge/J%C4%99zyk-Polski-red)](README.pl.md)
![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011%20(x64%2Fx86)-0078D7?logo=windows)
![Version](https://img.shields.io/badge/Version-3.7.5--beta%20Closed%20Beta-orange)
[![Website](https://img.shields.io/badge/Website-Folden.app-5c9dff)](https://dominadio.github.io/Folden.app/)
[![Closed Beta](https://img.shields.io/badge/Closed%20Beta-Request%20Key-34d399)](https://folden-license.folden.workers.dev)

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

## 🚀 Getting Started & Closed Beta Access

### System Requirements
- **Windows 10** (version 1809 or newer) or **Windows 11** (64-bit or 32-bit).
- **.NET Framework 4.7.2 or newer** (pre-installed on Windows 10 and Windows 11).

### How to Get Folden (Closed Beta)
Folden is currently in **Closed Beta** *(public GitHub Releases are not published in this repository yet)*.

- **Request a Beta key or download with your key:** visit **[folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)** to join the waitlist or paste your Beta key and download either:
  - **Installer (`Folden-v*-Setup.exe`)** - per-user installation without administrator rights, optional **Start with Windows**, and seamless in-place updates.
  - **Portable (`Folden-v*-Portable.zip`)** - extract anywhere and run `Folden.exe`; thanks to the included `portable.flag`, all Foldens, presets, backups, settings, and logs stay inside `Data\` with zero Windows Registry changes.

### First Steps
1. **Create a Folden:** Double-click the Folden icon in the Windows system tray (near the clock), or right-click the tray icon / any Folden title bar and choose **New Folden**.
2. **Add items:** Drag and drop files, folders, or shortcuts from your Desktop or File Explorer directly into a Folden.
3. **Customize:** Click the gear icon (`⚙`) on a Folden's title bar (or right-click → **Folden Settings…**) to tune glass blur, themes, view modes, folder connections, and auto-routing rules.

---

## 🌟 Key Features

- **Quick Flop (`Alt + ~`) & Quick Hide** - Press `Alt + ~` (or ``Alt + ` ``) anywhere in Windows to summon all Foldens above open windows and drag files directly into active apps; press again to tuck them back onto the desktop (`Win + D` keeps Foldens visible).
- **Frosted Glass, Themes & Live Preview** - Choose **Acrylic** *(Pro)*, **Aero** *(Pro)*, or **None** (clean transparency), adjust tint, opacity, custom background images *(Pro)*, borders, corner rounding, drop shadows, **Neon Glow** *(Pro)*, typography *(Pro)*, and title bar placement (**Top**, **Bottom**, or **Left** / **Right** *(Pro)*).
- **20 Built-in Presets & Style Painter** - Switch looks in one click across 20 curated themes (4 Free + 16 Pro, including *Fluent Acrylic*, *Clean Semitransparent*, *Tokyo Night*, *Nord Frost Aurora*, *Cyberpunk Neon*, *Apple macOS Frost*, *Aero Glass Frosted*, *Stealth Dark OLED*, *Pure Invisible*, *Minimalist White Glass*, *Cupertino Daylight*, *Sky Daylight Glass*, and more), save custom presets, export/import `.json` styles, and paint looks across Foldens with `Copy style to another Folden` (`Shift` for multi-paint, `Ctrl + Z` to undo).
- **3 Display Modes (Icons + names, Details & Icons only)** - Mix an icon grid (**Icons + names**), a sortable **Details** list with configurable *Type*, *Size*, and *Date modified* columns (drag/resize or double-click dividers to auto-fit), and a compact **Icons only** dock.
- **Folden Connections (Live Disk Folders)** - Link any Folden directly to a real directory on disk, browse subfolders inside the same window (`<`, `Backspace`, `Alt + Left`), optionally show dotfiles (`.gitignore`, `.env`), and safely detach at any time without deleting files.
- **Automatic File Rules & Dynamic View** - Watch folders like *Downloads* or *Desktop* by file extension and age filter. Automatically **move** matching files or mirror them live using **Dynamic View** without touching original locations; incomplete browser downloads and unsafe loops are blocked automatically.
- **Smooth Roll-Up, Smart Snapping & Display Profiles** - Double-click a title bar or enable hover auto-collapse for smooth roll-up animations. Panels snap magnetically to edges and each other (`Shift` + drag for 1 px free placement), lock in place, remember layouts per monitor setup, and scale across DPIs.
- **Virtual Desktops (Windows 10 & 11)** - Pin a Folden to all virtual desktops or a specific desktop, and summon any Folden from the system tray.
- **Data Safety, OneDrive Protection & Backups** - Standard Foldens store lightweight shortcuts without touching original files, cloud-only OneDrive files never trigger forced downloads, deletions from live folders confirm before moving to the Recycle Bin, and full backups export/restore via `.foldenbackup`.
- **Built-in Updater & Bilingual UI** - Automatic or manual SHA-256 verified updates (Stable & Beta channels, Setup & Portable aware) plus full **English** and **Polish** localization.

---

## 🛡️ Security & VirusTotal Verification (`v3.7.5-beta`)

| File | Size | VirusTotal Score | SHA-256 & Report |
| :--- | :--- | :--- | :--- |
| **`Folden-v3.7.5-beta-Portable.zip`** | `594.71 KB` | **0 / 66** (Clean) | [`7ef89655915cedc6ba743d9093c399890e5cb31cc231ab4c043fa7b6da532584`](https://www.virustotal.com/gui/file/7ef89655915cedc6ba743d9093c399890e5cb31cc231ab4c043fa7b6da532584) |
| **`Folden.exe`** | `671.50 KB` | **0 / 69** (Clean) | [`9af15ec37f514cf7c280f1c8f2570e8a8aca96c24288065a5e1f524aef2f8d6d`](https://www.virustotal.com/gui/file/9af15ec37f514cf7c280f1c8f2570e8a8aca96c24288065a5e1f524aef2f8d6d) |
| **`Folden-v3.7.5-beta-Setup.exe`** | `2.41 MB` | **3 / 68** *(False positives)* | [`da12ff4960ea69ed88e4be6a2f61b2a5541a1f5ee240bc06f1de1e5cc95eb7c3`](https://www.virustotal.com/gui/file/da12ff4960ea69ed88e4be6a2f61b2a5541a1f5ee240bc06f1de1e5cc95eb7c3) |

> **About pre-release Beta scan notes:** Beta builds are not yet signed with a paid EV Code Signing certificate, so 3 heuristic engines (*Arctic Wolf*, *DeepInstinct*, *Skyhigh SWG*) flag the unsigned **Inno Setup** wrapper (`Setup.exe`: `3/68`). Major engines including Windows Defender, BitDefender, ESET-NOD32, Avast, AVG, and CrowdStrike report **Undetected**, and both `Folden.exe` (`0/69`) and the full `Portable.zip` archive (`0/66`) are 100% clean.

<details>
<summary><strong>View VirusTotal scan screenshots</strong></summary>

- **`Folden-v3.7.5-beta-Portable.zip` (0 / 66):**
  ![VirusTotal Portable.zip](./assets/screenshots/vt-portable-zip.webp)
- **`Folden.exe` (0 / 69):**
  ![VirusTotal Folden.exe](./assets/screenshots/vt-folden-exe.webp)
- **`Folden-v3.7.5-beta-Setup.exe` (3 / 68):**
  ![VirusTotal Setup.exe](./assets/screenshots/vt-setup-exe.webp)

</details>

---

## 🧩 Free vs Pro Edition

Folden uses a non-destructive Freemium model with an **opt-in 14-day Pro Trial** (started manually in **Settings → License**):

| Capability | Folden Free | Folden Pro / Active Trial / Beta |
| :--- | :--- | :--- |
| **Standard Foldens & Layout** | Unlimited Foldens, Icons + names view, Top/Bottom title bar, manual roll-up | All Free features + **Details** & **Icons only** views, **Left/Right** title bars, **Virtual Desktops**, **Multi-monitor profiles** |
| **Themes & Visuals** | **4 built-in core themes**, transparency (no blur), borders, corner rounding, drop shadows | **All 20 built-in themes** (16 Pro), custom & `.json` presets, **Acrylic** & **Aero** blur, **Neon Glow**, custom background images, custom header typography, **Style Painter** |
| **Automation & Shortcuts** | Portable mode, `.foldenbackup` export/restore, built-in update checker | **Folden Connections** (live disk folders), **Auto-Routing & Dynamic View**, hover auto-collapse, animation physics, **Quick Flop (`Alt + ~`)** |

> **Non-destructive downgrade:** If a Trial ends or a Pro license is deactivated, your personal files and saved Folden settings stay safely on disk - Pro-only features simply pause until re-activated.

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

Folden is a **local-first** Windows desktop application. It **never** uploads, collects, or inspects your personal files, folder contents, or desktop layout.

HTTPS communication with the Folden backend (`folden-license.folden.workers.dev`) is restricted to the technical minimum needed for optional licensing, 14-day Trial verification, service notices, and SHA-256 verified updates (sending a one-way SHA-256 hardware ID derived from the Windows device identifier, app version, update channel, a SHA-256 key hash + HMAC-SHA256 timestamped proof for protected updates/downloads, and - during license activation/transfer - your license key, instance ID, and Windows computer display name). Local diagnostic logs in `Logs\` automatically redact machine/user names, `%USERPROFILE%` paths, and license keys. See also the [Privacy Policy](https://folden-license.folden.workers.dev/privacy?lang=en).

---

## 💡 Support & License

- **Website:** [dominadio.github.io/Folden.app](https://dominadio.github.io/Folden.app/)
- **FAQ & Technical Q&A:** [FAQ.md](FAQ.md) ([Polski](FAQ.pl.md))
- **Privacy Policy:** [folden-license.folden.workers.dev/privacy](https://folden-license.folden.workers.dev/privacy?lang=en)
- **Closed Beta & Licensing:** [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev)
- **Contact & Support:** [folden.app@proton.me](mailto:folden.app@proton.me) (also available in **Settings → Help**).

Folden 3.7.5-beta is proprietary software developed by **Dominadio**. Pre-release Beta builds are provided free of charge strictly for testing and evaluation under the Beta EULA included with the application.
