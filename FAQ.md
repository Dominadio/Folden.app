# Folden - Frequently Asked Questions (FAQ)

English | [Polski](FAQ.pl.md) · Folden v3.8.6 · Windows 10 / 11 (x64/x86) · [Folden.app](https://dominadio.github.io/Folden.app/) · [GitHub Releases](https://github.com/Dominadio/Folden.app/releases)

---

## Table of Contents

1. [Basics & Everyday Use](#1-basics--everyday-use)
2. [File Safety & OneDrive](#2-file-safety--onedrive)
3. [Privacy & Server Communication](#3-privacy--server-communication)
4. [System Security, Antivirus & VirusTotal](#4-system-security-antivirus--virustotal)
5. [Architecture & Performance](#5-architecture--performance)
6. [Licensing, Beta, Free vs Pro & Offline Use](#6-licensing-beta-free-vs-pro--offline-use)
7. [Troubleshooting & Support](#7-troubleshooting--support)

---

## 1. Basics & Everyday Use

### What is Folden?
Folden is a lightweight desktop organizer for Windows 10 and Windows 11. It lets you group shortcuts, files, and live disk folders into translucent, customizable panels anchored directly to your desktop. It includes Acrylic and Aero glass effects, smooth title-bar roll-up, Quick Flop (`Alt + ~`) overlay access, three view modes, and automated File rules.

### What is the difference between a regular Folden, a Folden Connection, and Dynamic View?
- **Regular Folden** stores lightweight shortcuts to your files, folders, and apps while keeping the original files untouched in place. Removing an item only deletes the shortcut. If you drop a real personal file directly inside a regular Folden, Folden always asks before moving it to the Recycle Bin.
- **Folden Connection** links a panel straight to a real directory on disk, such as `Projects`, `Downloads`, or a cloud folder. Contents update live, you can double-click subfolders to browse them inside the same panel and return to the parent folder with `<` or `Backspace`, and detaching the connection never deletes any files.
- **Dynamic View** in File rules mirrors matching files from a watched folder, such as recent screenshots or PDFs, without physically moving them out of their source directory.

### What is the difference between the Installer and Portable builds? Do I need admin rights?
- **Installer (`Setup.exe`)** installs per-user by default without administrator privileges. It lets you opt into Windows autostart and upgrade cleanly over older builds while keeping your layout.
- **Portable (`Portable.zip`)** runs straight from any folder or USB drive. All Foldens, presets, backups, settings, and logs stay inside a local `Data\` folder next to `Folden.exe`. It makes zero Windows Registry changes, and autostart is disabled in this mode.

### Do Foldens interfere with games or full-screen applications?
No. During normal use, Foldens sit in the desktop layer underneath all application and game windows. They only surface above open windows on demand via **Quick Flop** (`Alt + ~`), which you can rebind or disable completely in **Settings -> System**. Pressing `Win + D` keeps Foldens visible so your desktop stays ready to use.

### How can I back up my layout or move it to another PC?
Open **Settings -> System** anytime to export your full setup into a single `.foldenbackup` file and import it on the same or another PC. Folden also maintains automatic local backups periodically and before every import.

---

## 2. File Safety & OneDrive

### Can Folden delete or corrupt my personal files?
Protecting user data is built into every file operation in Folden:
- **Regular Foldens** rely on shortcuts rather than duplicating or altering original files.
- **Deleting a Folden** never erases personal files. If a regular Folden container holds personal files or user-created shortcuts, Folden evacuates them back to your Desktop first, resolving name collisions automatically, and only removes verified technical artifacts. If saving to the Desktop fails for any reason, the directory stays intact and Folden displays a clear warning.
- **Uninstalling Folden** uses the same technical-file allowlist and never performs blind recursive deletion on directories that could hold user files.
- **Deleting physical files** in a Folden Connection or Dynamic View always asks for confirmation and sends items through the native Windows **Recycle Bin**. If the Recycle Bin is unavailable, the operation aborts rather than silently performing a permanent delete. Permanent deletion via `Shift + Delete` requires a separate confirmation defaulting to "No".

### How do automatic File rules work? Could they break an active download?
The File rules engine has several built-in safeguards:
- Skips temporary and incomplete browser download extensions such as `.crdownload`, `.part`, `.tmp`, `.partial`, `.download` as well as Office lock files `~$*`.
- Checks that another process is not actively writing or locking the file before moving or copying it. If the file is busy, it retries with a delay.
- Detects and blocks unsafe **routing loops** where files would bounce between folders.
- Ignores hidden, system, and dot-prefixed files such as `.env` or `.gitignore` by default. On name collisions, it appends `(2)`, `(3)` instead of overwriting existing files.
- Tracks processed entries in a local journal so restarts never re-process the same files.

### How does Folden handle OneDrive cloud-only files?
Folden is aware of OneDrive Files On-Demand placeholders:
- **Never forces downloads** - icons and thumbnails come strictly from the local Windows Shell cache without reading file contents.
- **Preserves cloud attributes** without altering pinned or unpinned states.
- In File rules, cloud-only placeholders are skipped by physical auto-move rules while remaining safely viewable in **Dynamic View**.

---

## 3. Privacy & Server Communication

### Does Folden upload my files, folder names, or desktop layout?
**Never.** Folden is a **local-first** application. Your personal files, folder contents, Folden names and layouts, custom themes, rules, and clipboard contents never leave your PC. Local diagnostic logs are never uploaded automatically (a sanitized excerpt can only be attached if you open the voluntary Feedback dialog and explicitly check the opt-in box, unchecked by default, with live preview).

### When does Folden connect to the internet and what data is sent?
All network traffic goes strictly over encrypted **HTTPS** with TLS 1.2+ to the Folden backend on Cloudflare (`folden-license.folden.workers.dev`) and stays limited to the technical minimum:

| Event | When it runs | Data transmitted |
| :--- | :--- | :--- |
| **Update checks & device status** | At most once every 24 hours when enabled (automatic update checks and background communication), or manually in Settings | One-way **SHA-256** hash of the hardware identifier without the raw ID, app version, `stable` or `beta` channel, and UI language (`PL`/`EN`). |
| **14-day Trial** | Only when you manually start a Trial, or passive status checks while background communication is enabled | **SHA-256** hardware identifier hash, app version, channel. |
| **License activation, transfer, validation, or deactivation** | Manually in **Settings -> License**, plus periodic background validation every 14 days for active keys when background communication is enabled | License key, technical instance ID, **SHA-256** hardware identifier hash, app version. During activation and transfer, also the Windows computer display name so you can recognize your own PCs. |
| **Update downloads** | Only when triggered by the user | Channel, version, and SHA-256 hash. Public **Stable** updates download without a key; when authorization is required (**Beta** channel), Folden sends only the one-way **SHA-256 hash** of the license key and a short-lived **HMAC-SHA256** timestamped proof (`+/-900 s`, or a temporary `download_token` on the website) **strictly over HTTPS to the trusted Folden server** (never the plaintext key, and never forwarded across external redirects). |
| **In-app Feedback / bug report** | Only when manually submitted in **Settings -> Help** or tray menu | Category, subject, message, optional contact email, technical metadata (app version, channel, license tier, OS version, language, Portable mode, one-way **SHA-256** hardware ID), and (**only if you explicitly check the opt-in box**) a sanitized excerpt of local diagnostic logs (previewable before sending). |

### Can I turn off background network traffic completely?
Yes. **Settings -> System** provides two independent toggles: **Automatic update checks** controls only background version checks, while turning off **Background communication** (offline mode) stops **100% of background network traffic** across all 4 loops: automatic update checks, device status sync, passive Trial checks, and periodic 14-day background validation for Pro or Beta keys. With background communication turned off, Folden connects to the internet only when you manually trigger an action in Settings, such as checking for or downloading an update, starting a Trial, activating or transferring a license, or sending feedback.

### Does Folden collect telemetry or usage analytics?
Folden includes **zero ads**, **zero third-party analytics SDKs**, **zero behavioral tracking**, and **zero automatic crash-report uploads**. Server-side operational records stay strictly minimal for abuse prevention and release health:
- Aggregate release download counters and security audit entries for rate limiting.
- Non-personal Cloudflare edge metadata (`country` and `ASN`) to separate real devices from automated scanners.
- Minimal UTC day-only contact markers (`device_daily_activity`) linked solely to the one-way SHA-256 hardware hash to compute aggregate `DAU/WAU/MAU` activity trends, automatically purged after 90 days.

### How are my IP address and hardware ID protected?
- **Hardware identifier:** before sending anything, Folden computes a one-way **SHA-256** cryptographic hash from the Windows machine identifier. The raw Windows ID is never transmitted.
- **IP address:** for rate limiting and abuse protection, the application database stores only a salted one-way cryptographic hash (**HMAC-SHA256**) of the IP. Raw IP addresses are not stored in the app database, URL query strings are redacted in Cloudflare operational logs, and standard network metadata is processed transiently by Cloudflare in transit.

### Are local diagnostic logs in `Logs\` safe to share for bug reports?
Logs (`folden-YYYY-MM-DD.log` and `crash.log`) stay strictly on your machine and are **never uploaded automatically** (the attachment checkbox in Feedback is unchecked by default). Before any preview or opt-in submission, Folden automatically redacts machine and user names, `%USERPROFILE%`, drive and UNC network paths, custom Folden names, email addresses (other than support), and license keys, rotates files at `2 MB`, and deletes logs older than 14 days. You can inspect or clear them anytime in **Settings -> System -> Diagnostics & Logs**.

---

## 4. System Security, Antivirus & VirusTotal

### Why does Windows SmartScreen show a warning, and how do I run Folden safely?
I develop Folden independently and do not yet hold a paid **EV Code Signing** certificate. Because of this, Windows Defender SmartScreen shows its standard *"Windows protected your PC / Unknown publisher"* prompt on new releases until enough users run the binary to build Microsoft reputation.

To launch safely after verifying the SHA-256 checksum or VirusTotal report:
1. Click **More info** inside the SmartScreen window.
2. Verify the filename (`Folden-v*-Setup.exe` or `Folden.exe`).
3. Click **Run anyway**.

### Why might a few VirusTotal engines show false positives on unsigned builds?
Because unsigned indie executables and **Inno Setup** wrappers lack a paid EV Code Signing certificate, isolated machine-learning or heuristic engines may occasionally flag `Setup.exe`. On the **`v3.8.6`** baseline scan, **`Portable.zip`** scores **`0 / 67`** (clean), **`Folden.exe`** scores **`0 / 70`** (clean), and **`Setup.exe`** scores **`4 / 70`** (heuristic flags from *Arctic Wolf*, *DeepInstinct*, *SecureAge*, and *Skyhigh (SWG)* on the unsigned Inno Setup wrapper). Major security vendors (*BitDefender*, *ESET-NOD32*, *Avast*, *AVG*, *CrowdStrike Falcon*, *Fortinet*, and *Google*) report **Undetected**. Every release publishes official **SHA-256** checksums (`SHA256SUMS.txt`) alongside direct links and screenshots of VirusTotal scans on [Folden.app](https://dominadio.github.io/Folden.app/#security). If you prefer not to run an installer wrapper, the **Portable** archive requires no installation.

### How can I verify the integrity of a downloaded file?
- Every release publishes official **SHA-256** checksums you can verify locally in PowerShell with `Get-FileHash <file> -Algorithm SHA256`.
- The built-in updater verifies the **SHA-256** hash of every downloaded package and checks it again before launch. Any mismatch deletes the file immediately and aborts installation.
- The updater also blocks `HTTPS -> HTTP` downgrade redirects and guards Portable archive extraction against *ZipSlip* path traversal.

### Does Folden install kernel drivers, Windows services, or inject DLLs into Explorer?
**No.** Folden installs no kernel-mode drivers or Windows services, performs no DLL injection into `explorer.exe` or other processes, and never modifies Windows system binaries. It runs as a standard, isolated user-mode process `Folden.exe` using standard Windows window management, Shell/COM, and DWM APIs.

### Does Folden conflict with game anti-cheat systems?
No. Because it installs no kernel drivers, hooks no DirectX or Vulkan overlays into game processes, and never reads other processes' memory, it does not conflict with Vanguard, Easy Anti-Cheat, BattlEye, or similar anti-cheat tools.

### Why can "Instant startup" trigger a UAC prompt?
Standard autostart runs per-user with no elevation. Only the optional **Instant startup** setting creates a Windows Task Scheduler logon task, scoped strictly to the current user with `LeastPrivilege` execution, so Folden starts earlier at sign-in. Canceling the UAC prompt safely keeps Folden on standard startup.

---

## 5. Architecture & Performance

### What technology stack is Folden built on?
- **App & Core:** C# on **.NET Framework 4.7.2**, built into Windows 10 and 11 out of the box with no Electron or Chromium runtime overhead.
- **UI & Rendering:** lightweight native desktop panels built on Win32, GDI+, and Desktop Window Manager composition, paired with a **WPF Fluent UI** Settings window separated by clean contracts from a UI-independent core.
- **Licensing & Updates Backend:** lightweight serverless architecture on **Cloudflare Workers** over HTTPS.

### How does Folden achieve `0.0% CPU` at idle?
Folden is strictly event-driven with no continuous background polling loops:
- Hover auto-collapse relies on native Windows mouse-leave events instead of polling cursor coordinates.
- Refresh-aware animation timers run only while a transition is in flight and stop immediately when finished.
- Virtual desktop tracking runs only when at least one Folden is pinned to a specific desktop.
- Live folder watching uses native OS filesystem notifications with debouncing, while thumbnails and metadata load asynchronously off the UI thread with caching.
- Details view culls off-screen rows before painting and maps clicks in `O(1)` time.

### How does Folden anchor panels to the desktop and render blur & Colored glow?
- Panels run as tool windows hidden from `Alt + Tab` and anchored at the bottom of the desktop window hierarchy: above desktop icons, but below normal application windows, without modifying Explorer.
- Acrylic and Aero blur as well as Windows 11 rounded corners are hardware-composited by **DWM**.
- Drop shadows and **Colored glow** render on a separate non-interactive layered window behind each Folden so lighting never clips against rounded corners or blur masks.

### How are file operations, long paths, and symlinks handled?
- Folden declares `longPathAware` support for paths beyond 260 characters.
- Moves, copies, renames, and Recycle Bin deletions use the modern **COM Shell `IFileOperation`** engine for native Explorer compatibility.
- Cross-volume moves copy files, verify destination presence and byte size, and only then safely remove the source. If any step fails, the partial copy is rolled back and the original stays intact.
- Folden distinguishes OneDrive cloud folders from NTFS junctions and symlinks to prevent infinite recursion, aborting cross-volume moves without deleting source data if nested links are skipped.

### How does Folden handle multiple monitors, mixed DPI, and Virtual Desktops?
- **PerMonitorV2 DPI:** panels scale linearly and sharply across displays with different DPI settings, such as 100% and 150%.
- **Display Profiles:** layouts are stored independently per monitor setup, such as laptop-only versus docked dual monitors, with safeguards against off-screen placement.
- **Virtual Desktops:** integrates with Windows 10 and 11 virtual desktop APIs and recovers cleanly after an `explorer.exe` restart.

### How is configuration protected against sudden power loss?
Folden metadata, presets, routing journals, and `.foldenbackup` files are written **atomically**: first to a write-through temporary file, then swapped atomically while preserving a backup `.bak` copy. If a primary file is cut short during a crash or power cut, Folden automatically recovers from `.bak` on startup.

### Is Folden open-source? What third-party components does it use?
Folden is proprietary software I develop independently under the name **Dominadio**. Selected foundational concepts and components, including architectural heritage from the MIT-licensed *NoFences 1.8* project, the CPOL 1.02 *ShellContextMenu* component, and *Google Material Icons* (Apache License 2.0), are used in full compliance with their licenses and credited in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

---

## 6. Licensing, Beta, Free vs Pro & Offline Use

### How do Free, Pro, and the 14-day Trial work?
- **Folden Free** is free indefinitely with unlimited regular Foldens, *Icons + names* view, 4 core themes, custom background & border colors, manual roll-up, Portable mode, `.foldenbackup` backups, and built-in update checking.
- **14-day Pro Trial** is completely optional. You start it manually in **Settings -> License** with no credit card required.
- **Folden Pro** unlocks all 20 built-in themes and custom `.json` presets, Acrylic and Aero blur, Colored glow, separate collapsed-bar styling, custom header typography and file name color, Folden Connections, File rules and Dynamic View, *Details* and *Icons only* views, Quick Flop, Virtual Desktops, Multi-Monitor Profiles, and Style Painter.

### Will I lose files or settings if my Trial expires or I deactivate Pro?
**No.** Folden uses a non-destructive downgrade. Your files on disk and saved Folden settings remain completely intact while Pro features simply pause in Free mode. Blur switches back to clean transparency and views fall back to *Icons + names*. Re-activating Pro immediately restores your previous look and rules.

### What happens if I work offline or the license server is temporarily down?
Active Pro and Beta licenses follow a **soft-offline policy**:
- Once activated on a PC, Folden does not require a constant internet connection.
- Background validation runs every 14 days, and being offline or hitting temporary server downtime **never disables an active Pro license**. Validation simply retries when connectivity returns.

### Can I transfer my license to a new PC or after reinstalling Windows?
Yes. You can deactivate your key on the old machine in **Settings -> License** or use built-in self-service transfer inside the app if your device limit is already full after a hardware failure or OS wipe. Transfers to a different PC carry a fair anti-abuse limit (up to 3 transfers per 365 days with a 14-day cooldown); reactivating on the same PC after deactivation does not consume this limit, and I am always happy to help via support email in edge cases.

### How do the Free Beta Program and Pro 4.x purchases work?
- **Stable releases (`v3.8.5`+)** are publicly downloadable on GitHub Releases and [Folden.app](https://dominadio.github.io/Folden.app/). You can use **Folden Free** indefinitely and optionally activate the **14-day Pro Trial** inside Settings with no credit card required.
- **Online Pro 4.x checkout** is available on **[buy](https://folden-license.folden.workers.dev/buy?lang=en)**: a one-time perpetual license for the entire 4.x series on 1 or 3 PCs, handled by Merchant of Record **Polar.sh** with a **14-day no-questions-asked refund policy**. Current `3.8.x` installations update automatically to `4.0` via the built-in updater.
- **Free Beta Program:** you can request a personal Beta key at [folden-license.folden.workers.dev](https://folden-license.folden.workers.dev) to test Pro features and unlock Beta-channel downloads under the bundled EULA. Beta keys are personal, confidential, and non-shareable, and do not automatically convert into paid commercial licenses unless granted separately.

### When could a device be remotely blocked, and what happens to my files?
Remote blocking is reserved strictly for severe abuse, such as leaking confidential Beta keys, attacking the API, or circumventing licensing controls. Normal key revocation simply downgrades Pro to Free. Even if a device is blocked, **Folden never deletes, encrypts, or restricts access to your files on disk**.

---

## 7. Troubleshooting & Support

### Why isn't Acrylic or Aero blur working on my PC?
Blur is hardware-composited by Windows DWM and can be turned off automatically by the OS when:
- **Battery Saver** is active in Windows,
- **Transparency effects** are disabled under **Personalization -> Colors**,
- you are connected over **Remote Desktop RDP** or running without hardware 3D acceleration, such as in certain virtual machines.

Folden automatically falls back to clean semi-transparency and displays the exact reason inside Settings.

### What if a Folden ends up off-screen after changing monitors or an `explorer.exe` restart?
Folden listens for `explorer.exe` restarts and display changes and re-anchors panels automatically. If you ever want to pull everything back onto your active screen, right-click the Folden tray icon and use the option to center or summon Foldens to the current display.

### Does Folden work with QuickLook?
Yes. If **QuickLook** is installed via Microsoft Store, Scoop, or `PATH`, selecting an item inside a Folden and pressing **`Space`** opens an instant preview, including resolved shortcut targets in regular Foldens.

### Does Folden work with live or animated wallpapers?
Yes. Folden panels sit in the desktop layer above static, live, and animated wallpapers without injecting code into `explorer.exe`. Transparency, hardware-composited Acrylic and Aero blur, Colored glow, Quick Flop (`Alt + ~`), and `Win + D` visibility protection work smoothly alongside them.

### Where can I report bugs, ask technical questions, or report security issues?
- **Support & Contact:** [folden.app@proton.me](mailto:folden.app@proton.me), also linked directly in **Settings -> Help**.
- **Privacy Policy:** [folden-license.folden.workers.dev/privacy?lang=en](https://folden-license.folden.workers.dev/privacy?lang=en).
- **End-User License Agreement (EULA):** [folden-license.folden.workers.dev/eula?lang=en](https://folden-license.folden.workers.dev/eula?lang=en).
- **Bug reports:** include steps to reproduce and optionally attach the relevant redacted snippet from **Settings -> System -> Diagnostics & Logs**.
- **Security & Responsible Disclosure:** email the address above with `[Security]` in the subject line.
