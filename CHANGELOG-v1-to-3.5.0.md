# Survive the Corporate Culture (Bangladesh Edition)
## Release Notes: Version 1.0 → 3.5.0

---

## Version 3.5.0 (Major Bug Fix + Security Hardening)

**Release Label:** `3.5.0` (`package.json`: `3.5.0`, Android `versionCode 4`, `versionName "3.5.0"`, `com.bdcorp.survive`)
**Signed Release APK:** `SurviveTheCorporateCulture-3.5.0.apk` / `SurviveTheCorporateCulture.apk` — `2,762,412` bytes (`2.63 MB`), SHA-256 `BBA1F25FBC8D4B41FA27E800EBFF702E35CD040902B0A8EAD77A6D4F931F35CE`

### 1. Major Bug Fix: Persistent Skill / Wallet Upgrades
- **Cross-Company & Cross-Restart Persistence:** Fixed a major progression bug where purchased **Work Speed**, **Task Queue**, **Auto Health Regen**, and **Promotion Luck** upgrades were reset on new runs. All 4 upgrades now persist in `localStorage` (`survive_corp_bd_work_speed_v2`, `survive_corp_bd_queue_level_v2`, `survive_corp_bd_regen_level_v2`, `survive_corp_bd_luck_level_v2`) and carry forward across companies, Fired/Resigned endings, and app restarts.
- **Explicit Reset Only:** Upgrades are now cleared only when the player explicitly confirms **Reset Progress**.
- **UI & Tutorial Clarity:** Updated the Skill modal **Wallet Upgrades** header (`"Carries forward across companies"`), the **Reset Progress** confirmation prompt, and Tutorial Step 6 copy.

### 2. Security Remediation Preserved (F-01 through F-06)
- **F-01 (Release Signing & Minification):** Signed release APK (`v2`/`v3` signatures, `v1` disabled, RSA 4096 `CN=BD Corp Studio`), R8 minification & resource shrinking enabled, `android:debuggable` absent, and `DebugProbesKt.bin` stripped.
- **F-02 (WebView & Network Hardening):** `allowMixedContent: false`, `webContentsDebuggingEnabled: false`, and `network_security_config.xml` (`cleartextTrafficPermitted=false`, system trust anchors).
- **F-03 (Offline-First Storage):** Full removal of optional SQLite auth/account endpoints (`/api/auth/*`, `/api/progress`) in favor of offline-first local storage.
- **F-04 (Backup Hardening):** Disabled Android cloud/device backups (`android:allowBackup="false"`) with explicit `backup_rules.xml` and `data_extraction_rules.xml`.
- **F-05 (Self-Hosted Fonts, Strict CSP & Origin Lock):** Bundled 26 self-hosted Fredoka/Nunito `.woff2` font files with zero external Google Fonts links, strict `<meta http-equiv="Content-Security-Policy">` tag, and `<access origin="https://localhost" />` (no `*` wildcard).
- **F-06 (Transport & FileProvider Removal):** `android:usesCleartextTraffic="false"` and complete removal of unused `FileProvider` / `file_paths.xml`.

---

## Release Notes: Version 1.0 → Beta 2.0

**Release Label:** `Beta 2.0` (`package.json`: `2.0.0-beta.0`, Android `versionCode 2`, `versionName "Beta 2.0"`)

---

### 1. Visuals, UI & Branding Overhaul
- **Cozy Modern Cartoon Office Redesign:** Replaced the strict pixel-art interface with a high-DPI vector cartoon office stage (`Fredoka` + `Nunito` typography, rounded cards, smooth shadows, and mobile-friendly bottom sheets).
- **Visible Chairs & Seated Humans:** Rebuilt the 5-layer office stage so every desk renders a cushioned swivel chair behind an unobstructed, animated seated character with blinking eyes, distinct hair/glasses, side-mounted laptops, and typing hands on the keyboard.
- **Custom App Icon & Branding:** Designed a custom Dhaka cartoon office worker app icon exported across `512×512` Google Play Store (`play-store-icon-512.png`), web favicons (`64×64`, `192×192`, `512×512`), and Android `mdpi`–`xxxhdpi` adaptive/launcher icons (`#FFF7EC` background).
- **8-Second Front-Loading Theme Slideshow:** Added an animated 4-slide (`8s`) illustrated intro describing the Dhaka corporate grind before the Title screen, complete with live progress bar, `Skip →`, and `Replay Intro`.
- **No-Clue Polish:** Removed promotion strike-count spoilers from the `NOT PROMOTED` cutscene while keeping the underlying 3-strike → 4th-fail Fired rule active.

---

