## [2026-12-12 17:53:10 +06:00]
**Summary:** Initialized project logging and recorded the completed milestone state of "Survive the Corporate Culture".
**Changes:**
- Created `i:\game c2\thinking.md` and `i:\game c2\changelog.md` (append-only logs with `+06:00` timestamps).
- Recorded completed project milestone:
  - **Tech & Server:** Vite + React + TypeScript game configured with HTTPS on port 5555.
  - **Progression & Content:** 18 Bangladesh corporate ranks, 20 endings, and 28 scenarios.
  - **UI & Gameplay:** 1-to-1 *Don't Get Fired!* cubicle UI, 4-state overhead tasks, rank-gated Zzz mechanic, Level 0 Interview, and 3-rank-lower re-hire flow.
  - **Upgrades & Audio:** Regen, Luck, and Alcohol upgrades, plus 8-bit BGM.

## [2026-12-12 17:53:35 +06:00]
**Summary:** Coordinator finalized project logging setup (`#112`).
**Changes:**
- Project logging skill implemented and dedicated `logger` agent added to the swarm.

## [2026-12-12 17:55:38 +06:00]
**Summary:** Expanded the Fired/Resigned Almanac from 20 to 25 endings with 5 new scenarios and verified build & reachability (`#117`–`#119`).
**Changes:**
- `src/types/game.ts` (`@engine`): Expanded `EndingId` to include `'ending_1'` through `'ending_25'`.
- `src/data/endings.ts` (`@content`): Added `ending_21` through `ending_25` (total 25 endings).
- `src/data/scenarios.ts` (`@content`): Added 5 new Banglish+English senior-politics scenarios (`sc_eid_ticket_trap`, `sc_client_floor_inspection`, `sc_excel_ref_scapegoat`, `sc_vip_gridlock`, `sc_linkedin_snitch`; total 33 scenarios).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and all 25/25 endings verified reachable across 33 scenarios with 0 broken links.

## [2026-12-12 17:56:59 +06:00]
**Summary:** Removed the accidental alcohol feature and replaced it with `+2%` promotion chance per unlocked Almanac entry (`#126`–`#128`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@engine`): Removed `alcoholCount`, `alcoholBonus`, `alcoholCost`, and `drinkAlcohol`; added `almanacBonus = unlockedEndings.length * 2` wired into `promotionChance` (clamped 5..98).
- `src/App.tsx` (`@ui_periphery`): Removed the `Alcohol Intake` / `[DRINK]` card from the Skill modal and replaced it with the `Almanac Registry` passive bonus row (`+{almanacBonus}% Promo`) and updated formula breakdown.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), 0 `alcohol` references in `src/`, and `almanacBonus` wiring verified.

## [2026-12-12 18:00:38 +06:00]
**Summary:** Replaced the fixed Level 0 interview with a 10-question random pool (`INTERVIEW_QUESTION_POOL`) and verified build & wiring (`#135`–`#137`).
**Changes:**
- `src/data/scenarios.ts` (`@content`): Exported `INTERVIEW_QUESTION_POOL: DialogueNode[]` with 10 Bangladesh corporate interview questions (`iq_1`..`iq_10`, 3 No-Clue choices each with `pass_*` and `fail_*` IDs); retained `INTERVIEW_SCENARIO` for compatibility.
- `src/engine/useGameEngine.ts` (`@engine`): Wired `pickRandomInterviewQuestion` in `startGame`, `restartGame`, and `selectInterviewChoice` to ask 2 non-repeating random questions per interview attempt, resetting to step 1 with `"Interview Failed! Next panelist..."` and a fresh random question on fail, and hiring into `Intern` (or `Math.max(0, lastFiredRankIndex - 3)`) on step 2 pass.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and verified 10-question pool + random selection wiring.

## [2026-12-12 18:08:36 +06:00]
**Summary:** Completed full visual redesign to a modern "cozy cartoon office" aesthetic across canvas, HUD, screens, modals, and styles (`#145`–`#147`).
**Changes:**
- `src/components/PixelStage.tsx` & `src/components/HudBar.tsx` (`@pixel_art`): Redrew stage at high-DPI (`360x440` DPR-scaled, smoothing ON) with smooth vector office, Dhaka skyline window, chibi characters with blinking eyes & typing hands, glowing `YOU` tag, cartoon 4-state bubbles/bomb/Zzz, and redesigned `HudBar` as a 14px rounded card with Fredoka/Nunito typography, mint/indigo bars, inline SVG buttons, and glowing Promotion % pill.
- `index.html`, `src/index.css`, `src/App.tsx`, `src/components/DialogueBox.tsx`, `src/components/EndingModal.tsx`, `src/components/AlmanacModal.tsx` (`@ui_periphery`): Switched fonts to `Fredoka` + `Nunito`, defined shared CSS design tokens (`.card`, `.btn` variants, `.pill`, `.modal-backdrop`, `.modal-sheet`, `.dock-tile`, confetti CSS), restyled Title/Interview/Playing dock & Skill/Challenge modals, chat-app `DialogueBox`, stamp-slam `EndingModal`, and `AlmanacModal` (`X/25 (+Y% promo)`).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and 0 leftover `Press Start 2P`, `VT323`, `image-rendering: pixelated`, or `imageSmoothingEnabled = false` references.

## [2026-12-12 18:15:00 +06:00]
**Summary:** Fixed `PixelStage.tsx` so every desk renders a visible office swivel chair and an unobstructed seated cartoon human (`#153`–`#154`).
**Changes:**
- `src/components/PixelStage.tsx` (`@pixel_art`): Updated stage geometry (`LOGICAL_WIDTH=360`, `LOGICAL_HEIGHT=480`, `winH=68`, `floorY=104`, rows `y=204/310/416`) with 5-layer desk rendering:
  1. `drawOfficeChair`: Rounded swivel chair backrest & armrests behind every character.
  2. `drawSeatedHuman`: Full head (`d.y - 31`), neck, shoulders/torso (`d.y - 18..d.y + 2`), expressive blinking eyes, hair, mustache/glasses, and tie/blazer details above the desk.
  3. `drawDeskAndSideLaptop`: Side-mounted angled laptop on the left corner (`x - 28`, `deskY - 6`, `15x11`), flat center keyboard (`x - 10`, `deskY + 3`, `20x5`), and right-corner tea mug so monitors never obscure faces/torsos.
  4. `drawTypingHands`: Animated hands resting on the keyboard.
  5. Offset overhead alerts/`YOU` tag anchored at `(d.x + 18, d.y - 46)` and updated `handleCanvasClick` hitboxes.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and verified non-overlapping chair/human/laptop coordinates.

## [2026-12-12 18:16:45 +06:00]
**Summary:** Hid the promotion failure strike count from the UI while keeping the underlying 3-strike -> 4th-fail Fired mechanic intact (`#160`–`#161`).
**Changes:**
- `src/App.tsx` (`@ui_periphery`): Replaced the `Strikes /3` and 4th-fail warning on the `not_promoted` cutscene with `"Better luck next appraisal."`, leaving engine strike logic untouched.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and 0 strike-display references in `src/App.tsx` or `src/components/*`.

## [2026-12-12 18:20:30 +06:00]
**Summary:** Expanded the Fired/Resigned ledger from 25 to 30 entries (`ending_26`..`ending_30`) and wired their firing triggers in `useGameEngine.ts` (`#168`–`#170`).
**Changes:**
- `src/types/game.ts` (`@engine`): Expanded `EndingId` to 30 entries and added optional `firedEndingId?: EndingId` to `PromotionSequenceState`.
- `src/engine/useGameEngine.ts` (`@engine`): Wired `ending_26` (interview fail), `ending_27` (3x promo fail -> 4th fired), `ending_28` (Intern promo fail), `ending_29` (task bomb neglect), and `ending_30` (10% moonlighting bust in `doPartTimeJob`).
- `src/data/endings.ts` & `src/data/scenarios.ts` (`@content`): Added `ending_26`..`ending_30` (30 total) and `sc_moonlighting_bust` scenario (34 total).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), 30/30 endings present, 34 scenarios checked with 0 broken links, and all 5 new engine triggers verified.

## [2026-12-12 18:22:41 +06:00]
**Summary:** Replaced variable task XP with a fixed 3-row structure (`5 / 10 / 20 XP`) and enforced strict no-back-position task assignment (`#176`–`#177`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@rules_logic`):
  - Added `getDeskXp(deskId)`: Bottom line (`intern`, `contract`, `fulltime`, `am`) = **5 XP**, Middle line (`manager`, `dgm`, `gm`, `agm`) = **10 XP**, Top line (`vp`, `dmd`, `md`) = **20 XP**.
  - Enforced `DESK_RANK_INDEX[deskId] > rankIndex` on task spawn, tick cleanup, promotion cleanup, and `collectDeskTask` (rejecting back/equal positions).
  - Tracked `activeTaskDeskId` for fixed XP in `selectChoice` (ignoring variable `choice.xpReward`) and set `doNormalTask` to fixed `NORMAL_TASK_XP = 5`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), `DESK_RANK_INDEX` matched against `src/data/ranks.ts`, and `getDeskXp` + no-back-position enforcement verified.

## [2026-12-12 18:25:26 +06:00]
**Summary:** Reset existing job progression via `localStorage` v2 bump and added a user-facing `Reset Progress` button with confirmation (`#184`–`#186`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@engine`): Bumped `localStorage` keys to `_v2` (`survive_corp_bd_unlocked_endings_v2`, `survive_corp_bd_company_v2`, `survive_corp_bd_last_fired_rank_v2`), purged legacy `_v1` keys on startup, and added `resetProgression()` to clear storage, stop BGM/timers, and reset all state to `'title'`.
- `src/App.tsx` (`@ui_periphery`): Added `Reset Progress` button on both the Title screen and Skill modal footer wired to `handleResetProgress` (`window.confirm` -> `resetProgression()`).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and verified `_v2` keys, `_v1` cleanup, `resetProgression()`, and UI buttons.

## [2026-12-13 00:07:47 +06:00]
**Summary:** Fixed base promotion chance so fresh games start strictly at `0%` instead of `~54%` or a `5%` floor (`#193`–`#195`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@rules_logic`): Set `INITIAL_STATS.sanity = 100`, computed `statBonus` strictly from above-baseline `politics` and `bossFavor` gains, clamped `promotionChance` to `0..98` (`0%` at initial baseline), and exported `statBonus`.
- `src/App.tsx` (`@ui_periphery`): Updated the Skill modal formula breakdown to show `Base: 0% + Promotion Luck (+{luckBonus}%) + Almanac (+{almanacBonus}%) + Politics & Boss Favor Bonus (+{statBonus}%)`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and verified `promotionChance === 0` at baseline.

## [2026-12-13 00:09:46 +06:00]
**Summary:** Implemented diminishing repeat-event trigger probability for firing/resignation choices (`#201`–`#202`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@rules_logic`):
  - Added `getEventAvoidChance(priorCount)` (`<=0 -> 50%`, `1 -> 60%`, `2 -> 75%`, `3 -> 85%`, `4 -> 93%`, `>=5 -> 99.99%` avoid).
  - Persisted `endingTriggerCounts` in `localStorage` (`survive_corp_bd_ending_counts_v2`), incremented in `triggerEnding`, cleared in `resetProgression`, and exported from `useGameEngine`.
  - Updated `selectChoice` so `roll < avoidChance` dodges the ending, awards desk XP, advances day / closes dialogue, plays `playPing()`, and sets `'Close call! You narrowly survived that corporate trap.'`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 42 modules transformed), and verified `getEventAvoidChance`, persistence/reset, and `selectChoice` roll logic.

## [2026-12-13 21:46:10 +06:00]
**Summary:** Added optional user accounts & SQLite database persistence (`data/game.db`) with Guest mode preserved (`#209`–`#211`).
**Changes:**
- `server/accountPlugin.ts` & `vite.config.ts` (`@engine`): Implemented Vite dev & preview server middleware backed by `node:sqlite` (`DatabaseSync`) at `data/game.db` with `scryptSync` + `timingSafeEqual` password hashing and 5 endpoints (`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`, `PUT /api/progress`). Added `data/` to `.gitignore`.
- `src/engine/accountApi.ts` & `src/engine/useGameEngine.ts` (`@engine`): Added typed auth/progress client helpers, optional token persistence (`survive_corp_bd_auth_token_v1`), startup hydration, debounced auto-sync, `accountUser`, `accountSyncStatus`, `registerAccount`, `loginAccount`, `logoutAccount`, and `syncAccountNow`.
- `src/App.tsx` (`@ui_periphery`): Added `Account (Optional)` / `@{accountUser}` button on Title screen & Skill modal footer, plus the Account modal (Sign Up / Log In tabs for guests; signed-in view with sync badge, `Sync Now`, and `Log Out`).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 43 modules transformed), and verified `server/accountPlugin.ts`, `.gitignore`, and `src/App.tsx`.

