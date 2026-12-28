## [2026-12-12 17:53:10 +06:00]
**Intent:** Initialize append-only project logging in `thinking.md` and `changelog.md` at the workspace root and record the completed milestone summary for "Survive the Corporate Culture".
**Planned Approach:**
1. Follow `project-logging` rules to create/append timestamped entries in `i:\game c2\thinking.md` and `i:\game c2\changelog.md`.
2. Summarize the completed Vite+React+TS game state, mechanics, UI, audio, and server setup in `i:\game c2\changelog.md`.
3. Report completion to `@coordinator` on the swarm board and wait for further task/completion updates.

## [2026-12-12 17:54:21 +06:00]
**Intent:** Expand the Fired/Resigned Almanac from 20 to 25 endings (`ending_21` through `ending_25`) with matching Banglish+English senior-politics scenarios and full build/reachability verification.
**Planned Approach:**
1. `@engine`: Expand `EndingId` in `src/types/game.ts` to include `ending_21`..`ending_25`.
2. `@content`: Add `ending_21`..`ending_25` in `src/data/endings.ts` and 5 corresponding scenarios (33 total) in `src/data/scenarios.ts`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify all 25 endings are defined and reachable with zero broken links.

## [2026-12-12 17:55:39 +06:00]
**Intent:** Remove the accidental alcohol feature and replace it with a `+2%` promotion chance bonus per unlocked Almanac entry (`unlockedEndings.length * 2`).
**Planned Approach:**
1. `@engine`: Remove `alcoholCount`, `alcoholBonus`, `alcoholCost`, and `drinkAlcohol` from `src/engine/useGameEngine.ts`, and wire `almanacBonus = unlockedEndings.length * 2` into `promotionChance`.
2. `@ui_periphery`: Remove the `Alcohol Intake` / `[DRINK]` card from the Skill modal in `src/App.tsx` and replace it with an **Almanac Bonus** row showing `Almanac Registry: {unlockedEndings.length}/{allEndings.length} (+{almanacBonus}% Promo)`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, confirm zero `alcohol` references remain in `src/`, and verify `almanacBonus` wiring.

## [2026-12-12 17:58:58 +06:00]
**Intent:** Replace the fixed Level 0 interview with a 10-question pool (`INTERVIEW_QUESTION_POOL`) where interview questions pop up randomly and are not fixed for any person.
**Planned Approach:**
1. `@content`: Export `INTERVIEW_QUESTION_POOL: DialogueNode[]` in `src/data/scenarios.ts` with 10 distinct Bangladesh corporate interview questions (`pass_` / `fail_` choice IDs, 3 No-Clue choices each) while keeping `INTERVIEW_SCENARIO` for compatibility.
2. `@engine`: Update `src/engine/useGameEngine.ts` so `phase === 'interview'` picks 2 non-repeating random questions from `INTERVIEW_QUESTION_POOL` per attempt, hiring on step 2 pass or resetting to step 1 with a fresh random question on fail.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify the 10-question pool and random selection wiring.

## [2026-12-12 18:05:46 +06:00]
**Intent:** Execute a full visual redesign away from strict pixel art to a modern "cozy cartoon office" aesthetic (smooth vector-style canvas art, rounded glassy UI, soft shadows, smooth animations) while preserving all game mechanics and the portrait mobile layout.
**Planned Approach:**
1. `@ui_periphery`: Swap Google Fonts in `index.html` to `Fredoka` + `Nunito`, define shared design tokens and modern card/button/modal styles in `src/index.css`, and restyle `src/App.tsx`, `src/components/DialogueBox.tsx`, `src/components/EndingModal.tsx`, and `src/components/AlmanacModal.tsx`.
2. `@pixel_art`: Redraw `src/components/PixelStage.tsx` at high-DPI with smooth cartoon vector shapes (chibi characters, Dhaka skyline window, wooden floor, rounded overhead alerts/bombs/Zzz) and redesign `src/components/HudBar.tsx` as a modern rounded card with inline SVG icons and glowing promotion badge.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify zero leftover `Press Start 2P`, `VT323`, `image-rendering: pixelated`, or `imageSmoothingEnabled = false` references.

## [2026-12-12 18:12:41 +06:00]
**Intent:** Fix `PixelStage.tsx` so every desk shows a clearly visible office swivel chair and an unobstructed seated cartoon human/humanoid whose face and torso are never blocked by the monitor or desk.
**Planned Approach:**
1. `@pixel_art`: Update `LOGICAL_WIDTH = 360`, `LOGICAL_HEIGHT = 480`, and row spacing (`204 / 310 / 416`), layer visible swivel chairs behind each character, seat full head/neck/shoulders/torso above the desk, move the angled laptop to the left corner (`d.x - 28`) with a center keyboard and animated typing hands, and anchor overhead alerts/`YOU` tags cleanly at `(d.x + 18, d.y - 46)` with updated `handleCanvasClick` hit-testing.
2. `@verifier`: Run `npx.cmd tsc --noEmit` and `npm.cmd run build`, and verify chair layering and non-overlapping monitor coordinates.

## [2026-12-12 18:15:42 +06:00]
**Intent:** Hide the promotion failure strike count from the UI while keeping the 3-strike -> 4th-fail Fired mechanic intact in the engine.
**Planned Approach:**
1. `@ui_periphery`: Remove any strike counter/warning text (`Strike X/3`, `failCount/3`, `consecutivePromotionFails`, `4th fail = FIRED`) from the `not_promoted` cutscene screen in `src/App.tsx` (and check `src/components/`), leaving `"NOT PROMOTED"`, a neutral message, and the Continue button.
2. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify no strike count is rendered in `src/App.tsx` or `src/components/*`.

## [2026-12-12 18:18:45 +06:00]
**Intent:** Expand the Fired/Resigned ledger from 25 to 30 entries (`ending_26` Interview Not Passed, `ending_27` Failed Promotion 3 Times Straight -> 4th Fail Fired, `ending_28` Fired from Intern Position, `ending_29` Neglect of Duty Bomb, `ending_30` Caught Moonlighting) and wire each trigger in `useGameEngine.ts`.
**Planned Approach:**
1. `@engine`: Expand `EndingId` to 30 and add optional `firedEndingId?: EndingId` to `PromotionSequenceState` in `src/types/game.ts`; wire `ending_26`..`ending_30` triggers in `src/engine/useGameEngine.ts`.
2. `@content`: Add `ending_26`..`ending_30` to `src/data/endings.ts` (30 total) and `sc_moonlighting_bust` scenario to `src/data/scenarios.ts`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify all 30 endings exist, scenarios have 0 broken links, and `ending_26`..`ending_30` are wired in `useGameEngine.ts`.

