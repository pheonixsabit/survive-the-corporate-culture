# Security Fix Handover — *Survive the Corporate Culture* (v4.0.0)

## 1. Release Overview

| Field | Value |
| --- | --- |
| **Application** | Survive the Corporate Culture (Bangladesh Edition) |
| **Package / Application ID** | `com.bdcorp.survive` |
| **Current Live Release** | `4.0.0` (`versionCode 6`) |
| **Hardening Timeline** | `Beta 2.0` (`F-01`..`F-03`) → `3.0.0` (`F-04`..`F-06`) → `3.5.0` (persistent upgrades) → `3.5.1` (`I-01`, `I-02`) → `4.0.0` (current live release) |
| **Handover Date** | `2026-12-20` |
| **Platform Stack** | React 18 / TypeScript / Vite 5 / Capacitor 9.2 / Android Gradle Plugin 9.4.1 (`minSdkVersion 26`) |
| **Overall Security Status** | All **8 findings** (`F-01`..`F-06`, `I-01`, `I-02`) remediated and preserved in the signed `4.0.0` release APK. App runs 100% offline with **zero declared Android permissions**. |
| **Secrets Notice** | Keystore passwords are intentionally **omitted** from this document. See Section 5 for secure keystore handling instructions. |

---

## 2. Executive Remediation Matrix