## [2026-12-14 23:44:20 +06:00]
**Summary:** Built a full 7-step interactive Tutorial Stage with Turn Off toggle, timer pausing, and anytime access from Title, HUD, and Skill modal (`#219`–`#222`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@engine`): Persisted `tutorialEnabled` (`survive_corp_bd_tutorial_enabled_v1`) and `hasSeenTutorial` (`survive_corp_bd_tutorial_seen_v1`), auto-opened `isTutorialOpen` on first `startGame()`, paused 1000ms desk-task escalation & 4000ms regen timers while `isTutorialOpen === true`, and exported `isTutorialOpen`, `tutorialEnabled`, `openTutorial`, `closeTutorial`, and `toggleTutorialEnabled`.
- `src/components/HudBar.tsx` (`@pixel_art`): Added optional `onOpenTutorial?: () => void` prop and round `?` SVG Tutorial button in the HUD action strip.
- `src/components/TutorialModal.tsx` & `src/App.tsx` (`@ui_periphery`): Created 7-step interactive `TutorialModal` (SVG mini-illustrations, interactive yellow `!` Try Tap demo on Step 3, progress dots, Back/Next, Turn Off Tutorial toggle, Skip/Close) and wired it to Title screen, `HudBar`, and Skill modal (`Auto-Show: ON/OFF` toggle).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 44 modules transformed), and verified timer pause, `localStorage` persistence, and Title/HUD/Skill access.

## [2026-12-16 21:27:20 +06:00]
**Summary:** Transformed the game into a story-driven daily office flow with company onboarding, tap-to-complete tasks (Early vs Late outcomes), 5:45 PM leaving-time twists, character-facing Almanac tags, and a realistic picnic fix (`#232`–`#237`).
**Changes:**
- `src/types/game.ts` (`@engine`): Added `CompanyProfile`, `DayPhase`, `ActiveTapTask`, and `Ending.facedCharacter`.
- `src/data/companies.ts`, `src/data/scenarios.ts`, `src/data/endings.ts` (`@content`): Added 6 Bangladesh corporate offices (`COMPANIES`) with 2-step Day 1 `introNodes` and 6 `FIVE_PM_TWISTS` leaving-time MCQs; fixed `sc_friday_picnic` so skipping one picnic no longer fires the player (updated `ending_11` to `"Culture Mismatch — Forced Out"`); added `facedCharacter` to all 30 Almanac entries.
- `src/engine/useGameEngine.ts` (`@engine`): Wired `currentCompany`, Day 1 `'onboarding'` phase, 1500ms workday clock (`9:00 AM`–`6:00 PM`) with `shiftTimeLabel`, `collectDeskTask` -> `activeTapTask` (`8/12/16` taps) + `tapWorkTask()` (Early `<5:00 PM` -> `+4 Boss Favor`; Late `>=5:00 PM` -> `-6 Sanity`), and `5:45 PM` leaving-time twist MCQ (`dayPhase = 'five_pm_twist'`).
- `src/components/HudBar.tsx` & `src/components/PixelStage.tsx` (`@pixel_art`): Added company/department pill + live shift clock pill in `HudBar`, and `hasActiveTapTask` pulsing `TAP!` badge + `onTapWork` click handler in `PixelStage`.
- `src/App.tsx`, `src/components/DialogueBox.tsx`, `src/components/AlmanacModal.tsx` (`@ui_periphery`): Wired floating `TAP TO WORK` progress card, `DAY 1 • DEPT INTRODUCTION` / `5:45 PM • LEAVING-TIME TWIST!` phase banners, and `Faced: {facedCharacter}` / `Face: {facedCharacter}` pills in `AlmanacModal`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), verified 6 `COMPANIES`, 6 `FIVE_PM_TWISTS`, `skipPicnicFires: false`, 30/30 `facedCharacter` tags, 0 broken links, and full story-flow wiring.

## [2026-12-16 21:31:07 +06:00]
**Summary:** Added the `'new_day'` morning arrival phase in front of every day and placed the `Day {day}` badge at the front of the top HUD (`#245`–`#248`).
**Changes:**
- `src/types/game.ts` & `src/engine/useGameEngine.ts` (`@engine`): Added `'new_day'` to `DayPhase`, tracked `morningWeather`, `morningSummary`, and `needsOnboarding`, paused desk-task/shift-clock/auto-regen timers during `'new_day'`, and added `beginNewDay()` (Day 1 -> `'onboarding'`, Day 2+ -> `'workday'`).
- `src/components/HudBar.tsx` (`@pixel_art`): Added `day?: number` prop rendering `Day {day}` at the front of the company/shift row and `New Day` in the clock pill during `'new_day'`.
- `src/App.tsx` (`@ui_periphery`): Wired `day={day}`, `morningWeather` fallback, and the `NEW DAY • DAY XX` morning arrival modal with `Clock In (9:00 AM)` -> `beginNewDay()`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), and verified `'new_day'` timer pause, `beginNewDay()` transitions, and front `Day {day}` HUD pill.

## [2026-12-16 21:33:38 +06:00]
**Summary:** Implemented random company selection per attempt, per-company visit/failure tracking across `localStorage` & SQLite sync, and `"Again in this company!"` repeat badges (`#255`–`#257`).
**Changes:**
- `src/types/game.ts`, `src/engine/accountApi.ts`, `src/engine/useGameEngine.ts` (`@engine`): Exported `CompanyRecord` (`visits`, `failures`), added `companyHistory` to `SavedProgress` and `localStorage` (`survive_corp_bd_company_history_v2`, cleared in `resetProgression()`), added `pickRandomCompany()`, incremented `companyNumber` on `restartGame()` after `ending_26` or any ending, and computed `isRepeatCompany`, `currentCompanyPastFailures`, and `repeatCompanyNote` (`"Again in this company!"`).
- `src/App.tsx` (`@ui_periphery`): Displayed `{formatOrdinalCo(companyNumber)} • {currentCompany.name}`, warm amber `repeatCompanyNote` badge, and `Past failures at this company: {currentCompanyPastFailures}×` on both the Level 0 Interview screen and New Day overlay.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), and verified random company selection, `companyNumber` advancement, `companyHistory` persistence/sync/reset, and UI rendering.

## [2026-12-17 01:22:42 +06:00]
**Summary:** Renamed `"Meghna Group of Industries"` to the parody `"FreshRiver Group of Industries"` (`#263`–`#264`).
**Changes:**
- `src/data/companies.ts` (`@content`): Replaced `co_meghna_group` / `"Meghna Group of Industries"` and its `intro_1` welcome text with `co_freshriver_group` / `"FreshRiver Group of Industries"` (`"Super-Fresh bottled water, atta challans, and traditional corporate respect."`).
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), and 0 case-insensitive matches for `meghna` in `src/`.

## [2026-12-17 01:25:08 +06:00]
**Summary:** Converted all 6 companies in `src/data/companies.ts` into unmistakable Bangladesh corporate parody names (`#270`–`#271`).
**Changes:**
- `src/data/companies.ts` (`@content`): Updated all 6 companies with parody names, IDs, locations, taglines, and `introNodes` (`PinkBird PayTech Ltd.`, `TwinTulip Commercial Bank`, `YellowLoom Apparel & Exports`, `VroomRide & FoodTech Ltd.`, `VillagePhone Network Ltd.`, and `FreshRiver Group of Industries`) and replaced `Pathao` with `VroomRide` in `FIVE_PM_TWISTS`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), and 0 real company name matches in `src/data/companies.ts`.

## [2026-12-17 01:21:31 +06:00]
**Summary:** Replaced manual tapping with an upgradable Work Speed system (`1..10 pts/sec`) and `Light / Medium / Heavy` task tiers (`10 / 25 / 50 pts`) with `2×` money scaling (`#279`–`#282`).
**Changes:**
- `src/types/game.ts`, `src/engine/accountApi.ts`, `src/engine/useGameEngine.ts` (`@engine`): Exported `TaskCategory`, updated `ActiveTapTask`, added `workSpeedLevel` to `SavedProgress` and `localStorage` (`survive_corp_bd_work_speed_v2`), implemented `workSpeed = 1 + workSpeedLevel` (`1..10 pts/s`), `buyWorkSpeedUpgrade()` (`workSpeedCost = 1000 * 2^level`), automatic `250ms` point progression, and `getDeskTaskSpec` (`Light Task` 10 pts / 5 XP / ৳500, `Medium Task` 25 pts / 10 XP / ৳1,000, `Heavy Task` 50 pts / 20 XP / ৳2,000, multiplied by `2^tasksSubmittedToday`).
- `src/components/PixelStage.tsx` (`@pixel_art`): Changed active player desk badge from `TAP!` to pulsing `WORK`.
- `src/App.tsx` & `src/components/TutorialModal.tsx` (`@ui_periphery`): Updated Active Work Progress Card (`categoryLabel`, `pointsDone / pointsRequired pts`, `Speed`, `Pay`, `Upgrade Speed` / `MAX 10 pt/s` badge), added `Work Speed` upgrade card in Skill modal, and updated Tutorial text.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), and verified `1..10 pts/s` Work Speed, `10/25/50 pts` tiers, and `2×` money/cost scaling.

## [2026-12-17 01:35:58 +06:00]
**Summary:** Expanded `COMPANIES` to 30 Bangladesh parody companies across 6 sectors, featuring 1 Heaven and 1 Hell working-culture company with distinct gameplay mechanics and UI badges (`#290`–`#294`).
**Changes:**
- `src/types/game.ts` & `src/engine/useGameEngine.ts` (`@engine`): Exported `CompanySector` and `CompanyCultureTier` on `CompanyProfile`; wired `'heaven'` (`+1` HP regen/tick, forgiving `10s / 9s` desk-task timers) and `'hell'` (harsher `5s / 4s` timers, `-10` Sanity on late task submission).
- `src/data/companies.ts` (`@content`): Expanded `COMPANIES` to 30 parody companies (5 each in `Government`, `Bank`, `NBFI`, `Software`, `Vendor`, `Conglomerate`), with `Chayapoth Software Ltd.` (`'heaven'`) and `KironMala MegaGroup` (`'hell'`), and 0 real company names.
- `src/App.tsx` (`@ui_periphery`): Added `currentCompany.sector` pill and `HEAVEN CULTURE — Supportive Team!` / `HELL CULTURE — Toxic Nightmare!` badges on both Level 0 Interview and New Day screens.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), 30/30 companies (5 per sector), 1 Heaven + 1 Hell, 0 real company names, and gameplay/UI wiring verified.

## [2026-12-17 01:40:06 +06:00]
**Summary:** Updated salary progression to start at `৳10,000` (Intern) and double each rank, with `Math.round(salaryBdt / 30)` distributed daily (`#301`–`#303`).
**Changes:**
- `src/data/ranks.ts` (`@content`): Set `RANKS[0].salaryBdt = 10000` (Intern) and doubled each subsequent rank (`10000 * 2^index`, up to `৳1,310,720,000` for Chairman).
- `src/engine/useGameEngine.ts` (`@rules_logic`): Added `dailySalary = Math.round(currentRank.salaryBdt / 30)` (`৳333/day` for Intern), replaced all `(salaryBdt - monthlyExpenseBdt) / 30` calculations with `+dailySalary` in `selectChoice` and `doNormalTask`, included `Daily salary: +৳...` in `morningSummary` & `lastNotice`, and exported `dailySalary`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 45 modules transformed), and verified doubling salaries (`1..17`) and `dailySalary` distribution with 0 `monthlyExpenseBdt` subtractions.

