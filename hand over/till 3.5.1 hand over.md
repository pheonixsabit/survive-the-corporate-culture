# Project Handover — Survive the Corporate Culture (Till v3.5.1)

**Handover Date:** `2026-12-20 +06:00`  
**Baseline Covered:** `v1.0` → `Beta 2.0` → `3.0.0` → `3.5.0` → **`3.5.1`** (`versionCode 5`, `versionName "3.5.1"`)  
**Workspace:** `i:\game c2`  
**Package / App ID:** `com.bdcorp.survive`  
**Stack:** Vite `5.4.21` + React `18.3.1` + TypeScript `5.6.3` + Capacitor `9.2.0` (Android, portrait-locked)

> **Snapshot Note (Post-3.5.1 State in Workspace):**  
> This document captures the project **up through Version `3.5.1`**. Later work (`v4.0.0`, `SurviveTheCorporateCulture-4.0.0.apk`, `CHANGELOG-3.5.1-to-4.0.0.md`, and new `src/data/` modules such as `easterEggEvents.ts`, `ethicalInterviews.ts`, `factualInterviews.ts`, and `introEvents.ts`) already exists in the project root, while the verified `v3.5.1` APK is archived at `archive/3.5.1/SurviveTheCorporateCulture-3.5.1.apk`.

---

## 1. Project Overview

**Survive the Corporate Culture (Bangladesh Edition)** is a *Don't Get Fired!*-inspired 2D cozy-cartoon office survival game set in Dhaka's corporate ecosystem. Players pass a randomized job interview, climb 18 Bangladesh corporate ranks from **Intern** to **Chairman**, manage senior desk tasks and sleeping juniors, survive random office politics and leaving-time twists, unlock a 30-entry Fired/Resigned Almanac, and upgrade permanent skills with earned BDT.

- **Offline-first Android App:** As of `v3.5.1`, there is no backend/auth server and no `INTERNET` permission — all saves live strictly in WebView `localStorage`.
- **Target Platform:** Web bundle (`dist/`) packaged into a signed, R8-minified, portrait-locked Android release APK via Capacitor.

---

## 2. Release Timeline (`v1.0` → `v3.5.1`)

| Version | `versionCode` | Key Changes |
|---|---|---|
| `v1.0` | — | Initial Bangladesh corporate survival concept, dialogue choices, basic pixel UI, and firing endings. |
| `Beta 2.0` | `2` | Cozy modern vector cartoon office (`360×480` DPR canvas, 5-layer swivel chairs & seated humans), custom Dhaka office worker icon (`mdpi`–`xxxhdpi` + Play Store `512×512`), 8s animated `IntroSlideshow`, 30 parody companies across 6 sectors (1 Heaven / 1 Hell), daily story loop (`new_day` commute → Day 1 onboarding → `9:00 AM–6:00 PM` shift → `5:45 PM` twist), Light/Medium/Heavy tasks with `2×` money scaling, upgradable Work Speed (`1→10 pt/s`), **LIFO Task Queue** (`5→15`), doubling 18-rank salaries (`৳10,000` Intern → Chairman, paid daily as `salaryBdt / 30`), 10-question random interview pool, `0%` base promotion chance (`+2%` per Almanac entry), 30-entry Almanac, diminishing repeat-trap odds, heavy-drain Part-Time Job, 7-step interactive Tutorial, optional SQLite account system (later removed in `3.0.0`), 8-bit Web Audio BGM/SFX. |
| `3.0.0` | `3` | **Security Remediation (`F-01` through `F-06`):** PKCS12 RSA-4096 release signing (`v2`/`v3`), R8 minification & resource shrinking, `DebugProbesKt.bin` stripped, WebView mixed-content & cleartext hardening, complete removal of SQLite auth/account endpoints, backup disabled with explicit XML rules, self-hosted Fredoka/Nunito `.woff2` fonts (26 files), strict CSP, `https://localhost` origin lock, explicit `usesCleartextTraffic="false"`, unused `FileProvider`/`file_paths.xml` removed. Archived `Beta 2.0` into `archive/Beta-2.0/`. |
| `3.5.0` | `4` | **Major Bug Fix — Persistent Skill/Wallet Upgrades:** Fixed upgrades resetting in `startGame()`. Added `localStorage` persistence for **Auto Health Regen** and **Promotion Luck** alongside **Work Speed** and **Task Queue** so all 4 upgrades carry forward across companies, Fired/Resigned endings, and restarts (resetting only on explicit **Reset Progress**). Updated Skill modal subtitle (`"Carries forward across companies"`), Reset Progress confirmation text, and Tutorial Step 6 copy. |
| **`3.5.1`** | **`5`** | **Informational Audit Fixes (`I-01` & `I-02`):** Removed `<uses-permission android:name="android.permission.INTERNET" />` from `AndroidManifest.xml` (`I-01`) and updated Tutorial Step 7 copy from `"Optional Accounts"` / SQLite sync to `"Navigation Dock & Local Save"` offline on-device copy (`I-02`). |

