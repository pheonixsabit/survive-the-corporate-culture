# Survive the Corporate Culture (Bangladesh Edition)
## Release Notes: Beta 2.0 → Version 3.5.0

**Upgrade Path:** `Beta 2.0` (`versionCode 2`, `package.json`: `2.0.0-beta.0`) → **`3.5.0`** (`versionCode 4`, `versionName "3.5.0"`, `package.json`: `3.5.0`, `com.bdcorp.survive`)  
**Signed Release APK:** `SurviveTheCorporateCulture-3.5.0.apk` / `SurviveTheCorporateCulture.apk` (`2,762,412` bytes / `2.63 MB`)  
**APK SHA-256:** `BBA1F25FBC8D4B41FA27E800EBFF702E35CD040902B0A8EAD77A6D4F931F35CE`

---

### 1. Major Bug Fix: Persistent Skill / Wallet Upgrades (`3.5.0`)
- **Cross-Company & Cross-Restart Persistence:** Fixed a major progression bug where purchased upgrades were cleared when starting a new run or switching companies. All four Skill/Wallet upgrades now persist in `localStorage` and carry forward across companies, Fired/Resigned endings, page reloads, and app restarts:
  - **Work Speed** (`survive_corp_bd_work_speed_v2`)
  - **Task Queue** (`survive_corp_bd_queue_level_v2`)
  - **Auto Health Regen** (`survive_corp_bd_regen_level_v2`)
  - **Promotion Luck** (`survive_corp_bd_luck_level_v2`)
- **Explicit Reset Only:** Removed upgrade resets from `startGame()` so upgrades remain intact unless the player explicitly confirms **Reset Progress** (`resetProgression()`), which clears both React state and all four `localStorage` keys.
- **UI & Tutorial Copy Clarity:**
  - Added `"Carries forward across companies"` subtitle under **Wallet Upgrades** in the Skill modal (`src/App.tsx`).
  - Updated the **Reset Progress** confirmation prompt to explicitly include upgrades.
  - Updated **Tutorial Step 6** (`src/components/TutorialModal.tsx`) to explain that upgrades carry forward across companies unless progress is reset.

---

### 2. Security Audit Remediation (`F-01` through `F-06`)
- **F-01 — Release Signing, R8 Minification & Debug Stripping:**
  - Configured PKCS12 RSA-4096 release signing (`CN=BD Corp Studio`, APK Signature Scheme `v2` & `v3` enabled, `v1` disabled) via `android/keystore.properties` (gitignored alongside `*.p12`/`*.jks`/`*.keystore`).
  - Enabled `debuggable false`, `minifyEnabled true`, and `shrinkResources true` in `android/app/build.gradle` with ProGuard rules preserving Capacitor/MainActivity/`@JavascriptInterface` classes.
  - Stripped `DebugProbesKt.bin` and Kotlin tooling metadata via `packaging.resources.excludes`, and ensured `android:debuggable` is absent from `AndroidManifest.xml`.
- **F-02 — WebView Mixed Content & Cleartext Hardening:**
  - Disabled WebView mixed content (`allowMixedContent: false`) and remote WebView debugging (`webContentsDebuggingEnabled: false`) in `capacitor.config.ts`.
  - Added `android/app/src/main/res/xml/network_security_config.xml` (`cleartextTrafficPermitted="false"` with system trust anchors) and referenced it from `AndroidManifest.xml`.
  - Hardened `MainActivity.java` to enforce `WebSettings.MIXED_CONTENT_NEVER_ALLOW` and disable `setAllowFileAccessFromFileURLs` / `setAllowUniversalAccessFromFileURLs`.
- **F-03 — Complete Auth/Account Removal (Offline-First):**
  - Removed the optional SQLite account/auth subsystem (`src/engine/accountApi.ts`, `server/accountPlugin.ts`, `server/progressValidator.ts`, `AUTH_TOKEN_KEY`, `/api/auth/*`, `/api/progress`, and account modal/UI hooks) so all progression stays strictly local on-device.
- **F-04 — Android Backup Hardening:**
  - Set `android:allowBackup="false"` in `AndroidManifest.xml`.
  - Added explicit `android/app/src/main/res/xml/backup_rules.xml` (`<full-backup-content>`) and `android/app/src/main/res/xml/data_extraction_rules.xml` (`<cloud-backup disableIfNoEncryptionCapabilities="true">` and `<device-transfer>`) excluding `root`, `file`, `database`, `sharedpref`, and `external` (including WebView `localStorage`).
- **F-05 — Origin Restriction, Self-Hosted Fonts & Strict CSP:**
  - Locked Cordova/Capacitor access origins to `https://localhost` (`capacitor.config.ts` `cordova.accessOrigins` and `res/xml/config.xml` `<access origin="https://localhost" />`), eliminating `<access origin="*" />`.
  - Installed `@fontsource/fredoka` and `@fontsource/nunito`, bundling 26 self-hosted `.woff2` font files directly into the app and removing all external `fonts.googleapis.com` / `fonts.gstatic.com` links.
  - Added a strict `<meta http-equiv="Content-Security-Policy">` policy (`default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests`).
- **F-06 — Explicit Cleartext Disable & Broad FileProvider Removal:**
  - Added explicit `android:usesCleartextTraffic="false"` to `<application>` in `AndroidManifest.xml` (covering Android 8.0–8.1 / API 26–27).
  - Removed the unused `androidx.core.content.FileProvider` declaration and deleted `android/app/src/main/res/xml/file_paths.xml`.

---

### 3. Release Packaging & Audit Archive
- **Release Archiving:** Moved `Beta 2.0` artifacts (`SurviveTheCorporateCulture-Beta-2.0.apk`, `CHANGELOG-v1-to-Beta-2.0.md`) untouched into `archive/Beta-2.0/` with layout policy documented in `archive/README.md`.
- **Version 3.5.0 Artifacts:** Replaced the `3.0.0` APK in the project root with the newly signed and verified `SurviveTheCorporateCulture-3.5.0.apk` and `SurviveTheCorporateCulture.apk`.