## [2026-12-17 01:42:44 +06:00]
**Summary:** Rebalanced `doPartTimeJob()` with heavy health drain and escalating `ending_30` policy-bust odds, highlighted `"Survive the Bangladeshi industry"` in `TutorialModal.tsx`, and added an 8-second front-loading `IntroSlideshow` (`#311`–`#314`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@rules_logic`): Added `partTimeCount` (reset on `startGame`, `restartGame`, `resetProgression`), `-24` Health drain (`<=0` triggers `ending_2`), modest `৳800–৳1,400` pay, and escalating `bustChance = Math.min(85, 12 + partTimeCount * 18)` triggering `ending_30`.
- `src/data/endings.ts` (`@content`): Polished `ending_30` (`Caught in Part-Time Job (Against Company Policy)`) copy.
- `src/components/IntroSlideshow.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx` (`@ui_periphery`): Created 8-second (`8000ms`, 4×2s slides) animated SVG `IntroSlideshow` with live progress bar and `Skip →` button; wired `showIntro` as front-loading screen + `Replay Intro` on Title screen in `App.tsx`; highlighted `"Survive the Bangladeshi industry"` and part-time policy risk in `TutorialModal.tsx`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 46 modules transformed), and verified part-time rebalance, `ending_30`, `TutorialModal.tsx`, and `IntroSlideshow.tsx`.

## [2026-12-17 22:23:17 +06:00]
**Summary:** Packaged "Survive the Corporate Culture" into an installable Android APK (`i:\game c2\SurviveTheCorporateCulture.apk`, 4.65 MB) using Capacitor, JDK 21, and Android SDK (`#322`–`#323`).
**Changes:**
- Environment & Tooling (`@android_pack`): Installed portable Eclipse Temurin JDK 21, Google Android CLI, and Android SDK (`platform-tools`, `platforms/android-37.0`, `build-tools/37.0.0`, `build-tools/36.0.0`).
- Capacitor & Android Project (`@android_pack`): Installed `@capacitor/core`, `@capacitor/android`, and `@capacitor/cli`; created `capacitor.config.ts` (`com.bdcorp.survive`, `allowMixedContent: true`); ran `npm.cmd run build`, `npx.cmd cap add android`, `npx.cmd cap sync android`; locked `MainActivity` to `android:screenOrientation="portrait"` in `android/app/src/main/AndroidManifest.xml`; configured `android/local.properties` and added `android/local.properties` and `android/app/build/` to `.gitignore`.
- APK Build (`@android_pack`): Built debug APK via `.\gradlew.bat assembleDebug` (BUILD SUCCESSFUL, 62 tasks) and copied to `i:\game c2\SurviveTheCorporateCulture.apk` (`4,872,193` bytes / `4.65 MB`).
- Verification (`@verifier`): Confirmed `i:\game c2\SurviveTheCorporateCulture.apk` (`4,872,193` bytes), verified `AndroidManifest.xml`, `classes.dex`, and `assets/public/index.html` inside the APK archive, and confirmed `npx.cmd tsc --noEmit` (exit 0) and `npm.cmd run build` (exit 0, 46 modules transformed).

## [2026-12-17 22:34:00 +06:00]
**Summary:** Designed and exported a custom cozy cartoon app icon for Survive the Corporate Culture across Play Store, web, and Android adaptive/launcher densities, and rebuilt dist/ and SurviveTheCorporateCulture.apk.
**Changes:**
- Created `assets/icon-source.png` and `assets/play-store-icon-512.png` (512x512 Play Store icon).
- Created `public/favicon.png` (64x64), `public/icon-192.png` (192x192), and `public/icon-512.png` (512x512), and linked them in `index.html`.
- Replaced all 15 `android/app/src/main/res/mipmap-*/ic_launcher*.png` icons (`mdpi` through `xxxhdpi`) and updated `android/app/src/main/res/values/ic_launcher_background.xml` to `#FFF7EC`.
- Rebuilt `dist/`, synced Capacitor Android, ran `gradlew assembleDebug` (BUILD SUCCESSFUL), and updated `SurviveTheCorporateCulture.apk`.

## [2026-12-17 22:49:00 +06:00]
**Summary:** Implemented FIFO Task Queue starting at max 5 queued tasks with paid queue-capacity upgrades (5 -> 15 slots) and rebuilt dist/ and SurviveTheCorporateCulture.apk.
**Changes:**
- Added optional `queueLevel` to `SavedProgress` in `src/engine/accountApi.ts`.
- Replaced standalone `activeTapTask` with FIFO `taskQueue` (`maxQueueSize = 5 + queueLevel`, `queueUpgradeCost = 1500 * 2^queueLevel`, `buyQueueUpgrade()`, queue-full block in `collectDeskTask`, sequential `250ms` pop & completion) in `src/engine/useGameEngine.ts`.
- Updated the Active Task Card (`Queue: X/Y` pill, `Up Next` queued task pills, `Speed / Queue` button) and Skill modal (Task Queue Capacity upgrade card) in `src/App.tsx`, plus Tutorial descriptions in `src/components/TutorialModal.tsx`.
- Ran `tsc --noEmit`, `npm.cmd run build`, `npx.cmd cap sync android`, and `gradlew assembleDebug` (BUILD SUCCESSFUL), updating `SurviveTheCorporateCulture.apk` (6,070,099 bytes).

## [2026-12-18 00:00:15 +06:00]
**Summary:** Switched the Task Queue from FIFO to LIFO (Last In, First Out) so newly collected tasks preempt to the top of the stack while preserving progress on paused tasks below, rebuilt dist/ and SurviveTheCorporateCulture.apk, and restarted the HTTPS preview server on port 5555.
**Changes:**
- Updated `collectDeskTask` in `src/engine/useGameEngine.ts` to prepend newly collected tasks (`[nextQueuedTask, ...taskQueueRef.current]`) and update LIFO stack notices.
- Updated `src/App.tsx` (`Paused Stack (LIFO):` with saved progress on paused items and Skill modal description) and `src/components/TutorialModal.tsx` Step 2 copy.
- Ran `tsc --noEmit`, `npm.cmd run build`, `npx.cmd cap sync android`, and `gradlew assembleDebug` (BUILD SUCCESSFUL), updating `SurviveTheCorporateCulture.apk` (6,070,172 bytes), and restarted `vite preview` on port 5555.

## [2026-12-18 01:04:30 +06:00]
**Summary:** Created Google Drive folder "Survive the Corporate Culture" and uploaded SurviveTheCorporateCulture.apk and play-store-icon-512.png.
**Changes:**
- Created Google Drive folder `Survive the Corporate Culture` (ID: `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`).
- Uploaded `SurviveTheCorporateCulture.apk` (ID: `1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`) and `assets/play-store-icon-512.png` (ID: `1RFn9Wc2THfm-6eRnXsX8oCL_KsFL-BAZ`) into the folder and verified contents via `gdrive readonly ls` and `gdrive readonly url`.

## [2026-12-18 01:09:30 +06:00]
**Summary:** Labeled release as Beta 2.0 across web, Android Gradle, rebuilt APKs, and Google Drive.
**Changes:**
- Updated `package.json` (`2.0.0-beta.0`), `index.html` title, `src/App.tsx` Title Screen ribbon (`Beta 2.0`), and `android/app/build.gradle` (`versionCode 2`, `versionName "Beta 2.0"`).
- Ran `tsc --noEmit`, `npm.cmd run build`, `npx.cmd cap sync android`, and `gradlew assembleDebug` (BUILD SUCCESSFUL), generating `SurviveTheCorporateCulture-Beta-2.0.apk` and updating `SurviveTheCorporateCulture.apk` (5,914,476 bytes).
- Updated and renamed the Google Drive APK (`1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`) to `SurviveTheCorporateCulture-Beta-2.0.apk` inside folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`.

## [2026-12-18 01:26:15 +06:00]
**Summary:** Created v1.0-to-Beta-2.0 release change list (`CHANGELOG-v1-to-Beta-2.0.md`) and uploaded it to Google Drive.
**Changes:**
- Created `i:\game c2\CHANGELOG-v1-to-Beta-2.0.md` detailing all Version 1.0 -> Beta 2.0 changes across visuals, 30 parody companies & story flow, work tiers & LIFO task queue, 30-entry Almanac, tutorial, SQLite accounts, and Android APK.
- Uploaded `CHANGELOG-v1-to-Beta-2.0.md` (`ID: 1oELg-cJ7NVmxpyCl26-2R5emH_hobhwD`) to Google Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` and verified folder contents via `gdrive readonly ls`.

## [2026-12-18 01:35:00 +06:00]
**Summary:** Remediated security flaws F-01 and F-02, completely removed the account/auth system to resolve F-03, built and signed the release APK (`Beta 2.0`), and independently verified all fixes.
**Changes:**
- **F-01 (Release Build & Signing):**
  - Generated PKCS12 RSA-4096 release keystore at `android/release-keystore.p12` (`alias=bdcorp-release`, `CN=BD Corp Studio, OU=Mobile Games, O=BD Corp, L=Dhaka, ST=Dhaka, C=BD`) and `android/keystore.properties`; updated `.gitignore` to ignore `android/keystore.properties`, `*.jks`, `*.p12`, and `*.keystore`.
  - Updated `android/app/build.gradle` with `signingConfigs.release` (v2/v3 signing, v1 disabled, fail-fast if signing config is missing), `buildTypes.release` (`debuggable false`, `minifyEnabled true`, `shrinkResources true`), and `packaging.resources.excludes` stripping `DebugProbesKt.bin` and Kotlin/tooling metadata.
  - Updated `android/app/proguard-rules.pro` to preserve Capacitor/MainActivity/`@JavascriptInterface` classes under R8 and strip `kotlinx.coroutines.debug.**`.
  - Updated `android/app/src/main/AndroidManifest.xml` (`android:allowBackup="false"`, `android:networkSecurityConfig="@xml/network_security_config"`, no `android:debuggable="true"`).
- **F-02 (WebView Mixed Content & Cleartext Hardening):**
  - Updated `capacitor.config.ts` (`allowMixedContent: false`, `webContentsDebuggingEnabled: false`).
  - Created `android/app/src/main/res/xml/network_security_config.xml` (`cleartextTrafficPermitted="false"` with system trust anchors).
  - Updated `android/app/src/main/java/com/bdcorp/survive/MainActivity.java` to enforce `WebSettings.MIXED_CONTENT_NEVER_ALLOW` and disable `setAllowFileAccessFromFileURLs` / `setAllowUniversalAccessFromFileURLs`.
- **F-03 (Complete Auth System Removal):**
  - Deleted `src/engine/accountApi.ts`, `server/accountPlugin.ts`, `server/progressValidator.ts`, and the empty `server/` directory.
  - Updated `vite.config.ts` to remove `accountApiPlugin` import and plugin registration.
  - Updated `src/engine/useGameEngine.ts` and `src/App.tsx` to remove all account/auth state, `AUTH_TOKEN_KEY` (`survive_corp_bd_auth_token_v1`), `/api/*` sync calls, Account buttons, and Account modal UI while keeping local on-device progression intact.
- **Build & Verification:**
  - Ran `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (`dist/assets/index-CS90SolJ.js`), `npx.cmd cap sync android`, and `.\gradlew.bat clean assembleRelease` (`BUILD SUCCESSFUL`), outputting `SurviveTheCorporateCulture-Beta-2.0.apk` and `SurviveTheCorporateCulture.apk` (`2,061,480` bytes, SHA-256 `77D16DAA6781668F09E97FA84A197CD32023BBFBAC6B94539EA2FC88686F6CFD`).
  - Verified via `aapt2`, `apksigner` (v2+v3 verified, `CN=BD Corp Studio`), APK zip/DEX inspection (`DebugProbesKt.bin` absent, R8 `compilation-mode: release`), `assets/capacitor.config.json`, `network_security_config`, and JS bundle scan (zero `/api/auth/`, `/api/progress`, or `survive_corp_bd_auth_token_v1` references).

## [2026-12-18 01:41:30 +06:00]
**Summary:** Remediated findings F-04, F-05, and F-06, archived Beta 2.0 release artifacts into `archive/Beta-2.0/`, upgraded the project and Android build to Version `3.0.0` (`versionCode 3`), and independently verified the signed release APK.
**Changes:**
- **F-04 (Android Backup Exclusion Rules) & Audit Archiving:**
  - Created `android/app/src/main/res/xml/backup_rules.xml` (`<full-backup-content>`) and `android/app/src/main/res/xml/data_extraction_rules.xml` (`<cloud-backup disableIfNoEncryptionCapabilities="true">` and `<device-transfer>`) explicitly excluding `root`, `file`, `database`, `sharedpref`, and `external`.
  - Created `archive/README.md` and `archive/Beta-2.0/`, moving `SurviveTheCorporateCulture-Beta-2.0.apk` and `CHANGELOG-v1-to-Beta-2.0.md` into `archive/Beta-2.0/` for security auditing while keeping the latest major version (`3.0.0`) at the project root.
- **F-05 (Origin Restriction, Self-Hosted Fonts & Strict CSP):**
  - Updated `capacitor.config.ts` with `cordova: { accessOrigins: ['https://localhost'] }` so `res/xml/config.xml` uses `<access origin="https://localhost" />` instead of `<access origin="*" />`.
  - Installed `@fontsource/fredoka` and `@fontsource/nunito` (`^5.3.1`), imported weights (`fredoka` 500/600/700, `nunito` 400/600/700/800) in `src/main.tsx`, and removed all external `fonts.googleapis.com` / `fonts.gstatic.com` `<link>` tags from `index.html`.
  - Added strict `<meta http-equiv="Content-Security-Policy">` (`default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; ...`) to `index.html`.
- **F-06 (FileProvider Removal, Explicit Cleartext Flag & v3.0.0 Version Bump):**
  - Updated `android/app/src/main/AndroidManifest.xml` to set `android:allowBackup="false"`, `android:fullBackupContent="@xml/backup_rules"`, `android:dataExtractionRules="@xml/data_extraction_rules"`, `android:usesCleartextTraffic="false"`, and removed the unused `androidx.core.content.FileProvider` `<provider>` declaration.
  - Deleted `android/app/src/main/res/xml/file_paths.xml`.
  - Bumped version to `3.0.0` across `package.json` (`"version": "3.0.0"`), `index.html`, `src/App.tsx` (`v3.0.0`), and `android/app/build.gradle` (`versionCode 3`, `versionName "3.0.0"`).
- **Build & Verification:**
  - Ran `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build`, `npx.cmd cap sync android`, and `.\gradlew.bat clean assembleRelease` (`BUILD SUCCESSFUL in 59s`), generating `SurviveTheCorporateCulture-3.0.0.apk` and `SurviveTheCorporateCulture.apk` (`2,762,272` bytes, SHA-256 `370A9AE1FDF2A50D4B1B503FB94A4164E06EFDAEBAD5DD8FCE76DC3DE572DA86`).
  - Verified F-01..F-06 on `SurviveTheCorporateCulture-3.0.0.apk` via `aapt2`, `apksigner`, DEX/zip/XML/JS bundle inspection (`26` bundled `.woff2` fonts, zero external font URLs, zero `<access origin="*" />`, zero `FileProvider`/`file_paths`, `allowBackup=false`, `usesCleartextTraffic=false`, `CN=BD Corp Studio` v2/v3 signature, R8 release mode), and verified `archive/Beta-2.0/SurviveTheCorporateCulture-Beta-2.0.apk` (`2,061,480` bytes).

## [2026-12-18 01:42:13 +06:00]
**Summary:** Made all 4 Skill/Wallet upgrades (Work Speed, Task Queue, Auto Health Regen, Promotion Luck) persistent across companies, firing/resignation, and restarts via `localStorage`, cleared only on `resetProgression()` (`#331`–`#334`).
**Changes:**
- `src/engine/useGameEngine.ts` (`@engine`): Added `REGEN_LEVEL_KEY` (`survive_corp_bd_regen_level_v2`) and `LUCK_LEVEL_KEY` (`survive_corp_bd_luck_level_v2`) with `loadRegenLevel`/`saveRegenLevel` and `loadLuckLevel`/`saveLuckLevel`; initialized `regenLevel` & `luckLevel` from `localStorage`; persisted new levels in `buyRegenUpgrade` & `buyLuckUpgrade`; removed the 5 upgrade-reset lines from `startGame()` so all 4 upgrades carry forward across companies and Fired/Resigned restarts; cleared all 4 keys & state only in `resetProgression()`.
- `src/App.tsx` & `src/components/TutorialModal.tsx` (`@ui_periphery`): Updated `handleResetProgress` confirmation prompt to include `upgrades`, added `"Carries forward across companies"` subtitle under Wallet Upgrades in the Skill modal, and appended `"Upgrades carry forward across companies unless you reset progress."` to Step 6 of `TutorialModal.tsx`.
- Verification (`@verifier`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 52 modules transformed), and verified all 4 upgrade keys, purchase persistence, non-reset across runs, `resetProgression()` cleanup, and untouched `v3.0.0` / `package.json` / `index.html` / `android/`.

## [2026-12-18 01:44:42 +06:00]
**Summary:** Rebuilt and overwrote the signed `v3.0.0` release APKs (`SurviveTheCorporateCulture-3.0.0.apk` and `SurviveTheCorporateCulture.apk`) with persistent Skill upgrades and preserved `F-01..F-06` security fixes (`#339`).
**Changes:**
- Web & Capacitor Sync (`@android_pack`): `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, 52 modules), `npx.cmd cap sync android` succeeded; verified post-sync `config.xml` (`<access origin="https://localhost" />`), `AndroidManifest.xml` (`allowBackup="false"`, `usesCleartextTraffic="false"`, `networkSecurityConfig`, no `FileProvider`), and absence of `file_paths.xml`.
- Signed Release Build (`@android_pack`): `.\gradlew.bat clean assembleRelease` succeeded (`BUILD SUCCESSFUL in 47s`, 85 tasks); `apksigner verify --verbose` passed (`v2: true`, `v3: true`, 1 signer).
- Overwritten APKs (`2,762,408` bytes / `2.63 MB`, SHA-256 `87CB0401F74603E165458C5BBF4DDF070DE112EE09E25F247888630856C17B61`):
  - `i:\game c2\SurviveTheCorporateCulture-3.0.0.apk`
  - `i:\game c2\SurviveTheCorporateCulture.apk`

## [2026-12-18 01:46:20 +06:00]
**Summary:** Independently verified the overwritten `v3.0.0` release APKs (`SurviveTheCorporateCulture-3.0.0.apk` and `SurviveTheCorporateCulture.apk`) for hash/version parity, persistent-upgrade bundling, and `F-01..F-06` security compliance (`#342`).
**Changes:**
- Verification (`@verifier`, `build-tools/37.0.0`):
  - **Hash & Version Parity:** Both APKs identical (`2,762,408` bytes, SHA-256 `87CB0401F74603E165458C5BBF4DDF070DE112EE09E25F247888630856C17B61`); `aapt2 dump badging` confirmed `com.bdcorp.survive`, `versionCode='3'`, `versionName='3.0.0'`.
  - **Persistent-Upgrade Bundle:** Verified `assets/public/assets/index-COfpqLNh.js` contains all 4 `v2` upgrade keys (`regen`, `luck`, `work_speed`, `queue_level`) and `"Carries forward across companies"`.
  - **Security Fixes (`F-01..F-06`):** Verified `apksigner` (`v2`/`v3`, `CN=BD Corp Studio`, RSA 4096), no `android:debuggable` / `DebugProbesKt.bin`, `allowMixedContent=false`, `webContentsDebuggingEnabled=false`, `network_security_config`, zero auth/progress API strings, `allowBackup=false` + backup/extraction rules, CSP + 26 bundled `.woff2` fonts + `https://localhost` origin, `usesCleartextTraffic=false`, no `FileProvider`/`file_paths.xml`, and `archive\Beta-2.0\SurviveTheCorporateCulture-Beta-2.0.apk` intact.

## [2026-12-18 01:52:27 +06:00]
**Summary:** Bumped release to `v3.5.0` (`versionCode 4`) for the persistent Skill/Wallet upgrades fix, rebuilt & verified the signed release APKs, and updated the changelog in Google Drive (`#349`, `#351`, `#354`–`#356`).
**Changes:**
- Version Bump (`@ui_periphery`, `@android_pack`): Updated `3.0.0` -> `3.5.0` in `package.json`, `index.html`, and `src/App.tsx`; bumped `versionCode 4` and `versionName "3.5.0"` in `android/app/build.gradle`.
- Signed Release APK & Verification (`@android_pack`, `@verifier`): Built and verified `i:\game c2\SurviveTheCorporateCulture-3.5.0.apk` and `i:\game c2\SurviveTheCorporateCulture.apk` (`2,762,412` bytes / `2.63 MB`, SHA-256 `BBA1F25FBC8D4B41FA27E800EBFF702E35CD040902B0A8EAD77A6D4F931F35CE`); removed superseded `SurviveTheCorporateCulture-3.0.0.apk` from project root; preserved `archive\Beta-2.0\` and all `F-01..F-06` security checks (`v2`/`v3` signing, `allowBackup=false`, `usesCleartextTraffic=false`, CSP + 26 `.woff2` fonts, `https://localhost` origin, no `FileProvider`).
- Release Notes & Google Drive Sync (`@ui_periphery`, `@coordinator`): Created `i:\game c2\CHANGELOG-v1-to-3.5.0.md` and updated & renamed the Google Drive changelog in folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` (file ID `1oELg-cJ7NVmxpyCl26-2R5emH_hobhwD` -> `CHANGELOG-v1-to-3.5.0.md`, `8.5 KB`).

## [2026-12-18 01:55:00 +06:00]
**Summary:** Created dedicated `CHANGELOG-Beta-2.0-to-3.5.0.md` and uploaded it to Google Drive folder `Survive the Corporate Culture`.
**Changes:**
- Created `i:\game c2\CHANGELOG-Beta-2.0-to-3.5.0.md` covering changes from `Beta 2.0` (`versionCode 2`) -> `3.5.0` (`versionCode 4`): persistent Skill/Wallet upgrades fix, F-01..F-06 security remediation, and release packaging/archiving.
- Uploaded to Google Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` as `CHANGELOG-Beta-2.0-to-3.5.0.md` (`5.3 KB`, ID: `1Fix2DN2wv7U0UuaqD-13aElZsUxTk-2Y`).
- Verified folder contents via `gdrive readonly ls` and `gdrive readonly url`.

## [2026-12-18 01:57:00 +06:00]
**Summary:** Copied signed `v3.5.0` release APK to `G:\Audit\Project 1` and removed the superseded `Beta-2.0` APK.
**Changes:**
- Copied `i:\game c2\SurviveTheCorporateCulture-3.5.0.apk` to `G:\Audit\Project 1\SurviveTheCorporateCulture-3.5.0.apk` (`2,762,412` bytes, SHA-256 `BBA1F25FBC8D4B41FA27E800EBFF702E35CD040902B0A8EAD77A6D4F931F35CE`).
- Removed `G:\Audit\Project 1\SurviveTheCorporateCulture-Beta-2.0.apk` while preserving `G:\Audit\Project 1\SECURITY-AUDIT-REPORT.md` (`18,067` bytes).

## [2026-12-18 02:04:00 +06:00]
**Summary:** Remediated informational findings I-01 and I-02, bumped release to `v3.5.1` (`versionCode 5`), rebuilt and verified signed release APKs, replaced `v3.5.0` in root and `G:\Audit\Project 1`, and rescheduled the 10-minute shutdown countdown.
**Changes:**
- **I-01 (`android/app/src/main/AndroidManifest.xml`):** Removed `<uses-permission android:name="android.permission.INTERNET" />` (verified zero `INTERNET` permission in `aapt2 dump permissions`).
- **I-02 (`src/components/TutorialModal.tsx`):** Updated Step 7 from `"Navigation Dock & Optional Accounts"` / SQLite sync copy to `"Navigation Dock & Local Save"` offline on-device copy (`JS_HAS_SQLITE=False`, `JS_HAS_OPTIONAL_ACCOUNTS=False`, `JS_HAS_SIGN_UP=False`).
- **Version `3.5.1` (`versionCode 5`):** Updated `package.json`, `index.html`, `src/App.tsx`, and `android/app/build.gradle`.
- **Signed Release APKs:** Built via `tsc`, `vite build` (`dist/assets/index-BzWRcNE4.js`), `npx.cmd cap sync android`, and `.\gradlew.bat clean assembleRelease` (`BUILD SUCCESSFUL in 57s`). Wrote `SurviveTheCorporateCulture-3.5.1.apk`, `SurviveTheCorporateCulture.apk`, and `G:\Audit\Project 1\SurviveTheCorporateCulture-3.5.1.apk` (`2,762,384` bytes, SHA-256 `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D`), removed `3.5.0` APKs from root & `G:\Audit\Project 1`, preserved `archive/Beta-2.0/` and `G:\Audit\Project 1\SECURITY-AUDIT-REPORT.md`, and verified all F-01..F-06 checks via `aapt2`, `apksigner`, and APK zip inspection.

## [2026-12-18 02:05:30 +06:00]
**Summary:** Uploaded signed `v3.5.1` release APK (`SurviveTheCorporateCulture-3.5.1.apk`) to Google Drive folder `Survive the Corporate Culture`.
**Changes:**
- Uploaded `i:\game c2\SurviveTheCorporateCulture-3.5.1.apk` (`2.6 MB` / `2,762,384` bytes, SHA-256 `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D`) to Google Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`.
- Assigned Drive File ID `1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP` (`https://drive.google.com/file/d/1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP/view?usp=drivesdk`) and verified folder listing via `gdrive readonly ls` & `gdrive readonly url` with all existing files preserved untouched.

## [2026-12-18 02:10:15 +06:00]
**Summary:** Removed the superseded `Beta 2.0` APK from Google Drive so only `v3.5.1` remains.
**Changes:**
- Moved `SurviveTheCorporateCulture-Beta-2.0.apk` (`1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`) to Google Drive trash via `gdrive mutate trash` (without emptying trash).
- Verified Google Drive folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` now contains only `SurviveTheCorporateCulture-3.5.1.apk` (`1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP`, `2.6 MB`), `CHANGELOG-v1-to-3.5.0.md`, `CHANGELOG-Beta-2.0-to-3.5.0.md`, and `play-store-icon-512.png`.

## [2026-12-18 02:12:40 +06:00]
**Summary:** Set up private Google Drive `Older Versions` folder hierarchy, restored `Beta 2.0` APK from trash into `Beta-2.0/`, uploaded `CHANGELOG-v1-to-Beta-2.0.md`, and documented the archive policy.
**Changes:**
- Created private (non-shared) top-level Drive folder `Survive the Corporate Culture - Older Versions` (`1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB`) and `Beta-2.0` subfolder (`197fDvWEQQU41UOsvUb-0wXd70lmvRdWu`).
- Untrashed `SurviveTheCorporateCulture-Beta-2.0.apk` (`1Dz4KA6WoRN2QiJGlxV5dvzQ5hxzLH36N`), moved it into `Beta-2.0/` (`197fDvWEQQU41UOsvUb-0wXd70lmvRdWu`), and uploaded `i:\game c2\archive\Beta-2.0\CHANGELOG-v1-to-Beta-2.0.md` (`1Cwkv5TiqoMx0YSQtAN5ecC5x3S8BiOd-`, `6.0 KB`).
- Verified main Drive folder (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`) contains only `SurviveTheCorporateCulture-3.5.1.apk`, `play-store-icon-512.png`, `CHANGELOG-v1-to-3.5.0.md`, and `CHANGELOG-Beta-2.0-to-3.5.0.md`.
- Updated `i:\game c2\archive\README.md` with the Drive archive folder IDs and non-trashing/private-sharing maintenance rule.