| ID | Severity | Introduced Fix | Original Finding | Remediation Summary | Key Files | Verification Status |
| --- | --- | --- | --- | --- | --- | --- |
| **F-01** | High | `Beta 2.0` / `3.0.0` | Debuggable APK build & debug keystore signing (`CN=Android Debug`, `DebugProbesKt.bin`) | Generated dedicated RSA-4096 PKCS12 release keystore; configured fail-fast v2/v3 release signing, `debuggable false`, R8 minification, resource shrinking, ProGuard rules, and `DebugProbesKt.bin` exclusion. | `android/app/build.gradle`, `android/app/proguard-rules.pro`, `android/app/src/main/AndroidManifest.xml`, `android/release-keystore.p12`, `android/keystore.properties`, `.gitignore` | **PASS** — `apksigner` `Verifies` (v1=false, v2=true, v3=true, `CN=BD Corp Studio`), `android:debuggable` absent, 0 `DebugProbesKt.bin`, R8 `compilation-mode: release`. |
| **F-02** | Medium | `Beta 2.0` / `3.0.0` | WebView mixed content enabled (`MIXED_CONTENT_ALWAYS_ALLOW`) | Disabled `allowMixedContent` and `webContentsDebuggingEnabled` in Capacitor config; added `network_security_config.xml` denying cleartext; enforced `MIXED_CONTENT_NEVER_ALLOW` and disabled file/universal URL access in `MainActivity.java`. | `capacitor.config.ts`, `android/app/src/main/res/xml/network_security_config.xml`, `android/app/src/main/java/com/bdcorp/survive/MainActivity.java` | **PASS** — `allowMixedContent: false` & `webContentsDebuggingEnabled: false`; `network_security_config` sets `cleartextTrafficPermitted="false"`. |
| **F-03** | Medium | `Beta 2.0` / `3.0.0` | Broken Capacitor auth/sync origin (`https://localhost/api/...`), `localStorage` bearer token, 4-char password minimum, client-authoritative `PUT /api/progress` | Completely removed the optional account/auth system (UI, engine sync hooks, client API wrapper, server plugin/validator, and Vite middleware) per owner decision; preserved local on-device progression. | Deleted `src/engine/accountApi.ts`, `server/accountPlugin.ts`, `server/progressValidator.ts`, `server/`; updated `vite.config.ts`, `src/engine/useGameEngine.ts`, `src/App.tsx` | **PASS** — 0 occurrences in `src/` and release JS bundles of `/api/auth/`, `/api/progress`, `survive_corp_bd_auth_token_v1`, `At least 4 characters`, `Bearer `, `accountApi`, `registerAccount`, `loginAccount`. |
| **F-04** | Low | `3.0.0` | Android backup enabled without exclusion rules | Disabled backups (`android:allowBackup="false"`) and added explicit `backup_rules.xml` (`<full-backup-content>`) and `data_extraction_rules.xml` (`<cloud-backup>` & `<device-transfer>`) excluding all domains. | `android/app/src/main/res/xml/backup_rules.xml`, `android/app/src/main/res/xml/data_extraction_rules.xml`, `android/app/src/main/AndroidManifest.xml` | **PASS** — `allowBackup=false`, both exclusion XMLs referenced and compiled with `root`, `file`, `database`, `sharedpref`, `external` exclusions. |
| **F-05** | Low | `3.0.0` | Wildcard origin access (`<access origin="*" />`), unpinned external Google Fonts, missing CSP | Restricted Capacitor `cordova.accessOrigins` to `['https://localhost']`; self-hosted `@fontsource/fredoka` and `@fontsource/nunito`; removed external Google Fonts `<link>` tags; added strict `<meta http-equiv="Content-Security-Policy">`. | `capacitor.config.ts`, `package.json`, `src/main.tsx`, `index.html`, `android/app/src/main/res/xml/config.xml` | **PASS** — 26 local `.woff2` files bundled in APK; 0 `fonts.googleapis.com` / `fonts.gstatic.com` references; 0 `<access origin="*" />` in APK XMLs; strict CSP present in `index.html`. |
| **F-06** | Informational | `3.0.0` | Broad `FileProvider` template (`external-path="."`, `cache-path="."`) & implicit API 26–27 cleartext default | Removed unused `androidx.core.content.FileProvider` `<provider>` declaration from `AndroidManifest.xml`; deleted `res/xml/file_paths.xml`; set explicit `android:usesCleartextTraffic="false"`. | `android/app/src/main/AndroidManifest.xml`, deleted `android/app/src/main/res/xml/file_paths.xml` | **PASS** — `usesCleartextTraffic=false`, 0 `FileProvider` entries, and 0 `file_paths`/`external-path`/`cache-path` entries in APK. |
| **I-01** | Informational | `3.5.1` | Unused `android.permission.INTERNET` declared in manifest | Removed `<uses-permission android:name="android.permission.INTERNET" />` from `AndroidManifest.xml` so the fully offline app declares zero Android permissions. | `android/app/src/main/AndroidManifest.xml` | **PASS** — `aapt2 dump permissions` confirms zero `INTERNET` permission in `3.5.1` and `4.0.0`. |
| **I-02** | Informational | `3.5.1` | Stale tutorial copy mentioning `"Optional Accounts"` and SQLite sync | Updated `TutorialModal.tsx` Step 7 from `"Navigation Dock & Optional Accounts"` / SQLite sync copy to `"Navigation Dock & Local Save"` offline on-device copy. | `src/components/TutorialModal.tsx` | **PASS** — zero `SQLite`, `Optional Accounts`, or `Sign Up` strings in shipped JS bundle. |

---

## 3. Detailed Remediation & Verification Evidence