---

## 3. Core Game Mechanics & `localStorage` Keys (as of `v3.5.1`)

- **18 Ranks (`src/data/ranks.ts`):** Intern (`৳10,000/mo`) → Chairman (`৳1,310,720,000/mo`), doubling each rank; daily pay = `Math.round(salaryBdt / 30)`.
- **30 Parody Companies (`src/data/companies.ts`):** 6 sectors × 5 (`Government`, `Bank`, `NBFI`, `Software`, `Vendor`, `Conglomerate`), zero real company names. Includes 1 Heaven culture (`Chayapoth Software Ltd.`) and 1 Hell culture (`KironMala MegaGroup`). Tracks visits, failures, and `"Again in this company!"` repeat badges.
- **Task System (`src/engine/useGameEngine.ts`):**
  - **Light Task** (bottom row): `10 pts`, `5 XP`, `৳500` base pay
  - **Medium Task** (middle row): `25 pts`, `10 XP`, `৳1,000` base pay
  - **Heavy Task** (top row): `50 pts`, `20 XP`, `৳2,000` base pay
  - Strict no-back-position rule (only ranks strictly above player assign tasks).
  - **LIFO Queue:** newly accepted tasks preempt onto index `0`, preserving progress on paused tasks (`maxQueueSize` `5 → 15`).
  - **Work Speed:** automatic task progression `1 → 10 pts/sec`.
  - **4-State Overhead Alerts:** `none` → `yellow` → `red` → `bomb` (`ending_29` Neglect of Duty).
  - **Rank-Gated `Zzz` Management:** unlocks at `Assistant Manager` (wake Full-time, Contract, Intern); shifts to waking `AM` at `Manager+`.
- **Promotion & Re-hire:** Base chance starts strictly at **`0%`** + Promotion Luck (`+5%`/level) + Almanac bonus (`+2%` per unlocked ending) + above-baseline Politics/Boss Favor bonus. Full XP triggers 3× yellow flash → blackout → Promoted / Not Promoted / Fired (Intern fail → `ending_28`, 3 straight fails → 4th fail → `ending_27`; strike count hidden from UI). Re-hire starts 3 ranks below last fired rank.
- **Part-Time Job:** Drains `-24` Sanity for modest cash (`৳800–৳1,400`) with escalating policy-bust odds (`ending_30`).
- **30-Entry Almanac (`src/data/endings.ts`):** All endings carry `facedCharacter` tags; repeat corporate traps become easier to dodge (`50% → 60% → 75% → 85% → 93% → 99.99%` avoid at 5+ prior triggers).

### `localStorage` Keys (`v3.5.1`)

| Key | Purpose | Cleared on `startGame()`? | Cleared on `resetProgression()`? |
|---|---|---|---|
| `survive_corp_bd_work_speed_v2` | Work Speed upgrade level (`0..9`) | No (persists) | Yes |
| `survive_corp_bd_queue_level_v2` | LIFO Queue upgrade level (`0..10`) | No (persists) | Yes |
| `survive_corp_bd_regen_level_v2` | Auto Health Regen upgrade level | No (persists) | Yes |
| `survive_corp_bd_luck_level_v2` | Promotion Luck upgrade level | No (persists) | Yes |
| `survive_corp_bd_unlocked_endings_v2` | Unlocked Almanac endings (`ending_1`..`ending_30`) | No | Yes |
| `survive_corp_bd_ending_counts_v2` | Repeat trigger counts (diminishing trap odds) | No | Yes |
| `survive_corp_bd_company_v2` | Company attempt counter (`1st Co.`, `2nd Co.`, ...) | No | Yes |
| `survive_corp_bd_company_history_v2` | Per-company visits & failures | No | Yes |
| `survive_corp_bd_last_fired_rank_v2` | Last fired rank (for 3-rank-lower re-hire) | No | Yes |
| `survive_corp_bd_tutorial_enabled_v1` | Tutorial auto-show toggle | No | No |
| `survive_corp_bd_tutorial_seen_v1` | Whether tutorial has been completed/dismissed | No | Yes |