## [2026-12-18 12:40:00 +06:00]
**Summary:** Implemented the first batch of v4 fixes (still keeping release version at `3.5.1` pending remaining v4 issues): persisted and carried forward Wallet BDT across resignations/firings/reloads, fixed exact-zero false bankruptcy and rapid double-tap upgrade spend bugs, and sped up workday shift pacing to `30` minutes per second.
**Changes:**
- `src/engine/useGameEngine.ts`:
  - Added `WALLET_KEY` (`survive_corp_bd_wallet_v2`), `loadWalletBdt()`, `saveWalletBdt()`, initial wallet hydration from `localStorage`, and `stats.walletBdt` sync effect.
  - Updated `startGame()` to carry `statsRef.current.walletBdt` forward across companies, resignations, and firings instead of resetting to `8000`; cleared `WALLET_KEY` and reset to `INITIAL_STATS` (`8000`) only in `resetProgression()`.
  - Updated `getStatZeroEndingId(stats, checkWallet)` and `selectChoice()` / `doNormalTask()` / `doPartTimeJob()` so zero-cost actions with `৳0` balance do not falsely trigger bankruptcy (`ending_5`), while negative expenses hitting `৳0` still do; synchronized `statsRef` across dialogue, normal task, part-time, promotion, and 250ms task-completion handlers.
  - Added synchronous upgrade-level refs (`regenLevelRef`, `luckLevelRef`, `workSpeedLevelRef`, `queueLevelRef`) and `statsRef` balance guards/deductions across `buyRegenUpgrade()`, `buyLuckUpgrade()`, `buyWorkSpeedUpgrade()`, and `buyQueueUpgrade()` to prevent double-spend/negative-wallet races on rapid taps; updated `collectDeskTask()` to use `tasksSubmittedTodayRef.current` and `shiftMinutesRef.current`.
  - Changed the workday shift clock to `SHIFT_MINUTES_PER_TICK = 30` every `SHIFT_TICK_MS = 1000` (replacing `prev + 15` every `1500ms`), moved twist triggering out of the React state updater, synchronized `shiftMinutesRef` / `tasksSubmittedTodayRef`, and prevented rewinding `6:00 PM` back to `5:45 PM` on late task twists.
- `src/App.tsx`, `src/components/EndingModal.tsx`, `src/components/HudBar.tsx`, `src/components/TutorialModal.tsx`:
  - Updated the leaving-time twist banner to `${shiftTimeLabel} • LEAVING-TIME TWIST!`, updated Skill & Tutorial copy to state that Wallet balance and Skill upgrades carry forward across companies/resignations/firings, added a `Carries forward` sub-label to `EndingModal`, and added `minWidth: 0` + `whiteSpace: 'nowrap'` overflow safety on the `HudBar` wallet pill.
- Verification: `npx.cmd tsc --noEmit` (exit 0), `npm.cmd run build` (exit 0, `52 modules transformed`, `dist/assets/index-Dpa20ran.js`), and verified `package.json`, `index.html`, and `android/app/build.gradle` remain untouched at `3.5.1`.


## [2026-12-18 12:43:00 +06:00]
**Summary:** Fixed desk task money rewards to be strictly fixed by the assigning row (`৳500` / `৳1,000` / `৳2,000`, removing `2^n` scaling) and randomized task difficulty (`Light` 10 pts / `Medium` 25 pts / `Heavy` 50 pts) independently of the assigning desk (still at `3.5.1` pending remaining v4 items).
**Changes:**
- `src/engine/useGameEngine.ts`:
  - Replaced `DeskTaskSpec` / `getDeskTaskSpec()` with `TASK_DIFFICULTIES`, `pickRandomTaskDifficulty()`, and `getDeskMoneyReward(deskId)` (`intern`/`contract`/`fulltime`/`am` -> `500`, `manager`/`agm`/`dgm`/`gm` -> `1000`, `vp`/`dmd`/`md` -> `2000`).
  - Updated `collectDeskTask(deskId)` to roll difficulty randomly (`Light Task` 10 pts, `Medium Task` 25 pts, or `Heavy Task` 50 pts) regardless of which desk assigned it, while computing `xpReward` via `getDeskXp(deskId)` (`5` / `10` / `20 XP`) and `moneyReward` via `getDeskMoneyReward(deskId)` without daily `2^n` doubling.
- `src/components/TutorialModal.tsx`:
  - Updated Step 2 (`Office Layout & Fixed Row Rewards`) bullets and SVG illustration to show fixed row XP & BDT payouts (`5 XP • ৳500`, `10 XP • ৳1,000`, `20 XP • ৳2,000`) and explain that task difficulty (`Light 10` / `Medium 25` / `Heavy 50`) is rolled randomly regardless of assigner.
- Verification: `npx.cmd tsc --noEmit` and `npm.cmd run build` exited 0 (`52 modules transformed`, `dist/assets/index-CBrc6lGL.js`); verified zero leftover `getDeskTaskSpec`, `baseMoney`, `doubles (2x)`, or `Math.pow(2, tasksSubmittedToday` references; confirmed `package.json`, `index.html`, and `android/app/build.gradle` remain at `3.5.1`.


## [2026-12-18 12:48:00 +06:00]
**Summary:** Increased each promotion cash bonus to `50%` of the new rank's monthly salary and added a prominent `Promotion Bonus` badge to the "You Are Promoted!" cutscene modal and Step 5 of the Tutorial (still at `3.5.1` pending remaining v4 items).
**Changes:**
- `src/types/game.ts`: Added optional `promotionBonusBdt?: number` to `PromotionSequenceState`.
- `src/engine/useGameEngine.ts`: Updated `startPromotionSequence()` to award `Math.round(promotedRank.salaryBdt * 0.5)` (up from `0.25`) and pass `promotionBonusBdt: bonus` to `setPromotionSequence`.
- `src/App.tsx`: Rendered a warm amber `Promotion Bonus: +৳...` pill directly below the new monthly salary on the `promotionSequence.phase === 'promoted'` cutscene modal.
- `src/components/TutorialModal.tsx`: Added `'Each promotion awards a cash bonus equal to 50% of your new monthly salary!'` to Step 5 (`STEPS[4]`).
- Verification: `npx.cmd tsc --noEmit` and `npm.cmd run build` exited 0 (`52 modules transformed`, `dist/assets/index-cYIB1zmm.js`); verified `salaryBdt * 0.5`, `promotionBonusBdt`, and `Promotion Bonus:` wiring across all edited files with zero leftover `salaryBdt * 0.25`; confirmed `package.json`, `index.html`, and `android/app/build.gradle` remain untouched at `3.5.1`.


