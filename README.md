<p align="center">
  <img src="./icon.svg" width="84" height="84" alt="DMM × TorBox Enhanced icon">
</p>

# DMM × TorBox Enhanced

A lightweight, privacy-focused userscript for **Debrid Media Manager (DMM)** and **TorBox** that adds native **TRaSH Guides** (`WEB-DL ▾`, `Remux ▾`), **Dolby Vision**, and **HDR10+** filter chips synchronized across DMM's **Torrents** and **Usenet** tabs (preserving state across **HTTP Streams** and **File Lockers**), monitors Torrents, Usenet & WebDL downloads with live controls (`Parar seed`, multi-type queue management), deduplicated seeding cards with 1-tap **Infuse** playback (`append_name=true`) and on-demand DMM **MediaInfo**, and automatically refreshes your TorBox WebDAV server as soon as new media files become available for **Infuse**, **VidHub**, or any WebDAV player.

Built specifically for **iOS Safari (wBlock 4.0.2)** and desktop userscript managers (**Tampermonkey**, **Violentmonkey**).

---

## 🚀 1-Click Install

**[👉 Install DMM × TorBox Enhanced (`DMMTorBox-Refresh.user.js`)](https://raw.githubusercontent.com/XkelvinX/DMM-X-TorBox-Refresh/main/DMMTorBox-Refresh.user.js)**

---

## ✨ Key Features

- **TRaSH Guides, Dolby Vision & HDR10+ Filter Chips (Torrents + Usenet Sync)**:
  Adds native-height (`min-h-6`, 24 px) **`WEB-DL ▾`**, **`Remux ▾`** (with official Radarr/Sonarr TRaSH Guides Tiers 1, 2, 3, 1–2, and 1–3, including `chortle` in Radarr WEB Tier 02), **`Dolby Vision`**, and **`HDR10+`** (mutually exclusive with Dolby Vision) chips at the start of the DMM filter bar—alongside DMM's native resolution/language/release filters and followed immediately by **`TB ✓`**. Defaults to **`WEB-DL: T1` + `Dolby Vision` + `TB ✓`** on load, synchronizes bidirectionally between **Torrents** and **Usenet**, and stays cleanly out of the **HTTP Streams** (`/http`) and **File Lockers** (`/lockers`) tabs while preserving your active filters when switching tabs.
- **Auto-Load All Releases (>3,000 Torrents)**:
  Automatically clicks **`Show More Results`** when opening a title's Torrents tab (and resets when switching `?episode=` in shows/anime, ignoring `?tab=`) until more than 3,000 unique torrents are found (or until all available pages finish loading)—starting immediately on mobile viewports (`<= 639px`) where DMM suppresses count toasts, skipping intermediate cache-check waits and button scans while loading, respecting DMM's 2.1s rate-limit window, pausing in hidden tabs, and stopping automatically on error banners.
- **Zero-Touch API Key Sync from DMM**:
  If you have already connected your TorBox account in Debrid Media Manager (`localStorage['tb:apiKey']`), the userscript automatically imports your API key on first load, tracks account switches, cleans up orphaned per-key polling records (respecting wBlock 4.0.2 iOS storage budgets), and shares the key across `debridmediamanager.com` and `torbox.app`.
- **Automatic WebDAV Refresh for Infuse (Unified Polling + WebDL)**:
  Polls TorBox's unified `/v1/api/downloads/mylist` endpoint (covering **Torrents**, **Usenet**, and **WebDL** in a single request per cycle), accelerating polling to every 3 seconds whenever you send a release or audiobook (`/books`) from DMM to TorBox. As soon as a new file finishes processing, the script triggers `https://webdav.torbox.app/refresh` so your WebDAV directory updates immediately.
- **Compact 3-Tab Floating Panel (`Downloads` | `Buscar` | `Opções`)**:
  - **`Downloads`**: Shows your TorBox plan, active slot usage, expiration, and active cooldowns (`/v1/api/user/me`), quick WebDAV refresh/pause actions, live active downloads & deduplicated seeding torrents (human-readable Portuguese state labels, soft green seeding bar, progress, download or `↑` upload speed, ETA, `▶ Infuse` / episode picker + `Link` + `Parar seed` via `stop_seeding` + MKV/MP4 Range probe `MI`, pause/resume/reannounce with automatic button unlock/reset, and delete), multi-type queue (`torrent`, `webdl`, and `usenet` on Pro accounts via `/v1/api/queued/getqueued` + start/remove), and recent ready items with **1-tap Infuse playback** for video files (`append_name=true`, **Season Pack episode picker**, 10-minute direct-link cache, synchronous `<a href="infuse://">` fallback link for iOS Safari, and direct link copy via `GM_setClipboard`; non-video items show `Link` / `Arquivos (N)` without `▶ Infuse`). Cards expose the **`MI`** button across ready **Torrents, Usenet, and WebDL** items (including on `torbox.app`) and update incrementally in place during 3-second polls without interrupting clicks, scroll position, or in-flight MediaInfo checks.
  - **`Buscar`**: Quick search across your entire TorBox library (`/v1/api/downloads/search`) with stale-response protection and **on-demand 3-layer MediaInfo cascade** (with aligned rows and conditional clear button):
    1. **DMM Snapshot** (`/api/torrents/mediainfo`);
    2. **Pure-JS MKV (EBML) & MP4 (ISOBMFF) HTTP Range Probe** (~256 KB partial read directly from TorBox CDN links for ready Torrents, Usenet, and WebDL files, with zero external WASM dependencies—extracting video codec/resolution, duration, HDR10/HLG, Dolby Vision profile from `dvcC`/`dvvC`, audio channels including MP4 v2 / Atmos JOC, RFC 9559 default `eng` MKV track language, `MP3`/`MP2` codecs, and subtitles including PGS/Forced);
    3. **Enriched TorBox `torrentinfo`** (`/v1/api/torrents/torrentinfo`) highlighting external PT/PT-BR subtitle files (`.srt`/`.ass`) and filename stream hints when no DMM snapshot or ready file exists.
  - **`Opções`**: Exclusive accordion panels for editable default filter / `Show More Results` preferences (`GM_setValue`, synced across tabs and automatically normalizing Sonarr-unavailable Remux tiers on `/show/` routes), TorBox server notifications feed (`/v1/api/notifications/mynotifications` + clear), sanitized diagnostics, and API key management.
- **Cross-Tab Coordination & Battery-Friendly Lifecycle**:
  Uses cooperative cross-tab leases so multiple open DMM/TorBox tabs never duplicate API requests or WebDAV refreshes. Runs only while the tab is visible (with a 60-second grace window to finish an already-started cycle when switching apps on iOS).
- **Native DMM Dark UI & Accessibility**:
  Renders a compact, non-intrusive circular floating control anchored in the bottom-right corner—keeping `Instant TB` (Torrents), `TorBox`/`NZB` (Usenet), and DMM's desktop `Refresh library` indicator unobstructed—with a CSS-only mobile footer spacer (`56px + safe-area`) so the last card scrolls fully above the circle, and dynamically tracks `window.visualViewport` (`height`, `width`, `offsetTop`/`offsetLeft`, `scroll`, and focus stabilization) so both the floating button and right-aligned panel stay anchored and resized above the virtual keyboard on iOS Safari/mobile with `color-scheme: dark`, anti-auto-zoom touch inputs, keyboard-navigable tabs and filter menus (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`), full `prefers-reduced-motion` support, and scroll containment (`overscroll-behavior: contain`).

---

## 📱 Setup Guide

### iOS / iPadOS (Safari + wBlock)
1. Install **wBlock** from the App Store and enable the **wBlock Scripts** Safari extension in **Settings → Apps → Safari → Extensions**.
2. Open the **[raw userscript URL](https://raw.githubusercontent.com/XkelvinX/DMM-X-TorBox-Refresh/main/DMMTorBox-Refresh.user.js)** in Safari or add it inside the wBlock app under **Userscripts**.
3. Open **[debridmediamanager.com](https://debridmediamanager.com/)**:
   - If you are already logged into TorBox on DMM, your API key is detected automatically!
   - Otherwise, tap the circular floating button in the bottom-right corner and select **Definir/trocar API key** to paste your TorBox API key.

### Desktop (Chrome / Firefox / Edge / macOS Safari)
1. Install **Tampermonkey** or **Violentmonkey**.
2. Click the **[1-Click Install link](https://raw.githubusercontent.com/XkelvinX/DMM-X-TorBox-Refresh/main/DMMTorBox-Refresh.user.js)** and confirm installation.
3. Visit **[debridmediamanager.com](https://debridmediamanager.com/)** or **[torbox.app](https://torbox.app/)**.

---

## 🟢 Floating Indicator Reference

| Indicator | State | Meaning |
| :--- | :--- | :--- |
| **`+` (Gear/Cross)** | **Configure** | No TorBox API key found yet. Tap to configure or log into TorBox in DMM. |
| **Cloud-Prism (Gray)** | **Monitoring** | Active and synced. No pending downloads waiting for WebDAV refresh. |
| **Spinning Refresh (Cyan)** | **Busy / Checking** | Checking TorBox lists or refreshing WebDAV. |
| **`1`, `3+`, `?` (White)** | **Pending** | Number of known files currently downloading/processing on TorBox (`+` or `?` means file list is still being enumerated). |
| **`OK` (Green)** | **Synced** | WebDAV was just refreshed after new files became ready (shown for 6 seconds). |
| **Clock (Gray)** | **Waiting / Other Tab** | Respecting the 10s WebDAV cooldown, API rate limit, or another open tab is handling polling. |
| **`\|\|` (Pause)** | **Paused** | Monitoring is paused by the user. Tap to resume. |
| **`!` (Yellow)** | **Warning / Retry** | Temporary network/API issue. Retries automatically with exponential backoff. |
| **`!` (Red)** | **Auth / Plan Error** | Invalid TorBox API key or free TorBox plan (`PLAN_RESTRICTED_FEATURE` has no API/WebDAV access). |

---

## 🔒 Privacy & Security

- **No hardcoded keys, third-party servers, or external WASM**: Your TorBox API key is stored locally inside your userscript manager (`GM_setValue`) and is only sent to `https://api.torbox.app` and `https://webdav.torbox.app` (never to CDN edge URLs). `@connect` is strictly scoped to TorBox's official hosts (`api.torbox.app`, `webdav.torbox.app`, `torbox.app`, and Hyperdrive CDN domains `tb-cdn.{cx,io,st,pw,sh,to,earth}` for partial HTTP `Range` header inspection).
- **Sanitized Diagnostics**: The built-in diagnostics viewer (`Ver diagnóstico`) logs only HTTP status codes and response formats—never your API key, CDN URLs/tokens, or media filenames.