*(Legacy `v1` keys `survive_corp_bd_unlocked_endings_v1` and `survive_corp_bd_company_number_v1` are cleared automatically.)*

---

## 4. Codebase Map (as of `v3.5.1`)

- **Core Logic & Audio:**
  - `src/engine/useGameEngine.ts` — Complete game loop, timers, LIFO queue, upgrades, promotions, interview, company tracking, `localStorage` persistence, and reset flow.
  - `src/engine/sound.ts` — Web Audio 8-bit BGM and SFX (`click`, `ping`, `promotion`, `fired`, mute toggle).
  - `src/types/game.ts` — Shared TypeScript types.
- **UI & Components:**
  - `src/App.tsx` — Root app shell, title screen (`v3.5.1` badge in that release), interview UI, active LIFO task card, Skill/Wallet Upgrades modal, promotion cutscene overlays.
  - `src/components/PixelStage.tsx` — `360×480` DPR-scaled vector cartoon office stage (5-layer swivel chairs, seated humans, side laptops, overhead alerts, `Zzz` bubbles).
  - `src/components/HudBar.tsx`, `DialogueBox.tsx`, `EndingModal.tsx`, `AlmanacModal.tsx`, `TutorialModal.tsx` (Step 6 persistent upgrades + Step 7 `"Navigation Dock & Local Save"`), `IntroSlideshow.tsx` (8s 4-slide intro).
- **Data (`v3.5.1` baseline):**
  - `src/data/ranks.ts`, `src/data/companies.ts` (incl. `FIVE_PM_TWISTS`), `src/data/endings.ts`, `src/data/scenarios.ts` (incl. `INTERVIEW_QUESTION_POOL`), `src/data/tasks.ts`.
  - *(Note: `easterEggEvents.ts`, `ethicalInterviews.ts`, `factualInterviews.ts`, and `introEvents.ts` were added after `v3.5.1`.)*
- **Web & Capacitor Configuration:**
  - `package.json`, `index.html` (strict CSP, zero Google Fonts links), `capacitor.config.ts` (`allowMixedContent: false`, `webContentsDebuggingEnabled: false`, `cordova.accessOrigins: ['https://localhost']`), `vite.config.ts` (HTTPS port `5555`, `base: './'`, `accountApiPlugin` removed).
- **Android Native (`android/`):**
  - `android/app/build.gradle` — `applicationId "com.bdcorp.survive"`, `signingConfigs.release` (`v2`/`v3` on, `v1` off, fail-fast if missing), R8 `minifyEnabled true` + `shrinkResources true`, `DebugProbesKt.bin` excluded.
  - `android/app/proguard-rules.pro` — Keeps Capacitor, `MainActivity`, and `@JavascriptInterface`.
  - `android/app/src/main/AndroidManifest.xml` — `allowBackup="false"`, `fullBackupContent`, `dataExtractionRules`, `usesCleartextTraffic="false"`, `networkSecurityConfig`, portrait lock, zero `FileProvider`, zero `INTERNET` permission.
  - `android/app/src/main/java/com/bdcorp/survive/MainActivity.java` — Enforces `WebSettings.MIXED_CONTENT_NEVER_ALLOW` and disables file/universal URL access.
  - `android/app/src/main/res/xml/network_security_config.xml`, `backup_rules.xml`, `data_extraction_rules.xml`, `config.xml` (`<access origin="https://localhost" />`).

---

## 5. Security Audit Fixes (`F-01..F-06`, `I-01..I-02`) & Signing