## [2026-12-12 18:21:06 +06:00]
**Intent:** Replace variable task XP with a fixed 3-row structure (bottom line = 5 XP, middle line = 10 XP, top line = 20 XP) and strictly forbid tasks from back/lower or equal positions (only desks with rank strictly higher than the player's current rank can assign jobs).
**Planned Approach:**
1. `@rules_logic`: Implement `getDeskXp(deskId)` (5 / 10 / 20 XP), verify `DESK_RANK_INDEX` against `src/data/ranks.ts`, enforce `DESK_RANK_INDEX[deskId] > rankIndex` on spawn/collect, clear lower/equal desk tasks on promotion, track `activeTaskDeskId` for fixed XP in `selectChoice`, and award fixed 5 XP in `doNormalTask`.
2. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `getDeskXp`, `DESK_RANK_INDEX`, and strict no-back-position task enforcement.

## [2026-12-12 18:23:44 +06:00]
**Intent:** Reset everyone's existing job progression via a `localStorage` schema version bump (`_v1` -> `_v2`) and add a user-facing `Reset Progress` button with confirmation.
**Planned Approach:**
1. `@engine`: Bump `localStorage` keys from `_v1` to `_v2` in `src/engine/useGameEngine.ts`, purge legacy `_v1` keys on startup, and implement/return `resetProgression()` to clear storage, stop BGM/timers, and reset all career/Almanac state to `'title'`.
2. `@ui_periphery`: Add a `Reset Progress` button with `window.confirm(...)` on both the Title screen and the Skill/Upgrades modal footer in `src/App.tsx`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `_v2` storage bump, `resetProgression()`, and `Reset Progress` button wiring.

## [2026-12-13 00:05:42 +06:00]
**Intent:** Fix the base promotion chance/luck starting at ~54% (due to initial Sanity/Politics/Boss Favor weighting and a 5% floor) so fresh games start strictly at 0% base promotion chance and grow via Luck upgrades, Almanac entries (`+2%` each), and above-baseline Politics/Boss Favor gains.
**Planned Approach:**
1. `@rules_logic`: Set `INITIAL_STATS.sanity = 100` in `src/engine/useGameEngine.ts`, compute `statBonus` strictly from above-baseline Politics & Boss Favor gains, clamp `promotionChance` to `0..98` (0% at baseline), and export `statBonus`.
2. `@ui_periphery`: Update the Skill modal promotion formula breakdown in `src/App.tsx` to show `Base: 0%`, `Promotion Luck (+{luckBonus}%)`, `Almanac (+{almanacBonus}%)`, and `Politics & Boss Favor Bonus (+{statBonus}%)`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `promotionChance === 0` at initial baseline.

## [2026-12-13 00:07:09 +06:00]
**Intent:** Implement diminishing trigger probability for repeated firing/resignation events: 50/50 initially (0 prior triggers), 60% avoid (40% trigger) after 1st trigger, scaling up to 99.99% avoid (0.01% trigger) at 5+ triggers, persisted in `localStorage` and cleared on `resetProgression`.
**Planned Approach:**
1. `@rules_logic`: Persist `endingTriggerCounts` under `survive_corp_bd_ending_counts_v2` (and clear on `resetProgression()`), add `getEventAvoidChance(priorCount)` (`0->50`, `1->60`, `2->75`, `3->85`, `4->93`, `5+->99.99`), increment count in `triggerEnding`, and roll `Math.random() * 100` in `selectChoice` so dodged traps award desk XP and advance normally with a close-call notice.
2. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `getEventAvoidChance`, `endingTriggerCounts` persistence/reset, and `selectChoice` roll logic.

## [2026-12-13 21:42:41 +06:00]
**Intent:** Add optional user account creation and login backed by a local SQLite database (`node:sqlite` in `i:\game c2\data\game.db` via Vite middleware on port 5555) so player progression persists across browsers and devices while keeping Guest play optional.
**Planned Approach:**
1. `@engine`: Create `server/accountPlugin.ts` (`node:sqlite` + `scryptSync` + 5 `/api/auth/*` and `/api/progress` endpoints on dev & preview servers), register it in `vite.config.ts`, add `data/` to `.gitignore`, create `src/engine/accountApi.ts`, and wire optional auto-sync & auth actions into `src/engine/useGameEngine.ts`.
2. `@ui_periphery`: Add optional Account chip/button on the Title screen and Skill modal plus the Account modal (Sign Up / Log In tabs for guests, sync status + Sync Now / Log Out when signed in) in `src/App.tsx`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `server/accountPlugin.ts`, `.gitignore`, and `src/App.tsx` Account modal.

## [2026-12-14 23:40:50 +06:00]
**Intent:** Build a full interactive Tutorial Stage for first-timers and returning players explaining navigation, 3-line XP, 4-state alerts, rank-gated Zzz, promotion cutscenes, 0% base luck/Almanac bonuses, and accounts, with a Turn Off toggle and anytime access from Title, HUD, and Skill modal (while pausing desk timers during the tutorial).
**Planned Approach:**
1. `@engine`: Add `tutorialEnabled` (`survive_corp_bd_tutorial_enabled_v1`), `hasSeenTutorial` (`survive_corp_bd_tutorial_seen_v1`), `isTutorialOpen`, `openTutorial()`, `closeTutorial()`, and `toggleTutorialEnabled()` in `src/engine/useGameEngine.ts`, auto-opening for first-timers on `startGame()` and pausing desk-task bomb escalation while `isTutorialOpen === true`.
2. `@pixel_art`: Add optional `onOpenTutorial?: () => void` and a `?` round SVG icon button in `src/components/HudBar.tsx`.
3. `@ui_periphery`: Create `src/components/TutorialModal.tsx` (7-step interactive guided tutorial with SVG mini-illustrations, interactive Try Tap alert demo, Turn Off Tutorial toggle, and Skip/Close) and wire it into `src/App.tsx` (Title screen, `HudBar`, and Skill modal).
4. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, verify desk-bomb timer pause, `localStorage` Turn Off persistence, and Title/HUD/Skill access.

## [2026-12-16 21:20:39 +06:00]
**Intent:** Transform the game into a cohesive story-driven daily office flow: unique company/department profiles per office, Day 1 onboarding intro, tap-to-complete tasks with Early (<5 PM) vs Late (>=5 PM) completion outcomes, 5:00/6:00 PM leaving-time surprise task/meeting reaction MCQs, character-facing Almanac tags, and fixing the unrealistic single-picnic firing scenario.
**Planned Approach:**
1. `@engine` + `@content`: Add `facedCharacter`, `CompanyProfile`, `DayPhase`, and `ActiveTapTask` to `src/types/game.ts`; create `src/data/companies.ts` (`COMPANIES` with 6 Bangladesh corporate offices + `introNodes`, `FIVE_PM_TWISTS` with 6 leaving-time scenarios); fix `sc_friday_picnic` & `ending_11` realistically and add `facedCharacter` to all 30 endings in `src/data/endings.ts`; wire `dayPhase`, `shiftMinutes`, `activeTapTask`, `tapWorkTask()`, Early/Late bonuses, and 5/6 PM twists in `src/engine/useGameEngine.ts`.
2. `@pixel_art` + `@ui_periphery`: Display company + department & live shift clock in `HudBar.tsx`, add desk tap-to-work pulse/hook in `PixelStage.tsx`, add `TAP TO WORK` card & Onboarding/5:45 PM banners in `App.tsx` / `DialogueBox.tsx`, and show `Faced: {ending.facedCharacter}` pills in `AlmanacModal.tsx`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `COMPANIES`, `FIVE_PM_TWISTS`, realistic picnic fix, `facedCharacter` on all 30 endings, and story-flow wiring.

## [2026-12-16 21:25:33 +06:00]
**Intent:** Add a `'new_day'` morning arrival phase in front of every day (Day 1 -> Onboarding, Day 2+ -> Workday) with Dhaka commute flavor and a `Clock In (9:00 AM)` button, plus place the `Day {day}` badge right in front on the top HUD.
**Planned Approach:**
1. `@engine`: Add `'new_day'` to `DayPhase` in `src/types/game.ts`; track `morningWeather`, `morningSummary`, `needsOnboarding`, pause desk-task & shift-clock timers during `'new_day'`, and add `beginNewDay()` in `src/engine/useGameEngine.ts`.
2. `@pixel_art`: Add `day?: number` prop and render `Day {day}` pill at the front of the company/shift row (plus `New Day` clock label) in `src/components/HudBar.tsx`.
3. `@ui_periphery`: Wire `day={day}`, `morningWeather`, and the `NEW DAY` morning arrival overlay (`Clock In (9:00 AM)` -> `beginNewDay()`) in `src/App.tsx`.
4. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `'new_day'` timer pause, `beginNewDay()` transitions, and front `Day {day}` HUD pill.

## [2026-12-16 21:26:29 +06:00]
**Intent:** Start at `1st Co.`, advance to `2nd Co.` on failed interview or firing, randomly pick a company from `COMPANIES` each time, show an `"Again in this company!"` note when a company repeats, and track per-company failure counts in `localStorage` and SQLite account sync.
**Planned Approach:**
1. `@engine`: Export `CompanyRecord` in `src/types/game.ts`, add `companyHistory` to `SavedProgress` in `src/engine/accountApi.ts`, and implement `pickRandomCompany()`, `companyHistory` (`visits` & `failures` persisted under `survive_corp_bd_company_history_v2`), `isRepeatCompany`, `currentCompanyPastFailures`, and `repeatCompanyNote` in `src/engine/useGameEngine.ts`.
2. `@ui_periphery`: Display `{companyNumber}st/nd/rd/th Co. • {currentCompany.name}` and the `repeatCompanyNote` (`"Again in this company!"` + past failures) on both the Level 0 Interview screen and the New Day morning arrival overlay in `src/App.tsx`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify random company selection, `companyNumber` advancement on interview fail -> `restartGame()`, `companyHistory` persistence/sync/reset, and UI rendering.

## [2026-12-17 01:21:02 +06:00]
**Intent:** Rename `"Meghna Group of Industries"` in `src/data/companies.ts` to a clear parody name (`"FreshRiver Group of Industries"`) that unmistakably hints at the real conglomerate without mentioning its actual name.
**Planned Approach:**
1. `@content`: Replace `co_meghna_group` / `"Meghna Group of Industries"` and its `intro_1` welcome text in `src/data/companies.ts` with `co_freshriver_group` / `"FreshRiver Group of Industries"` and ensure zero occurrences of `"Meghna"` remain in `src/`.
2. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify 0 case-insensitive matches for `meghna` in `src/`.

## [2026-12-17 01:21:13 +06:00]
**Intent:** Rename all remaining companies in `src/data/companies.ts` into witty, unmistakable parody names hinting at iconic Bangladesh corporations without mentioning any real company name.
**Planned Approach:**
1. `@content`: Convert the remaining 5 companies in `src/data/companies.ts` (keeping `FreshRiver Group of Industries` as #6) to `PinkBird PayTech Ltd.`, `TwinTulip Commercial Bank`, `YellowLoom Apparel & Exports`, `VroomRide & FoodTech Ltd.`, and `VillagePhone Network Ltd.` with matching IDs, locations, taglines, and `introNodes`, ensuring zero real company names appear.
2. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify all 6 parody companies have 0 matches for real company names.

## [2026-12-17 01:28:14 +06:00]
**Intent:** Replace manual tapping with an upgradable Work Speed system (default `1 pt/sec`, upgradable with money up to `10 pts/sec`) and three task tiers: `Light Task` (`10 pts`), `Medium Task` (`25 pts`), and `Heavy Task` (`50 pts`), with `2×` money scaling per tier and per task.
**Planned Approach:**
1. `@engine`: Export `TaskCategory` and update `ActiveTapTask` in `src/types/game.ts`, add `workSpeedLevel` to `SavedProgress` in `src/engine/accountApi.ts`, and implement `workSpeed` (`1..10 pts/s`), `buyWorkSpeedUpgrade()` (`2×` cost scaling), automatic `250ms` point progression, and `Light/Medium/Heavy` (`10/25/50 pts`, `500/1000/2000 BDT * 2^tasksSubmittedToday`) in `src/engine/useGameEngine.ts`.
2. `@pixel_art` + `@ui_periphery`: Change player desk badge from `TAP!` to `WORK` in `src/components/PixelStage.tsx`; update the Active Task card (`categoryLabel`, `pointsDone / pointsRequired pts`, `Speed`, `Pay`, `Upgrade Speed` / `MAX 10 pt/s`), add Work Speed upgrade card in the Skill modal in `src/App.tsx`, and update `src/components/TutorialModal.tsx`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify `1..10 pts/s` Work Speed, `10/25/50 pts` task tiers, and `2×` money/cost scaling.

## [2026-12-17 01:29:56 +06:00]
**Intent:** Expand `COMPANIES` to 30 Bangladesh parody companies (5 Government, 5 Bank, 5 NBFI, 5 Software, 5 Vendor, 5 Conglomerate/Telecom), with 1 Heaven working-culture company and 1 Hell working-culture company featuring distinct gameplay and UI indicators.
**Planned Approach:**
1. `@engine`: Export `CompanySector` and `CompanyCultureTier` and add `sector` / `cultureTier?` to `CompanyProfile` in `src/types/game.ts`; wire `'heaven'` (`+1` HP regen/tick, forgiving `10s/9s` alert timers) and `'hell'` (harsher `5s/4s` alert timers, `-10` Sanity on late tasks) in `src/engine/useGameEngine.ts`.
2. `@content`: Expand `COMPANIES` in `src/data/companies.ts` to 30 unique parody companies (5 per sector, 1 `'heaven'` in Software, 1 `'hell'` in Conglomerate, 0 real company names).
3. `@ui_periphery`: Render the `sector` badge and `HEAVEN CULTURE` / `HELL CULTURE` indicator badges on the Level 0 Interview screen and New Day arrival card in `src/App.tsx`.
4. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify 30 companies (5 per sector), 1 Heaven + 1 Hell, 0 real company names, and gameplay/UI wiring.

## [2026-12-17 01:30:51 +06:00]
**Intent:** Update salary progression so Intern base salary is `৳10,000`, each subsequent rank doubles salary (`10000 * 2^index`), and daily pay is distributed as `Math.round(salaryBdt / 30)` per day.
**Planned Approach:**
1. `@content`: Update `src/data/ranks.ts` so `RANKS[0].salaryBdt = 10000` and `RANKS[i].salaryBdt = 10000 * (2 ** i)` for `i = 1..17`.
2. `@rules_logic`: Compute `dailySalary = Math.round(currentRank.salaryBdt / 30)` in `src/engine/useGameEngine.ts`, replace `(salaryBdt - monthlyExpenseBdt) / 30` with `+dailySalary`, credit it when advancing to the next day with a `Daily salary: +৳...` notice, and export `dailySalary`.
3. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify doubling salary progression and `dailySalary` distribution.

## [2026-12-17 01:32:21 +06:00]
**Intent:** (1) Rebalance `doPartTimeJob()` to drain heavy health (`-24`) for modest pay (`৳800`–`৳1,400`) with escalating policy-bust odds triggering `ending_30` (Caught in Part-Time Job — Against Company Policy), (2) highlight `"Survive the Bangladeshi industry"` in `TutorialModal.tsx`, and (3) add an 8-second (`<=10s`) animated front-loading theme slideshow (`IntroSlideshow.tsx`) before the Title screen with a `Skip` button.
**Planned Approach:**
1. `@rules_logic`: Track `partTimeCount` in `src/engine/useGameEngine.ts`, deduct `-24` Sanity (`<=0` triggers `ending_2`), pay `৳800–৳1,400`, and roll `bustChance = Math.min(85, 12 + partTimeCount * 18)` to trigger `ending_30`.
2. `@content`: Polish `ending_30` in `src/data/endings.ts` to highlight Caught in Part-Time Job (Against Company Policy).
3. `@ui_periphery`: Create `src/components/IntroSlideshow.tsx` (`8000ms` 4-slide SVG intro with `Skip ->` and `onComplete`), wire `showIntro` + `Replay Intro` in `src/App.tsx`, and highlight `"Survive the Bangladeshi industry"` + part-time job policy risk in `src/components/TutorialModal.tsx`.
4. `@verifier`: Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and verify part-time rebalance, `ending_30`, `TutorialModal.tsx`, and `IntroSlideshow.tsx`.

## [2026-12-17 22:15:25 +06:00]
**Intent:** Package "Survive the Corporate Culture" into an installable Android APK using Capacitor + Android SDK + JDK 21, producing `i:\game c2\SurviveTheCorporateCulture.apk` ready to install on the user's phone for testing and showcasing.
**Planned Approach:**
1. `@android_pack`: Ensure JDK 21 and Android SDK (`platform-tools`, `platforms/android-35`, `build-tools/35.0.0`) are installed, add `@capacitor/core`, `@capacitor/android`, and `@capacitor/cli`, create `capacitor.config.ts` (`appId: 'com.bdcorp.survive'`), build `dist/`, add & sync `android/`, lock portrait orientation in `AndroidManifest.xml`, build debug APK via `gradlew.bat assembleDebug`, copy to `i:\game c2\SurviveTheCorporateCulture.apk`, and update `.gitignore`.
2. `@verifier`: Verify `i:\game c2\SurviveTheCorporateCulture.apk` exists and is non-empty, inspect the APK archive (`AndroidManifest.xml`, `classes.dex`, `assets/public/index.html`), and run `npx.cmd tsc --noEmit` & `npm.cmd run build`.

## [2026-12-17 22:29:06 +06:00]
**Intent:** Design and generate a custom Play-Store-ready app icon for Survive the Corporate Culture, apply it to web and Android launcher/adaptive resources, export a 512x512 Play Store icon, and rebuild dist/ and SurviveTheCorporateCulture.apk.
**Planned Approach:**
1. Generate a square 1:1 cozy cartoon office app icon via image-generator and inspect it.
2. Export 512x512 Play Store icon, web favicons (64/192/512), and all Android mdpi-xxxhdpi launcher, round, and adaptive foreground PNGs with #FFF7EC background.
3. Wire favicon and apple-touch-icon in index.html, rebuild web bundle + Capacitor sync + debug APK, verify outputs, and append to changelog.md.

## [2026-12-17 22:45:04 +06:00]
**Intent:** Add a FIFO Task Queue feature starting at max 5 queued tasks with paid queue-capacity upgrades in Skill alongside Work Speed upgrades, and rebuild dist/ and SurviveTheCorporateCulture.apk.
**Planned Approach:**
1. Add optional queueLevel to SavedProgress in src/engine/accountApi.ts.
2. Replace standalone activeTapTask with taskQueue (FIFO array), maxQueueSize (5 + queueLevel, max 15), buyQueueUpgrade(), queue-full protection in collectDeskTask(), and sequential completion in useGameEngine.ts.
3. Display Queue X/Y badge and upcoming queued task pills in the Active Task Card, add Task Queue Capacity upgrade card in the Skill modal in src/App.tsx, and mention Task Queue in TutorialModal.tsx.
4. Run tsc --noEmit, npm.cmd run build, cap sync android, gradlew assembleDebug, verify outputs, and append to changelog.md.

## [2026-12-17 23:58:56 +06:00]
**Intent:** Switch the Task Queue from FIFO to LIFO (Last In, First Out) so newly collected tasks preempt to the top of the stack while preserving progress on paused tasks below, update UI labels, rebuild dist/ & APK, and restart the port 5555 preview server.
**Planned Approach:**
1. Update collectDeskTask in src/engine/useGameEngine.ts to prepend new tasks ([nextQueuedTask, ...prev]) and update LIFO notices.
2. Update Active Task Card ("Paused Stack (LIFO):"), Skill modal description, and TutorialModal.tsx Step 2 copy.
3. Run tsc --noEmit, npm.cmd run build, cap sync android, gradlew assembleDebug, restart preview server on port 5555, and append to changelog.md.

## [2026-12-18 01:02:52 +06:00]
**Intent:** Create a "Survive the Corporate Culture" folder in Google Drive and upload SurviveTheCorporateCulture.apk and play-store-icon-512.png into it.
**Planned Approach:**
1. Create the Google Drive folder using gdrive mutate mkdir.
2. Upload SurviveTheCorporateCulture.apk and assets/play-store-icon-512.png into the folder.
3. Verify folder contents and URLs with gdrive readonly, then append to changelog.md.

## [2026-12-18 01:07:17 +06:00]
**Intent:** Label the current release as Beta 2.0 across package.json, index.html, src/App.tsx, android/app/build.gradle, rebuilt APKs, and Google Drive.
**Planned Approach:**
1. Update package.json, index.html, Title Screen ribbon in src/App.tsx, and versionCode/versionName in android/app/build.gradle.
2. Run tsc --noEmit, npm.cmd run build, npx.cmd cap sync android, and gradlew assembleDebug, outputting SurviveTheCorporateCulture-Beta-2.0.apk and SurviveTheCorporateCulture.apk.
3. Update and rename the Google Drive APK (1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N) to SurviveTheCorporateCulture-Beta-2.0.apk, verify via gdrive readonly ls, and append to changelog.md.

## [2026-12-18 01:22:00 +06:00]
**Intent:** Remediate security audit flaws F-01 (debuggable APK & debug keystore signing), F-02 (WebView mixed content enabled), and F-03 (broken Capacitor localhost API origin, localStorage bearer token, 4-char password minimum, and unvalidated client-authoritative progress sync) using a dedicated swarm worker per flaw plus an independent verifier.
**Planned Approach:**
1. Spawn separate swarm workers (`fix-f01`, `fix-f02`, `fix-f03`) with strictly disjoint file ownership to fix each flaw, plus a stall monitor (`monitor`).
2. Run an integrated web build, Capacitor Android sync, and signed release APK build (`assembleRelease`) once all three flaw fixes are complete.
3. Spawn an independent `verifier` worker to inspect the signed APK (`aapt2`, `apksigner`, zip entries, JS bundle) and run live HTTPS backend verification against `/api/auth/*` and `/api/progress*`.
4. Append final summary and verification details to `changelog.md`.

## [2026-12-18 01:24:41 +06:00]
**Intent:** Write a comprehensive v1.0-to-Beta-2.0 release change list file (CHANGELOG-v1-to-Beta-2.0.md) and upload it to the Google Drive release folder without starting any server.
**Planned Approach:**
1. Generate CHANGELOG-v1-to-Beta-2.0.md summarizing all visual, gameplay, company, economy, Almanac, tutorial, account, and Android APK changes from v1.0 to Beta 2.0.
2. Upload CHANGELOG-v1-to-Beta-2.0.md to Google Drive folder 1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS and verify via gdrive readonly ls.
3. Append completion record to changelog.md.

## [2026-12-18 01:30:00 +06:00]
**Intent:** Per user direction, completely remove the optional account/auth system (UI, engine sync hooks, `accountApi.ts`, `server/`, and `vite.config.ts` API plugin) to eliminate F-03 at the root while keeping local on-device progression and Beta 2.0 versioning intact.
**Planned Approach:**
1. Re-brief `fix-f03` to remove `src/engine/accountApi.ts`, `server/accountPlugin.ts`, `server/progressValidator.ts`, `vite.config.ts` API plugin registration, and all auth/account hooks and modals in `src/engine/useGameEngine.ts` and `src/App.tsx`.
2. Trigger `fix-f01` to run the integrated `tsc`, `vite build`, `cap sync android`, and signed release APK build (`assembleRelease`).
3. Run an independent `verifier` worker to audit the signed APK and JS bundle for F-01, F-02, and F-03, then append final results to `changelog.md`.

## [2026-12-18 01:36:00 +06:00]
**Intent:** Remediate findings F-04 (explicit Android backup exclusion rules), F-05 (wildcard `<access origin="*" />`, unpinned external Google Fonts, and missing CSP), and F-06 (broad unused FileProvider template and explicit `android:usesCleartextTraffic="false"`), archive Beta 2.0 artifacts into `archive/Beta-2.0/`, and bump the release to Version `3.0.0` (`versionCode 3`).
**Planned Approach:**
1. Spawn 3 parallel swarm workers (`fix-f04`, `fix-f05`, `fix-f06`) with strictly disjoint file ownership for F-04/archiving, F-05/self-hosted fonts/CSP/web v3.0.0, and F-06/manifest/Gradle v3.0.0.
2. Run the integrated `tsc`, `vite build`, `cap sync android`, and signed release APK build (`assembleRelease`) outputting `SurviveTheCorporateCulture-3.0.0.apk` and `SurviveTheCorporateCulture.apk`.
3. Spawn `verifier-v3` to independently verify F-01 through F-06, Version 3.0.0 metadata, and `archive/Beta-2.0/`, then append final results to `changelog.md`.

## [2026-12-18 01:40:43 +06:00]
**Intent:** Make all 4 Skill/Wallet upgrades (Work Speed, Task Queue, Auto Health Regen, Promotion Luck) persistent across companies, firing/resignation, and restarts via `localStorage` in `src/engine/useGameEngine.ts`, update confirmation/UI copy in `src/App.tsx` and `src/components/TutorialModal.tsx`, and reset upgrades only in `resetProgression`.
**Planned Approach:**
1. `@engine`: Add `REGEN_LEVEL_KEY` (`survive_corp_bd_regen_level_v2`) and `LUCK_LEVEL_KEY` (`survive_corp_bd_luck_level_v2`) with `loadRegenLevel`/`saveRegenLevel` and `loadLuckLevel`/`saveLuckLevel` in `src/engine/useGameEngine.ts`, initialize `regenLevel`/`luckLevel` from `localStorage`, persist on purchase in `buyRegenUpgrade`/`buyLuckUpgrade`, remove the 5 upgrade-reset lines in `startGame`, and clear all 4 upgrade keys only in `resetProgression`.
2. `@ui_periphery`: Update `handleResetProgress` `window.confirm` prompt and Skill modal Wallet Upgrades subtitle (`"Carries forward across companies"`) in `src/App.tsx`, and append `"Upgrades carry forward across companies unless you reset progress."` in Step 6 of `src/components/TutorialModal.tsx`.
3. Verify build/typecheck and log final changes in `changelog.md`.

## [2026-12-18 01:43:05 +06:00]
**Intent:** Rebuild and overwrite the signed `v3.0.0` release APKs (`SurviveTheCorporateCulture-3.0.0.apk` and `SurviveTheCorporateCulture.apk`) via `@android_pack` with the persistent Skill upgrades while preserving all `F-01..F-06` security fixes.
**Planned Approach:**
1. `@android_pack`: Sync `dist/` via `npx.cmd cap sync android`, verify `config.xml`, `AndroidManifest.xml`, and absence of `file_paths.xml` after sync, run `.\gradlew.bat clean assembleRelease` with JDK 21, overwrite both `SurviveTheCorporateCulture-3.0.0.apk` and `SurviveTheCorporateCulture.apk`, and record byte sizes + SHA-256 hashes.
2. Log the release APK rebuild results in `changelog.md`.

## [2026-12-18 01:48:25 +06:00]
**Intent:** Bump the release to version `3.5.0` (`versionCode 4`) for the major persistent-upgrades bug fix, rebuild the signed release APK preserving all `F-01..F-06` security fixes, and update the changelog in Google Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`.
**Planned Approach:**
1. `@ui_periphery`: Bump `3.0.0` -> `3.5.0` in `package.json`, `index.html`, and `src/App.tsx`.
2. `@android_pack`: Bump `versionCode 4` / `versionName "3.5.0"` in `android/app/build.gradle`, rebuild & verify the signed release APK (`SurviveTheCorporateCulture-3.5.0.apk` / `SurviveTheCorporateCulture.apk`), preserving all `F-01..F-06` fixes.
3. `@verifier`: Verify the `v3.5.0` (`versionCode 4`) release APK and security compliance.
4. Update `changelog.md` and sync the changelog in Google Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`.

## [2026-12-18 01:53:30 +06:00]
**Intent:** Create a dedicated `CHANGELOG-Beta-2.0-to-3.5.0.md` detailing all bug fixes, security remediations (F-01 through F-06), and packaging changes from `Beta 2.0` to `3.5.0`, and upload it to Google Drive folder `Survive the Corporate Culture` (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`).
**Plan:**
1. Write `i:\game c2\CHANGELOG-Beta-2.0-to-3.5.0.md` covering the persistent Skill/Wallet upgrades fix, F-01..F-06 security hardening, and `Beta 2.0` (`versionCode 2`) -> `3.5.0` (`versionCode 4`) release packaging.
2. Upload via `gdrive mutate upload` to folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` and verify via `gdrive readonly ls` and `gdrive readonly url`.
3. Log completion to `i:\game c2\changelog.md`.

## [2026-12-18 01:56:00 +06:00]
**Intent:** Copy `SurviveTheCorporateCulture-3.5.0.apk` to `G:\Audit\Project 1` and remove the superseded `SurviveTheCorporateCulture-Beta-2.0.apk` while keeping `SECURITY-AUDIT-REPORT.md` untouched.
**Plan:** Copy via `Copy-Item`, remove `SurviveTheCorporateCulture-Beta-2.0.apk`, verify directory listing and SHA-256 checksum, and log to `changelog.md`.

## [2026-12-18 02:01:00 +06:00]
**Intent:** Abort the pending shutdown, fix informational audit observations I-01 and I-02, bump release to `v3.5.1` (`versionCode 5`), rebuild and verify signed release APKs, update `G:\Audit\Project 1`, and reschedule a fresh 10-minute shutdown countdown.
**Plan:**
1. Abort pending shutdown (`shutdown /a`).
2. Remove `android.permission.INTERNET` from `AndroidManifest.xml` (I-01) and update Tutorial Step 7 copy in `TutorialModal.tsx` (I-02).
3. Bump `package.json`, `index.html`, `src/App.tsx`, and `android/app/build.gradle` (`versionCode 5`, `versionName "3.5.1"`).
4. Build `clean assembleRelease`, replace `3.5.0` APKs in root and `G:\Audit\Project 1`, verify via `aapt2`/`apksigner`/bundle checks, log to `changelog.md`, and reschedule 10-minute shutdown (`shutdown /s /t 600`).

## [2026-12-18 02:04:30 +06:00]
**Intent:** Upload `SurviveTheCorporateCulture-3.5.1.apk` (`2,762,384` bytes, SHA-256 `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D`) to Google Drive folder `Survive the Corporate Culture` (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`) without modifying existing Drive files.
**Plan:** Upload via `gdrive mutate upload`, verify via `gdrive readonly ls` and `gdrive readonly url`, and log completion to `changelog.md`.

## [2026-12-18 02:09:30 +06:00]
**Intent:** Move the older `SurviveTheCorporateCulture-Beta-2.0.apk` (`1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`) to Google Drive trash so only the latest version (`SurviveTheCorporateCulture-3.5.1.apk`, `1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP`) remains in folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`.
**Plan:** Run `gdrive mutate trash 1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`, verify folder contents via `gdrive readonly ls`, and log to `changelog.md`.

## [2026-12-18 02:11:15 +06:00]
**Intent:** Create and maintain a private (non-shared) top-level Google Drive folder `Survive the Corporate Culture - Older Versions` with `Beta-2.0/` subfolder, untrash `SurviveTheCorporateCulture-Beta-2.0.apk` (`1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`), move it into `Beta-2.0/`, upload `archive/Beta-2.0/CHANGELOG-v1-to-Beta-2.0.md`, and document the policy in `archive/README.md`.
**Plan:** Check/create `Survive the Corporate Culture - Older Versions` + `Beta-2.0` subfolder, untrash & move `Beta 2.0` APK, upload `Beta 2.0` changelog, verify both Drive folders, and update `archive/README.md` + `changelog.md`.


## [2026-12-18 12:35:00 +06:00]
**Intent:** Fix money persistence/carry-forward across resignations, firings, and reloads (plus exact-zero bankruptcy and double-tap upgrade spend bugs), and speed up workday time pacing from 15 min/1.5s to 30 min/1s for the first batch of v4 fixes (keeping version at `3.5.1` until remaining v4 items are confirmed).
**Planned Approach:**
1. Persist `walletBdt` in `localStorage` (`WALLET_KEY`), preserve carried-forward wallet across `startGame()` restarts (resignations/firings/new companies), reset it only in `resetProgression()`, fix exact-zero `ending_5` false triggers on zero-cost actions, and guard rapid double-tap upgrade purchases + task payout refs in `src/engine/useGameEngine.ts`.
2. Update the workday shift clock in `src/engine/useGameEngine.ts` to advance by `30` minutes every `1000ms` (`SHIFT_MINUTES_PER_TICK = 30`, `SHIFT_TICK_MS = 1000`), keeping `shiftMinutesRef` synchronized and preventing clock rewind at `6:00 PM` twists.
3. Update carry-forward & clock labels and HUD wallet truncation safety across `src/App.tsx`, `src/components/EndingModal.tsx`, `src/components/HudBar.tsx`, and `src/components/TutorialModal.tsx`.
4. Verify with `npx.cmd tsc --noEmit`, `npm.cmd run build`, and targeted code checks, then log results in `changelog.md`.


## [2026-12-18 12:36:00 +06:00]
**Intent:** Fix desk task money rewards to be strictly fixed by the assigning row (Bottom = `৳500`, Middle = `৳1,000`, Top = `৳2,000`, removing the `2^n` multiplier) and randomize task difficulty (`Light` 10 pts / `Medium` 25 pts / `Heavy` 50 pts) independently of who assigned the task (keeping version at `3.5.1`).
**Planned Approach:**
1. Replace `getDeskTaskSpec()` in `src/engine/useGameEngine.ts` with `pickRandomTaskDifficulty()` and `getDeskMoneyReward(deskId)` (`500`/`1000`/`2000`), and update `collectDeskTask()` to use them plus `getDeskXp(deskId)` without daily `2^n` scaling.
2. Update Step 2 copy and SVG illustration in `src/components/TutorialModal.tsx` to reflect fixed row rewards (`৳500` / `৳1,000` / `৳2,000`) and randomized task difficulty.
3. Verify via `npx.cmd tsc --noEmit`, `npm.cmd run build`, and `Select-String`, then record completion in `changelog.md`.


## [2026-12-18 12:46:00 +06:00]
**Intent:** Increase each promotion cash bonus to 50% of the new rank's monthly salary and display the bonus prominently on the "You Are Promoted!" cutscene modal and in the tutorial (keeping version at `3.5.1`).
**Planned Approach:**
1. Add `promotionBonusBdt?: number` to `PromotionSequenceState` in `src/types/game.ts`.
2. Update `startPromotionSequence()` in `src/engine/useGameEngine.ts` to compute `Math.round(promotedRank.salaryBdt * 0.5)` and include `promotionBonusBdt: bonus` in `setPromotionSequence`.
3. Render a `Promotion Bonus: +৳...` badge in `src/App.tsx` on the `promoted` cutscene modal and add the 50% bonus bullet to Step 5 of `src/components/TutorialModal.tsx`.
4. Verify with `npx.cmd tsc --noEmit`, `npm.cmd run build`, and `Select-String`, then record completion in `changelog.md`.


## [2026-12-18 12:50:00 +06:00]
**Intent:** Replace the partial repeat-avoidance helper with a unified persistent Resistance Log across all 30 Fired/Resigned endings — starting at `0%` on the 1st encounter and scaling `+10%` per prior hit up to `99%` max by the 11th time (`priorCount >= 10`) — and surface it in the Almanac, Ending screen, Interview/Promotion notices, and Tutorial (keeping version at `3.5.1`).
**Planned Approach:**
1. Add `resistedNotice?: string` to `PromotionSequenceState` in `src/types/game.ts`.
2. Export `getEndingResistanceChance(priorCount)` in `src/engine/useGameEngine.ts`, synchronize `endingTriggerCountsRef`, add `rollEndingResistance` and `resolveStatZeroWithResistance`, and wire resistance across all 11 ending trigger sites (`selectChoice`, `doNormalTask`, `doPartTimeJob`, `startPromotionSequence`, desk task bombs, 250ms late task burnout, and `selectInterviewChoice` covering all 30 endings).
3. Update `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/App.tsx`, and `src/components/TutorialModal.tsx` to display per-ending Resistance Log progress (`0%` -> `99%`) and resistance survival notices.
4. Verify with `npx.cmd tsc --noEmit`, `npm.cmd run build`, and `Select-String`, then record completion in `changelog.md`.


## [2026-12-18 12:57:00 +06:00]
**Intent:** Hide all player-facing `LIFO` / `Last In, First Out` technical jargon in the UI, toast notices, and tutorial while preserving the newest-task-first stack behavior (keeping version at `3.5.1`).
**Planned Approach:**
1. Replace `Paused Stack (LIFO):`, `Max LIFO stack hold reached!`, and `LIFO stack (newest task runs first ...)` in `src/App.tsx`, `New top task (LIFO ...)` in `src/engine/useGameEngine.ts`, and `(LIFO — Last In, First Out; ...)` in `src/components/TutorialModal.tsx` with plain player-friendly wording.
2. Verify zero remaining `lifo|fifo|last in` matches across `src/` and `index.html`, run `npx.cmd tsc --noEmit` and `npm.cmd run build`, and record completion in `changelog.md`.


## [2026-12-18 13:02:00 +06:00]
**Intent:** Replace fixed per-company Day 1 introductions with a randomized pool of 32 distinct Bangladeshi corporate Day 1 Q&A events (`>= 30` minimum) so every new company onboarding feels fresh (keeping version at `3.5.1`).
**Planned Approach:**
1. Create `src/data/introEvents.ts` exporting `DAY1_INTRO_EVENT_POOL` (32 unique `d1_intro_01`..`d1_intro_32` templates dynamically referencing company name, department, location, sector, and culture tier) and `buildRandomCompanyIntroScenario(company, excludeIds)` pairing 2 distinct random events per onboarding.
2. Wire `buildRandomCompanyIntroScenario` and `recentIntroEventIdsRef` into `beginNewDay()` and `resetProgression()` in `src/engine/useGameEngine.ts`, replacing fixed `buildCompanyIntroScenario()`.
3. Verify `>= 30` unique `d1_intro_*` IDs, `npx.cmd tsc --noEmit`, and `npm.cmd run build`, then record completion in `changelog.md`.


## [2026-12-18 13:08:00 +06:00]
**Intent:** Assign 8 random companies out of the 30 companies as strict Merit / Factual-Interview panels (persisted in `localStorage` until `Reset Progress`) where telbaji/flattery fails and only proper, factual answers pass (keeping version at `3.5.1`).
**Planned Approach:**
1. Create `src/data/factualInterviews.ts` exporting `FACTUAL_INTERVIEW_QUESTION_POOL: DialogueNode[]` with 12 distinct factual interview questions (`fiq_1`..`fiq_12`), each with 1 factual passing choice (`pass_*`) and 2 telbaji/bluff failing choices (`fail_*`).
2. Add `FACTUAL_COMPANIES_KEY` / `FACTUAL_COMPANY_COUNT = 8`, persistence helpers, choice shuffling in `pickRandomInterviewQuestion()`, and `isFactualInterviewCompany` wiring across `startGame()`, `selectInterviewChoice()`, and `resetProgression()` in `src/engine/useGameEngine.ts`.
3. Add `MERIT PANEL` badges on the Level 0 Interview and New Day overlays in `src/App.tsx` and update Step 1 of `src/components/TutorialModal.tsx`.
4. Verify with `npx.cmd tsc --noEmit`, `npm.cmd run build`, and pool/wiring checks, then record completion in `changelog.md`.


## [2026-12-18 13:12:00 +06:00]
**Intent:** Hide all visible "Merit" company tags, question prefixes, and giveaway role badges from the player so the 8 randomly assigned no-telbaji factual-interview companies work silently under the hood (keeping version at `3.5.1`).
**Planned Approach:**
1. Remove `isFactualInterviewCompany` / `MERIT PANEL` pills from `src/App.tsx`, strip `Merit Test:` prefixes and standardize `speakerRole` titles in `src/data/factualInterviews.ts`, and update rejection/tutorial copy in `src/engine/useGameEngine.ts` and `src/components/TutorialModal.tsx`.
2. Re-verify zero `MERIT PANEL` / `Merit Test:` leaks, `tsc --noEmit`, and `npm.cmd run build`, then record the full change in `changelog.md`.


## [2026-12-18 13:18:00 +06:00]
- **Intent**: Add randomly occurring harder ethical-dilemma interview questions across all companies at Level 0 without adding spoiler tags or modifying existing release version `3.5.1`.
- **Plan**:
  1. Create `src/data/ethicalInterviews.ts` exporting `ETHICAL_DILEMMA_INTERVIEW_POOL` with 10 distinct corporate ethical dilemma questions (`eiq_1` through `eiq_10`), each with 1 principled passing choice (`pass_*`, `xpReward: 20`) and 2 realistic unethical/reckless trap choices (`fail_*`, `xpReward: 0`), using natural interviewer roles (`HR Manager`, `Department Head`, `Senior Team Lead`).
  2. Update `src/engine/useGameEngine.ts` to introduce `ETHICAL_DILEMMA_CHANCE = 0.25`, mix `ETHICAL_DILEMMA_INTERVIEW_POOL` randomly into `pickRandomInterviewQuestion()` across both regular and factual companies with Fisher-Yates choice shuffling, and show ethical-judgment rejection feedback on `ending_26` failures (with Resistance Log roll intact).
  3. Update Step 1 of `src/components/TutorialModal.tsx` to mention that harder ethical dilemma questions can appear randomly.
  4. Verify TypeScript compilation, Vite production build, question/choice counts, zero spoiler prefixes, and untouched `3.5.1` version files before updating `changelog.md`.


## [2026-12-18 13:25:00 +06:00]
- **Intent**: Compose 2 more background music tracks (bringing the soundtrack to 3 tracks with BGM switching/persistence), upgrade promotion and fired sound effects, and add distinct sound effects for resigning, promotion roll, and promotion denial while keeping version metadata at `3.5.1` (`versionCode 5`).
- **Plan**:
  1. Refactor `src/engine/sound.ts` to add `BGM_TRACKS` (`office_hustle`, `tong_cha_groove`, `deadline_rush`), add lowpass-filtered BGM/SFX Web Audio routing with click-free envelopes, noise bursts, and BGM ducking, add persistent BGM track selection (`survive_corp_bd_bgm_track_v1`), upgrade `playPromotion()` and `playFired()`, and implement `playResign()`, `playPromotionRoll()`, and `playPromotionDenied()`.
  2. Wire `bgmTrackIndex`, `bgmTrackName`, `bgmTrackCount`, and `cycleBgmTrack` into `src/engine/useGameEngine.ts`, dispatch `playResign()` vs `playFired()` by ending type in `triggerEnding()`, wire `playPromotionRoll()` and `playPromotionDenied()` into `startPromotionSequence()`, prevent double firing SFX in `dismissPromotionSequence()`, auto-rotate unpinned BGM tracks across companies, and reset track preferences cleanly on `resetProgression()`.
  3. Expose the BGM track switcher button in `src/components/HudBar.tsx` and title-screen controls in `src/App.tsx`.
  4. Verify all BGM track array lengths, call-site wiring, untouched `3.5.1` version files, `npx.cmd tsc --noEmit`, and `npm.cmd run build` before appending `changelog.md`.


## [2026-12-18 13:38:00 +06:00]
- **Intent**: Expand the Corporate Endings Almanac from 30 to 33 entries by adding 3 Easter Egg endings — two with a serious, grounded tone (`ending_31` Harassment by Manager, `ending_32` Fired for Being Sick) and one playful cosmic downsizing Easter Egg (`ending_33` Thanos Snapped: Position Dusted) — while keeping release version metadata untouched at `3.5.1` (`versionCode 5`).
- **Plan**:
  1. Extend `EndingId` and `Ending` (`isEasterEgg`, `tone`, `easterEggHint`) in `src/types/game.ts`, and define `ending_31`, `ending_32`, and `ending_33` in `src/data/endings.ts`.
  2. Create `src/data/easterEggEvents.ts` containing `EASTER_EGG_HARASSMENT_SCENARIO`, `EASTER_EGG_SICK_FIRED_SCENARIO`, and `EASTER_EGG_THANOS_SCENARIO` with controlled triggers separate from regular `SCENARIOS`.
  3. Add `playSeriousEnding()` (somber minor progression for `ending_31`/`ending_32`) and `playThanosSnap()` (snap pop + cosmic dust scatter for `ending_33`) in `src/engine/sound.ts`.
  4. Wire tone-based ending SFX dispatch, 5 PM/task/sanity Easter Egg trigger rolls (`maybePickEasterEggScenario`, `resolveStatZeroWithResistance` low-health chance), and the secret 6-tap Position badge Easter Egg (`inspectPositionEasterEgg`) in `src/engine/useGameEngine.ts`.
  5. Update `AlmanacModal.tsx`, `EndingModal.tsx`, `HudBar.tsx`, `App.tsx`, and `TutorialModal.tsx` for the `EASTER EGG` cards/hints, serious slate and cosmic violet UI tones, hidden Position tap hook, and `33` endings / `+66%` max bonus copy.
  6. Verify `ENDINGS` counts/fields, zero stale `30` ending copy, `npx.cmd tsc --noEmit`, `npm.cmd run build`, and untouched `3.5.1` version files before appending `changelog.md`.


## [2026-12-18 13:55:00 +06:00]
- **Intent**: Rename all user-facing `"Almanac"` (and leftover `"Ledger #"`) strings to `"Office Diary"` / `"Diary"` — a familiar everyday word across Bangladesh — while keeping internal component/symbol names and version `3.5.1` (`versionCode 5`) untouched.
- **Plan**:
  1. Update visible headings, buttons, aria-labels, confirmation dialogs, tips, and tutorial text across `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx`, and `src/data/endings.ts`.
  2. Verify zero user-facing `"Almanac"` or `"Ledger #"` strings remain, confirm `Office Diary` appears cleanly in all 5 files, confirm `tsc --noEmit` and `vite build` pass, and log the change in `changelog.md`.


## [2026-12-18 14:05:00 +06:00]
- **Intent**: Bump release metadata from `3.5.1` (`versionCode 5`) to `4.0.0` (`versionCode 6`), generate `CHANGELOG-3.5.1-to-4.0.0.md`, build and verify the signed Android release APK (`SurviveTheCorporateCulture-4.0.0.apk` and `SurviveTheCorporateCulture.apk`), archive `3.5.1` locally and in Drive's private `Older Versions` folder, and upload the new release to Google Drive.
- **Plan**:
  1. Bump version to `4.0.0` (`versionCode 6`) across `package.json`, `index.html`, `src/App.tsx`, and `android/app/build.gradle`.
  2. Author `CHANGELOG-3.5.1-to-4.0.0.md` documenting all v4 gameplay, audio, interview, and Office Diary features.
  3. Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, `npx.cmd cap sync android`, and Gradle `clean assembleRelease` using Temurin 21.
  4. Verify signed APK via `aapt2` and `apksigner`, archive `3.5.1` into `archive/3.5.1/`, update `archive/README.md`, and stage `SurviveTheCorporateCulture-4.0.0.apk` + `SurviveTheCorporateCulture.apk`.
  5. Upload `SurviveTheCorporateCulture-4.0.0.apk` and `CHANGELOG-3.5.1-to-4.0.0.md` to main Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`, archive `1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP` (`3.5.1`) under `1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB/3.5.1/`, verify Drive folder listing, and append final metrics to `changelog.md`.


## [2026-12-18 14:25:00 +06:00]
- **Intent**: Enrich `CHANGELOG-3.5.1-to-4.0.0.md` with the verified v4.0.0 signed APK byte size (`2,786,364` bytes / `2.66 MB`), SHA-256 hash (`B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76`), and Build & Security Verification summary, then update the existing Google Drive changelog file (`1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe`) in place.
- **Plan**:
  1. Edit `i:\game c2\CHANGELOG-3.5.1-to-4.0.0.md` to add the verified APK details and verification footer.
  2. Run `gdrive mutate update 1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe "i:\game c2\CHANGELOG-3.5.1-to-4.0.0.md"` and verify updated file metadata via `gdrive readonly info 1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe`.
  3. Record completion in `i:\game c2\changelog.md`.


## [2026-12-18 14:32:00 +06:00]
- **Intent**: Copy `SurviveTheCorporateCulture-4.0.0.apk` to `G:\Audit\Project 1\SurviveTheCorporateCulture-4.0.0.apk` while preserving existing files (`SECURITY-AUDIT-REPORT.md`, `SECURITY-AUDIT-REPORT-3.5.0.md`, and `SurviveTheCorporateCulture-3.5.1.apk`).
- **Plan**:
  1. Copy `i:\game c2\SurviveTheCorporateCulture-4.0.0.apk` to `G:\Audit\Project 1\SurviveTheCorporateCulture-4.0.0.apk`.
  2. Verify SHA-256 parity (`B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76`), byte length (`2,786,364`), and full directory listing of `G:\Audit\Project 1`.
  3. Record completion in `i:\game c2\changelog.md`.


## [2026-12-18 14:35:00 +06:00]
- **Intent**: Remove the superseded `SurviveTheCorporateCulture-3.5.1.apk` from `G:\Audit\Project 1` while leaving `archive/3.5.1/` and Google Drive's `Older Versions/3.5.1/` archive intact.
- **Plan**:
  1. Remove `G:\Audit\Project 1\SurviveTheCorporateCulture-3.5.1.apk` via `Remove-Item`.
  2. Verify `G:\Audit\Project 1` retains only `SurviveTheCorporateCulture-4.0.0.apk`, `SECURITY-AUDIT-REPORT.md`, and `SECURITY-AUDIT-REPORT-3.5.0.md`.
  3. Record completion in `i:\game c2\changelog.md`.

## [2026-12-20 12:18:30 +06:00]
**Intent:** Create a comprehensive security remediation handover document at `hand over/security fix hand over.md` summarizing all F-01 through F-06 fixes, Version 3.0.0 release build artifacts, signing/keystore operations, and audit archive structure.
**Planned Approach:**
1. Create `hand over/security fix hand over.md` with full finding-by-finding remediation details, verification evidence, SHA-256 checksums, keystore handling notes, and reproducible build/verification commands.
2. Verify all referenced paths and checksums exist on disk, then append completion to `changelog.md`.


## [2026-12-20 12:22:00 +06:00]
- **Intent**: Create a comprehensive v4.0.0 engineering and release handover document at `hand over/v4 hand over.md` matching the structure and verification rigor of `hand over/security fix hand over.md`.
- **Plan**:
  1. Author `i:\game c2\hand over\v4 hand over.md` documenting all `3.5.1` → `4.0.0` gameplay, economy, Resistance Log, interview, audio, Office Diary, and Easter Egg changes, codebase map, `localStorage` keys, verified APK checksums, local/audit/Drive artifacts and IDs, security baseline (no secrets), and reproducible PowerShell release runbook.
  2. Verify the written file and append completion entry to `i:\game c2\changelog.md`.

## [2026-12-20 12:19:45 +06:00]
**Intent:** Create a comprehensive handover document covering project state, architecture, mechanics, security fixes (`F-01..F-06`, `I-01..I-02`), artifacts, Google Drive structure, build commands, and standing rules up through Version `3.5.1` at `i:\game c2\hand over\till 3.5.1 hand over.md`.
**Plan:** Write `i:\game c2\hand over\till 3.5.1 hand over.md` (creating `hand over/` folder), then log completion in `i:\game c2\changelog.md`.

## [2026-12-20 12:52:15 +06:00]
**Intent:** Update task XP rewards to difficulty-based values (Light: 2 XP, Medium: 5 XP, Heavy/High: 10 XP) and bump the project version to v5.0.0.
**Planned Approach:**
1. Inspect `src/engine/useGameEngine.ts`, `src/data/tasks.ts`, `src/components/TutorialModal.tsx`, `src/App.tsx`, and recent `changelog.md` conventions.
2. Update desk task XP assignment so XP follows task difficulty (Light = 2 XP, Medium = 5 XP, Heavy = 10 XP) while preserving row-based BDT payouts and updating any UI/tutorial copy referencing old XP values.
3. Bump version markers to `5.0.0` (`versionCode 7`) across `package.json`, `index.html`, `src/App.tsx`, and `android/app/build.gradle`.
4. Run `tsc --noEmit` and `npm.cmd run build` to verify, then log results in `changelog.md`.

## [2026-12-22 22:51:46 +06:00]
**Intent:** Diagnose and fix intermittent game freezes during the promotion sequence (workspace moved to `G:\game c2`), then build and verify a new signed `v5.0.0` release APK.
**Planned Approach:**
1. Audit `startPromotionSequence`, `dismissPromotionSequence`, promotion timers/refs, effect dependencies, and modal/overlay rendering in `G:\game c2\src\engine\useGameEngine.ts`, `src\App.tsx`, and `src\components\HudBar.tsx`.
2. Identify every race condition, cancelled/orphan timer bug, stale state, or stuck `promotionSequence.phase` path that can freeze gameplay on promotion.
3. Implement a clean fix and verify with `npx.cmd tsc --noEmit` and `npm.cmd run build`.
4. Sync Capacitor Android, assemble the signed R8-minified `v5.0.0` (`versionCode 7`) release APK, archive `v4.0.0` into `archive/4.0.0/`, verify via `aapt2` + `apksigner` + SHA-256, and update `changelog.md`.

## [2026-12-22 23:00:21 +06:00]
**Intent:** Plan and design GitHub Releases publishing + in-app version check (optional update prompt) and re-verify that player progress is preserved across Android APK updates.
**Planned Approach:**
1. Audit `G:\game c2\android\app\src\main\AndroidManifest.xml`, `index.html` (CSP), `capacitor.config.ts`, `.gitignore`, and git status.
2. Re-check all `localStorage` persistence keys, `applicationId`, `versionCode`, and release signing configuration to confirm progress preservation across in-place APK updates.
3. Ask the user for their GitHub repository details and confirm the minimal `INTERNET` / CSP change needed for GitHub Releases version checking.

## [2026-12-22 23:02:17 +06:00]
**Intent:** Implement the N-1 update policy and GitHub Releases startup version check (optional update for N-1 / minor / patch, mandatory non-dismissible update lock for N-2 or older) while keeping progress preserved across in-place upgrades.
**Planned Approach:**
1. Create `src/config/appVersion.ts` with `APP_VERSION` (`5.0.0`) and `GITHUB_REPO` placeholder (ready for the user's `owner/repo`).
2. Create `src/engine/versionCheck.ts` implementing semver parsing, N-1 policy evaluation (`up_to_date` / `optional` / `required`), HTTPS-only GitHub URL validation, `localStorage` caching of skipped & last-known-latest release, and offline fail-open behavior.
3. Create `src/components/UpdateModal.tsx` matching the app UI theme with optional (Update / Later / Skip) and mandatory (Update Required / Check Again, blocking play) modes.
4. Wire the check into `src/App.tsx`, update CSP in `index.html`, re-add `INTERNET` permission in `android/app/src/main/AndroidManifest.xml`, and tighten `.gitignore` for GitHub publishing.
5. Verify with `tsc --noEmit` and `npm.cmd run build`, log in `changelog.md`, and wait for the user's `owner/repo` before pushing/rebuilding the final APK.

## [2026-12-22 23:09:28 +06:00]
**Intent:** Wire `pheonixsabit/survive-the-corporate-culture` into the version checker and refine the N-1 update policy so it counts any published release version (major, minor, or patch), not just major versions.
**Planned Approach:**
1. Update `src/config/appVersion.ts` with `GITHUB_REPO = 'pheonixsabit/survive-the-corporate-culture'` and add `getReleasesListApiUrl()`.
2. Update `src/engine/versionCheck.ts` to fetch published non-draft/non-prerelease GitHub Releases, sort descending by semver, and evaluate `N-1` against the newest two releases (`current < sorted[1]` => `'required'`, `current < sorted[0]` => `'optional'`, else `'up_to_date'`), caching both `latest` and `previous` for offline enforcement.
3. Update `src/components/UpdateModal.tsx` wording to reflect any-version N-1 (not just major versions).
4. Run `tsc --noEmit` and `npm.cmd run build`, then check the GitHub repo remote/push status and rebuild the signed `v5.0.0` APK.

## [2026-12-22 23:12:00 +06:00]
**Intent:** Add automated GitHub Pages deployment for playing the game directly on the web and skip the Android APK update prompt on the web build.
**Planned Approach:**
1. Check `vite.config.ts` to confirm relative base path works under `/survive-the-corporate-culture/`.
2. Create `.github/workflows/deploy-pages.yml` to build and deploy `dist/` to GitHub Pages on pushes to `main`.
3. Guard `checkForAppUpdate()` using `Capacitor.isNativePlatform()` so the N-1 APK updater runs on Android while web players on GitHub Pages play seamlessly.
4. Update `README.md` with the GitHub Pages play link, commit locally, and verify the production build.

## [2026-12-22 23:17:55 +06:00]
**Intent:** Remove the `hand over/` folder from GitHub tracking (while keeping local copies intact) and add it to `.gitignore`.
**Planned Approach:**
1. Append `hand over/` to `.gitignore`.
2. Run `git rm -r --cached "hand over"` to untrack without deleting local files.
3. Commit and push to `origin/main`, then log in `changelog.md`.

## [2026-12-22 23:26:16 +06:00]
**Intent:** Copy the verified `v5.0.0` release APK to `G:\audit\project 1\` and provide a concise audit context document explaining the new release and why `INTERNET` permission + `api.github.com` CSP were re-enabled.
**Planned Approach:**
1. Inspect `G:\audit\project 1\` contents.
2. Replace `SurviveTheCorporateCulture-4.0.0.apk` with `SurviveTheCorporateCulture-5.0.0.apk` (leaving existing audit reports untouched) and verify SHA-256 parity.
3. Write `G:\audit\project 1\AUDIT-CONTEXT-5.0.0.md` summarizing changes since `v4.0.0`, the exact `INTERNET` / CSP delta (`I-01`), security controls preserved, and known metadata/hashes.
4. Log completion in `G:\game c2\changelog.md`.

## [2026-12-22 23:37:31 +06:00]
**Intent:** Remediate all `v5.0.0` security audit findings (`V5-01` through `V5-04`), disclose `V5-05` dynamic verification requirement, rebuild & verify the signed `v5.0.0` APK, sync to `G:\audit\project 1\`, and push to GitHub.
**Planned Approach:**
1. Update `src/config/appVersion.ts`: switch `getReleasesListApiUrl()` to `?per_page=100`.
2. Update `src/engine/versionCheck.ts`:
   - `V5-01`: tighten `isSafeGitHubUrl()` to require `https:`, `github.com`, empty `port`/`username`/`password`, and `pathname.startsWith('/<repo>/releases/')`.
   - `V5-03`: anchor semver regex with `$`, match `SurviveTheCorporateCulture-*.apk` + `application/vnd.android.package-archive`, and add `credentials: 'omit'` + `referrerPolicy: 'no-referrer'` to `fetch()`.
   - `V5-04`: add a 6-hour cooldown (`survive_corp_bd_last_update_check_v1`) with `force` bypass for manual **Check Again**.
3. Update `src/App.tsx`: restrict `<UpdateModal />` rendering to `phase === 'title'` (`V5-02`), and pass `force: true` on manual retry.
4. Update `README.md` with a concise Privacy Notice disclosing the GitHub Releases version check (`V5-04`).
5. Type-check, build, sync Android, rebuild signed `v5.0.0` APK, copy to `G:\audit\project 1\`, update `AUDIT-CONTEXT-5.0.0.md`, log in `changelog.md`, and push to `origin/main`.

## [2026-12-22 23:39:45 +06:00]
**Intent:** Bump the release version from `5.0.0` (`versionCode 7`) to `5.1.0` (`versionCode 8`), rebuild and verify the signed APK, archive `v5.0.0`, sync to `G:\audit\project 1\`, commit, tag `v5.1.0`, and push to GitHub.
**Planned Approach:**
1. Update version markers in `package.json`, `index.html`, `src/App.tsx`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md`.
2. Type-check, build web bundle, sync Capacitor Android, and assemble the signed `v5.1.0` APK.
3. Archive `SurviveTheCorporateCulture-5.0.0.apk` to `archive/5.0.0/`, verify the new `v5.1.0` APK (`aapt2`, `apksigner`, SHA-256), and replace the audit APK in `G:\audit\project 1\`.
4. Log in `changelog.md`, commit, create tag `v5.1.0`, and push `main` + `v5.1.0` to `origin`.

## [2026-12-22 23:41:50 +06:00]
**Intent:** Fix the GitHub Pages workflow failure (`couldn't find remote ref <sha256>`) caused by `actions/checkout@v4` trying to fetch a bare SHA-256 commit hash instead of the branch ref.
**Planned Approach:**
1. Update `.github/workflows/deploy-pages.yml` to pass `ref: refs/heads/main` (and upgrade `actions/checkout@v4` to `actions/checkout@v5`).
2. Commit and push to `origin/main` so GitHub Actions triggers a fresh Pages deploy automatically.

## [2026-12-22 23:42:40 +06:00]
**Intent:** Bump the GitHub Pages workflow Node.js version to `24`.
**Planned Approach:**
1. Update `node-version` from `'22'` to `'24'` in `.github/workflows/deploy-pages.yml`.
2. Commit and push to `origin/main`, then log in `changelog.md`.

## [2026-12-22 23:49:10 +06:00]
**Intent:** Fix `mismatched algorithms: client sha1; server sha256` in GitHub Actions by replacing `actions/checkout@v5` with an explicit `git init --object-format=sha256` shallow fetch of `main`.
**Planned Approach:**
1. Replace the `actions/checkout@v5` step in `.github/workflows/deploy-pages.yml` with a shell step that initializes a `sha256` repo and shallow-fetches `refs/heads/main`.
2. Commit and push to `origin/main` to trigger a clean GitHub Pages deploy, and log in `changelog.md`.

## [2026-12-22 23:51:40 +06:00]
**Intent:** Fix the GitHub Actions TypeScript build failure caused by unanchored `data/` in `.gitignore` excluding `src/data/`.
**Planned Approach:**
1. Change `data/` to `/data/` in `.gitignore` so only the root `data/` folder is ignored and `src/data/` is tracked.
2. Stage `src/data/` and `.gitignore`, commit, and push to `origin/main`.

## [2026-12-22 23:53:40 +06:00]
**Intent:** Clear the Node.js 20 deprecation warnings in `.github/workflows/deploy-pages.yml` by bumping GitHub Actions to Node 24-native versions.
**Planned Approach:**
1. Upgrade `actions/setup-node@v4` -> `v5`, `actions/upload-pages-artifact@v3` -> `v4`, and `actions/deploy-pages@v4` -> `v5` in `.github/workflows/deploy-pages.yml`.
2. Commit and push to `origin/main`, then log in `changelog.md`.

## [2026-12-23 00:06:44 +06:00]
**Intent:** Create a comprehensive handover document covering all changes, security audit fixes, GitHub publishing, GitHub Pages deployment, and verified release artifacts from `v4.0.0` to `v5.1.0`.
**Planned Approach:**
1. Write `G:\game c2\hand over\v4 to 5.1 hand over.md` (local-only, gitignored).
2. Log completion in `G:\game c2\changelog.md`.


## [2026-12-23 00:12:00 +06:00]
**Intent:** Implement the v6 polish changes (faster intro slideshow, need-to-know role-based tutorial popups, tighter witty interview questions, and automatic non-popup company intro) without compiling an APK or pushing to git.
**Planned Approach:**
1. Load context from `G:\game c2\hand over\v4 to 5.1 hand over.md` and inspect `IntroSlideshow.tsx`, `TutorialModal.tsx`, `introEvents.ts`, `scenarios.ts`, `factualInterviews.ts`, `ethicalInterviews.ts`, `useGameEngine.ts`, and `App.tsx`.
2. Speed up `IntroSlideshow.tsx` slightly so the 4 slides feel brisk and snappy.
3. Convert `TutorialModal.tsx` and tutorial triggers in `useGameEngine.ts` to need-to-know, role-based contextual popups (starting with only Intern basics on career start, then showing leadership/Zzz when promoted to Assistant Manager / Manager, etc., while keeping the full manual guide accessible via the Tutorial button).
4. Trim and sharpen interview question prompts and choices across `scenarios.ts`, `factualInterviews.ts`, and `ethicalInterviews.ts` into quick, witty questions.
5. Make company introduction automatic (non-blocking, no modal/dialogue popup event on Day 1) so players go straight into their workday with an automatic banner/notice.
6. Verify with TypeScript / Vite build (`npm run build` check only—no APK compile, no git push) and update `changelog.md`.


## [2026-12-23 00:29:00 +06:00]
**Intent:** Implement the 6:00 PM end-of-day full randomizer (leave at 6:00 PM, stay to 7:00 PM, or stay to 8:00 PM) with 6 rigid time-valuing companies that normally exit on time and only ask to stay late during emergencies with overtime compensation.
**Planned Approach:**
1. Inspect `src/engine/useGameEngine.ts`, `src/data/companies.ts`, `src/types/game.ts`, and `src/components/HudBar.tsx`.
2. Add `TIME_RIGID_COMPANY_COUNT = 6` persisted in `localStorage` (`survive_corp_bd_time_rigid_companies_v1`), always including `co_chayapoth_heaven` and excluding `co_kironmala_hell` (preferring factual merit companies).
3. Raise `formatShiftTime()` clamp from `540` (6:00 PM) to `660` (8:00 PM).
4. Add a uniform 3-way randomizer helper (`rollSixPmOutcome()`): `'leave_6pm' | 'stay_7pm' | 'stay_8pm'` (equal 1/3 each, no biased weights).
5. Create punchy scenario builders for 7:00 PM (+1 hr) and 8:00 PM (+2 hrs) overtime requests (both standard manager ask/force and rigid-company emergency-with-compensation variants).
6. Extract `completeWorkdayToNextDay()` in `useGameEngine.ts` so leaving at 6:00 PM directly transitions to Day `day + 1` with salary payout, bankruptcy check, and morning commute roll.
7. Wire 6:00 PM hit into both the shift clock tick and early task-completion trigger.
8. Verify with `tsc` + Vite web build only (no APK compile, no git push) and update `changelog.md`.


## [2026-12-23 00:34:00 +06:00]
**Intent:** Fix the Level 0 Interview screen so the background office `PixelStage` renders at full un-squished size and the interview question card floats over it as a bottom window that drops out smoothly when pressed.
**Planned Approach:**
1. Inspect `src/components/DialogueBox.tsx` and the interview section of `src/App.tsx`.
2. Change the `phase === 'interview'` layout in `src/App.tsx` so the `<PixelStage />` container fills the full stage (`flex: 1`, `minHeight: 0`, `position: 'relative'`) without a squished `175px` height.
3. Float the interview question & choices card over the bottom of the stage (matching `DialogueBox.tsx` styling).
4. Add a smooth drop-out animation when a choice is pressed (brief ~200ms slide-down/fade before calling `selectInterviewChoice(choice)`), resetting cleanly when the next question appears.
5. Verify with `npx.cmd tsc --noEmit` and `npm.cmd run build`, then update `changelog.md`.


## [2026-12-23 00:37:00 +06:00]
**Intent:** Stage, commit, and push the v6 updates (faster intro, role-based need-to-know tutorial, shorter witty interviews, automatic company intro, 6 PM uniform overtime randomizer, and floating interview question window) to `origin main` so the user can verify on the live web build before compiling an APK.
**Planned Approach:**
1. Check `git status`, branch, and remote in `G:\game c2`.
2. Stage the modified/added source and log files (respecting `.gitignore`).
3. Commit with a clear message describing the v6 web preview updates and push to `origin main`.
4. Confirm clean working tree and updated `changelog.md`.


## [2026-12-23 00:40:30 +06:00]
**Intent:** Bump the app version to `v6.0.0` (`versionCode 9`), build the web bundle, sync Capacitor Android, and compile the signed release APK (`SurviveTheCorporateCulture-6.0.0.apk` and `SurviveTheCorporateCulture.apk`).
**Planned Approach:**
1. Read and update version strings across `package.json`, `index.html`, `src/App.tsx`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md`.
2. Run `npx.cmd tsc --noEmit && npm.cmd run build`.
3. Run `npx.cmd cap sync android`.
4. Compile release APK via `android\gradlew.bat assembleRelease` and copy the signed APK to `SurviveTheCorporateCulture-6.0.0.apk` and `SurviveTheCorporateCulture.apk`.
5. Verify APK metadata/signature/SHA-256 and update `changelog.md`.


## [2026-12-23 00:43:30 +06:00]
**Intent:** Release `v6.0.0` by committing and pushing the version bump to `origin main`, tagging and pushing `v6.0.0`, and publishing the GitHub Release with `SurviveTheCorporateCulture-6.0.0.apk` attached.
**Planned Approach:**
1. Check `git status` and whether `gh` CLI is installed and authenticated.
2. Commit and push the `v6.0.0` version-bump files + logs to `origin main`.
3. Create and push annotated tag `v6.0.0`.
4. Publish the GitHub Release `v6.0.0` with `SurviveTheCorporateCulture-6.0.0.apk` (if `gh` is available & authenticated), otherwise give exact manual release instructions.
5. Update `changelog.md`.


## [2026-12-23 00:53:00 +06:00]
**Intent:** Prevent the active task management bar and bottom taskbar dock from shrinking the office background art by converting the active task bar into a minimal floating bottom overlay and tightening the dock padding.
**Planned Approach:**
1. Move the Active Work Progress Card inside the `position: 'relative'` stage container in `src/App.tsx` so it floats over the bottom of `<PixelStage />` without shrinking it.
2. Compress the active task card to a minimal single-row header + slim 6px progress bar (~46px tall), replacing the tall multi-row pills and wrapping paused-tasks list with a compact clickable queue pill (`Q x/y`).
3. Slightly trim `.bottom-dock` vertical padding in `src/index.css` for maximum stage visibility.
4. Verify with `npx.cmd tsc --noEmit` and `npm.cmd run build`, then update `changelog.md`.


## [2026-12-23 00:54:00 +06:00]
**Intent:** Bump the minimal floating task bar + slimmer dock update to `v6.1.0` (`versionCode 10`), compile/verify the signed release APK, and commit/tag/push `v6.1.0` to Git.
**Planned Approach:**
1. Update version strings across `package.json`, `index.html`, `src/App.tsx`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md` to `6.1.0` (`versionCode 10`).
2. Run `npm.cmd run build` and `npx.cmd cap sync android`.
3. Compile signed release APK via `gradlew.bat assembleRelease`, copy to `SurviveTheCorporateCulture-6.1.0.apk` and `SurviveTheCorporateCulture.apk`, verify via `aapt2` and `apksigner`.
4. Commit, tag `v6.1.0`, and push to `origin main` and `origin v6.1.0`.
5. Update `changelog.md`.

## [2026-12-23 23:59:15 +06:00]
**Intent:** Audit and complete the remaining parts of "Survive the Corporate Culture" and deliver a UX improvement review.
**Planned Approach:**
1. Inspect git history, `package.json`, `README.md`, and recent `changelog.md` / `thinking.md` entries to see what is done and what remains.
2. Audit `src/` code, build/typecheck (`npm run build` / `npx tsc --noEmit`), and review all game systems (scenarios, interviews, companies, endings, audio, UI/HUD, modals, mobile/Android).
3. Fix any bugs, missing features, or incomplete wiring needed for a complete, polished game.
4. Run verification (typecheck, build, and browser/visual check if appropriate).
5. Deliver a clear summary of changes plus a thorough UX review with prioritized recommendations.


## [2026-12-23 23:59:55 +06:00]
**Intent:** Create the `v5.1.0` → `v6.1.0` handover form in `I:\game c2\hand over\v5.1 to 6.1 hand over.md` matching the structure and conventions of `v4 to 5.1 hand over.md` (no secrets).
**Planned Approach:**
1. Verify git history, tags, and APK sizes/SHA-256 hashes in `I:\game c2`.
2. Write `I:\game c2\hand over\v5.1 to 6.1 hand over.md`.
3. Update `I:\game c2\changelog.md`.

## [2026-12-24 00:03:18 +06:00]
**Intent:** Implement the prioritized UX improvements from the review and release version `7.0.0` (`versionCode 11`) with a verified web build and signed Android APK.
**Planned Approach:**
1. Implement high-impact and polish UX improvements: in-app Reset Progress confirmation sheet, Almanac filter pills (`All`, `Unlocked`, `Locked`, `Easter Eggs`), company culture/time-rigid badge in `HudBar`, first-time intro memory (`localStorage`), `prefers-reduced-motion` accessibility styles, and remaining `5 PM` → `6 PM` copy sync.
2. Add Chairman replay/new-career CTA on the Chairman promotion card.
3. Bump version to `7.0.0` (`versionCode 11`) across `package.json`, `index.html`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md`.
4. Run `tsc && vite build`, `npx cap sync android`, and compile/verify the signed release APK (`SurviveTheCorporateCulture-7.0.0.apk` / `SurviveTheCorporateCulture.apk`).
5. Append completion notes to `changelog.md`, commit, and tag `v7.0.0`.

## [2026-12-24 01:31:11 +06:00]
**Intent:** Create a local handover document summarizing the v7.0.0 audit, bug fixes, UX polish, verified APK release, and next steps.
**Planned Approach:**
1. Inspect existing files in `hand over/` to match naming and structure.
2. Write `hand over/v6.1 to v7.0 hand over.md` (gitignored, local-only) with complete technical and release details.
3. Append completion entry to `changelog.md`.

## [2026-12-28 14:07:11 +06:00]
**Intent:** Add 3 language options (English, Bangla, Banglish) across the game and bump the project to a new major release (v8.0.0).
**Planned Approach:**
1. Inspect the codebase (`src/`, `data/`, UI, game content, and previous release commits) to map all user-facing text and version references.
2. Design and implement an i18n/localization system supporting `en` (English), `bn` (Bangla), and `bn-Latn` / `banglish` (Banglish) with persistent language selection and an accessible language switcher in the UI.
3. Translate all UI chrome, menus, tutorials, events, dialogues, roles, tasks, endings, and game content into natural Bangla and Banglish while preserving English as default.
4. Bump version numbers across `package.json`, `index.html`, `README.md`, Android Gradle config, and any in-app version labels to v8.0.0 (and build/verify TypeScript + Vite bundle).
5. Verify everything builds cleanly and test language switching behavior.

## [2026-12-28 14:53:32 +06:00]
**Intent:** Write the v8.0.0 release notes and build the signed Android APK (`SurviveTheCorporateCulture-8.0.0.apk` and `SurviveTheCorporateCulture.apk`) if not already created.
**Planned Approach:**
1. Inspect existing APK files, Android signing config (`android/keystore.properties`), and Gradle setup.
2. Build the signed release APK via Gradle (`assembleRelease`) and copy it to `SurviveTheCorporateCulture-8.0.0.apk` and `SurviveTheCorporateCulture.apk` at the project root.
3. Draft crisp, user-ready v8.0.0 release notes and update `changelog.md`.

## [2026-12-28 14:59:03 +06:00]
**Intent:** Commit and push the v8.0.0 release to GitHub and publish the v8.0.0 GitHub Release with the signed APK attached.
**Planned Approach:**
1. Check git status, current branch, remotes, and GitHub CLI (`gh`) authentication.
2. Stage and commit all v8.0.0 changes (excluding ignored/untracked APK artifacts per `.gitignore` if applicable) and push to `origin`.
3. Tag `v8.0.0` and publish the GitHub Release with the v8.0.0 release notes and signed APK asset(s).
4. Verify the pushed commit and published release URL, then update `changelog.md`.

## [2026-12-29 01:21:29 +06:00]
**Intent:** Make `banglish` map directly to the original v7.0.0 version of the game (English UI + original Dhaka Banglish dialogues/banter untouched), turn `en` into clean pure English, and keep `bn` as full Bengali script (including the 6 `FIVE_PM_TWISTS` scenarios).
**Planned Approach:**
1. Update `LanguageContext.tsx` default language to `'banglish'` and relax `src/i18n/types.ts` fields to allow partial pure-English overlays.
2. Restore exact original UI strings into `UI_STRINGS.banglish`, clean up remaining Banglish words in `UI_STRINGS.en`, and simplify `overtimeEvents.ts` so `banglish` and `en` share the clean original English strings.
3. Remove redundant `banglish` blocks from `src/i18n/data/*.ts`, replace them with clean pure-English `en` overlays where original text contains Banglish, and add `bn` translations for all 6 `FIVE_PM_TWISTS` scenarios.
4. Flip pass-through checks in `src/i18n/localize.ts` from `'en'` to `'banglish'` and update `src/App.tsx` accordingly.
5. Verify with `npm.cmd run build` and `npx.cmd cap sync android`, then append results to `changelog.md`.

## [2026-12-29 01:49:32 +06:00]
**Intent:** Bump the project to **v8.1.0** (`versionCode 13`), build the signed Android APK, push to `origin/main`, and publish GitHub Release `v8.1.0`.
**Planned Approach:**
1. Update version references in `package.json`, `src/config/appVersion.ts`, `index.html`, `android/app/build.gradle`, and `README.md` to `8.1.0` (`versionCode 13`).
2. Run `npm.cmd run build` and `npx.cmd cap sync android`.
3. Build signed release APK with Gradle (`assembleRelease`) and copy to `SurviveTheCorporateCulture-8.1.0.apk` and `SurviveTheCorporateCulture.apk`.
4. Append release entry to `changelog.md`, commit all changes, and push to `origin/main`.
5. Publish GitHub Release `v8.1.0` with release notes and `SurviveTheCorporateCulture-8.1.0.apk` attached.
