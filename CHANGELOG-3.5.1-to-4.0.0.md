# Changelog: v3.5.1 → v4.0.0

**App:** Survive the Corporate Culture (Bangladesh Edition)  
**Package:** `com.bdcorp.survive`  
**Version:** `4.0.0` (`versionCode 6`)  
**Previous Version:** `3.5.1` (`versionCode 5`)  
**Signed Release APK:** `SurviveTheCorporateCulture-4.0.0.apk` / `SurviveTheCorporateCulture.apk` (`2,786,364` bytes / `2.66 MB`)  
**APK SHA-256:** `B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76`  

---

## Gameplay, Economy & Pacing
- **Wallet BDT Persistence & Carry-Forward:** Saved Wallet BDT cleanly to device storage so earned cash and skill upgrades carry forward across resignations, firings, and new companies until you explicitly tap **Reset Progress**. Fixed edge cases where a zero-cost choice at `৳0` could falsely trigger bankruptcy (`ending_5`) and guarded skill purchases against double-tap overdrafts.
- **Faster Shift Pacing:** Increased the live workday shift clock speed from 15 minutes per 1.5s tick to **30 minutes per 1s tick**.
- **Fixed Desk-Row Pay & Random Task Difficulty:** Task cash rewards now depend cleanly on which row assigns the job (**Bottom Row:** `৳500`, **Middle Row:** `৳1,000`, **Top Row:** `৳2,000`), while work difficulty is rolled independently at random (**Light** `10 pts`, **Medium** `25 pts`, or **Heavy** `50 pts`).
- **Promotion Cash Bonus:** Every successful promotion now awards an instant **50% of your new monthly salary** as a bonus (highlighted with a `Promotion Bonus` badge in the promotion modal).
- **Hidden Internal Task Mechanics:** Removed visible `LIFO` / stack wording from the UI while keeping task prioritization intact.

## Unified Resistance Log (All 33 Endings)
- Every Fired/Resigned reason across all **33** endings now builds permanent resistance on repeat hits: **0%** on the 1st time, scaling **+10%** per hit up to **99% max** by the 11th encounter.
- Live resistance stats appear on Ending cards and inside your **Office Diary**.

## Interviews & Day 1 Onboarding
- **32 Randomized Day 1 Intro Events:** Expanded Day 1 company intros into 32 varied, non-repeating Dhaka corporate Q&A onboarding moments (`introEvents.ts`).
- **8 Secret Merit (No-Telbaji) Companies:** Randomly assigns 8 companies each progression cycle where flattery fails and panels require factual corporate/math answers (`factualInterviews.ts`), with Merit tags kept hidden from the player.
- **Random Ethical Dilemma Questions:** Added 10 harder ethical dilemma interview scenarios (`ethicalInterviews.ts`, 25% roll chance across any company) with shuffled choices and no spoiler labels.

## Soundtrack & Sound Effects
- **2 Newly Composed BGM Tracks (3 Total):** Kept *Office Hustle* and added *Tong Cha Groove* (warm F-major/D-minor tea-stall bossa) and *5 PM Deadline Rush* (energetic A-minor synth sprint), with HUD & Title BGM switcher buttons, per-company auto-rotation, lowpass mixing, and SFX ducking.
- **Upgraded & New SFX:** Upgraded the multi-voice **Promotion** fanfare and **Fired** stamp + sad-trombone cadence, and added dedicated cues for **Promotion Roll**, **Promotion Denied**, **Resign** (walkout + Cmaj7 chord), **Serious Endings**, and **Thanos Snap**.

## Office Diary (33 Endings + 3 Easter Eggs)
- **Renamed "Almanac" → "Office Diary" (`Diary`):** Updated UI, buttons, tutorial copy, and registry labels to a familiar everyday term across Bangladesh (with `+2%` permanent promotion chance per unlocked entry, up to `+66%` total).
- **Expanded from 30 to 33 Endings with 3 Hidden Easter Eggs:**
  - **#31 Harassment by Manager** (`RESIGNED`, serious tone & somber audio cue)
  - **#32 Fired for Being Sick** (`FIRED`, serious tone & somber audio cue)
  - **#33 Thanos Snapped: Position Dusted** (`FIRED`, cosmic Gauntlet snap & hidden 6-tap Position badge Easter Egg)

---

## Build & Security Verification
- **Application Metadata:** Verified `com.bdcorp.survive`, `versionCode='6'`, and `versionName='4.0.0'` via `aapt2`.
- **Release Signing:** Verified via `apksigner` using APK Signature Scheme `v2` & `v3` (`CN=BD Corp Studio` release keystore, R8 release minify enabled).
- **Offline Privacy Hardening Preserved:** Confirmed zero `INTERNET` permission in `aapt2 dump permissions`, strict CSP, self-hosted fonts, disabled cleartext/backups, and local-only `https://localhost` origin.
- **Release Archival:** Previous `3.5.1` APK archived cleanly in `archive/3.5.1/` and in Google Drive under `Older Versions/3.5.1/`.
