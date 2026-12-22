# Version 4.0.0 Handover — *Survive the Corporate Culture* (Bangladesh Edition)

## 1. Release Overview

| Field | Value |
| --- | --- |
| **Application** | Survive the Corporate Culture (Bangladesh Edition) |
| **Package / Application ID** | `com.bdcorp.survive` |
| **Current Release Version** | `4.0.0` (`versionCode 6`) |
| **Previous Release Version** | `3.5.1` (`versionCode 5`) |
| **Handover Date** | `2026-12-20` |
| **Platform Stack** | React 18 / TypeScript 5.6 / Vite 5.4 / Capacitor 9.2 / Android Gradle (`minSdkVersion 26`, `targetSdkVersion 37`, Temurin JDK 21) |
| **Release Status** | Built, R8-minified, `v2`/`v3` signed, verified with `aapt2` + `apksigner`, archived locally (`archive/3.5.1/`), synced to `G:\Audit\Project 1\`, and uploaded to Google Drive (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`). |
| **Security Posture** | All `F-01`–`F-06` and `I-01`–`I-02` controls preserved (offline-first, zero `INTERNET` permission, strict CSP, self-hosted fonts, `allowBackup=false`, `usesCleartextTraffic=false`, `https://localhost` origin, `v2`/`v3` signing). See `hand over/security fix hand over.md` for full remediation evidence. |
| **Secrets Notice** | Keystore passwords and signing secrets are intentionally **omitted** from this document. |

---

## 2. Executive Summary of v4.0.0 Changes (`v3.5.1` → `v4.0.0`)

| Area | Change Summary | Key Files | Verification Status |
| --- | --- | --- | --- |
| **Wallet Carry-Forward & Shift Pacing** | Persisted `walletBdt` (`survive_corp_bd_wallet_v2`) across resignations, firings, and companies; fixed exact-zero false bankruptcy (`ending_5`) and rapid double-tap upgrade overdraft races; sped shift clock to `30` min / `1000ms`. | `src/engine/useGameEngine.ts`, `src/App.tsx`, `src/components/EndingModal.tsx`, `src/components/HudBar.tsx`, `src/components/TutorialModal.tsx` | **PASS** — `tsc --noEmit` & `vite build` exit `0`. |
| **Task Row Rewards & Random Difficulty** | Fixed money payouts by assigning row (`৳500` bottom / `৳1,000` middle / `৳2,000` top, removing `2^n` scaling) while rolling difficulty independently (`Light` 10 / `Medium` 25 / `Heavy` 50). | `src/engine/useGameEngine.ts`, `src/components/TutorialModal.tsx` | **PASS** — `0` leftover `getDeskTaskSpec` / `2^n` refs; build exit `0`. |
| **Promotion Cash Bonus** | Raised promotion cash bonus to `50%` of new rank monthly salary and added a `Promotion Bonus` badge to the promotion cutscene modal. | `src/types/game.ts`, `src/engine/useGameEngine.ts`, `src/App.tsx`, `src/components/TutorialModal.tsx` | **PASS** — `salaryBdt * 0.5` & `promotionBonusBdt` verified; build exit `0`. |
| **Unified Resistance Log (All 33 Endings)** | Replaced old avoid curve with persistent Resistance Log across all 33 endings (`0%` 1st time, `+10%`/hit up to `99%` max by 11th time), surfaced in Office Diary, Ending modal, notices, and Tutorial. | `src/types/game.ts`, `src/engine/useGameEngine.ts`, `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx` | **PASS** — Wired across all ending paths; `0` leftover `getEventAvoidChance` refs. |
| **UI Cleanup (`LIFO` Hidden & Office Diary Rename)** | Removed all visible `LIFO` / `Last In, First Out` wording while keeping newest-task-first queue behavior; renamed all user-facing `"Almanac"` and leftover `"Ledger #"` strings to **Office Diary** / **Diary**. | `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx`, `src/data/endings.ts`, `src/engine/useGameEngine.ts` | **PASS** — `ZERO_LIFO_MATCHES`, `LEDGER_HASH=0`, `DIARY_MATCHES=15`, `0` visible `"Almanac"` UI strings. |
| **32 Random Day 1 Intro Events** | Replaced fixed company intros with 32 unique randomized Day 1 Q&A events (`d1_intro_01`–`d1_intro_32`) paired non-repeatingly across companies. | `src/data/introEvents.ts` (new), `src/engine/useGameEngine.ts` | **PASS** — `TOTAL_IDS=32`, `UNIQUE_IDS=32`, `0` ending triggers in intros. |
| **8 Secret Merit Companies & Ethical Dilemma Interviews** | Assigned 8 random merit/no-telbaji companies (`FACTUAL_COMPANIES_KEY`, Merit tags hidden) using 12 factual questions (`fiq_1`–`fiq_12`) plus 10 ethical dilemma questions (`eiq_1`–`eiq_10`, `25%` chance across all companies) with Fisher-Yates choice shuffling and zero spoiler prefixes. | `src/data/factualInterviews.ts` (new), `src/data/ethicalInterviews.ts` (new), `src/engine/useGameEngine.ts`, `src/App.tsx`, `src/components/TutorialModal.tsx` | **PASS** — `FIQ_COUNT=12`, `EIQ_COUNT=10`, `ZERO_MERIT_UI_TAGS`, `SPOILER_COUNT=0`. |
| **2 New BGM Tracks & Upgraded SFX** | Composed `Tong Cha Groove` (64 steps) and `5 PM Deadline Rush` (64 steps) alongside `Office Hustle` (32 steps); added HUD/Title BGM switcher, auto-rotation, lowpass mixer + ducking; upgraded Promotion/Fired SFX and added Resign, Promotion Roll/Denied, Serious Ending, and Thanos Snap SFX. | `src/engine/sound.ts`, `src/engine/useGameEngine.ts`, `src/components/HudBar.tsx`, `src/App.tsx` | **PASS** — `TRACK_DEF_COUNT=3`, exact `32`/`64`/`64` step arrays; build exit `0`. |
| **Office Diary 33 Endings (3 Hidden Easter Eggs)** | Expanded endings from 30 to 33 (`+66%` max passive promo bonus) with 3 Easter Eggs: `#31 Harassment by Manager` (serious, `RESIGNED`), `#32 Fired for Being Sick` (serious, `FIRED`), and `#33 Thanos Snapped: Position Dusted` (cosmic, `FIRED`, plus secret 6-tap Position badge trigger). | `src/types/game.ts`, `src/data/endings.ts`, `src/data/easterEggEvents.ts` (new), `src/engine/sound.ts`, `src/engine/useGameEngine.ts`, `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/components/HudBar.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx` | **PASS** — `ENDINGS_COUNT=33`, `EASTER_EGGS=3`, `SERIOUS=2`, `COSMIC=1`, `STALE_30=0`. |