### 2. 30 Parody Companies & Story-Driven Daily Office Flow
- **30 Unmistakable Bangladesh Parody Companies (6 Sectors × 5):** Expanded from 6 to 30 parody offices across **Government**, **Bank**, **NBFI**, **Software**, **Vendor**, and **Conglomerate** (zero real company names).
- **Heaven & Hell Working Cultures:** Added 1 **Heaven Culture** company (`Chayapoth Software Ltd.` — supportive team, `+1` extra Health regen/tick, forgiving `10s / 9s` task timers) and 1 **Hell Culture** company (`KironMala MegaGroup` — toxic nightmare, `5s / 4s` task timers, `-10` Health drain on late tasks), each with distinct UI badges.
- **Daily Story Loop:**
  - **New Day Morning Arrival (`new_day`):** Added a Dhaka morning commute & weather arrival card (`Clock In 9:00 AM`) in front of every shift, with `Day X` prominently placed at the front of the HUD.
  - **Day 1 Department Onboarding:** Each company opens with a unique 2-step department introduction upon passing the interview.
  - **Live Shift Clock & 5:45 PM Leaving-Time Twists:** Added a `9:00 AM–6:00 PM` shift clock and surprise `5:45 PM` leaving-time reaction MCQs before advancing to the next day.
- **Random Companies & Repeat Tracking:** Careers start at `1st Co.` with a random company, increment to `2nd Co.`, `3rd Co.`, etc. on interview failure or firing, track per-company visits & failures, and show `"Again in this company!"` badges when a company repeats.

---

### 3. Work Structure, LIFO Task Queue & Salary Economy
- **Three Task Tiers & `2×` Money Scaling:**
  - **Light Task** (Bottom Row): `10 pts`, `5 XP`, `৳500` base pay
  - **Medium Task** (Middle Row): `25 pts`, `10 XP`, `৳1,000` base pay
  - **Heavy Task** (Top Row): `50 pts`, `20 XP`, `৳2,000` base pay
  - Task payouts double (`2×`) across tiers and per task completed in a shift.
- **Strict No-Back-Position Rule:** Only desks strictly above your current rank can assign tasks.
- **Upgradable Work Speed (`1 → 10 pts/sec`):** Replaced manual tapping with automatic point progress starting at `1 pt/sec`, upgradable up to `10 pts/sec` using earned Wallet BDT in **Skill**.
- **LIFO Task Queue (`5 → 15` Slots):** Newly collected senior tasks preempt onto the top of the **LIFO (Last In, First Out)** stack (`maxQueueSize` starts at `5` and can be upgraded to `15` slots in **Skill**), pausing prior tasks with saved progress preserved until resumed.
- **Early vs. Late Submission:** Submitting before `5:00 PM` grants `+4 Boss Favor`; submitting at/after `5:00 PM` drains `-6` Sanity (`-10` in Hell Culture).
- **Doubling 18-Rank Salaries & Daily Pay:** Set Intern base salary to `৳10,000/month`, doubled every rank across all 18 positions (`৳10,000` → `৳1,310,720,000` for Chairman), and distributed `Math.round(salaryBdt / 30)` directly per day.
- **Rebalanced Part-Time Jobs:** Side hustles drain `-24` Health for modest cash (`৳800–৳1,400`) with escalating company-policy bust odds.

---

### 4. Randomized Interviews, Promotions & 30-Entry Almanac
- **10-Question Random Level 0 Interview:** Replaced the fixed interview with a randomized 10-question panel pool.
- **0% Base Promotion Chance & Almanac Bonus:** Fresh runs start strictly at `0%` base promotion chance (gaining `+5%` per Luck upgrade, `+2%` per unlocked Almanac entry, and above-baseline Politics/Boss Favor bonuses; accidental alcohol feature removed).
- **Expanded 30-Ending Almanac:** Expanded from 20 to **30** Fired/Resigned endings with `facedCharacter` tags, fixed unrealistic single-picnic firing (`sc_friday_picnic`), and added dedicated ledger entries for **Interview Not Passed (#26)**, **Three Strikes & Out (#27)**, **Fired from Intern Position (#28)**, **Neglect of Duty Task Bomb (#29)**, and **Caught in Part-Time Job (#30)**.
- **Diminishing Repeat-Event Odds:** Repeating firing/resignation traps become progressively easier to dodge (`50%` → `60%` → `75%` → `85%` → `93%` → `99.99%` avoid at 5+ prior triggers).

---

### 5. Tutorial, Optional Accounts, Reset & Android APK
- **7-Step Interactive Tutorial Stage:** Walks players through *"Survive the Bangladeshi industry"* with inline SVG guides, an interactive yellow `!` Try-Tap demo, bomb-timer pausing while reading, a **Turn Off** toggle, and anytime access from Title, HUD (`?`), and Skill.
- **Optional SQLite Accounts & Reset Progress:** Added optional Sign Up / Log In backed by `node:sqlite` (`data/game.db`) for cross-browser progression sync while preserving Guest play, plus a `localStorage` `v2` progression reset and **Reset Progress** button.
- **Android APK Build:** Packaged as a portrait-locked Capacitor Android app (`SurviveTheCorporateCulture-Beta-2.0.apk`, `com.bdcorp.survive`).