## [2026-12-18 12:55:00 +06:00]
**Summary:** Implemented a persistent Resistance Log across all 30 Fired/Resigned endings (`0%` on 1st encounter, `+10%` per prior trigger up to `99%` max by the 11th time) and surfaced it in the Almanac, Ending screen, Promotion/Interview notices, and Tutorial (still at `3.5.1` pending remaining v4 items).
**Changes:**
- `src/types/game.ts`: Added optional `resistedNotice?: string` to `PromotionSequenceState`.
- `src/engine/useGameEngine.ts`:
  - Replaced `getEventAvoidChance()` with exported `getEndingResistanceChance(priorCount)` (`0 -> 0%`, `+10%` per hit, capped at `99%` at `10+` prior hits / 11th attempt).
  - Added synchronous `endingTriggerCountsRef` tracking in `triggerEnding()` and reset in `resetProgression()`.
  - Added `rollEndingResistance(endingId)` and `resolveStatZeroWithResistance(candidateStats, checkWallet)` and wired them across all 11 ending sites covering all 30 endings (`selectChoice` scenario choices, stat-zero checks & end-of-day wallet checks; `doNormalTask` stat-zero checks; `doPartTimeJob` stat-zero & `ending_30` policy-bust checks; `startPromotionSequence` `ending_27`/`ending_28`/`ending_2` checks; `1000ms` desk timer `ending_29` bomb check; `250ms` late-task `ending_2` burnout check; and `selectInterviewChoice` `ending_26` interview rejection check). Removed unused `getStatZeroEndingId`.
- `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx`:
  - Added `endingTriggerCounts` prop to `AlmanacModal` showing `Resistance: X% (MAX)` + hit count + mini progress bar on all unlocked cards and `0% Resistance` on locked cards, plus Resistance Log header subtitle.
  - Added `triggerCount` prop to `EndingModal` displaying `Resistance Log • Hit #N` and `Next Resistance: X%` progress bar.
  - Passed `endingTriggerCounts` & `triggerCount` from `App.tsx`, styled `Resisted ...` interview notices in mint, displayed `promotionSequence.resistedNotice` on the `not_promoted` modal, and updated Tutorial Steps 6 & 7 copy.
- Verification: `npx.cmd tsc --noEmit` and `npm.cmd run build` exited 0 (`52 modules transformed`, `dist/assets/index-D85EGD4V.js`); verified zero leftover `getEventAvoidChance`, `99.99`, or `getStatZeroEndingId` references; confirmed `package.json`, `index.html`, and `android/app/build.gradle` remain untouched at `3.5.1`.


## [2026-12-18 12:59:00 +06:00]
**Summary:** Removed all visible `LIFO` / `Last In, First Out` wording from the UI, notices, and Tutorial while preserving newest-task-first queue behavior (still at `3.5.1` pending remaining v4 items).
**Changes:**
- `src/App.tsx`: Updated `Paused Stack (LIFO):` to `Paused Tasks:`, `'Max LIFO stack hold reached!'` to `'Max task queue reached!'`, and `` `LIFO stack (newest task runs first • ...)` `` to `` `Newest task runs first (...)` ``.
- `src/engine/useGameEngine.ts`: Updated `collectDeskTask()` toast notice from `New top task (LIFO ...)` to `New priority task (...)` while keeping newest-task-first prepending unchanged.
- `src/components/TutorialModal.tsx`: Updated Step 2 bullet to `'New tasks jump to the front of your desk (starts at max 5 hold), and back/equal ranks never assign you jobs!'`.
- Verification: `Select-String` returned `ZERO_LIFO_MATCHES` across `index.html` and `src/`; `npx.cmd tsc --noEmit` and `npm.cmd run build` exited 0 (`52 modules transformed`, `dist/assets/index-Buh245R9.js`).


## [2026-12-18 13:05:00 +06:00]
**Summary:** Replaced fixed per-company Day 1 introductions with a randomized 32-event Bangladeshi corporate Q&A pool (`>= 30` minimum) and non-repeating pair selection (still at `3.5.1` pending remaining v4 items).
**Changes:**
- `src/data/introEvents.ts` (New): Added `DAY1_INTRO_EVENT_POOL` with 32 unique Day 1 Q&A templates (`d1_intro_01` through `d1_intro_32`) dynamically referencing company name, department, location, sector, and culture tier, plus `buildRandomCompanyIntroScenario(company, excludeIds)` pairing 2 distinct events per onboarding.
- `src/engine/useGameEngine.ts`: Replaced fixed `buildCompanyIntroScenario()` with `buildRandomCompanyIntroScenario(currentCompany, recentIntroEventIdsRef.current)` in `beginNewDay()`, added `recentIntroEventIdsRef` rotation (`>= 28` reset) to avoid repeats across companies, and cleared `recentIntroEventIdsRef` in `resetProgression()`.
- Verification: Confirmed `TOTAL_IDS=32`, `UNIQUE_IDS=32`, zero `triggerEndingId` in intro events, zero leftover `buildCompanyIntroScenario` calls; `npx.cmd tsc --noEmit` and `npm.cmd run build` exited 0 (`53 modules transformed`, `dist/assets/index-BV8rCMyk.js`); confirmed `package.json`, `index.html`, and `android/app/build.gradle` remain at `3.5.1`.


## [2026-12-18 13:14:00 +06:00]
**Summary:** Assigned 8 random companies (out of 30) as secret no-telbaji factual-interview companies with 12 factual interview questions and randomized answer ordering, while keeping all "Merit" tags hidden from the player (still at `3.5.1` pending remaining v4 items).
**Changes:**
- `src/data/factualInterviews.ts` (New): Added `FACTUAL_INTERVIEW_QUESTION_POOL` (`fiq_1`–`fiq_12`), each containing 1 factual passing choice (`pass_*`, `15 XP`) and 2 telbaji/flattery/bluffing failing choices (`fail_*`, `0 XP`), using natural interviewer role labels and zero `Merit Test:` prefixes.
- `src/engine/useGameEngine.ts`:
  - Added `FACTUAL_COMPANIES_KEY` (`survive_corp_bd_factual_companies_v1`), `FACTUAL_COMPANY_COUNT = 8`, `pickFactualCompanyIds()`, `saveFactualCompanyIds()`, and `loadFactualCompanyIds()` (persisting 8 randomly picked company IDs in `localStorage` and re-picking 8 fresh companies on `resetProgression()`).
  - Updated `pickRandomInterviewQuestion(excludeId, factual)` to draw from `FACTUAL_INTERVIEW_QUESTION_POOL` for the 8 selected companies and Fisher-Yates shuffle choice order on every question.
  - Wired `isFactual` in `startGame()` and `selectInterviewChoice()` (rejecting telbaji with `'Interview Not Passed! This panel expected a proper, factual answer.'` unless resisted via `ending_26` Resistance Log).
- `src/App.tsx` & `src/components/TutorialModal.tsx`: Kept Merit company tags hidden from the Interview and New Day UI, and updated Step 1 of `TutorialModal.tsx` (`'Watch out: some companies secretly reject telbaji — read carefully and give proper, factual answers when needed!'`).
- Verification: Verified `ZERO_MERIT_UI_TAGS`, `FIQ_COUNT=12 UNIQUE=12 PASS_CHOICES=12 FAIL_CHOICES=24`, `npx.cmd tsc --noEmit` and `npm.cmd run build` exited 0 (`54 modules transformed`, `dist/assets/index-FYn88CtU.js`), and `package.json`, `index.html`, and `android/app/build.gradle` remain at `3.5.1`.