---

## 3. Detailed Feature & Technical Architecture Breakdown

### 3.1 Economy, Wallet Carry-Forward & Shift Pacing
- **Wallet Persistence (`src/engine/useGameEngine.ts`):**
  - Stored under `WALLET_KEY = 'survive_corp_bd_wallet_v2'` with `loadWalletBdt()` / `saveWalletBdt()` and a React sync effect on `stats.walletBdt`.
  - `startGame()` carries `statsRef.current.walletBdt` forward across resignations, firings, and new companies. Only `resetProgression()` removes `WALLET_KEY` and restores `INITIAL_STATS` (`৳8,000`).
- **False Bankruptcy & Double-Tap Guards:**
  - `resolveStatZeroWithResistance(candidateStats, checkWallet)` only triggers `ending_5` (bankruptcy) when `checkWallet === true` (an actual negative wallet expense) and `walletBdt <= 0`, preventing zero-cost dialogue/tasks at `৳0` from falsely firing `ending_5`.
  - Synchronous refs (`statsRef`, `regenLevelRef`, `luckLevelRef`, `workSpeedLevelRef`, `queueLevelRef`) guard all four skill upgrade handlers against rapid double-tap negative-balance races.
- **Shift Clock:**
  - `SHIFT_MINUTES_PER_TICK = 30`, `SHIFT_TICK_MS = 1000` (30 in-game minutes per real second, starting at `9:00 AM`).
  - Late task completions trigger leaving-time twists without rewinding `6:00 PM` back to `5:45 PM`.