### F-01 (High) — Release APK Build, R8 Hardening & Keystore Signing
- **Keystore generated:** `android/release-keystore.p12` (PKCS12, RSA-4096, alias `bdcorp-release`, 10,000-day validity, DN `CN=BD Corp Studio, OU=Mobile Games, O=BD Corp, L=Dhaka, ST=Dhaka, C=BD`).
- **Signing config & `.gitignore`:** Credentials stored locally in `android/keystore.properties`. Added `android/keystore.properties`, `*.jks`, `*.p12`, and `*.keystore` to `.gitignore`.
- **Gradle hardening (`android/app/build.gradle`):**
  - Loads `android/keystore.properties` with environment variable fallbacks (`RELEASE_STORE_FILE`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_ALIAS`, `RELEASE_KEY_PASSWORD`).
  - `signingConfigs.release` sets `enableV1Signing = false`, `enableV2Signing = true`, `enableV3Signing = true`, and throws a `GradleException` if release signing config is missing (no debug fallback).
  - `buildTypes.release` enforces `debuggable false`, `minifyEnabled true`, `shrinkResources true`, `signingConfig signingConfigs.release`.
  - `packaging.resources.excludes` strips `DebugProbesKt.bin`, `**/DebugProbesKt.bin`, `META-INF/com.android.tools/**`, `kotlin-tooling-metadata.json`, and `META-INF/*.version`.
- **R8/ProGuard (`android/app/proguard-rules.pro`):** Preserves `com.getcapacitor.**`, `com.bdcorp.survive.MainActivity`, `Plugin` subclasses, and `@JavascriptInterface` methods; strips `kotlinx.coroutines.debug.**`.
- **Manifest (`android/app/src/main/AndroidManifest.xml`):** No `android:debuggable` attribute; `android:allowBackup="false"`, `android:networkSecurityConfig="@xml/network_security_config"`.

### F-02 (Medium) — WebView Mixed Content & Cleartext Traffic Disabled
- **`capacitor.config.ts`:** `android.allowMixedContent: false` and `android.webContentsDebuggingEnabled: false`.
- **`android/app/src/main/res/xml/network_security_config.xml`:** `<base-config cleartextTrafficPermitted="false">` trusting system certificates only.
- **`android/app/src/main/java/com/bdcorp/survive/MainActivity.java`:** `hardenWebViewSettings()` runs after `super.onCreate(savedInstanceState)` to defensively enforce `WebSettings.MIXED_CONTENT_NEVER_ALLOW` and disable `setAllowFileAccessFromFileURLs(false)` and `setAllowUniversalAccessFromFileURLs(false)` while keeping `EdgeToEdge.enable(this)`.

### F-03 (Medium) — Complete Removal of Auth / Account System
- Per product owner decision, the app does not require cloud accounts, so the optional auth/sync system was **removed completely** instead of shipping a client/server auth stack. All career, Almanac/Office Diary, wallet, and upgrade progression persists strictly on-device in `localStorage`.
- **Deleted files/folders:** `src/engine/accountApi.ts`, `server/accountPlugin.ts`, `server/progressValidator.ts`, and empty `server/`.
- **Updated files:**
  - `vite.config.ts`: removed `accountApiPlugin` import and plugin registration.
  - `src/engine/useGameEngine.ts`: removed `AccountSyncStatus`, `AUTH_TOKEN_KEY` (`survive_corp_bd_auth_token_v1`), `loadAuthToken`/`saveAuthToken`, all `/api/*` sync effects/callbacks, and remote reset logic.
  - `src/App.tsx`: removed `isCloudSyncAvailable`/`FormEvent`, account/auth state/handlers, Account buttons, and the Account modal JSX.

### F-04 (Low) — Explicit Android Backup & Data Extraction Exclusions
- **`android/app/src/main/res/xml/backup_rules.xml`:** `<full-backup-content>` excluding `root`, `file`, `database`, `sharedpref`, and `external` (API 26–30).
- **`android/app/src/main/res/xml/data_extraction_rules.xml`:** `<cloud-backup disableIfNoEncryptionCapabilities="true">` and `<device-transfer>`, each excluding `root`, `file`, `database`, `sharedpref`, and `external` (API 31+).
- **`android/app/src/main/AndroidManifest.xml`:** `android:allowBackup="false"`, `android:fullBackupContent="@xml/backup_rules"`, and `android:dataExtractionRules="@xml/data_extraction_rules"`.

### F-05 (Low) — Restricted Origin Access, Self-Hosted Fonts & Strict CSP
- **`capacitor.config.ts`:** `cordova: { accessOrigins: ['https://localhost'] }` so `npx cap sync android` emits `<access origin="https://localhost" />` in `android/app/src/main/res/xml/config.xml` rather than `<access origin="*" />`.
- **Self-hosted fonts:** `@fontsource/fredoka` and `@fontsource/nunito` (`^5.3.1`), imported in `src/main.tsx` before `./index.css` (`26` local `.woff2` files bundled into `assets/public/assets/`).
- **`index.html`:** Removed all external Google Fonts `<link>` tags and added:
  ```html
  <meta
    http-equiv="Content-Security-Policy"
    content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests"
  />
  ```

### F-06 (Informational) — Unused `FileProvider` Removal & Explicit Cleartext Flag
- **`android/app/src/main/AndroidManifest.xml`:** Explicit `android:usesCleartextTraffic="false"` on `<application>` (securing API 26–27) and removed the unused `androidx.core.content.FileProvider` `<provider>` block.
- **Deleted:** `android/app/src/main/res/xml/file_paths.xml`.

### I-01 (Informational, `v3.5.1`+) — Removed Unused `INTERNET` Permission
- Removed `<uses-permission android:name="android.permission.INTERNET" />` from `android/app/src/main/AndroidManifest.xml`.
- Current `AndroidManifest.xml` declares **zero** `<uses-permission>` elements, matching the 100% offline architecture.

### I-02 (Informational, `v3.5.1`+) — Removed Stale Account/SQLite Tutorial Copy
- Updated Step 7 of `src/components/TutorialModal.tsx` from `"Navigation Dock & Optional Accounts"` / SQLite sync copy to `"Navigation Dock & Local Save"` offline on-device copy.

---

## 4. Release Artifacts, Verified Checksums & Audit Archive

### Current Live Release (Project Root)
| File | Size (bytes) | SHA-256 | Version Metadata |
| --- | --- | --- | --- |
| `SurviveTheCorporateCulture-4.0.0.apk` | `2,786,364` | `B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76` | `com.bdcorp.survive`, `versionCode=6`, `versionName="4.0.0"` |
| `SurviveTheCorporateCulture.apk` | `2,786,364` | `B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76` | Identical copy of `4.0.0` release APK |

### Local Audit Archive (`archive/`)
| File | Size (bytes) | SHA-256 | Notes |
| --- | --- | --- | --- |
| `archive/3.5.1/SurviveTheCorporateCulture-3.5.1.apk` | `2,762,384` | `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D` | Archived v3.5.1 (`F-01`..`F-06`, `I-01`, `I-02`) |
| `archive/Beta-2.0/SurviveTheCorporateCulture-Beta-2.0.apk` | `2,061,480` | `77D16DAA6781668F09E97FA84A197CD32023BBFBAC6B94539EA2FC88686F6CFD` | Archived Beta 2.0 (`F-01`..`F-03` fixed) |
| `archive/Beta-2.0/CHANGELOG-v1-to-Beta-2.0.md` | `6,158` | — | Release notes from v1.0 to Beta 2.0 |
| `archive/README.md` | `1,339` | — | Local & Google Drive archive retention policy |

### External Audit Drop & Google Drive References
- **Local audit drop (`G:\Audit\Project 1\`):** `SurviveTheCorporateCulture-4.0.0.apk`, `SECURITY-AUDIT-REPORT.md`, `SECURITY-AUDIT-REPORT-3.5.0.md`.
- **Google Drive main folder (`Survive the Corporate Culture`):** ID `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` (holds current APK, icon, and release changelogs).
- **Google Drive private archive (`Survive the Corporate Culture - Older Versions`):** ID `1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB` (kept strictly private at My Drive root, never shared, never trashed).

### Current Version Source Locations (`4.0.0`)
- `package.json`: `"version": "4.0.0"`
- `index.html`: `<title>Survive the Corporate Culture (v4.0.0) - Bangladesh Edition</title>`
- `src/App.tsx`: `v4.0.0`
- `android/app/build.gradle`: `versionCode 6`, `versionName "4.0.0"`

---

## 5. Keystore & Signing Operations Handover

- **Keystore Path:** `android/release-keystore.p12` (PKCS12, RSA-4096)
- **Key Alias:** `bdcorp-release`
- **Certificate DN:** `CN=BD Corp Studio, OU=Mobile Games, O=BD Corp, L=Dhaka, ST=Dhaka, C=BD`
- **Validity:** 10,000 days from generation
- **Local Config File:** `android/keystore.properties` (excluded from Git via `.gitignore`) containing:
  - `storeFile=../release-keystore.p12`
  - `storePassword=<stored locally — NOT in this document>`
  - `keyAlias=bdcorp-release`
  - `keyPassword=<stored locally — NOT in this document>`
- **CI / Environment Variable Fallbacks:** `RELEASE_STORE_FILE`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_ALIAS`, `RELEASE_KEY_PASSWORD`.
- **Operational Guidance:**
  - Back up `android/release-keystore.p12` and its passwords in an encrypted offline vault / password manager. Losing the release keystore prevents signing compatible in-place Android upgrades for `com.bdcorp.survive`.
  - Never commit `android/release-keystore.p12`, `android/keystore.properties`, or raw passwords to source control, issue trackers, or chat logs.

---

## 6. Reproducible Release Build & Verification Runbook (PowerShell 5.1)

```powershell
# 1. Type-check, build web bundle, and sync Capacitor Android project
Set-Location 'i:\game c2'
npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { throw 'tsc failed' }
npm.cmd run build; if ($LASTEXITCODE -ne 0) { throw 'vite build failed' }
npx.cmd cap sync android; if ($LASTEXITCODE -ne 0) { throw 'cap sync failed' }

# 2. Build signed, R8-minified release APK
$env:JAVA_HOME = 'C:\Users\SMB\AppData\Local\Programs\temurin-21\jdk-21.0.13.1+2'
Set-Location 'i:\game c2\android'
.\gradlew.bat clean assembleRelease; if ($LASTEXITCODE -ne 0) { throw 'Gradle release build failed' }

# 3. Copy to root (archive the previous versioned APK into archive\<version>\ first)
$apk = 'i:\game c2\android\app\build\outputs\apk\release\app-release.apk'
Copy-Item $apk 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk' -Force
Copy-Item $apk 'i:\game c2\SurviveTheCorporateCulture.apk' -Force

# 4. Verify signature, permissions, manifest, and badging
$buildTools = 'C:\Users\SMB\AppData\Local\Android\Sdk\build-tools\37.0.0'
& "$buildTools\apksigner.bat" verify --verbose --print-certs 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk'
& "$buildTools\aapt2.exe" dump badging 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk' | Select-String 'package:'
& "$buildTools\aapt2.exe" dump permissions 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk'
& "$buildTools\aapt2.exe" dump xmltree 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk' --file AndroidManifest.xml | Select-String 'debuggable|allowBackup|usesCleartextTraffic|fullBackupContent|dataExtractionRules|networkSecurityConfig|FileProvider'

# 5. Confirm SHA-256 checksum
Get-FileHash 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk','i:\game c2\SurviveTheCorporateCulture.apk' -Algorithm SHA256
```

---

## 7. Versioning, Archiving & Project Logs Policy

- **Project Root (`i:\game c2\`):** Always holds only the latest major release (`SurviveTheCorporateCulture-<version>.apk` and `SurviveTheCorporateCulture.apk`).
- **Local Audit Archive (`i:\game c2\archive\<version>\`):** Move superseded versioned APKs and release notes here untouched (see `archive/README.md`).
- **Google Drive Older Versions (`1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB`):** Keep strictly private; move superseded Drive APKs into `<version>/` subfolders rather than trashing them.
- **Append-Only Engineering Logs:**
  - `thinking.md`: Intent and planned approach logged before starting tasks (`## [YYYY-MM-DD HH:MM:SS +06:00]`).
  - `changelog.md`: Executed changes, builds, and verification evidence appended after completing tasks.
  - Never overwrite or edit prior entries in either file.