## [2026-12-18 13:20:00 +06:00]
- **Changes**: Added randomly triggered harder ethical-dilemma interview questions across all companies at Level 0 while keeping release metadata at `3.5.1` (`versionCode 5`):
  - `src/data/ethicalInterviews.ts`: Created `ETHICAL_DILEMMA_INTERVIEW_POOL` with 10 unique ethical dilemma scenarios (`eiq_1` through `eiq_10` covering a defective 8% export batch, friend's inflated CV on a hiring panel, a ৳1,00,000 vendor Eid hamper before tender sign-off, a 6-month client billing overcharge bug, an exposed cloud bucket holding 50,000 NID scans, backdating a fire-safety drill log, a junior intern confiding harassment, a lifted competitor pitch deck, an exposed draft layoff sheet, and an uncertified cost-cutting supplier). Each has 1 principled passing choice (`pass_*`, `xpReward: 20`) and 2 realistic unethical/reckless choices (`fail_*`, `xpReward: 0`), natural interviewer roles (`HR Manager`, `Department Head`, `Senior Team Lead`), and no spoiler prefixes.
  - `src/engine/useGameEngine.ts`: Added `ETHICAL_DILEMMA_CHANCE = 0.25`, wired `ETHICAL_DILEMMA_INTERVIEW_POOL` into `pickRandomInterviewQuestion()` across both regular and merit/factual companies with Fisher-Yates choice shuffling, and added ethical-judgment rejection feedback (`'Interview Not Passed! Panel rejected your ethical judgment.'`) for `eiq_*` failures in `selectInterviewChoice()` (preserving `ending_26` Resistance Log rolls).
  - `src/components/TutorialModal.tsx`: Updated Step 1 to note that harder ethical dilemma questions can appear randomly.
- **Verification**: Confirmed `EIQ_COUNT=10`, `UNIQUE_EIQ=10`, `PASS_COUNT=10`, `FAIL_COUNT=20`, `SPOILER_COUNT=0`, `ETHICAL_DILEMMA_CHANCE = 0.25` wiring, untouched `3.5.1` (`versionCode 5`) markers, `npx.cmd tsc --noEmit` (`exit 0`), and `npm.cmd run build` (`exit 0`, 55 modules, `dist/assets/index-BnNLGdIM.js`).


## [2026-12-18 13:32:00 +06:00]
- **Changes**: Composed 2 new background music tracks (3 tracks total), added BGM track switching and persistence, upgraded promotion and fired SFX, and added dedicated resign, promotion-roll, and promotion-denied SFX while keeping version metadata at `3.5.1` (`versionCode 5`):
  - `src/engine/sound.ts`: Added `BGM_TRACKS` (`office_hustle`, `tong_cha_groove` warm F-major/D-minor Dhaka tea-stall bossa, and `deadline_rush` energetic A-minor/Dorian synth crunch), lowpass-filtered BGM/SFX routing (`bgmFilter`, `bgmGain`, `sfxGain`), click-free ramps, `playNoiseBurst()`, `duckBgm()`, persistent pinned track selection (`survive_corp_bd_bgm_track_v1`), `playPromotionRoll()`, `playPromotionDenied()`, upgraded 3-voice `playPromotion()`, dramatic stamp-plus-sad-trombone `playFired()`, and distinct paper-rip/door-thud/sigh/Cmaj7 `playResign()`.
  - `src/engine/useGameEngine.ts`: Exported `bgmTrackIndex`, `bgmTrackName`, `bgmTrackCount`, and `cycleBgmTrack`; dispatched `playResign()` for `RESIGNED` endings vs `playFired()` for `FIRED` endings in `triggerEnding()`; added `skipSfx: true` in `dismissPromotionSequence()` to avoid duplicate firing SFX; wired `playPromotionRoll()`, `playPromotionDenied()`, and resistance `playPing()` in `startPromotionSequence()`; auto-rotated unpinned tracks across companies in `selectInterviewChoice()`; and reset track preference in `resetProgression()`.
  - `src/components/HudBar.tsx` & `src/App.tsx`: Added the HUD BGM track switcher button (`1`–`3` badge), updated title audio toggle copy (`Audio On` / `Audio Off`), and added the title-screen `♪ BGM` switcher button.
- **Verification**: Confirmed `TRACK_DEF_COUNT=3` (`office_hustle`, `tong_cha_groove`, `deadline_rush`), exact array lengths (`HUSTLE_LEAD=32`, `HUSTLE_BASS=32`, `TONG_LEAD=64`, `TONG_HARMONY=64`, `TONG_BASS=64`, `TONG_PERC=64`, `RUSH_LEAD=64`, `RUSH_HARMONY=64`, `RUSH_BASS=64`, `RUSH_PERC=64`), all SFX/BGM wiring in `src/engine/useGameEngine.ts`, untouched `3.5.1` (`versionCode 5`) markers, `npx.cmd tsc --noEmit` (`exit 0`), and `npm.cmd run build` (`exit 0`, `55` modules, `dist/assets/index-OhBU-KDm.js`).


## [2026-12-18 13:48:00 +06:00]
- **Changes**: Expanded the Corporate Endings Almanac from 30 to 33 endings with 3 hidden Easter Eggs (two serious-toned and one Marvel-inspired cosmic snap) while keeping version metadata at `3.5.1` (`versionCode 5`):
  - `src/types/game.ts` & `src/data/endings.ts`: Extended `EndingId` with `ending_31`–`ending_33` and added `isEasterEgg`, `tone` (`'satire' | 'serious' | 'cosmic'`), and `easterEggHint` to `Ending`. Added `ending_31` (`Harassment by Manager`, `RESIGNED`, `tone: 'serious'`), `ending_32` (`Fired for Being Sick`, `FIRED`, `tone: 'serious'`), and `ending_33` (`Thanos Snapped: Position Dusted`, `FIRED`, `tone: 'cosmic'`).
  - `src/data/easterEggEvents.ts`: Created `EASTER_EGG_HARASSMENT_SCENARIO` (`sc_ee_harassment`), `EASTER_EGG_SICK_FIRED_SCENARIO` (`sc_ee_sick_fired`), and `EASTER_EGG_THANOS_SCENARIO` (`sc_ee_thanos_snap`), kept outside regular `SCENARIOS` so they only trigger via Easter Egg conditions.
  - `src/engine/sound.ts`: Added `playSeriousEnding()` (somber minor progression with slow fade for `tone === 'serious'`) and `playThanosSnap()` (snap crack + downward cosmic dust dissolve for `tone === 'cosmic'`).
  - `src/engine/useGameEngine.ts`: Dispatched `playSeriousEnding()` / `playThanosSnap()` in `triggerEnding()`; added `maybePickEasterEggScenario()` across 5 PM twists and low-health task completions plus `ending_32` low-health stat-zero roll in `resolveStatZeroWithResistance()`; added the secret 6-tap Position badge handler (`inspectPositionEasterEgg`, also obeying Resistance Log).
  - `src/components/AlmanacModal.tsx`, `src/components/EndingModal.tsx`, `src/components/HudBar.tsx`, `src/App.tsx`, `src/components/TutorialModal.tsx`: Updated Almanac locked/unlocked cards with `EASTER EGG` badges and mystery hints, styled `EndingModal` in sober slate (`Real-World Note`) for serious endings and cosmic violet (`Cosmic Survival Note`) for #33, wired hidden `onInspectPosition` tap onto the HUD Position badge, and updated tutorial totals to `33` (`+66%` max bonus) mentioning the 3 Easter Eggs.
- **Verification**: Confirmed `ENDINGS_COUNT=33`, `UNIQUE_ENDINGS=33`, `EASTER_EGGS=3`, `SERIOUS=2`, `COSMIC=1`, `STALE_30=0`, `SOUND_EXPORTS=4`, `ENGINE_WIRING=19`, untouched `3.5.1` (`versionCode 5`) version files, `npx.cmd tsc --noEmit` (`exit 0`), and `npm.cmd run build` (`exit 0`, `56` modules, `dist/assets/index-DX65OGCr.js`).


## [2026-12-18 14:00:00 +06:00]
- **Changes**: Renamed all user-facing `"Almanac"` and leftover `"Ledger #"` strings to `"Office Diary"` / `"Diary"` (a familiar everyday term across Bangladesh) while keeping internal identifiers and version `3.5.1` (`versionCode 5`) untouched:
  - `src/components/AlmanacModal.tsx`: Updated heading to `Office Diary` and close button aria-label to `Close Office Diary`.
  - `src/components/EndingModal.tsx`: Updated modal button label to `Office Diary ({unlockedCount}/{totalEndings})`.
  - `src/App.tsx`: Updated Reset Progress confirmation dialog, Promotion Chance breakdown (`+ Office Diary (+{almanacBonus}%)`), and Skill Registry row (`Office Diary: ...`).
  - `src/components/TutorialModal.tsx`: Replaced leftover `Ledger #26`–`#29` and `Almanac` / diagram copy with `Office Diary #26`–`#29`, `Office Diary`, and `Diary (+2%/entry)`.
  - `src/data/endings.ts`: Updated `ending_27` survival tip to reference `Office Diary entries`.
- **Verification**: Confirmed zero rendered user-facing `"Almanac"` strings (`ALMANAC_VISIBLE=2` matching only internal code comments in `src/App.tsx`), `LEDGER_HASH=0`, `DIARY_MATCHES=15`, untouched `3.5.1` (`versionCode 5`) version files, `npx.cmd tsc --noEmit` (`exit 0`), and `npm.cmd run build` (`exit 0`, `56` modules, `dist/assets/index-Cmr7S14P.js`).


## [2026-12-18 14:20:00 +06:00]
- **Summary**: Bumped release to `v4.0.0` (`versionCode 6`), built and verified signed release APKs, archived `3.5.1` locally and in Google Drive's private `Older Versions` folder, and uploaded the `v4.0.0` APK and release changelog to Google Drive.
- **Changes**:
  - Updated version to `4.0.0` (`versionCode 6`) across `package.json`, `index.html`, `src/App.tsx`, and `android/app/build.gradle`.
  - Created `CHANGELOG-3.5.1-to-4.0.0.md` summarizing all v4 gameplay, Resistance Log, interviews, audio, and Office Diary updates.
  - Built production web bundle (`npx.cmd tsc --noEmit` exit 0, `npm.cmd run build` exit 0, `56` modules, `dist/assets/index-C1tZwSbv.js`), synced Capacitor Android (`npx.cmd cap sync android` exit 0), and assembled signed release APK (`.\gradlew.bat clean assembleRelease` exit 0, `1m 27s`).
  - Verified APK via `aapt2` (`com.bdcorp.survive`, `versionCode='6'`, `versionName='4.0.0'`, zero `INTERNET` permission) and `apksigner` (`Verifies`, `v2: true`, `v3: true`).
  - Moved `SurviveTheCorporateCulture-3.5.1.apk` (`2,762,384` bytes, SHA-256 `62153A9570D33EF6F848AB956E800912E7FB2510DE5FB48B30EE264CCCD44D2D`) to `archive/3.5.1/`, updated `archive/README.md`, and staged `SurviveTheCorporateCulture-4.0.0.apk` + `SurviveTheCorporateCulture.apk` (`2,786,364` bytes, SHA-256 `B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76`).
  - Uploaded `SurviveTheCorporateCulture-4.0.0.apk` (ID: `1Rpf1WRQArKxAKkBAJIAW1OhQX4BLkR8i`) and `CHANGELOG-3.5.1-to-4.0.0.md` (ID: `1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe`) to Google Drive folder `Survive the Corporate Culture` (`1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS`), created subfolder `3.5.1` (`1_fBqnTp0wjf0N6ibsz8aPvRPcNGDZjet`) inside private `Survive the Corporate Culture - Older Versions` (`1r__Eha3sfoRc2CWSsJofkz8OEM-0AkbB`), moved `SurviveTheCorporateCulture-3.5.1.apk` (`1bnCvyzYB1ndOQcd09bk3wr8j5y5YSiCP`) into it, and verified final folder listing & URLs via `gdrive readonly ls` and `gdrive readonly url`.


## [2026-12-18 14:27:00 +06:00]
- **Summary**: Enriched `CHANGELOG-3.5.1-to-4.0.0.md` with verified `v4.0.0` APK details (`2,786,364` bytes, SHA-256, signing/security summary) and updated the existing file in place on Google Drive.
- **Changes**:
  - Updated `i:\game c2\CHANGELOG-3.5.1-to-4.0.0.md` (`4,448` bytes) with signed APK size/SHA-256 and `aapt2`/`apksigner` Build & Security Verification summary.
  - Updated Google Drive file `1qJiKFSv0nnuFfg6laAdzqCukZYZ_3jJe` inside folder `1Va3jxZ0R18K43-m-bs2xbqyQ2BmuThCS` in place via `gdrive mutate update` and verified exact `4,448`-byte size match via `gdrive readonly info`.


## [2026-12-18 14:33:00 +06:00]
- **Summary**: Copied signed `v4.0.0` release APK to `G:\Audit\Project 1\SurviveTheCorporateCulture-4.0.0.apk` while preserving existing audit reports and `3.5.1` APK.
- **Verification**: Confirmed exact `2,786,364`-byte size and SHA-256 parity (`B47B16C4B38373EC2262CBD18B25B73F9A1A29E4605648FA3B5AF36F54F4CB76`) against `i:\game c2\SurviveTheCorporateCulture-4.0.0.apk`, alongside preserved `SECURITY-AUDIT-REPORT.md` (`18,067` bytes), `SECURITY-AUDIT-REPORT-3.5.0.md` (`9,071` bytes), and `SurviveTheCorporateCulture-3.5.1.apk` (`2,762,384` bytes) in `G:\Audit\Project 1`.


## [2026-12-18 14:36:00 +06:00]
- **Summary**: Removed superseded `G:\Audit\Project 1\SurviveTheCorporateCulture-3.5.1.apk` while keeping `i:\game c2\archive\3.5.1\SurviveTheCorporateCulture-3.5.1.apk` and Google Drive `Older Versions/3.5.1/` intact.
- **Verification**: Confirmed `AUDIT_351_EXISTS=False`, `ARCHIVE_351_EXISTS=True`, and `G:\Audit\Project 1` now contains only `SurviveTheCorporateCulture-4.0.0.apk` (`2,786,364` bytes), `SECURITY-AUDIT-REPORT.md` (`18,067` bytes), and `SECURITY-AUDIT-REPORT-3.5.0.md` (`9,071` bytes).

## [2026-12-20 12:19:00 +06:00]
**Summary:** Created the security remediation handover document at `hand over/security fix hand over.md`.
**Changes:**
- Created `hand over/security fix hand over.md` documenting F-01 through F-06 fixes, verification evidence, v3.0.0 and archived Beta 2.0 APK checksums, keystore/signing operations (without raw passwords), reproducible PowerShell build/verification runbook, and versioning/logging policies.

## [2026-12-20 12:20:30 +06:00]
**Summary:** Created project handover document through Version `3.5.1` at `i:\game c2\hand over\till 3.5.1 hand over.md`.
**Changes:**
- Created `i:\game c2\hand over\` directory and wrote `till 3.5.1 hand over.md` documenting project overview, `v1.0 -> 3.5.1` release timeline, core mechanics & `localStorage` keys, codebase map, `F-01..F-06` & `I-01..I-02` security remediations, release signing metadata, local/audit/Google Drive artifact layout, Windows PowerShell 5.1 build/verify commands, standing rules, and post-`3.5.1` workspace note.

## [2026-12-20 12:22:00 +06:00]
**Summary:** Updated `hand over/security fix hand over.md` to reflect the current live `v4.0.0` release (`versionCode 6`) and all 8 security remediations (`F-01`..`F-06`, `I-01`, `I-02`).
**Changes:**
- Updated `hand over/security fix hand over.md` with `I-01` (removed `INTERNET` permission) and `I-02` (removed stale account/SQLite tutorial copy), verified SHA-256 checksums for `4.0.0` (root), `archive/3.5.1/`, and `archive/Beta-2.0/`, `G:\Audit\Project 1` & Google Drive archive policies, and updated PowerShell build/verification runbook (`aapt2 dump permissions`).


## [2026-12-20 12:24:00 +06:00]
- **Summary**: Created the v4.0.0 engineering and release handover document at `hand over/v4 hand over.md`.
- **Changes**:
  - Created `i:\game c2\hand over\v4 hand over.md` documenting all `v3.5.1` → `v4.0.0` features and fixes (wallet persistence/carry-forward, shift pacing, fixed row rewards & random difficulty, 50% promotion bonus, unified 33-ending Resistance Log, LIFO removal & Office Diary rename, 32 random Day 1 intro events, 8 hidden merit companies + 12 factual & 10 ethical dilemma interview questions, 3 BGM tracks & upgraded SFX, 3 Easter Egg endings), `src/` inventory, all 14 active `localStorage` keys, verified `v4.0.0` APK checksums, local/audit/Google Drive IDs and URLs, security/signing baseline (without raw secrets), and PowerShell 5.1 release runbook.

## [2026-12-20 12:54:30 +06:00]
**Summary:** Implemented Fix 1 for v5.0.0 — switched desk task XP rewards to difficulty-based values (Light = 2 XP, Medium = 5 XP, Heavy = 10 XP) while keeping row-based fixed BDT payouts, updated tutorial copy, and bumped version markers to `5.0.0` (`versionCode 7`).
**Changes:**
- Modified `src/engine/useGameEngine.ts`: Added `xpReward` to `TASK_DIFFICULTIES` (`light: 2`, `medium: 5`, `heavy: 10`), updated `collectDeskTask` to use `difficulty.xpReward`, removed row-based `getDeskXp()`, and updated `selectChoice` fallback to `taskQueueRef.current[0]?.xpReward ?? NORMAL_TASK_XP`.
- Modified `src/components/TutorialModal.tsx`: Updated Step 2 title, summary, bullets, and SVG illustration to show fixed row BDT payouts (`৳500` / `৳1,000` / `৳2,000`) and difficulty-based XP (`Light: 10 pts, 2 XP`, `Medium: 25 pts, 5 XP`, `Heavy: 50 pts, 10 XP`).
- Modified `package.json`, `index.html`, `src/App.tsx`, and `android/app/build.gradle`: Bumped version markers to `5.0.0` (`versionCode 7`).
- Verified: `npx.cmd tsc --noEmit` and `npm.cmd run build` passed (`exit 0`); zero leftover `getDeskXp` or `4.0.0` matches in active source/config files.

## [2026-12-22 22:58:10 +06:00]
**Summary:** Fixed intermittent game freezes during the promotion sequence and built/verified the signed `v5.0.0` (`versionCode 7`) release APK in `G:\game c2`.
**Changes:**
- Modified `src/engine/useGameEngine.ts`:
  - Gated the auto-promotion `useEffect` on `dayPhase === 'workday' && !isDialogueOpen && !isTutorialOpen` so reaching max XP simultaneously with a `5:45 PM` Leaving-Time Twist or multi-node onboarding/twist dialogue no longer closes the mandatory dialogue and freezes `dayPhase`.
  - Added synchronous `promotionPhaseRef`, `promoRunIdRef`, `setPromoState()`, and `resumeDialogueAfterPromoRef` to eliminate same-tick double-trigger races, chain `'flashing'` -> `'blackout'` -> result timers monotonically, safely handle resolution exceptions before non-critical SFX calls, clear timers on dismiss, and restore any interrupted mandatory dialogue upon dismissing promotion.
  - Added an automatic safety-invariant recovery `useEffect` so `onboarding` or `five_pm_twist` can never stall with `isDialogueOpen === false`, and prevented `closeDialogue()` from closing mandatory phase dialogues.
  - Tightened `canAttemptPromotion` to require `promotionSequence.phase === 'idle'`.
- Modified `src/App.tsx`: Passed `onClose={dayPhase === 'workday' ? closeDialogue : undefined}` to `<DialogueBox />` so mandatory `onboarding` / `five_pm_twist` dialogues cannot be dismissed without selecting a choice.
- Modified `src/index.css`: Changed `.promo-cutscene-overlay` from `position: absolute` to `position: fixed` so promotion overlays and their Continue buttons stay viewport-centered on all Android screens.
- Archived `SurviveTheCorporateCulture-4.0.0.apk` to `archive/4.0.0/SurviveTheCorporateCulture-4.0.0.apk`.
- Built & verified signed R8-minified release APKs (`SurviveTheCorporateCulture-5.0.0.apk` and `SurviveTheCorporateCulture.apk`):
  - `com.bdcorp.survive`, `versionCode='7'`, `versionName='5.0.0'`, `targetSdkVersion:'37'`
  - Size: `2,786,600` bytes; SHA-256: `B220EFBADAE3B31104D3CEC5BA5A1AFAEE6D816157129822C244D1BB6587B493`
  - `aapt2`: zero `INTERNET` permission, `allowBackup=false`, `usesCleartextTraffic=false`, `debuggable` absent, `FileProvider` absent.
  - `apksigner`: `Verifies` (`v1: false`, `v2: true`, `v3: true`, RSA-4096 `CN=BD Corp Studio`, cert SHA-256 `f8bdaa3680f042fda34377155934bbcbe515c8e0488084239e46a0cc31ca9ef7`).

## [2026-12-22 23:04:00 +06:00]
**Summary:** Implemented the N-1 GitHub Releases startup version check and update modal (awaiting the user's `owner/repo` slug before final APK rebuild and GitHub push).
**Changes:**
- Created `src/config/appVersion.ts`: Central `APP_VERSION` (`5.0.0`) and `GITHUB_REPO` placeholder (`''`) with GitHub Releases API/page URL helpers.
- Created `src/engine/versionCheck.ts`: Semver parser/comparator, N-1 policy evaluator (`up_to_date` / `optional` for `N-1` or minor/patch / `required` for `N-2` or older), strict `https://github.com` URL validation, 6s timeout, `survive_corp_bd_skipped_version_v1`, and `survive_corp_bd_latest_release_v1` offline enforcement cache for previously detected mandatory updates.
- Created `src/components/UpdateModal.tsx`: Optional update dialog (`Download Update`, `Later`, `Skip vX`) and non-dismissible mandatory update lock (`Update Required • N-1 Policy`, `Download Update`, `Check Again`).
- Modified `src/App.tsx`: Runs `checkForAppUpdate()` on launch, disables `Start Career` and overlays the required modal when `policy === 'required'`, and shows the optional modal after the intro slideshow when `policy === 'optional'`.
- Modified `index.html`: Added `https://api.github.com` to CSP `connect-src`.
- Modified `android/app/src/main/AndroidManifest.xml`: Re-added `android.permission.INTERNET` for GitHub Releases checking.
- Modified `.gitignore`: Excluded `*.apk`, `archive/`, and `Transcript_Application_Form_Blank.*` from Git history.
- Verified: `npx.cmd tsc --noEmit` and `npm.cmd run build` passed (`exit 0`).

## [2026-12-22 23:10:55 +06:00]
**Summary:** Wired `pheonixsabit/survive-the-corporate-culture` into the N-1 updater, refined the policy to treat any published release version (major, minor, or patch) equally via the GitHub Releases list, added `LICENSE` (All Rights Reserved) and `README.md`, initialized Git, and rebuilt/verified the signed `v5.0.0` (`versionCode 7`) APK.
**Changes:**
- Modified `src/config/appVersion.ts`: Set `GITHUB_REPO = 'pheonixsabit/survive-the-corporate-culture'` and added `getReleasesListApiUrl()`.
- Modified `src/engine/versionCheck.ts`: Switched to fetching `/releases?per_page=30` (ignoring drafts/prereleases), sorting descending by semver, and enforcing N-1 across any version step (`current < sorted[1]` => `'required'`, `current < sorted[0]` => `'optional'`, else `'up_to_date'`), with cached `{ latest, previous }` offline enforcement.
- Modified `src/components/UpdateModal.tsx`: Updated required-update wording from "more than one major version behind" to "more than one version behind".
- Created `LICENSE` (All Rights Reserved) and `README.md`.
- Initialized Git repo on `main` with remote `origin` = `https://github.com/pheonixsabit/survive-the-corporate-culture.git` (secrets, keystores, `certs/*.pem|*.key|*.crt`, `*.apk`, `archive/`, `dist/`, `node_modules/`, and unrelated docs excluded by `.gitignore`).
- Rebuilt & verified signed R8-minified release APKs (`SurviveTheCorporateCulture-5.0.0.apk` and `SurviveTheCorporateCulture.apk`):
  - `com.bdcorp.survive`, `versionCode='7'`, `versionName='5.0.0'`, `targetSdkVersion:'37'`
  - Size: `2,789,212` bytes; SHA-256: `0B99C20D6AC754A53DDF7B45E468E90A565F33F070445C04445768775E7543A2`
  - `aapt2`: `android.permission.INTERNET` declared (for GitHub Releases version check), `allowBackup=false`, `usesCleartextTraffic=false`, `debuggable` absent, `FileProvider` absent.
  - `apksigner`: `Verifies` (`v1: false`, `v2: true`, `v3: true`).

## [2026-12-22 23:12:45 +06:00]
**Summary:** Added automated GitHub Pages deployment workflow for web play and skipped the Android APK update prompt on non-native web builds.
**Changes:**
- Created `.github/workflows/deploy-pages.yml`: Builds `dist/` via Node 22 (`npm ci && npm run build`) and deploys to GitHub Pages on every push to `main` (and manual `workflow_dispatch`).
- Modified `src/engine/versionCheck.ts`: Guarded `checkForAppUpdate()` with `Capacitor.isNativePlatform()` so GitHub Pages players don't see Android APK update prompts while the Android app keeps the full any-version N-1 update check.
- Modified `README.md`: Added the GitHub Pages play link (`https://pheonixsabit.github.io/survive-the-corporate-culture/`).

## [2026-12-22 23:14:15 +06:00]
**Summary:** Re-initialized `G:\game c2\.git` with project-only `sha256` object format (global Git config untouched) and pushed `main` to `https://github.com/pheonixsabit/survive-the-corporate-culture.git`.
**Changes:**
- Re-initialized local `.git` with `git init --object-format=sha256 -b main`.
- Committed `Release v5.0.0: difficulty XP, promotion freeze fix, N-1 GitHub updater, and GitHub Pages` and pushed `origin/main` cleanly (`branch 'main' set up to track 'origin/main'`).

## [2026-12-22 23:18:30 +06:00]
**Summary:** Removed `hand over/` from GitHub (`origin/main`) and added it to `.gitignore` while keeping local copies intact.
**Changes:**
- Modified `.gitignore`: Added `hand over/`.
- Untracked `hand over/security fix hand over.md`, `hand over/till 3.5.1 hand over.md`, and `hand over/v4 hand over.md` via `git rm -r --cached "hand over"`.
- Committed `d7759b0` (`Stop tracking handover files and add to .gitignore`) and pushed to `origin/main` (`8accfe1..d7759b0`).

## [2026-12-22 23:27:00 +06:00]
**Summary:** Replaced the audit APK in `G:\audit\project 1\` with `SurviveTheCorporateCulture-5.0.0.apk` (SHA-256 verified) and added `AUDIT-CONTEXT-5.0.0.md` for the re-audit.
**Changes:**
- Removed superseded `G:\audit\project 1\SurviveTheCorporateCulture-4.0.0.apk` (existing audit reports untouched).
- Copied `G:\game c2\SurviveTheCorporateCulture-5.0.0.apk` to `G:\audit\project 1\SurviveTheCorporateCulture-5.0.0.apk` (`2,789,212` bytes, SHA-256 `0B99C20D6AC754A53DDF7B45E468E90A565F33F070445C04445768775E7543A2`).
- Created `G:\audit\project 1\AUDIT-CONTEXT-5.0.0.md` documenting why the re-audit is needed (`INTERNET` permission + `https://api.github.com` CSP for the any-version N-1 GitHub Releases check), all `v5.0.0` changes, preserved security controls, and recommended audit focus areas.

## [2026-12-22 23:39:15 +06:00]
**Summary:** Remediated `v5.0.0` security audit findings `V5-01` through `V5-04`, rebuilt & verified the hardened signed `v5.0.0` APK (`versionCode 7`), synced it to `G:\audit\project 1\`, updated `AUDIT-CONTEXT-5.0.0.md`, and pushed to GitHub.
**Changes:**
- Modified `src/config/appVersion.ts`: Changed `getReleasesListApiUrl()` from `?per_page=30` to `?per_page=100` (`V5-02`).
- Modified `src/engine/versionCheck.ts`:
  - `V5-01`: Tightened `isSafeGitHubUrl()` to require `https:`, `github.com`, empty `port`/`username`/`password`, and `pathname.startsWith('/<repo>/releases/')`.
  - `V5-03`: Anchored semver regex with `$`, matched `SurviveTheCorporateCulture-*.apk` + `application/vnd.android.package-archive`, and passed `credentials: 'omit'` + `referrerPolicy: 'no-referrer'` to `fetch()`.
  - `V5-04`: Added 6-hour client-side cooldown (`survive_corp_bd_last_update_check_v1`) with `force: true` bypass for manual **Check Again**.
- Modified `src/App.tsx`: Restricted `<UpdateModal />` rendering to `phase === 'title'` (`V5-02`) and passed `force: true` on manual retry.
- Modified `README.md`: Added Privacy Notice disclosing the 6-hour unauthenticated GitHub Releases check (`V5-04`).
- Rebuilt & verified signed R8-minified APK (`SurviveTheCorporateCulture-5.0.0.apk`, `SurviveTheCorporateCulture.apk`, and `G:\audit\project 1\SurviveTheCorporateCulture-5.0.0.apk`):
  - Size: `2,792,876` bytes; SHA-256: `928827C79C1ED1BFC5B56E80E78AF23CEFEDAF3C6F1F6C0DFA7EACD6589597E9`
  - `apksigner`: `Verifies` (`v1: false`, `v2: true`, `v3: true`); `aapt2`: `versionCode='7'`, `versionName='5.0.0'`, only `INTERNET` + `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`.
- Updated `G:\audit\project 1\AUDIT-CONTEXT-5.0.0.md` with new hash and remediation summary (`V5-01`–`V5-05`).

## [2026-12-22 23:41:15 +06:00]
**Summary:** Bumped release to `v5.1.0` (`versionCode 8`), archived `v5.0.0`, rebuilt & verified the signed `v5.1.0` APK, synced to `G:\audit\project 1\`, tagged `v5.1.0`, and pushed to GitHub.
**Changes:**
- Updated version markers to `5.1.0` (`versionCode 8`) in `package.json`, `index.html`, `src/App.tsx`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md`.
- Archived `SurviveTheCorporateCulture-5.0.0.apk` to `archive/5.0.0/SurviveTheCorporateCulture-5.0.0.apk`.
- Built & verified signed R8-minified APK (`SurviveTheCorporateCulture-5.1.0.apk`, `SurviveTheCorporateCulture.apk`, and `G:\audit\project 1\SurviveTheCorporateCulture-5.1.0.apk`):
  - `com.bdcorp.survive`, `versionCode='8'`, `versionName='5.1.0'`, `targetSdkVersion:'37'`
  - Size: `2,792,880` bytes; SHA-256: `2019C126715FE771A0E329A10917664FE789C400574D9788843971F34D586B97`
  - `apksigner`: `Verifies` (`v1: false`, `v2: true`, `v3: true`); `aapt2`: only `INTERNET` + `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`.

## [2026-12-22 23:42:10 +06:00]
**Summary:** Fixed GitHub Pages workflow checkout failure on the SHA-256 repository by upgrading `actions/checkout` to `v5` and explicitly checking out `refs/heads/main`.
**Changes:**
- Modified `.github/workflows/deploy-pages.yml`: Upgraded `actions/checkout@v4` to `actions/checkout@v5` with `ref: refs/heads/main`.

## [2026-12-22 23:42:55 +06:00]
**Summary:** Bumped GitHub Pages workflow Node.js version from `22` to `24`.
**Changes:**
- Modified `.github/workflows/deploy-pages.yml`: Set `node-version: '24'`.

## [2026-12-22 23:49:25 +06:00]
**Summary:** Replaced `actions/checkout@v5` in `.github/workflows/deploy-pages.yml` with explicit `git init --object-format=sha256` shallow fetch to fix `mismatched algorithms: client sha1; server sha256`.
**Changes:**
- Modified `.github/workflows/deploy-pages.yml`: Used explicit `git init --object-format=sha256 -b main` + shallow fetch of `refs/heads/main`.

## [2026-12-22 23:51:55 +06:00]
**Summary:** Fixed `.gitignore` (`data/` -> `/data/`) so `src/data/*.ts` modules are tracked on GitHub and the GitHub Pages build passes.
**Changes:**
- Modified `.gitignore`: Anchored `data/` to `/data/` so root `data/` remains ignored while `src/data/` is committed.
- Committed all `src/data/*.ts` files and pushed to `origin/main`.

## [2026-12-22 23:53:55 +06:00]
**Summary:** Upgraded GitHub Actions in `.github/workflows/deploy-pages.yml` to Node 24-native versions to clear the Node.js 20 deprecation warnings.
**Changes:**
- Modified `.github/workflows/deploy-pages.yml`: `actions/setup-node@v5`, `actions/upload-pages-artifact@v4`, and `actions/deploy-pages@v5`.

## [2026-12-23 00:07:10 +06:00]
**Summary:** Created the local handover document `hand over/v4 to 5.1 hand over.md` covering all changes, security audit fixes (`V5-01`–`V5-05`), GitHub SHA-256 repo setup, GitHub Pages deployment, and verified `v5.1.0` release artifacts.
**Changes:**
- Created `hand over/v4 to 5.1 hand over.md` (gitignored, stays strictly local).


## [2026-12-23 00:15:30 +06:00]
**Summary:** Implemented v6 onboarding/UX polish changes (faster intro slideshow, need-to-know role-based tutorial popups, shorter witty interview questions across all 3 pools, and automatic non-popup company intro). Verified with `tsc` + Vite web build only; no APK compiled and no git push performed.
**Changes:**
- Modified `G:\game c2\src\components\IntroSlideshow.tsx`: Sped up slideshow from 2.0s/slide (8s total) to 1.25s/slide (5s total) with slightly snappier slide animation (`0.24s`).
- Modified `G:\game c2\src\components\TutorialModal.tsx`: Added need-to-know single-card milestone mode (`interview`, `intern_basics`, `first_promotion`, `am_leadership`, `manager_leadership`, `exec_row`) with interactive tap demo on Intern Basics, `Auto-Tips: ON/OFF` toggle, and optional `Full Guide` button; kept full 7-step guide accessible manually.
- Modified `G:\game c2\src\engine\useGameEngine.ts`: Added persistent milestone tracking (`survive_corp_bd_tutorial_milestones_v1`), replaced full-tutorial dump at interview start with contextual need-to-know triggers at interview start, Day 1 workday start, and promotions (`first_promotion`, `am_leadership`, `manager_leadership`, `exec_row`); made Day 1 company intro automatic via notice banner (no blocking `onboarding` dialogue popup); cleared milestone key in `resetProgression()`.
- Modified `G:\game c2\src\App.tsx`: Passed `activeTutorialMilestone` and `openFullTutorialGuide` into `<TutorialModal />`.
- Modified `G:\game c2\src\data\scenarios.ts`, `G:\game c2\src\data\factualInterviews.ts`, `G:\game c2\src\data\ethicalInterviews.ts`: Rewrote all interview questions and choice labels to be short, punchy, and witty while keeping IDs, rewards, effects, and factual/ethical pass-fail logic intact.


## [2026-12-23 00:31:30 +06:00]
**Summary:** Implemented the 6:00 PM uniform 3-way end-of-day randomizer (leave at 6:00 PM, stay to 7:00 PM, or stay to 8:00 PM) plus 6 rigid time-valuing companies that exit at 6:00 PM sharp except on rare emergencies with overtime compensation. Verified with `tsc` + Vite web build only; no APK compiled and no git push performed.
**Changes:**
- Created `G:\game c2\src\data\overtimeEvents.ts`: Added strict uniform 3-way `rollSixPmOutcome()` (`'leave_6pm' | 'stay_7pm' | 'stay_8pm'`) and `buildOvertimeScenario()` supporting standard/forced 7:00 PM (+1 hr) and 8:00 PM (+2 hrs) overtime popups plus rigid-company paid emergency variants (`+৳500` for 1 hr, `+৳1,000` for 2 hrs, zero penalty to decline).
- Modified `G:\game c2\src\engine\useGameEngine.ts`: Added persistent 6-company rigid time-valuing set (`survive_corp_bd_time_rigid_companies_v1`, always includes Heaven company `co_chayapoth_heaven`, excludes Hell company `co_kironmala_hell`, prefers factual merit companies), raised `formatShiftTime()` clamp from `540` to `660` (8:00 PM), extracted `finishDayToNextMorning()` and `triggerSixPmEndOfDay()`, wired both the 6:00 PM clock tick and early task-completion trigger to the new randomizer, and cleared the new storage key in `resetProgression()`.
- Modified `G:\game c2\src\components\HudBar.tsx`: Updated late-shift clock highlight regex to include 7:00 PM and 8:00 PM (`/^(5|6|7|8):/`).


## [2026-12-23 00:36:00 +06:00]
**Summary:** Fixed Level 0 Interview layout so the background `PixelStage` no longer shrinks/squishes, turning the interview question card into a floating bottom sheet that smoothly drops out when a choice is pressed. Verified with `tsc` + Vite web build only; no APK compiled and no git push performed.
**Changes:**
- Modified `G:\game c2\src\App.tsx`: Removed the fixed `175px` preview container in `phase === 'interview'`, expanded `<PixelStage />` to fill the full stage (`flex: 1`, `minHeight: 0`, `position: 'relative'`), floated the interview question/choices card over the bottom of the stage with soft blur and shadow, and added a 190ms drop-out slide animation (`isInterviewDropping`) before advancing via `selectInterviewChoice()`.


## [2026-12-23 00:38:00 +06:00]
**Summary:** Committed and pushed v6 preview updates (`40ecc9e`) to `origin main` for web verification on GitHub Pages; no APK compiled yet.
**Changes:**
- Pushed `8d7e8ae..40ecc9e` (`main -> main`) to `https://github.com/pheonixsabit/survive-the-corporate-culture.git`.


## [2026-12-23 00:43:00 +06:00]
**Summary:** Bumped version to `v6.0.0` (`versionCode 9`), rebuilt web bundle, synced Capacitor Android, and compiled/verified the signed release APK (`SurviveTheCorporateCulture-6.0.0.apk` and `SurviveTheCorporateCulture.apk`).
**Changes:**
- Modified `package.json`, `index.html`, `src/App.tsx`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md` to `6.0.0` (`versionCode 9`).
- Built signed release APK via `gradlew.bat assembleRelease` (`2,782,528` bytes, SHA-256 `110B7BD4B3BDCD02BBA7EAE8A2C9B54B549855416A69A50BEB9CD3B3179E09A1`).
- Verified via `aapt2` (`com.bdcorp.survive`, `versionCode='9'`, `versionName='6.0.0'`, `targetSdkVersion:'37'`, only `INTERNET` + `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`) and `apksigner` (`Verifies`, `v1: false`, `v2: true`, `v3: true`).


## [2026-12-23 00:44:30 +06:00]
**Summary:** Committed and pushed `v6.0.0` release bump (`a11c4f7`) and pushed annotated tag `v6.0.0`. `gh` CLI is not installed locally, so ready-to-publish GitHub Release instructions were provided with `SurviveTheCorporateCulture-6.0.0.apk`.
**Changes:**
- Pushed `40ecc9e..a11c4f7` (`main -> main`) and tag `v6.0.0` to `https://github.com/pheonixsabit/survive-the-corporate-culture.git`.


## [2026-12-23 00:56:00 +06:00]
**Summary:** Released `v6.1.0` (`versionCode 10`) with a minimal floating active task bar and slimmer bottom dock so the office background stays full-size during active tasks. Built/verified signed APK and prepared commit + `v6.1.0` tag push.
**Changes:**
- Modified `G:\game c2\src\App.tsx`: Moved the Active Work Progress Bar inside the relative stage container as a slim floating bottom overlay (~46px tall, single-line header + clickable `Q x/y` pill + 6px progress bar) so it never shrinks `<PixelStage />`.
- Modified `G:\game c2\src\index.css`: Tightened `.bottom-dock` and `.dock-tile` vertical padding for more office stage breathing room.
- Bumped version to `6.1.0` (`versionCode 10`) in `package.json`, `index.html`, `src/App.tsx`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md`.
- Built & verified signed APK `SurviveTheCorporateCulture-6.1.0.apk` / `SurviveTheCorporateCulture.apk` (`2,782,304` bytes, SHA-256 `87B22F8FC74D176BC01336392D568C3216237CEA82B506CB46EA8ED4FFF8BF36`, `v2`/`v3` verified).


## [2026-12-24 00:00:30 +06:00]
**Summary:** Created the `v5.1.0` → `v6.1.0` handover document at `I:\game c2\hand over\v5.1 to 6.1 hand over.md` with verified git commits/tags, APK sizes/SHA-256 hashes, `localStorage` keys, updater behavior, and build environment notes (no secrets included).
**Changes:**
- Created `I:\game c2\hand over\v5.1 to 6.1 hand over.md`.
- Removed accidental empty `G:\game c2\thinking.md` created before confirming the active project returned to `I:\game c2` after server restart.

## [2026-12-24 00:01:15 +06:00]
**Summary:** Audited the full codebase and data integrity (33 unique endings, 0 missing/unused refs, 12 factual / 10 ethical / 10 standard interview questions), fixed remaining gameplay and UI bugs, added Chairman victory celebration, synced 5 PM → 6 PM and Zzz reward copy, and verified with `tsc && vite build`.
**Changes:**
- Modified `src/engine/useGameEngine.ts`: Honored `choice.xpReward` inside `selectChoice`, surfaced `choice.replyText` after `five_pm_twist` choices, and guarded `openDialogue()` against empty `currentNode`/`currentScenario`.
- Modified `src/components/HudBar.tsx`: Added `hasDialogue` prop to disable/dim the conversation button when no dialogue is active, and updated max-rank pill to `Chairman`.
- Modified `src/App.tsx`: Replaced hardcoded `v6.1.0` with `APP_VERSION`, tracked and cleared the interview drop-out timeout via `useRef`, passed `hasDialogue` to `HudBar`, and added a dedicated Chairman victory header in the promotion cutscene card.
- Modified `src/components/IntroSlideshow.tsx`: Updated slide 3 title from `Beat the 5 PM Clock` to `Beat the 6 PM Clock`.
- Modified `src/components/TutorialModal.tsx`: Updated `5:00 PM` to `6:00 PM` and synced Zzz wake rewards to match code (`+10 XP & +2 Politics`).
- Modified `src/index.css`: Removed duplicate `padding` rule on `.dock-tile` so the slimmer v6.1.0 dock padding takes effect.

## [2026-12-24 00:07:00 +06:00]
**Summary:** Implemented UX polish improvements, bumped version to `v7.0.0` (`versionCode 11`), built and verified the web bundle and signed Android release APK (`SurviveTheCorporateCulture-7.0.0.apk` and `SurviveTheCorporateCulture.apk`).
**Changes:**
- Modified `src/App.tsx`: Added first-time intro memory (`survive_corp_bd_intro_seen_v1`), replaced `window.confirm()` with an in-app Reset Progress confirmation sheet, passed `cultureTier` / `isTimeRigid` to `HudBar`, and added a `New Career` button on the Chairman promotion card.
- Modified `src/components/HudBar.tsx`: Displayed compact `Heaven` (`✨`) / `Hell` (`🔥`) indicators and an `OT৳` badge for rigid time-valuing companies.
- Modified `src/components/AlmanacModal.tsx`: Added filter pills (`All`, `Unlocked`, `Locked`, `Easter Eggs`) with counts and an empty state.
- Modified `src/index.css`: Added `@media (prefers-reduced-motion: reduce)` support for modal, flash, stamp, and confetti animations.
- Modified `src/data/companies.ts`, `src/data/introEvents.ts`, and `README.md`: Synced remaining `5 PM` deadline copy to `6 PM`.
- Bumped version to `7.0.0` (`versionCode 11`) in `package.json`, `index.html`, `src/config/appVersion.ts`, `android/app/build.gradle`, and `README.md`.
- Synced Capacitor Android and built signed release APK via `gradlew.bat assembleRelease` (`2,783,468` bytes, SHA-256 `C3B9D037BE1E498783C277AE94F272F93A3879BA7237CE91692D27CED4FCF220`, `v2`/`v3` verified).

## [2026-12-24 01:31:50 +06:00]
**Summary:** Created local handover document `hand over/v6.1 to 7.0 hand over.md` covering all v7.0.0 UX improvements, bug fixes, data audit, JDK build notes, verified APK hashes/signatures, and GitHub Release publishing steps.
**Changes:**
- Created `hand over/v6.1 to 7.0 hand over.md` (gitignored, stays strictly local).

## [2026-12-28 14:21:00 +06:00]
**Summary:** Added full 3-language localization (**English**, **বাংলা / Bangla**, and **Banglish**) across the entire game and bumped the project to major release **v8.0.0** (`versionCode 12`).
**Changes:**
- Created `src/i18n/types.ts`, `src/i18n/LanguageContext.tsx`, `src/i18n/ui.ts`, and `src/i18n/localize.ts`: Full localization engine with `localStorage` persistence (`survive_corp_bd_lang_v1`), dynamic `<html lang>` and `document.title` syncing, and complete UI/tutorial/HUD/modal/engine dictionaries in English, Bangla, and Banglish.
- Created `src/i18n/data/ranksAndTasks.ts`, `src/i18n/data/endings.ts`, `src/i18n/data/companiesAndInterviews.ts`, `src/i18n/data/introEvents.ts`, and `src/i18n/data/scenarios.ts`: Translated all 18 ranks, 5 normal tasks, 33 endings (including 3 Easter eggs), 30 companies, 32 interview questions, 32 Day 1 intro events, and 34 office scenarios into natural Dhaka-style Bangla (`bn`) and Banglish (`banglish`).
- Created `src/components/LanguageSwitcher.tsx`: Tactile 3-pill language switcher (`English` | `বাংলা` | `Banglish`) integrated on the Title screen, Intro Slideshow, and Skill/Settings modal.
- Modified `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/engine/useGameEngine.ts`, `src/data/overtimeEvents.ts`, and UI components (`HudBar`, `DialogueBox`, `EndingModal`, `AlmanacModal`, `TutorialModal`, `IntroSlideshow`, `UpdateModal`): Wired reactive localization and Bengali font fallbacks across all screens and 6 PM overtime events.
- Modified `package.json`, `src/config/appVersion.ts`, `index.html`, `android/app/build.gradle`, and `README.md`: Bumped release version from `v7.0.0` (`versionCode 11`) to `v8.0.0` (`versionCode 12`).
- Verified `npm.cmd run build` (`tsc && vite build`) and `npx.cmd cap sync android` both pass with zero errors.

## [2026-12-28 14:56:00 +06:00]
**Summary:** Built signed Android release APK for **v8.0.0** (`versionCode 12`) and prepared GitHub release notes.
**Changes:**
- Built `android/app/build/outputs/apk/release/app-release.apk` (`com.bdcorp.survive`, `versionCode 12`, `versionName 8.0.0`, 2,883,544 bytes) using Temurin JDK 21 and Gradle `assembleRelease`.
- Copied signed APK to `SurviveTheCorporateCulture-8.0.0.apk` and `SurviveTheCorporateCulture.apk` at the project root.

## [2026-12-28 15:01:00 +06:00]
**Summary:** Committed and pushed `v8.0.0` (`7ef5dbb`) to GitHub `main` and published GitHub Release `v8.0.0` with the signed APK attached.
**Changes:**
- Pushed commit `7ef5dbb` (`Release v8.0.0 (versionCode 12): English, Bangla & Banglish localization`) to `origin/main`.
- Published GitHub Release `v8.0.0` (`https://github.com/pheonixsabit/survive-the-corporate-culture/releases/tag/v8.0.0`) with release notes and `SurviveTheCorporateCulture-8.0.0.apk` attached.

## [2026-12-29 01:27:30 +06:00]
**Summary:** Realigned the 3-language system so **Banglish (`banglish`)** passes through the exact original `v7.0.0` game version untouched, **English (`en`)** displays clean pure English, and **বাংলা (`bn`)** remains full Bengali script (plus added missing `bn` translations for all 6 `FIVE_PM_TWISTS` scenarios and `sc_level0_interview`).
**Changes:**
- Modified `src/i18n/LanguageContext.tsx`: Set default language to `'banglish'` (original game version).
- Modified `src/i18n/types.ts`: Allowed optional fields in translation overlays so pure-English `en` overrides stay minimal.
- Modified `src/i18n/ui.ts`: Restored exact original `v7.0.0` UI strings for `banglish` (`ORIGINAL_BANGLISH_UI`), derived `en` with pure-English overrides (`Tea Stall • Tea Break`, removed `telbaji` and `cha & singara at the corner tong`), and kept `bn` untouched.
- Modified `src/data/overtimeEvents.ts`: Simplified so `banglish` and `en` share the exact original English overtime strings while `bn` uses Bengali.
- Modified `src/i18n/data/ranksAndTasks.ts`, `endings.ts`, `companiesAndInterviews.ts`, `introEvents.ts`, and `scenarios.ts`: Removed redundant rewritten `banglish` blocks, added clean pure-English `en` overlays (replacing Banglish words/honorifics/sentences while keeping Dhaka locations and `৳` currency), preserved all existing `bn` translations, and added `bn` + `en` translations for all 6 `FIVE_PM_TWISTS` scenarios and `sc_level0_interview`.
- Modified `src/i18n/localize.ts` & `src/App.tsx`: Flipped pass-through from `'en'` to `'banglish'`, merged `STANDARD_EN_INTRO_NODES` before company-specific `en` overrides, and updated `interviewScenario.title` & `resistedPrefix` checks.
- Verified `npm.cmd run build` (`tsc && vite build`, bundle shrunk from `642.07 kB` to `605.97 kB`) and `npx.cmd cap sync android` pass with zero errors.

## [2026-12-29 01:52:00 +06:00]
**Summary:** Bumped version to **v8.1.0** (`versionCode 13`), built the signed Android release APK, and prepared release for GitHub.
**Changes:**
- Modified `package.json`, `src/config/appVersion.ts`, `index.html`, `android/app/build.gradle`, and `README.md`: Bumped version from `8.0.0` (`versionCode 12`) to `8.1.0` (`versionCode 13`).
- Built `android/app/build/outputs/apk/release/app-release.apk` (`com.bdcorp.survive`, `versionCode 13`, `versionName 8.1.0`, `2,869,112 bytes`) using Temurin JDK 21 and Gradle `assembleRelease`.
- Copied signed APK to `SurviveTheCorporateCulture-8.1.0.apk` and `SurviveTheCorporateCulture.apk` at the project root.