### 3.2 Task Row Rewards, Random Difficulty & Hidden Queue Terminology
- **Fixed Row Payouts (`getDeskMoneyReward` & `getDeskXp`):**
  - Bottom row (`intern`, `contract`, `fulltime`, `am`): `5 XP`, fixed `৳500`.
  - Middle row (`manager`, `agm`, `dgm`, `gm`): `10 XP`, fixed `৳1,000`.
  - Top row (`vp`, `dmd`, `md`): `20 XP`, fixed `৳2,000`.
- **Independent Random Difficulty (`TASK_DIFFICULTIES` / `pickRandomTaskDifficulty`):**
  - Every collected desk task randomly rolls `Light Task` (`10 pts`), `Medium Task` (`25 pts`), or `Heavy Task` (`50 pts`) regardless of which senior desk assigned it.
- **UI Terminology:**
  - New tasks continue prepending to the front of `taskQueue`, but all user-facing `LIFO` / `Last In, First Out` wording was replaced with plain labels (`Paused Tasks`, `New priority task`, `Newest task runs first`).

### 3.3 Promotion Cash Bonus
- On promotion win in `startPromotionSequence()`, players receive `bonus = Math.round(promotedRank.salaryBdt * 0.5)` added to `walletBdt` and persisted immediately via `saveWalletBdt`.
- `PromotionSequenceState.promotionBonusBdt` renders a `Promotion Bonus: +৳...` badge directly inside the "You Are Promoted!" cutscene modal in `src/App.tsx`.

### 3.4 Unified Resistance Log (All 33 Endings)
- Formula (`getEndingResistanceChance(priorCount)` in `src/engine/useGameEngine.ts`):
  - `priorCount <= 0` (1st hit): `0%`
  - `priorCount >= 1`: `Math.min(99, Math.floor(priorCount) * 10)` (`10%`, `20%`, …, `90%`, capping at `99%` on 10+ prior hits / 11th attempt).
- Persisted under `ENDING_COUNTS_STORAGE_KEY = 'survive_corp_bd_ending_counts_v2'` with synchronous `endingTriggerCountsRef`.
- Every ending trigger path — dialogue choices, stat-zero checks, end-of-day wallet checks, part-time moonlighting bust (`ending_30`), promotion firing (`ending_27`/`ending_28`), task bomb (`ending_29`), interview rejection (`ending_26`), and all three Easter Egg endings (`ending_31`–`ending_33`) — rolls `rollEndingResistance(endingId)`.

### 3.5 Onboarding & Level 0 Interviews
- **Day 1 Onboarding (`src/data/introEvents.ts`):**
  - `DAY1_INTRO_EVENT_POOL` contains 32 unique templates (`d1_intro_01`–`d1_intro_32`).
  - `buildRandomCompanyIntroScenario(company, excludeIds)` pairs 2 distinct events per company onboarding, tracking recently seen IDs in `recentIntroEventIdsRef` (resetting after 28 seen) so players don't see repeats across consecutive companies.
- **8 Hidden Merit / No-Telbaji Companies (`src/data/factualInterviews.ts`):**
  - `FACTUAL_COMPANY_COUNT = 8` company IDs are chosen randomly and persisted in `survive_corp_bd_factual_companies_v1` (re-rolled on `resetProgression()`).
  - Merit tags are intentionally **never shown** in the UI; interviews draw from `FACTUAL_INTERVIEW_QUESTION_POOL` (`fiq_1`–`fiq_12`, 1 factual `pass_*` choice + 2 telbaji/flattery `fail_*` choices).
- **Random Ethical Dilemma Questions (`src/data/ethicalInterviews.ts`):**
  - `ETHICAL_DILEMMA_CHANCE = 0.25` in `pickRandomInterviewQuestion()` rolls across **all** companies (regular and merit) from `ETHICAL_DILEMMA_INTERVIEW_POOL` (`eiq_1`–`eiq_10`, 1 principled `pass_*` with `xpReward: 20` + 2 trap `fail_*` choices with `xpReward: 0`).
  - All interview choices undergo Fisher-Yates shuffling before display, use standard interviewer roles (`HR Manager`, `Department Head`, `Senior Team Lead`), and contain zero spoiler prefixes.

### 3.6 Soundtrack & Sound Effects (`src/engine/sound.ts`)
- **Web Audio Architecture:**
  - Lowpass-filtered BGM bus (`bgmFilter` at `2800Hz`, `Q=0.7` → `bgmGain` → `destination`), dedicated `sfxGain`, lazy `0.25s` white-noise buffer for percussion/stamps/swishes, click-free attack/exponential decay envelopes, and `duckBgm()` during major SFX.