| ID | Severity | Resolution Verified in `v3.5.1` |
|---|---|---|
| `F-01` | High/Med | Signed release build (`v2`/`v3` enabled, `v1` disabled, RSA 4096 `CN=BD Corp Studio`), R8 minification & resource shrinking, `android:debuggable` absent, `DebugProbesKt.bin` stripped. |
| `F-02` | Med | `allowMixedContent: false`, `webContentsDebuggingEnabled: false`, `network_security_config.xml` (`cleartextTrafficPermitted="false"`, system trust anchors), hardened `MainActivity.java`. |
| `F-03` | High/Med | Deleted `src/engine/accountApi.ts`, `server/accountPlugin.ts`, `server/progressValidator.ts`, and all `/api/auth/*`, `/api/progress`, and `AUTH_TOKEN_KEY` code. |
| `F-04` | Low | `android:allowBackup="false"` plus explicit `backup_rules.xml` (`<full-backup-content>`) and `data_extraction_rules.xml` (`<cloud-backup>` + `<device-transfer>`) excluding all domains. |
| `F-05` | Low | Bundled 26 self-hosted `@fontsource/fredoka` & `@fontsource/nunito` `.woff2` fonts (zero external font URLs), strict `<meta http-equiv="Content-Security-Policy">`, and `<access origin="https://localhost" />` (no `*`). |
| `F-06` | Info | Explicit `android:usesCleartextTraffic="false"` (covering API 26–27) and removed unused `FileProvider` & `res/xml/file_paths.xml`. |
| `I-01` | Info | Removed `<uses-permission android:name="android.permission.INTERNET" />` from `AndroidManifest.xml` (verified via `aapt2 dump permissions`). |
| `I-02` | Info | Updated Tutorial Step 7 copy to `"Navigation Dock & Local Save"` (zero `SQLite`, `Optional Accounts`, or `Sign Up` strings in APK JS bundle). |

### Release Signing Metadata (Do NOT commit or print secrets)
- **Keystore:** `android/release-keystore.p12` (PKCS12, RSA 4096, gitignored)
- **Properties File:** `android/keystore.properties` (gitignored; also supports `RELEASE_STORE_FILE`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_ALIAS`, `RELEASE_KEY_PASSWORD` env vars)
- **Certificate DN:** `CN=BD Corp Studio, OU=Mobile Games, O=BD Corp, L=Dhaka, ST=Dhaka, C=BD`
- **Cert SHA-256 Digest:** `f8bdaa3680f042fda34377155934bbcbe515c8e0488084239e46a0cc31ca9ef7`
- **Signature Conflict Note:** Earlier `Beta 2.0` test builds were signed with the Android Debug keystore. Android forbids installing a release-signed `com.bdcorp.survive` over a debug-signed one. **User decision:** Keep the **F-01** release key; users coming from old debug builds must **uninstall once**, after which all future builds signed with `release-keystore.p12` update seamlessly in-place.

---

## 6. Release Artifacts, Audit Folder & Google Drive Structure

### Local Artifacts (`i:\game c2`)
- **Verified `v3.5.1` APK (archived):** `archive/3.5.1/SurviveTheCorporateCulture-3.5.1.apk`
  - **Size:** `2,762,384` bytes (`2.63 MB`)
  - **SHA-256:** `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D`
  - **Verification (`build-tools/37.0.0`):** `versionCode='5'`, `versionName='3.5.1'`, `v1: false`, `v2: true`, `v3: true`, `DEBUG_PROBES_COUNT=0`, `FILE_PATHS_COUNT=0`, `WOFF2_COUNT=26`, `HTML_HAS_CSP=True`, `HTML_HAS_GFONTS=False`, `JS_HAS_V351=True`, `JS_HAS_LOCAL_SAVE_TITLE=True`, `JS_HAS_SQLITE=False`.
- **Archived `Beta 2.0`:** `archive/Beta-2.0/SurviveTheCorporateCulture-Beta-2.0.apk` (`2,061,480` bytes, release-signed) & `archive/Beta-2.0/CHANGELOG-v1-to-Beta-2.0.md`.
- **Changelogs & Policy:** `CHANGELOG-v1-to-3.5.0.md`, `CHANGELOG-Beta-2.0-to-3.5.0.md`, `archive/README.md`, `thinking.md`, `changelog.md`.
- **External Audit Folder (`G:\Audit\Project 1`):** `SECURITY-AUDIT-REPORT.md` (`18,067` bytes) and `SurviveTheCorporateCulture-3.5.1.apk` (placed at `v3.5.1` release time).

### Google Drive (`sabit.jhs@gmail.com`)
- **Main Release Folder — `Survive the Corporate Culture` (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`):**
  - `SurviveTheCorporateCulture-3.5.1.apk` (`1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP`, `2.6 MB`) — https://drive.google.com/file/d/1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP/view?usp=drivesdk
  - `CHANGELOG-v1-to-3.5.0.md` (`1oELg-cJ7NVmxpyCl26-2R5emH_hobhwD`, `8.5 KB`) — https://docs.google.com/document/d/1oELg-cJ7NVmxpyCl26-2R5emH_hobhwD/edit?usp=drivesdk&ouid=110184233264190111101&rtpof=true&sd=true
  - `CHANGELOG-Beta-2.0-to-3.5.0.md` (`1Fix2DN2wv7U0UuaqD-13aElZsUxTk-2Y`, `5.3 KB`) — https://docs.google.com/document/d/1Fix2DN2wv7U0UuaqD-13aElZsUxTk-2Y/edit?usp=drivesdk&ouid=110184233264190111101&rtpof=true&sd=true
  - `play-store-icon-512.png` (`1RFn9Wc2THfm-6eRnXsX8oCL_KsFL-BAZ`, `390.8 KB`)
- **Private Older Versions Folder — `Survive the Corporate Culture - Older Versions` (`1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB`):**
  - URL: https://drive.google.com/drive/folders/1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB (top-level at My Drive root, **never shared publicly**)
  - Subfolder **`Beta-2.0`** (`197fDvWEQQU41UOsvUb-0wXd70lmvRdWu`):
    - `SurviveTheCorporateCulture-Beta-2.0.apk` (`1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`, `5.6 MB` — restored from trash; note this Drive copy is the earlier debug-signed `Beta 2.0`)
    - `CHANGELOG-v1-to-Beta-2.0.md` (`1Cwkv5TiqoMx0YSQtAN5ecC5x3S8BiOd-`, `6.0 KB`)

---

## 7. Build & Verification Commands (Windows PowerShell 5.1)

- Use `;` (never `&&`) and always call `npm.cmd` / `npx.cmd` (`npm.ps1` is blocked by ExecutionPolicy).
- **Node.js:** `v24.23.0`
- **JDK 21:** `C:\Users\SMB\AppData\Local\Programs\temurin-21\jdk-21.0.13.1+2`
- **Android SDK / Build-Tools:** `C:\Users\SMB\AppData\Local\Android\Sdk` (`build-tools\37.0.0`)

```powershell
# 1. Typecheck, web build & Capacitor sync (from i:\game c2)
Set-Location "i:\game c2"
npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm.cmd run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx.cmd cap sync android

# 2. Signed release APK build
$env:JAVA_HOME = 'C:\Users\SMB\AppData\Local\Programs\temurin-21\jdk-21.0.13.1+2'
Set-Location "i:\game c2\android"
.\gradlew.bat clean assembleRelease

# 3. Verify APK (badging, permissions, signature)
$bt = "C:\Users\SMB\AppData\Local\Android\Sdk\build-tools\37.0.0"
$apk = "i:\game c2\archive\3.5.1\SurviveTheCorporateCulture-3.5.1.apk"
& "$bt\aapt2.exe" dump badging $apk
& "$bt\aapt2.exe" dump permissions $apk
& "$bt\apksigner.bat" verify --verbose --print-certs $apk
(Get-FileHash -Algorithm SHA256 -LiteralPath $apk).Hash
```

---

## 8. Standing Rules & Next Steps

### Standing User Rules
1. **Never start or auto-restart a dev/preview server** unless the user explicitly requests it.
2. **Project logging (`project-logging` skill):** Always append (never overwrite) timestamped (`+06:00`) entries to `thinking.md` before starting a task and to `changelog.md` after completing it.
3. **No-clue gameplay & parody names:** Never reveal stat/XP hints on dialogue choices or promotion strike counts in the UI; never use real Bangladesh company names.
4. **Google Drive privacy & archiving:** Keep only the latest APK in `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`. **Never trash** superseded APKs — move them into `Survive the Corporate Culture - Older Versions` (`1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB/<version>/`). Never make Drive files public (`mutate share --type anyone`) unless explicitly asked.
5. **Security & Secrets:** Never print, log, or commit `android/keystore.properties`, `*.p12`/`*.jks`, or TLS private keys in `certs/`.
6. **Drive API rate limits:** Project `1071006060591` occasionally throws transient `403 RATE_LIMIT_EXCEEDED`; wait 10s and retry once.

### Open / Pending Items (as of `v3.5.1`)
- **Google Play Release:** Confirm permanent `applicationId` (`com.bdcorp.survive`), build signed `.aab` (`.\gradlew.bat bundleRelease`), prepare privacy policy (offline-first, no data collection makes Play Data Safety minimal), and complete store listing screenshots/graphics.
- **Note on `v4.0.0`:** Check `CHANGELOG-3.5.1-to-4.0.0.md` and `changelog.md` for all changes made after `v3.5.1` before making new edits on `i:\game c2`.