- **3 Composed BGM Tracks (`BGM_TRACKS`):**
  1. `office_hustle` — **Office Hustle** (32 steps, `0.25s`/step, classic C-major chiptune lead + bass).
  2. `tong_cha_groove` — **Tong Cha Groove** (64 steps, `0.22s`/step, F-major/D-minor warm Dhaka tea-stall bossa with triangle lead, sine comping harmony, bass, and soft percussion).
  3. `deadline_rush` — **5 PM Deadline Rush** (64 steps, `0.19s`/step, A-minor/Dorian synth crunch with sawtooth lead, triangle arpeggio harmony, driving bass, and percussion).
- **Controls & Rotation:**
  - HUD switcher (`1`–`3` badge in `HudBar.tsx`) and Title screen `♪ BGM X/3` button (`App.tsx`) call `cycleBgmTrack()` (persisting pinned preference under `survive_corp_bd_bgm_track_v1` and playing a short preview arpeggio when BGM isn't running).
  - Unpinned tracks auto-rotate by company number (`(companyNumber - 1) % BGM_TRACKS.length`) on hire.
- **SFX Dispatch:**
  - `playPromotionRoll()` (flashing buildup), `playPromotion()` (3-voice fanfare + bonus shimmer with BGM ducking), `playPromotionDenied()` (2-note muted sigh), `playFired()` (stamp thud + noise slap + minor-2nd buzzer + descending 2-voice sad-trombone), `playResign()` (paper/badge rip + door thud + sigh + Cmaj7 chord), `playSeriousEnding()` (somber minor progression for `#31`/`#32`), and `playThanosSnap()` (snap crack + downward cosmic dust dissolve for `#33`).
  - `dismissPromotionSequence()` passes `{ skipSfx: true }` to `triggerEnding()` so firing from failed promotion does not double-play `playFired()`.

### 3.7 Office Diary Rename & 33 Endings (3 Hidden Easter Eggs)
- **Office Diary UI Naming:**
  - All rendered `"Almanac"` and tutorial `"Ledger #"` strings were renamed to **Office Diary** / **Diary** (`AlmanacModal.tsx`, `EndingModal.tsx`, `App.tsx`, `TutorialModal.tsx`, `endings.ts`). Internal identifiers (`AlmanacModal`, `isAlmanacOpen`, `onOpenAlmanac`, `almanacBonus`) were intentionally preserved to keep storage/imports stable.
  - Permanent passive bonus scales at `+2%` per unlocked entry (`33` total = `+66%` max).
- **3 New Easter Egg Endings (`src/data/endings.ts`, `src/data/easterEggEvents.ts`):**
  - **`ending_31` (`#31 Harassment by Manager`):** `RESIGNED`, `isEasterEgg: true`, `tone: 'serious'`. Triggered rarely during late-shift 5 PM twists (`sc_ee_harassment`). Uses sober slate UI (`Real-World Note`) and `playSeriousEnding()`.
  - **`ending_32` (`#32 Fired for Being Sick`):** `FIRED`, `isEasterEgg: true`, `tone: 'serious'`. Triggered via low-health task/twist encounters (`sc_ee_sick_fired`, `sanity <= 30–35`) or a 20% low-health stat-zero roll when unlocked=false in `resolveStatZeroWithResistance()`. Uses sober slate UI (`Real-World Note`) and `playSeriousEnding()`.
  - **`ending_33` (`#33 Thanos Snapped: Position Dusted`):** `FIRED`, `isEasterEgg: true`, `tone: 'cosmic'`. Triggered either via a secret **6 rapid taps** on the HUD **Position** pill (`inspectPositionEasterEgg`, hints at taps 4 & 5, 3.5s inactivity reset) or via `sc_ee_thanos_snap` during 5 PM twists (boosted at `sanity === 50`). Uses violet cosmic UI (`Cosmic Survival Note`) and `playThanosSnap()`.

---

## 4. Codebase Map & Local Persistence Keys

### `src/` Inventory (22 files)
- **Entry & Root UI:** `src/main.tsx`, `src/index.css`, `src/App.tsx`, `src/types/game.ts`
- **Components:** `src/components/AlmanacModal.tsx` (Office Diary), `src/components/DialogueBox.tsx`, `src/components/EndingModal.tsx`, `src/components/HudBar.tsx`, `src/components/IntroSlideshow.tsx`, `src/components/PixelStage.tsx`, `src/components/TutorialModal.tsx`
- **Engine:** `src/engine/useGameEngine.ts`, `src/engine/sound.ts`
- **Data:** `src/data/companies.ts`, `src/data/easterEggEvents.ts`, `src/data/endings.ts`, `src/data/ethicalInterviews.ts`, `src/data/factualInterviews.ts`, `src/data/introEvents.ts`, `src/data/ranks.ts`, `src/data/scenarios.ts`, `src/data/tasks.ts`

### Active `localStorage` Keys (14 keys)
| Key | Owner | Purpose | Cleared on `resetProgression()`? |
| --- | --- | --- | --- |
| `survive_corp_bd_unlocked_endings_v2` | `useGameEngine.ts` | Unlocked Office Diary ending IDs (`ending_1`..`ending_33`) | Yes |
| `survive_corp_bd_ending_counts_v2` | `useGameEngine.ts` | Per-ending hit counts for Resistance Log (`0%` → `99%`) | Yes |
| `survive_corp_bd_company_v2` | `useGameEngine.ts` | Ordinal company counter | Yes |
| `survive_corp_bd_last_fired_rank_v2` | `useGameEngine.ts` | Re-hire rank offset (`Math.max(0, lastFired - 3)`) | Yes |
| `survive_corp_bd_company_history_v2` | `useGameEngine.ts` | Per-company visit/failure history | Yes |
| `survive_corp_bd_wallet_v2` | `useGameEngine.ts` | Persistent Wallet BDT across companies/resignations/firings | Yes |
| `survive_corp_bd_work_speed_v2` | `useGameEngine.ts` | Work Speed upgrade level (`1`–`10 pts/sec`) | Yes |
| `survive_corp_bd_queue_level_v2` | `useGameEngine.ts` | Task Queue upgrade level (`5`–`15 slots`) | Yes |
| `survive_corp_bd_regen_level_v2` | `useGameEngine.ts` | Auto Health Regen upgrade level | Yes |
| `survive_corp_bd_luck_level_v2` | `useGameEngine.ts` | Promotion Luck upgrade level (`+5%`/lv) | Yes |
| `survive_corp_bd_factual_companies_v1` | `useGameEngine.ts` | 8 randomly assigned secret no-telbaji merit company IDs | Yes (re-rolled) |
| `survive_corp_bd_tutorial_enabled_v1` | `useGameEngine.ts` | Tutorial auto-show toggle preference | No (user preference) |
| `survive_corp_bd_tutorial_seen_v1` | `useGameEngine.ts` | Tracks whether tutorial auto-opened once | Yes |
| `survive_corp_bd_bgm_track_v1` | `sound.ts` | User-pinned BGM track index (`0`–`2`) | Yes (`resetTrackPreference()`) |

*(Legacy `_v1` keys `survive_corp_bd_unlocked_endings_v1` and `survive_corp_bd_company_number_v1` are purged automatically on startup/reset.)*

---

## 5. Release Artifacts, Checksums, Local Archive & Audit Folder

### Current Release Artifacts (Project Root `i:\game c2\`)
| File | Size (bytes) | SHA-256 | Metadata |
| --- | --- | --- | --- |
| `SurviveTheCorporateCulture-4.0.0.apk` | `2,786,364` | `B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76` | `com.bdcorp.survive`, `versionCode=6`, `versionName="4.0.0"` |
| `SurviveTheCorporateCulture.apk` | `2,786,364` | `B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76` | Identical copy of `4.0.0` signed release APK |
| `CHANGELOG-3.5.1-to-4.0.0.md` | `4,448` | — | Release notes from `v3.5.1` to `v4.0.0` (including verified APK metadata) |

### Local Archive (`i:\game c2\archive\`)
| File | Size (bytes) | SHA-256 | Notes |
| --- | --- | --- | --- |
| `archive/3.5.1/SurviveTheCorporateCulture-3.5.1.apk` | `2,762,384` | `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D` | Superseded `v3.5.1` (`versionCode 5`) APK preserved untouched |
| `archive/Beta-2.0/SurviveTheCorporateCulture-Beta-2.0.apk` | `2,061,480` | `77D16DAA6781668F09E97FA84A197CD32023BBFBAC6B94539EA2FC88686F6CFD` | Hardened `Beta 2.0` APK preserved for audit |
| `archive/Beta-2.0/CHANGELOG-v1-to-Beta-2.0.md` | `6,158` | — | Historical release notes |
| `archive/README.md` | `1,339` | — | Local & Drive archive retention policy |

### External Security Audit Folder (`G:\Audit\Project 1\`)
| File | Size (bytes) | Notes |
| --- | --- | --- |
| `SurviveTheCorporateCulture-4.0.0.apk` | `2,786,364` | Verified SHA-256 parity (`B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76`); superseded `3.5.1` APK removed per user request |
| `SECURITY-AUDIT-REPORT.md` | `18,067` | Preserved untouched |
| `SECURITY-AUDIT-REPORT-3.5.0.md` | `9,071` | Preserved untouched |

### Version `4.0.0` Source Markers (4 Locations to Bump on Future Releases)
1. `package.json`: `"version": "4.0.0"`
2. `index.html`: `<title>Survive the Corporate Culture (v4.0.0) - Bangladesh Edition</title>`
3. `src/App.tsx`: `Bangladesh Edition • v4.0.0 • {totalRanks} Ranks`
4. `android/app/build.gradle`: `versionCode 6`, `versionName "4.0.0"`

---

## 6. Google Drive Distribution & Archive State

- **Connected Account:** `sabit.jhs@gmail.com` (via Antigravity `gdrive` plugin)
- **Main Public Folder (`Survive the Corporate Culture`, ID: `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`):**
  - URL: https://drive.google.com/drive/folders/1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS
  - `SurviveTheCorporateCulture-4.0.0.apk` (`2,786,364` bytes, ID: `1Rpf1WRQArKxAKkBAJIAW1OhQX4BLkR8i`) — https://drive.google.com/file/d/1Rpf1WRQArKxAKkBAJIAW1OhQX4BLkR8i/view?usp=drivesdk
  - `CHANGELOG-3.5.1-to-4.0.0.md` (`4,448` bytes, ID: `1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe`) — https://docs.google.com/document/d/1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe/edit?usp=drivesdk&ouid=110184233264190111101&rtpof=true&sd=true
  - `CHANGELOG-Beta-2.0-to-3.5.0.md` (`5,413` bytes, ID: `1Fix2DN2wv7U0UuaqD-13aElZsUxTk-2Y`)
  - `CHANGELOG-v1-to-3.5.0.md` (`8,683` bytes, ID: `1oELg-cJ7NVmxpyCl26-2R5emH_hobhwD`)
  - `play-store-icon-512.png` (`400,228` bytes, ID: `1RFn9Wc2THfm-6eRnXsX8oCL_KsFL-BAZ`)
- **Private Archive Folder (`Survive the Corporate Culture - Older Versions`, ID: `1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB`):**
  - Strictly private (never shared publicly; never trash superseded APKs).
  - `3.5.1/` subfolder (ID: `1_fBqnTp0wjf0N6ibsz8aPvRPcNGDZjet`) holds `SurviveTheCorporateCulture-3.5.1.apk` (ID: `1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP`).
  - `Beta-2.0/` subfolder (ID: `197fDvWEQQU41UOsvUb-0wXd70lmvRdWu`) holds `SurviveTheCorporateCulture-Beta-2.0.apk` (ID: `1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`) and `CHANGELOG-v1-to-Beta-2.0.md` (ID: `1Cwkv5TiqoMx0YSQtAN5ecC5x3S8BiOd-`).

---

## 7. Security & Release Signing Baseline (Verified on `v4.0.0`)

- **Signing Keystore:** `android/release-keystore.p12` (PKCS12, RSA-4096, alias `bdcorp-release`, DN `CN=BD Corp Studio, OU=Mobile Games, O=BD Corp, L=Dhaka, ST=Dhaka, C=BD`). Configured via gitignored `android/keystore.properties` (or env vars `RELEASE_STORE_FILE`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_ALIAS`, `RELEASE_KEY_PASSWORD`).
- **`aapt2` & `apksigner` Observed Results (`SurviveTheCorporateCulture-4.0.0.apk`):**
  - `aapt2 dump badging`: `package: name='com.bdcorp.survive' versionCode='6' versionName='4.0.0'`, `targetSdkVersion:'37'`.
  - `aapt2 dump permissions`: Only `com.bdcorp.survive.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` — **zero** `android.permission.INTERNET` permission.
  - `apksigner verify --verbose --print-certs`: `Verifies`, `v1: false`, `v2: true`, `v3: true`.
- **Backup & Keystore Caution:** Keep an encrypted offline backup of `android/release-keystore.p12` and its credentials. Never commit `*.p12`, `*.jks`, `*.keystore`, or `android/keystore.properties`.

---

## 8. Reproducible Release Build, Verification & Drive Runbook (PowerShell 5.1)

```powershell
# 1. Type-check, build production web bundle, and sync Capacitor Android
Set-Location 'i:\game c2'
npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { throw 'tsc failed' }
npm.cmd run build; if ($LASTEXITCODE -ne 0) { throw 'vite build failed' }
npx.cmd cap sync android; if ($LASTEXITCODE -ne 0) { throw 'cap sync failed' }

# 2. Assemble signed R8-minified release APK (Temurin 21 JDK)
$env:JAVA_HOME = 'C:\Users\SMB\AppData\Local\Programs\temurin-21\jdk-21.0.13.1+2'
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
Push-Location 'i:\game c2\android'
.\gradlew.bat clean assembleRelease
$gradleExit = $LASTEXITCODE
Pop-Location
if ($gradleExit -ne 0) { throw 'Gradle release build failed' }

# 3. Verify badging, zero INTERNET permission, and v2/v3 release signing
$bt = 'C:\Users\SMB\AppData\Local\Android\Sdk\build-tools\37.0.0'
$apk = 'i:\game c2\android\app\build\outputs\apk\release\app-release.apk'
& "$bt\aapt2.exe" dump badging $apk | Select-String '^package:|^targetSdkVersion:'
& "$bt\aapt2.exe" dump permissions $apk
& "$bt\apksigner.bat" verify --verbose --print-certs $apk

# 4. Archive previous root APK, stage new version, and compute SHA-256
# (Replace <PREV> and <NEXT> with actual version numbers)
# New-Item -ItemType Directory -Force -Path 'i:\game c2\archive\<PREV>' | Out-Null
# Move-Item 'i:\game c2\SurviveTheCorporateCulture-<PREV>.apk' 'i:\game c2\archive\<PREV>\'
# Copy-Item -Force $apk 'i:\game c2\SurviveTheCorporateCulture-<NEXT>.apk'
# Copy-Item -Force $apk 'i:\game c2\SurviveTheCorporateCulture.apk'
Get-FileHash 'i:\game c2\SurviveTheCorporateCulture-4.0.0.apk','i:\game c2\SurviveTheCorporateCulture.apk' -Algorithm SHA256

# 5. Google Drive upload & non-destructive archival (bare gdrive CLI)
# gdrive mutate upload "i:\game c2\SurviveTheCorporateCulture-<NEXT>.apk" --parent 1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS --mime-type "application/vnd.android.package-archive"
# gdrive mutate upload "i:\game c2\CHANGELOG-<PREV>-to-<NEXT>.md" --parent 1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS
# gdrive mutate mkdir "<PREV>" --parent 1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB
# gdrive mutate mv <OLD_APK_DRIVE_ID> <NEW_SUBFOLDER_ID>
# gdrive readonly ls 1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS
```

---

## 9. Operational Rules & Engineering Logs

- **Append-Only Project Logs:**
  - `thinking.md`: Log intent and plan before starting any task (`## [YYYY-MM-DD HH:MM:SS +06:00]`).
  - `changelog.md`: Append executed changes, builds, and verification results after completing each task.
  - Never overwrite or edit historical entries in either log.
- **Release & Archive Discipline:**
  - Keep only the latest release APKs (`SurviveTheCorporateCulture-<version>.apk` and `SurviveTheCorporateCulture.apk`) at project root and in the main Drive folder (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`).
  - Move superseded APKs untouched into `archive/<version>/` locally and into private `Survive the Corporate Culture - Older Versions/<version>/` on Drive (never Trash).
- **Local Dev Server:**
  - `npm.cmd run dev` serves Vite over HTTPS on port `5555` (`vite.config.ts`, using local certs in `certs/` if present or `@vitejs/plugin-basic-ssl`).
