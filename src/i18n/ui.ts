import type { CompanySector, SceneContext } from '../types/game';
import type { Language } from './types';

export interface TutorialStepText {
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface IntroSlideText {
  badge: string;
  title: string;
  subtitle: string;
}

export interface UiDictionary {
  common: {
    languageLabel: string;
    close: string;
    cancel: string;
    continue: string;
    back: string;
    next: string;
    skip: string;
    gotIt: string;
    reset: string;
    max: string;
    maxed: string;
    passive: string;
    dayPrefix: string;
    daysSuffix: string;
    coSuffix: string;
    ranksSuffix: string;
    on: string;
    off: string;
  };
  app: {
    gameTitle: string;
    editionLabel: string;
    tagline: string;
    startCareer: string;
    updateRequiredToPlay: string;
    collection: string;
    audioOn: string;
    audioOff: string;
    resetProgress: string;
    tutorial: string;
    replayIntro: string;
    bgmPrefix: string;
  };
  intro: {
    skipArrow: string;
    slides: [IntroSlideText, IntroSlideText, IntroSlideText, IntroSlideText];
  };
  hud: {
    newDay: string;
    day1Intro: string;
    position: string;
    health: string;
    exp: string;
    promotion: string;
    chairmanCrown: string;
    otTooltip: string;
    unmuteSound: string;
    muteSound: string;
    quickDeskWork: string;
    xpFullTooltip: string;
    tutorialGuide: string;
    openConversation: string;
    noActiveConversation: string;
    backToTitle: string;
    switchBgm: (index: number, count: number, name: string) => string;
  };
  dock: {
    ariaLabel: string;
    challenge: string;
    skill: string;
    collection: string;
    partTimeJob: string;
  };
  interview: {
    levelTitle: string;
    target: string;
    heavenBadge: string;
    hellBadge: string;
    defaultTitle: string;
  };
  newDay: {
    pillPrefix: string;
    pastFailures: (count: number) => string;
    clockIn: string;
  };
  dialogue: {
    tapToSkip: string;
    chooseResponse: string;
    closeAria: string;
    day1Banner: string;
    leavingTimeBanner: (timeLabel: string) => string;
    contextHeaders: Record<SceneContext, string>;
  };
  tasksModal: {
    title: string;
    subtitle: (done: number) => string;
    closeAria: string;
  };
  skillModal: {
    title: string;
    closeAria: string;
    maxRank: string;
    promotionChance: (pct: number) => string;
    breakdown: (luck: number, diary: number, stat: number) => string;
    walletUpgrades: string;
    carryForwardNote: string;
    workSpeedTitle: (speed: number) => string;
    workSpeedMax: string;
    workSpeedDesc: string;
    workSpeedBtn: (cost: string) => string;
    taskQueueTitle: (size: number) => string;
    taskQueueMax: string;
    taskQueueDesc: (len: number, max: number) => string;
    taskQueueBtn: (cost: string) => string;
    regenTitle: (lv: number) => string;
    regenDesc: (perTick: number) => string;
    luckTitle: (lv: number) => string;
    luckDesc: (bonus: number) => string;
    luckBtn: (cost: string) => string;
    diaryRowTitle: (unlocked: number, total: number, bonus: number) => string;
    diaryRowDesc: string;
    sanityLabel: string;
    politicsLabel: string;
    bossFavorLabel: string;
    attemptPromotion: (pct: number) => string;
    autoShow: (enabled: boolean) => string;
  };
  promotion: {
    crownedChairman: string;
    appraisalPassed: string;
    beatLadder: string;
    youArePromoted: string;
    salaryLabel: (salary: string) => string;
    promoBonusLabel: (bonus: string) => string;
    newCareer: string;
    appraisalFailed: string;
    notPromoted: string;
    betterLuck: string;
    firedStamp: string;
    defaultFiredReason: string;
  };
  resetModal: {
    dangerZone: string;
    title: string;
    bodyIntro: string;
    bulletWallet: string;
    bulletCareer: string;
    bulletDiary: (unlocked: number, total: number) => string;
    confirmBtn: string;
  };
  endingModal: {
    endingOf: (num: number, total: number) => string;
    easterEgg: string;
    firedStamp: string;
    resignedStamp: string;
    realWorldNote: string;
    cosmicNote: string;
    survivalTip: string;
    survivedLabel: string;
    finalRankLabel: string;
    walletLabel: string;
    carriesForward: string;
    resistanceHit: (count: number) => string;
    nextResistance: (pct: number, isMax: boolean, delta: number) => string;
    playAgain: string;
    officeDiaryBtn: (unlocked: number, total: number) => string;
    titleBtn: string;
  };
  almanac: {
    title: string;
    progressSub: (unlocked: number, total: number, bonus: number) => string;
    collectionProgress: string;
    resistanceInfo: string;
    filterAll: (total: number) => string;
    filterUnlocked: (count: number) => string;
    filterLocked: (count: number) => string;
    filterEaster: (count: number) => string;
    emptyFilter: string;
    lockedBadge: string;
    facedPrefix: string;
    facePrefix: string;
    resistanceLabel: (pct: number, isMax: boolean) => string;
    resistanceShort: (pct: number) => string;
    notePrefix: string;
    tipPrefix: string;
    hiddenEasterText: string;
    hiddenRegularText: string;
  };
  tutorial: {
    skipClose: string;
    autoTipsOn: string;
    autoTipsOff: string;
    fullGuide: string;
    demoCollected: string;
    demoTryTap: string;
    demoAvoided: string;
    demoTapBubble: string;
    demoReset: string;
    demoTapMe: string;
    milestones: {
      interview: TutorialStepText;
      intern_basics: TutorialStepText;
      first_promotion: TutorialStepText;
      am_leadership: TutorialStepText;
      manager_leadership: TutorialStepText;
      exec_row: TutorialStepText;
    };
    steps: TutorialStepText[];
  };
  updateModal: {
    requiredBadge: string;
    optionalBadge: string;
    requiredTitle: string;
    optionalTitle: (ver: string) => string;
    requiredBody: (current: string, latest: string) => string;
    optionalBody: (current: string, latest: string) => string;
    installedLabel: string;
    latestLabel: string;
    preserveNote: string;
    downloadBtn: (ver: string) => string;
    checking: string;
    checkAgain: string;
    later: string;
    skipVer: (ver: string) => string;
  };
  sectors: Record<CompanySector, string>;
  engine: {
    repeatCompanyWithFails: (fails: number) => string;
    repeatCompany: string;
    morningCommutes: string[];
    taskCategories: {
      light: string;
      medium: string;
      heavy: string;
    };
    resistedPrefix: string;
    survivedFiring: (chance: number) => string;
    resistedBurnout: (chance: number) => string;
    notPromotedNotice: (fails: number) => string;
    wokeJunior: string;
    upgradedLuck: (pct: number) => string;
    upgradedSpeed: (speed: number) => string;
    upgradedQueue: (size: number) => string;
    upgradedRegen: (perTick: number) => string;
    progressReset: string;
    clockedIn: (day: number) => string;
    acceptedTask: (catLabel: string, by: string, money: string) => string;
    queuedTask: (len: number, max: number, catLabel: string, by: string, money: string) => string;
    resumingTask: (catLabel: string) => string;
    purpleGlow: string;
    gauntletGleam: string;
  };
}

export function formatOrdinal(n: number, lang: Language): string {
  if (lang === 'bn') {
    if (n === 1) return '১ম';
    if (n === 2) return '২য়';
    if (n === 3) return '৩য়';
    return `${n}তম`;
  }
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function formatOrdinalCo(n: number, lang: Language): string {
  const ord = formatOrdinal(n, lang);
  if (lang === 'bn') return `${ord} কোং`;
  return `${ord} Co.`;
}

export const UI_STRINGS: Record<Language, UiDictionary> = {
  en: {
    common: {
      languageLabel: 'Language',
      close: 'Close',
      cancel: 'Cancel',
      continue: 'Continue',
      back: 'Back',
      next: 'Next',
      skip: 'Skip',
      gotIt: 'Got It!',
      reset: 'Reset',
      max: 'MAX',
      maxed: 'MAXED',
      passive: 'PASSIVE',
      dayPrefix: 'Day',
      daysSuffix: 'Days',
      coSuffix: 'Co.',
      ranksSuffix: 'Ranks',
      on: 'ON',
      off: 'OFF',
    },
    app: {
      gameTitle: 'Survive the Corporate Culture',
      editionLabel: 'Bangladesh Edition',
      tagline: 'Climb from Intern to Chairman in Dhaka without getting fired.',
      startCareer: 'Start Career',
      updateRequiredToPlay: 'Update Required to Play',
      collection: 'Collection',
      audioOn: 'Audio On',
      audioOff: 'Audio Off',
      resetProgress: 'Reset Progress',
      tutorial: 'Tutorial',
      replayIntro: 'Replay Intro',
      bgmPrefix: '♪ BGM',
    },
    intro: {
      skipArrow: 'Skip →',
      slides: [
        {
          badge: '01 / 04 • DHAKA 8:45 AM',
          title: 'Dhaka 8:45 AM',
          subtitle: 'Welcome to the Dhaka corporate grind...',
        },
        {
          badge: '02 / 04 • 6 SECTORS',
          title: '30 Offices Across 6 Sectors',
          subtitle: 'From rare Heaven teams to toxic Hell towers.',
        },
        {
          badge: '03 / 04 • OFFICE RUSH',
          title: 'Beat the 6 PM Clock',
          subtitle: 'Manage Health, Politics, Boss Favor & climb 18 ranks.',
        },
        {
          badge: '04 / 04 • BANGLADESH EDITION',
          title: 'Survive the Corporate Culture',
          subtitle: 'Survive the Bangladeshi industry — Intern to Chairman!',
        },
      ],
    },
    hud: {
      newDay: 'New Day',
      day1Intro: 'Day 1 Intro',
      position: 'Position',
      health: 'Health',
      exp: 'Exp',
      promotion: 'Promotion',
      chairmanCrown: '👑 Chairman',
      otTooltip: 'Time-valuing company: normally exits at 6:00 PM sharp with paid OT on rare emergencies',
      unmuteSound: 'Unmute Sound',
      muteSound: 'Mute Sound',
      quickDeskWork: 'Quick Desk Work',
      xpFullTooltip: 'XP Full! Tap to Attempt Promotion!',
      tutorialGuide: 'Tutorial & Guide',
      openConversation: 'Open Conversation',
      noActiveConversation: 'No active conversation',
      backToTitle: 'Back to Title',
      switchBgm: (i, count, name) => `Switch BGM (${i}/${count}: ${name})`,
    },
    dock: {
      ariaLabel: 'Office Actions',
      challenge: 'Challenge',
      skill: 'Skill',
      collection: 'Collection',
      partTimeJob: 'Part-time job',
    },
    interview: {
      levelTitle: 'Level 0: Job Interview',
      target: 'Target:',
      heavenBadge: 'HEAVEN CULTURE — Supportive Team!',
      hellBadge: 'HELL CULTURE — Toxic Nightmare!',
      defaultTitle: 'Dhaka Job Interview',
    },
    newDay: {
      pillPrefix: 'NEW DAY • DAY',
      pastFailures: (count) => `Past failures at this company: ${count}×`,
      clockIn: 'Clock In (9:00 AM)',
    },
    dialogue: {
      tapToSkip: 'Tap to skip',
      chooseResponse: 'Choose your response',
      closeAria: 'Close conversation',
      day1Banner: 'DAY 1 • DEPT INTRODUCTION',
      leavingTimeBanner: (time) => `${time} • LEAVING-TIME TWIST!`,
      contextHeaders: {
        whatsapp: 'WhatsApp • Office Group',
        office: '#office-floor • Gulshan HQ',
        meeting: '#boardroom • Mandatory Sync',
        tong: 'Tong-er Dokan • Cha Break',
        commute: 'Dhaka Traffic • Biometric Rush',
      },
    },
    tasksModal: {
      title: 'Daily Desk Task List',
      subtitle: (done) => `Tasks Done: ${done} • Senior events trigger randomly`,
      closeAria: 'Close tasks',
    },
    skillModal: {
      title: 'Promotion Factors',
      closeAria: 'Close skill modal',
      maxRank: 'Max Rank',
      promotionChance: (pct) => `Promotion Chance: ${pct}%`,
      breakdown: (luck, diary, stat) =>
        `Base: 0% + Promotion Luck (+${luck}%) + Office Diary (+${diary}%) + Politics & Boss Favor Bonus (+${stat}%).`,
      walletUpgrades: 'Wallet Upgrades',
      carryForwardNote: 'Wallet & upgrades carry forward across companies',
      workSpeedTitle: (speed) => `Work Speed (${speed} / 10 pts/sec)`,
      workSpeedMax: 'Max speed reached!',
      workSpeedDesc: 'Finish Light/Medium/Heavy tasks faster',
      workSpeedBtn: (cost) => `UPGRADE +1 pt/s (৳${cost})`,
      taskQueueTitle: (size) => `Task Queue (${size} / 15 slots)`,
      taskQueueMax: 'Max task queue reached!',
      taskQueueDesc: (len, max) => `Newest task runs first (${len}/${max})`,
      taskQueueBtn: (cost) => `+1 Slot (৳${cost})`,
      regenTitle: (lv) => `Auto Health Regen (Lv.${lv})`,
      regenDesc: (perTick) => `+${perTick} HP / 4s`,
      luckTitle: (lv) => `Promotion Luck (Lv.${lv})`,
      luckDesc: (bonus) => `+${bonus}% (Base 0%)`,
      luckBtn: (cost) => `+5% (৳${cost})`,
      diaryRowTitle: (u, tot, bonus) => `Office Diary: ${u}/${tot} (+${bonus}% Promo)`,
      diaryRowDesc: '+2% promotion chance per unlocked ending',
      sanityLabel: 'Sanity (Health)',
      politicsLabel: 'Office Politics',
      bossFavorLabel: 'Boss Favor',
      attemptPromotion: (pct) => `Attempt Promotion (${pct}%)`,
      autoShow: (enabled) => `Auto-Show: ${enabled ? 'ON' : 'OFF'}`,
    },
    promotion: {
      crownedChairman: '👑 Crowned Chairman!',
      appraisalPassed: 'Appraisal Passed',
      beatLadder: 'You Beat the Corporate Ladder!',
      youArePromoted: 'You Are Promoted!',
      salaryLabel: (s) => `Salary: ৳${s}/mo`,
      promoBonusLabel: (b) => `Promotion Bonus: +৳${b}`,
      newCareer: 'New Career',
      appraisalFailed: 'Appraisal Failed',
      notPromoted: 'Not Promoted',
      betterLuck: 'Better luck next appraisal.',
      firedStamp: 'FIRED!',
      defaultFiredReason: 'HR has deactivated your biometric badge.',
    },
    resetModal: {
      dangerZone: 'Danger Zone',
      title: 'Reset All Progress?',
      bodyIntro: 'This permanently clears your local save on this device:',
      bulletWallet: 'Wallet balance & Skill upgrades',
      bulletCareer: 'Current rank, day & company history',
      bulletDiary: (u, tot) => `Office Diary (${u}/${tot}) & Resistance Log`,
      confirmBtn: 'Reset Everything',
    },
    endingModal: {
      endingOf: (n, tot) => `Ending #${n} of ${tot}`,
      easterEgg: 'EASTER EGG',
      firedStamp: 'FIRED',
      resignedStamp: 'RESIGNED',
      realWorldNote: 'Real-World Note',
      cosmicNote: 'Cosmic Survival Note',
      survivalTip: 'Corporate Survival Tip',
      survivedLabel: 'SURVIVED',
      finalRankLabel: 'FINAL RANK',
      walletLabel: 'WALLET',
      carriesForward: 'Carries forward',
      resistanceHit: (count) => `Resistance Log • Hit #${count}`,
      nextResistance: (pct, isMax, delta) =>
        `Next Resistance: ${pct}%${isMax ? ' MAX' : delta > 0 ? ` (+${delta}%)` : ''}`,
      playAgain: 'Play Again',
      officeDiaryBtn: (u, tot) => `Office Diary (${u}/${tot})`,
      titleBtn: 'Title',
    },
    almanac: {
      title: 'Office Diary',
      progressSub: (u, tot, bonus) => `${u}/${tot} (+${bonus}% promo)`,
      collectionProgress: 'Collection Progress',
      resistanceInfo: 'Resistance Log: Repeat reasons build 0% → 99% resistance (+10%/hit, max at 10×)',
      filterAll: (tot) => `All (${tot})`,
      filterUnlocked: (c) => `Unlocked (${c})`,
      filterLocked: (c) => `Locked (${c})`,
      filterEaster: (c) => `Easter Eggs (${c})`,
      emptyFilter: 'No endings match this filter yet. Keep playing to fill your Office Diary!',
      lockedBadge: 'LOCKED',
      facedPrefix: 'Faced:',
      facePrefix: 'Face:',
      resistanceLabel: (pct, isMax) => `Resistance: ${pct}%${isMax ? ' (MAX)' : ''}`,
      resistanceShort: (pct) => `${pct}% Resistance`,
      notePrefix: 'Note',
      tipPrefix: 'Tip',
      hiddenEasterText: 'Secret Easter Egg waiting to be discovered.',
      hiddenRegularText: 'Hidden corporate fate in Dhaka HQ waiting to be uncovered.',
    },
    tutorial: {
      skipClose: 'Skip / Close',
      autoTipsOn: 'Auto-Tips: ON',
      autoTipsOff: 'Auto-Tips: OFF',
      fullGuide: 'Full Guide',
      demoCollected: '+10 XP Collected!',
      demoTryTap: 'Try tapping the alert:',
      demoAvoided: 'Nice! Bomb avoided.',
      demoTapBubble: 'Tap the yellow (!) bubble',
      demoReset: 'Reset Demo',
      demoTapMe: '! Tap Me',
      milestones: {
        interview: {
          badge: 'Quick Tip • Interview',
          title: 'Level 0: Pass 2 Questions',
          summary: 'Quick Dhaka interview — pick smart answers to land your offer.',
          bullets: [
            '2 random questions per interview. Answer both right to get hired.',
            'Some companies quietly hate flattery (telbaji) — read the vibe!',
            'Fail one and you unlock Office Diary #26.',
          ],
        },
        intern_basics: {
          badge: 'Quick Tip • Intern Basics',
          title: 'Your First Shift',
          summary: 'Just the essentials to survive as an Intern:',
          bullets: [
            'Tap yellow (!) or red (!!) bubbles on senior desks to grab tasks.',
            'Finish tasks before they turn into a Bomb (auto-fired!).',
            'Watch your Health bar & submit before 6:00 PM to stay sharp.',
          ],
        },
        first_promotion: {
          badge: 'New Role Tip • Appraisals',
          title: 'How Promotions Work',
          summary: 'You moved up! Here is how future appraisals scale:',
          bullets: [
            'Base promotion chance starts at 0%. Stack Luck, Politics, Boss Favor & Diary endings (+2% each).',
            'Every promotion pays a bonus equal to 50% of your new salary.',
            '3 failed appraisals in a row — the 4th fires you.',
          ],
        },
        am_leadership: {
          badge: 'New Role Tip • Assistant Manager',
          title: 'Wake Sleeping Juniors (Zzz)',
          summary: 'Leadership unlocked! You now supervise junior staff.',
          bullets: [
            'Watch for floating "z z Z" bubbles on Full-time, Contract & Intern desks.',
            'Tap sleeping juniors to wake them up for free XP (+10) & Politics (+2)!',
          ],
        },
        manager_leadership: {
          badge: 'New Role Tip • Manager',
          title: 'Managing Assistant Managers',
          summary: 'Higher rank, bigger desk: your focus moves up a row.',
          bullets: [
            'Now watch Assistant Managers for "z z Z" bubbles and wake them up.',
            'Seniors above you pay bigger fixed BDT per task (৳1,000 middle, ৳2,000 top).',
          ],
        },
        exec_row: {
          badge: 'New Role Tip • Executive Row',
          title: 'Welcome to the Top Floor',
          summary: 'Only top leadership remains above you now.',
          bullets: [
            'VP/DMD/MD tasks are rarer but pay ৳2,000 each.',
            'Keep Health & Politics steady — Chairman is within reach!',
          ],
        },
      },
      steps: [
        {
          badge: 'Step 1 of 7 • Getting Hired',
          title: 'Welcome & Level 0 Interview',
          summary:
            'Survive the Bangladeshi industry! Every career in Dhaka starts at the interview table — answer 2 quick random questions to earn your ID card.',
          bullets: [
            'Questions are drawn randomly — no two interviews are fixed.',
            'Watch out: some companies secretly reject telbaji, and ethical dilemma questions can appear randomly.',
            'Pass both questions to join as an Intern (or 3 ranks below your last fired rank).',
            'Fail a question and you unlock Office Diary #26 ("Interview Not Passed")!',
          ],
        },
        {
          badge: 'Step 2 of 7 • Office Hierarchy',
          title: 'Office Layout & Task Rewards',
          summary:
            'Your office has 3 rows of desks. Higher rows pay bigger fixed BDT rewards, while task difficulty & XP are rolled randomly!',
          bullets: [
            'Bottom Row (Intern..AM): fixed ৳500 reward.',
            'Middle Row (Manager..GM): fixed ৳1,000 reward.',
            'Top Row (VP, DMD, MD): fixed ৳2,000 reward.',
            'Task difficulty & XP are rolled randomly: Light (10 pts, 2 XP), Medium (25 pts, 5 XP), or Heavy (50 pts, 10 XP).',
            'New tasks jump to the front of your desk (starts at max 5 hold), and back/equal ranks never assign you jobs!',
          ],
        },
        {
          badge: 'Step 3 of 7 • Interactive Demo',
          title: '4-State Overhead Alerts',
          summary:
            'Watch for floating bubbles above senior desks. Tap them fast before they escalate into a career-ending Bomb!',
          bullets: [
            'Yellow (!) -> Fresh task. Tap to collect XP or open a scenario.',
            'Red (!!) -> Urgent! Complete it quickly before time runs out.',
            'Bomb -> Neglect of Duty! Explodes and fires you (Office Diary #29).',
          ],
        },
        {
          badge: 'Step 4 of 7 • Leadership',
          title: 'Managing Zzz Subordinates',
          summary:
            'Once you climb the ladder, junior staff will nod off at their desks with floating "z z Z" bubbles.',
          bullets: [
            'Zzz management unlocks at Assistant Manager (wake Full-time, Contract, Intern).',
            'At Manager+, your focus shifts to waking Assistant Managers.',
            'Tap sleeping subordinates to wake them up for extra XP (+10) & Politics (+2)!',
          ],
        },
        {
          badge: 'Step 5 of 7 • Appraisals',
          title: 'Exp Bar, Cutscenes & Firing Rules',
          summary:
            'Fill your Exp bar to unlock your Appraisal. When ready, tap the glowing Promotion pill in the HUD!',
          bullets: [
            'Cutscene: 3x yellow flash -> blackout -> Promoted, Not Promoted, or Fired.',
            'Each promotion awards a cash bonus equal to 50% of your new monthly salary!',
            'Failing your very first promotion as an Intern gets you Fired (Office Diary #28).',
            'Fail 3 appraisals in a row and the 4th failure fires you (Office Diary #27).',
            'Getting fired lets you re-interview at 3 ranks lower than your last rank.',
          ],
        },
        {
          badge: 'Step 6 of 7 • Strategy',
          title: 'Boosting Promotion Chance (Starts at 0%)',
          summary:
            'Every fresh career starts at 0% base promotion chance. Stack multiple bonuses to pass your appraisal!',
          bullets: [
            'Skill Upgrades: Spend Wallet BDT on Work Speed (1 -> 10 pts/sec), Task Queue Hold (5 -> 15 slots), Promotion Luck (+5%), and Auto Health Regen (+1 HP/4s base).',
            'Stats: Grow Politics & Boss Favor above baseline for extra % bonus.',
            'Collection: Each unlocked Ending adds +2% permanently (33 total = +66% max!).',
            'Resistance Log: All 33 Fired/Resigned reasons build resistance each time you hit them — up to 99% max!',
          ],
        },
        {
          badge: 'Step 7 of 7 • Controls & Saving',
          title: 'Navigation Dock & Local Save',
          summary:
            'Use the 4-tile bottom dock to run your workday — your career, upgrades, and Office Diary save automatically on this device.',
          bullets: [
            'Challenge: Quick daily desk tasks (5 XP each) that can trigger random events.',
            'Skill: Check Promotion %, buy Wallet upgrades, switch language, or reset/adjust tutorial.',
            'Collection: Browse all 33 Fired/Resigned endings (including 3 hidden Easter Eggs!) in your Office Diary.',
            'Part-time job: Drains heavy Health (-24) for extra Wallet BDT and risks getting caught (Office Diary #30!).',
            'Local Save: Everything saves automatically on-device (offline-ready).',
          ],
        },
      ],
    },
    updateModal: {
      requiredBadge: 'Update Required • N-1 Policy',
      optionalBadge: 'New Version Available',
      requiredTitle: 'Please Update to Continue',
      optionalTitle: (ver) => `Update to v${ver}?`,
      requiredBody: (cur, lat) =>
        `Your version (v${cur}) is more than one version behind the latest release (v${lat}). Please install the update to keep playing.`,
      optionalBody: (cur, lat) =>
        `Version v${lat} is available on GitHub. You can update now or keep playing on v${cur}.`,
      installedLabel: 'INSTALLED',
      latestLabel: 'LATEST',
      preserveNote:
        'Your Wallet, Skill upgrades, Office Diary, and Resistance Log are preserved when installing over the existing app.',
      downloadBtn: (ver) => `Download Update (v${ver})`,
      checking: 'Checking...',
      checkAgain: 'Check Again',
      later: 'Later',
      skipVer: (ver) => `Skip v${ver}`,
    },
    sectors: {
      Government: 'Government',
      Bank: 'Bank',
      NBFI: 'NBFI',
      Software: 'Software',
      Vendor: 'Vendor',
      Conglomerate: 'Conglomerate',
    },
    engine: {
      repeatCompanyWithFails: (fails) => `Again in this company! (Failed here ${fails}× before)`,
      repeatCompany: 'Again in this company!',
      morningCommutes: [
        'Bijay Sarani signal was stuck for 45 minutes, but you squeezed onto a Pathao and made the 9:00 AM biometric punch!',
        'Clear Dhaka morning! Grabbed a quick cha & singara at the corner tong before heading up to the floor.',
        'Sudden monsoon drizzle flooded the main road — rickshaw fare doubled, shoes soaked, but attendance is safe!',
        'Farmgate flyover crawled at 5 km/h. Barely slid past the biometric scanner before HR noticed.',
        'Metro Rail was packed, yet you reached the elevator with 2 minutes to spare. Fresh start!',
        'Heavy morning rain + waterlogging! Umbrella flipped inside-out, but you clocked in ready to grind.',
      ],
      taskCategories: {
        light: 'Light Task',
        medium: 'Medium Task',
        heavy: 'Heavy Task',
      },
      resistedPrefix: 'Resisted',
      survivedFiring: (chance) => `Survived firing via ${chance}% Resistance!`,
      resistedBurnout: (chance) => `Resisted Burnout via ${chance}% Resistance!`,
      notPromotedNotice: (fails) => `NOT PROMOTED (${fails}/3)! Keep grinding XP.`,
      wokeJunior: 'Woke up slacking junior! (+10 XP, +2 Politics)',
      upgradedLuck: (pct) => `Upgraded Promotion Luck to +${pct}%!`,
      upgradedSpeed: (speed) => `Work Speed upgraded to ${speed} pts/sec!`,
      upgradedQueue: (size) => `Max Task Queue upgraded to ${size} tasks!`,
      upgradedRegen: (perTick) => `Auto Health Regen upgraded to +${perTick} HP / 4s!`,
      progressReset: 'Progress reset!',
      clockedIn: (day) => `Clocked in at 9:00 AM — Day ${day}!`,
      acceptedTask: (cat, by, money) => `Accepted ${cat} from ${by} (+৳${money})`,
      queuedTask: (len, max, cat, by, money) =>
        `New priority task (${len}/${max}): ${cat} from ${by} (+৳${money})`,
      resumingTask: (cat) => `Resuming: ${cat}`,
      purpleGlow: '✨ A faint purple glow hums around your Position badge...',
      gauntletGleam: '🫰 The Chairman’s Golden Gauntlet gleams... one more tap to snap!',
    },
  },

  bn: {
    common: {
      languageLabel: 'ভাষা',
      close: 'বন্ধ করুন',
      cancel: 'বাতিল',
      continue: 'চালিয়ে যান',
      back: 'পিছনে',
      next: 'পরবর্তী',
      skip: 'এড়িয়ে যান',
      gotIt: 'বুঝেছি!',
      reset: 'রিসেট',
      max: 'সর্বোচ্চ',
      maxed: 'সর্বোচ্চ',
      passive: 'প্যাসিভ',
      dayPrefix: 'দিন',
      daysSuffix: 'দিন',
      coSuffix: 'কোং',
      ranksSuffix: 'টি পদবী',
      on: 'চালু',
      off: 'বন্ধ',
    },
    app: {
      gameTitle: 'কর্পোরেট কালচারে টিকে থাকুন',
      editionLabel: 'বাংলাদেশ সংস্করণ',
      tagline: 'চাকরি না হারিয়ে ঢাকায় ইন্টার্ন থেকে চেয়ারম্যান পর্যন্ত উঠুন।',
      startCareer: 'ক্যারিয়ার শুরু করুন',
      updateRequiredToPlay: 'খেলতে আপডেট প্রয়োজন',
      collection: 'সংগ্রহ',
      audioOn: 'সাউন্ড চালু',
      audioOff: 'সাউন্ড বন্ধ',
      resetProgress: 'প্রোগ্রেস রিসেট',
      tutorial: 'টিউটোরিয়াল',
      replayIntro: 'ইন্ট্রো দেখুন',
      bgmPrefix: '♪ মিউজিক',
    },
    intro: {
      skipArrow: 'এড়িয়ে যান →',
      slides: [
        {
          badge: '০১ / ০৪ • ঢাকা সকাল ৮:৪৫',
          title: 'ঢাকা সকাল ৮:৪৫',
          subtitle: 'ঢাকার কর্পোরেট জীবনে আপনাকে স্বাগতম...',
        },
        {
          badge: '০২ / ০৪ • ৬টি সেক্টর',
          title: '৬টি সেক্টরে ৩০টি অফিস',
          subtitle: 'বিরল হ্যাভেন টিম থেকে টক্সিক হেল টাওয়ার পর্যন্ত।',
        },
        {
          badge: '০৩ / ০৪ • অফিসের তাড়া',
          title: 'সন্ধ্যা ৬টার আগেই শেষ করুন',
          subtitle: 'হেলথ, পলিটিক্স ও বস ফেভার সামলে ১৮টি পদবী পার হন।',
        },
        {
          badge: '০৪ / ০৪ • বাংলাদেশ সংস্করণ',
          title: 'কর্পোরেট কালচারে টিকে থাকুন',
          subtitle: 'বাংলাদেশের কর্পোরেট ইন্ডাস্ট্রিতে টিকে থাকুন — ইন্টার্ন থেকে চেয়ারম্যান!',
        },
      ],
    },
    hud: {
      newDay: 'নতুন দিন',
      day1Intro: '১ম দিন পরিচিতি',
      position: 'পদবী',
      health: 'হেলথ',
      exp: 'অভিজ্ঞতা',
      promotion: 'প্রমোশন',
      chairmanCrown: '👑 চেয়ারম্যান',
      otTooltip: 'সময়নিষ্ঠ কোম্পানি: সাধারণত সন্ধ্যা ৬টায় ছুটি, জরুরি কাজে পেইড ওভারটাইম',
      unmuteSound: 'সাউন্ড চালু করুন',
      muteSound: 'সাউন্ড বন্ধ করুন',
      quickDeskWork: 'দ্রুত ডেস্কের কাজ',
      xpFullTooltip: 'এক্সপি পূর্ণ! প্রমোশনের চেষ্টা করতে ট্যাপ করুন!',
      tutorialGuide: 'টিউটোরিয়াল ও গাইড',
      openConversation: 'কথোপকথন খুলুন',
      noActiveConversation: 'কোনো চলমান কথোপকথন নেই',
      backToTitle: 'মূল পর্দায় ফিরুন',
      switchBgm: (i, count, name) => `মিউজিক বদলান (${i}/${count}: ${name})`,
    },
    dock: {
      ariaLabel: 'অফিস অ্যাকশন',
      challenge: 'চ্যালেঞ্জ',
      skill: 'দক্ষতা',
      collection: 'ডায়েরি',
      partTimeJob: 'পার্ট-টাইম',
    },
    interview: {
      levelTitle: 'লেভেল ০: চাকরির ইন্টারভিউ',
      target: 'লক্ষ্য:',
      heavenBadge: 'হ্যাভেন কালচার — দারুণ সাপোর্টিভ টিম!',
      hellBadge: 'হেল কালচার — ভয়াবহ টক্সিক অফিস!',
      defaultTitle: 'ঢাকা জব ইন্টারভিউ',
    },
    newDay: {
      pillPrefix: 'নতুন দিন • দিন',
      pastFailures: (count) => `এই কোম্পানিতে আগের ব্যর্থতা: ${count} বার`,
      clockIn: 'অফিসে ঢুকুন (সকাল ৯:০০)',
    },
    dialogue: {
      tapToSkip: 'স্কিপ করতে ট্যাপ করুন',
      chooseResponse: 'আপনার উত্তর বেছে নিন',
      closeAria: 'কথোপকথন বন্ধ করুন',
      day1Banner: '১ম দিন • ডিপার্টমেন্ট পরিচিতি',
      leavingTimeBanner: (time) => `${time} • ছুটির সময়ের টুইস্ট!`,
      contextHeaders: {
        whatsapp: 'হোয়াটসঅ্যাপ • অফিস গ্রুপ',
        office: '#অফিস-ফ্লোর • গুলশান হেড অফিস',
        meeting: '#বোর্ডরুম • জরুরি মিটিং',
        tong: 'টংয়ের দোকান • চা বিরতি',
        commute: 'ঢাকার জ্যাম • বায়োমেট্রিক তাড়া',
      },
    },
    tasksModal: {
      title: 'দৈনন্দিন ডেস্কের কাজ',
      subtitle: (done) => `সম্পন্ন কাজ: ${done} • সিনিয়র ইভেন্ট র‍্যান্ডমলি আসে`,
      closeAria: 'কাজের তালিকা বন্ধ করুন',
    },
    skillModal: {
      title: 'প্রমোশন ফ্যাক্টর ও স্কিল',
      closeAria: 'স্কিল মোডাল বন্ধ করুন',
      maxRank: 'সর্বোচ্চ পদবী',
      promotionChance: (pct) => `প্রমোশন সম্ভাবনা: ${pct}%`,
      breakdown: (luck, diary, stat) =>
        `বেস: ০% + প্রমোশন লাক (+${luck}%) + অফিস ডায়েরি (+${diary}%) + পলিটিক্স ও বস ফেভার (+${stat}%)।`,
      walletUpgrades: 'ওয়ালেট আপগ্রেড',
      carryForwardNote: 'ওয়ালেট ও আপগ্রেড পরের কোম্পানিতেও থেকে যায়',
      workSpeedTitle: (speed) => `কাজের গতি (${speed} / ১০ পয়েন্ট/সে.)`,
      workSpeedMax: 'সর্বোচ্চ গতি অর্জিত!',
      workSpeedDesc: 'হালকা/মাঝারি/ভারী কাজ দ্রুত শেষ করুন',
      workSpeedBtn: (cost) => `+১ গতি (৳${cost})`,
      taskQueueTitle: (size) => `টাস্ক কিউ (${size} / ১৫ স্লট)`,
      taskQueueMax: 'সর্বোচ্চ কিউ পূর্ণ!',
      taskQueueDesc: (len, max) => `নতুন কাজ আগে চলে (${len}/${max})`,
      taskQueueBtn: (cost) => `+১ স্লট (৳${cost})`,
      regenTitle: (lv) => `অটো হেলথ রিকভারি (লে.${lv})`,
      regenDesc: (perTick) => `+${perTick} হেলথ / ৪ সে.`,
      luckTitle: (lv) => `প্রমোশন লাক (লে.${lv})`,
      luckDesc: (bonus) => `+${bonus}% (বেস ০%)`,
      luckBtn: (cost) => `+৫% (৳${cost})`,
      diaryRowTitle: (u, tot, bonus) => `অফিস ডায়েরি: ${u}/${tot} (+${bonus}% প্রমোশন)`,
      diaryRowDesc: 'প্রতিটি আনলক করা এন্ডিংয়ে +২% প্রমোশন সম্ভাবনা',
      sanityLabel: 'মানসিক শান্তি (হেলথ)',
      politicsLabel: 'অফিস পলিটিক্স',
      bossFavorLabel: 'বসের সুনজর',
      attemptPromotion: (pct) => `প্রমোশনের চেষ্টা করুন (${pct}%)`,
      autoShow: (enabled) => `অটো-টিপস: ${enabled ? 'চালু' : 'বন্ধ'}`,
    },
    promotion: {
      crownedChairman: '👑 চেয়ারম্যান নির্বাচিত!',
      appraisalPassed: 'অ্যাপ্রাইজাল সফল',
      beatLadder: 'আপনি কর্পোরেট সিঁড়ি জয় করেছেন!',
      youArePromoted: 'আপনার প্রমোশন হয়েছে!',
      salaryLabel: (s) => `বেতন: ৳${s}/মাস`,
      promoBonusLabel: (b) => `প্রমোশন বোনাস: +৳${b}`,
      newCareer: 'নতুন ক্যারিয়ার',
      appraisalFailed: 'অ্যাপ্রাইজাল ব্যর্থ',
      notPromoted: 'প্রমোশন হয়নি',
      betterLuck: 'পরের অ্যাপ্রাইজালে শুভকামনা।',
      firedStamp: 'চাকরিচ্যুত!',
      defaultFiredReason: 'এইচআর আপনার বায়োমেট্রিক কার্ড বন্ধ করে দিয়েছে।',
    },
    resetModal: {
      dangerZone: 'সতর্কতা',
      title: 'সব প্রোগ্রেস মুছে ফেলবেন?',
      bodyIntro: 'এটি আপনার ডিভাইসের লোকাল সেভ স্থায়ীভাবে মুছে ফেলবে:',
      bulletWallet: 'ওয়ালেট ব্যালেন্স ও স্কিল আপগ্রেড',
      bulletCareer: 'বর্তমান পদবী, দিন ও কোম্পানির ইতিহাস',
      bulletDiary: (u, tot) => `অফিস ডায়েরি (${u}/${tot}) ও রেজিস্ট্যান্স লগ`,
      confirmBtn: 'সব রিসেট করুন',
    },
    endingModal: {
      endingOf: (n, tot) => `এন্ডিং #${n} / ${tot}`,
      easterEgg: 'ইস্টার এগ',
      firedStamp: 'চাকরিচ্যুত',
      resignedStamp: 'পদত্যাগ',
      realWorldNote: 'বাস্তব বার্তা',
      cosmicNote: 'কসমিক সারভাইভাল নোট',
      survivalTip: 'কর্পোরেট সারভাইভাল টিপস',
      survivedLabel: 'টিকে ছিলেন',
      finalRankLabel: 'শেষ পদবী',
      walletLabel: 'ওয়ালেট',
      carriesForward: 'পরের বারেও থাকবে',
      resistanceHit: (count) => `রেজিস্ট্যান্স লগ • #${count} বার`,
      nextResistance: (pct, isMax, delta) =>
        `পরবর্তী রেজিস্ট্যান্স: ${pct}%${isMax ? ' সর্বোচ্চ' : delta > 0 ? ` (+${delta}%)` : ''}`,
      playAgain: 'আবার খেলুন',
      officeDiaryBtn: (u, tot) => `অফিস ডায়েরি (${u}/${tot})`,
      titleBtn: 'হোম',
    },
    almanac: {
      title: 'অফিস ডায়েরি',
      progressSub: (u, tot, bonus) => `${u}/${tot} (+${bonus}% প্রমোশন)`,
      collectionProgress: 'সংগ্রহের অগ্রগতি',
      resistanceInfo: 'রেজিস্ট্যান্স লগ: একই কারণে বারবার ফায়ার হলে ০% → ৯৯% প্রতিরোধ তৈরি হয় (+১০%/বার)',
      filterAll: (tot) => `সব (${tot})`,
      filterUnlocked: (c) => `আনলকড (${c})`,
      filterLocked: (c) => `লকড (${c})`,
      filterEaster: (c) => `ইস্টার এগ (${c})`,
      emptyFilter: 'এই ফিল্টারে এখনো কোনো এন্ডিং নেই। অফিস ডায়েরি ভরতে খেলতে থাকুন!',
      lockedBadge: 'লকড',
      facedPrefix: 'মুখোমুখি:',
      facePrefix: 'চরিত্র:',
      resistanceLabel: (pct, isMax) => `রেজিস্ট্যান্স: ${pct}%${isMax ? ' (সর্বোচ্চ)' : ''}`,
      resistanceShort: (pct) => `${pct}% রেজিস্ট্যান্স`,
      notePrefix: 'নোট',
      tipPrefix: 'টিপস',
      hiddenEasterText: 'গোপন ইস্টার এগ আবিষ্কারের অপেক্ষায়।',
      hiddenRegularText: 'ঢাকা অফিসে লুকানো কর্পোরেট পরিণতি উন্মোচনের অপেক্ষায়।',
    },
    tutorial: {
      skipClose: 'বন্ধ করুন',
      autoTipsOn: 'অটো-টিপস: চালু',
      autoTipsOff: 'অটো-টিপস: বন্ধ',
      fullGuide: 'সম্পূর্ণ গাইড',
      demoCollected: '+১০ এক্সপি অর্জিত!',
      demoTryTap: 'অ্যালার্টে ট্যাপ করে দেখুন:',
      demoAvoided: 'দারুণ! বোমা এড়ানো গেছে।',
      demoTapBubble: 'হলুদ (!) বাবলে ট্যাপ করুন',
      demoReset: 'রিসেট ডেমো',
      demoTapMe: '! ট্যাপ করুন',
      milestones: {
        interview: {
          badge: 'কুইক টিপস • ইন্টারভিউ',
          title: 'লেভেল ০: ২টি প্রশ্নে পাস করুন',
          summary: 'ঢাকার জব ইন্টারভিউ — বুদ্ধি করে উত্তর দিয়ে অফার লেটার নিন।',
          bullets: [
            'প্রতি ইন্টারভিউতে ২টি র‍্যান্ডম প্রশ্ন। দুটিই সঠিক হলে চাকরি পাকা।',
            'কিছু কোম্পানি গোপনে তেলবাজি অপছন্দ করে — পরিবেশ বুঝে উত্তর দিন!',
            'একটিতে ফেল করলে অফিস ডায়েরি #২৬ আনলক হবে।',
          ],
        },
        intern_basics: {
          badge: 'কুইক টিপস • ইন্টার্ন বেসিক্স',
          title: 'আপনার প্রথম শিফট',
          summary: 'ইন্টার্ন হিসেবে টিকে থাকার মূল নিয়ম:',
          bullets: [
            'সিনিয়রদের ডেস্কে হলুদ (!) বা লাল (!!) বাবলে ট্যাপ করে কাজ নিন।',
            'বোমা হয়ে বিস্ফোরিত হওয়ার আগেই কাজ শেষ করুন (নইলে চাকরি শেষ!)।',
            'হেলথ বার খেয়াল রাখুন ও সন্ধ্যা ৬টার আগে কাজ জমা দিন।',
          ],
        },
        first_promotion: {
          badge: 'নতুন পদবী • অ্যাপ্রাইজাল',
          title: 'প্রমোশন যেভাবে কাজ করে',
          summary: 'আপনি উপরে উঠেছেন! পরের অ্যাপ্রাইজালের নিয়ম:',
          bullets: [
            'বেস প্রমোশন চান্স ০%। লাক, পলিটিক্স, বস ফেভার ও ডায়েরি এন্ডিং (+২% প্রতিটি) দিয়ে বাড়ান।',
            'প্রতি প্রমোশনে নতুন বেতনের ৫০% বোনাস পাবেন।',
            'টানা ৩ বার ফেল করার পর ৪র্থ বার ব্যর্থ হলে চাকরি যাবে।',
          ],
        },
        am_leadership: {
          badge: 'নতুন পদবী • অ্যাসিস্ট্যান্ট ম্যানেজার',
          title: 'ঘুমন্ত জুনিয়রদের জাগান (Zzz)',
          summary: 'লিডারশিপ আনলক হয়েছে! এখন আপনি জুনিয়রদের দেখভাল করবেন।',
          bullets: [
            'ফুল-টাইম, কন্ট্রাক্ট ও ইন্টার্ন ডেস্কে ভাসমান "z z Z" বাবল লক্ষ্য করুন।',
            'ঘুমন্ত জুনিয়রদের ট্যাপ করে জাগালে ফ্রি এক্সপি (+১০) ও পলিটিক্স (+২) পাবেন!',
          ],
        },
        manager_leadership: {
          badge: 'নতুন পদবী • ম্যানেজার',
          title: 'অ্যাসিস্ট্যান্ট ম্যানেজার সামলানো',
          summary: 'বড় পদবী, বড় ডেস্ক: আপনার নজর এখন উপরের সারিতে।',
          bullets: [
            'এখন অ্যাসিস্ট্যান্ট ম্যানেজারদের "z z Z" বাবল দেখে জাগিয়ে দিন।',
            'উপরের সিনিয়রদের কাজে টাকা বেশি (মাঝারি সারি ৳১,০০০, উপরের সারি ৳২,০০০)।',
          ],
        },
        exec_row: {
          badge: 'নতুন পদবী • এক্সিকিউটিভ ফ্লোর',
          title: 'টপ ফ্লোরে স্বাগতম',
          summary: 'এখন শুধু শীর্ষ নেতৃত্বই আপনার উপরে আছে।',
          bullets: [
            'ভিপি/ডিএমডি/এমডি-র কাজ কম আসে তবে প্রতিটিতে ৳২,০০০ মেলে।',
            'হেলথ ও পলিটিক্স ধরে রাখুন — চেয়ারম্যান পদবী হাতের নাগালেই!',
          ],
        },
      },
      steps: [
        {
          badge: 'ধাপ ১ / ৭ • চাকরি পাওয়া',
          title: 'স্বাগতম ও লেভেল ০ ইন্টারভিউ',
          summary:
            'বাংলাদেশের কর্পোরেট ইন্ডাস্ট্রিতে টিকে থাকুন! ঢাকার প্রতিটি ক্যারিয়ার শুরু হয় ইন্টারভিউ টেবিলে — ২টি র‍্যান্ডম প্রশ্নের সঠিক উত্তর দিন।',
          bullets: [
            'প্রশ্নগুলো র‍্যান্ডমলি আসে — কোনো দুটি ইন্টারভিউ এক নয়।',
            'সাবধান: কিছু কোম্পানি গোপনে তেলবাজি ঘৃণা করে, আর নৈতিক দ্বিধার প্রশ্নও আসতে পারে।',
            'দুটি প্রশ্নেই পাস করলে ইন্টার্ন (অথবা আগের পদবীর ৩ ধাপ নিচে) হিসেবে জয়েন করবেন।',
            'ফেল করলে অফিস ডায়েরি #২৬ ("ইন্টারভিউ পাস করতে পারেননি") আনলক হবে!',
          ],
        },
        {
          badge: 'ধাপ ২ / ৭ • অফিসের ধাপ',
          title: 'অফিস লেআউট ও কাজের পুরস্কার',
          summary:
            'অফিসে ৩ সারি ডেস্ক আছে। উপরের সারি থেকে বেশি টাকা মেলে, আর কাজের ধরন ও এক্সপি র‍্যান্ডম!',
          bullets: [
            'নিচের সারি (ইন্টার্ন..এএম): ফিক্সড ৳৫০০।',
            'মাঝের সারি (ম্যানেজার..জিএম): ফিক্সড ৳১,০০০।',
            'উপরের সারি (ভিপি, ডিএমডি, এমডি): ফিক্সড ৳২,০০০।',
            'কাজের ধরন: হালকা (১০ পয়েন্ট, ২ এক্সপি), মাঝারি (২৫ পয়েন্ট, ৫ এক্সপি), ভারী (৫০ পয়েন্ট, ১০ এক্সপি)।',
            'নতুন কাজ আপনার ডেস্কের শুরুতে চলে আসে (শুরুতে সর্বোচ্চ ৫টি কাজ জমা রাখা যায়)।',
          ],
        },
        {
          badge: 'ধাপ ৩ / ৭ • ইন্টারঅ্যাক্টিভ ডেমো',
          title: '৪-ধাপের মাথার উপরের অ্যালার্ট',
          summary:
            'সিনিয়রদের ডেস্কের উপরের ভাসমান বাবল দেখুন। বোমা হওয়ার আগেই দ্রুত ট্যাপ করুন!',
          bullets: [
            'হলুদ (!) -> নতুন কাজ। ট্যাপ করে কাজ নিন বা ইভেন্ট খুলুন।',
            'লাল (!!) -> জরুরি! সময় শেষ হওয়ার আগেই শেষ করুন।',
            'বোমা -> দায়িত্বে অবহেলা! বিস্ফোরিত হলে চাকরি যাবে (ডায়েরি #২৯)।',
          ],
        },
        {
          badge: 'ধাপ ৪ / ৭ • লিডারশিপ',
          title: 'ঘুমন্ত জুনিয়রদের (Zzz) জাগানো',
          summary:
            'পদবী বাড়লে জুনিয়ররা ডেস্কে ঘুমিয়ে পড়বে আর মাথার উপরে "z z Z" ভাসবে।',
          bullets: [
            'অ্যাসিস্ট্যান্ট ম্যানেজার হলে Zzz ম্যানেজমেন্ট আনলক হয়।',
            'ম্যানেজার+ হলে অ্যাসিস্ট্যান্ট ম্যানেজারদের জাগাতে হবে।',
            'ঘুমন্তদের ট্যাপ করলে ফ্রি +১০ এক্সপি ও +২ পলিটিক্স মেলে!',
          ],
        },
        {
          badge: 'ধাপ ৫ / ৭ • অ্যাপ্রাইজাল',
          title: 'এক্সপি বার, কাটসিন ও ছাঁটাই নিয়ম',
          summary:
            'এক্সপি বার পূর্ণ হলে উপরের ঝলমলে প্রমোশন বাটনে ট্যাপ করে অ্যাপ্রাইজাল দিন!',
          bullets: [
            'কাটসিন: ৩ বার হলুদ ফ্ল্যাশ -> ব্ল্যাকআউট -> প্রমোশন, ব্যর্থ, বা চাকরিচ্যুত।',
            'প্রতি প্রমোশনে নতুন বেতনের ৫০% ক্যাশ বোনাস পাবেন!',
            'ইন্টার্ন হিসেবে প্রথম প্রমোশনেই ফেল করলে চাকরি যাবে (ডায়েরি #২৮)।',
            'টানা ৩ বার ফেলের পর ৪র্থ বার ব্যর্থ হলে ছাঁটাই (ডায়েরি #২৭)।',
            'চাকরি গেলে আগের পদবীর ৩ ধাপ নিচে আবার ইন্টারভিউ দিতে পারবেন।',
          ],
        },
        {
          badge: 'ধাপ ৬ / ৭ • কৌশল',
          title: 'প্রমোশন চান্স বাড়ানো (শুরু ০%)',
          summary:
            'প্রতিটি নতুন ক্যারিয়ারে বেস প্রমোশন চান্স ০%। একাধিক বোনাস জমিয়ে অ্যাপ্রাইজাল পাস করুন!',
          bullets: [
            'স্কিল আপগ্রেড: কাজের গতি, টাস্ক কিউ, প্রমোশন লাক (+৫%) ও অটো হেলথ রিকভারি কিনুন।',
            'স্ট্যাটস: পলিটিক্স ও বস ফেভার বাড়ালে অতিরিক্ত % বোনাস মেলে।',
            'ডায়েরি: প্রতিটি আনলক করা এন্ডিং স্থায়ীভাবে +২% যোগ করে (৩৩টি = সর্বোচ্চ +৬৬%)।',
            'রেজিস্ট্যান্স লগ: একই কারণে বারবার চাকরি গেলে ৯৯% পর্যন্ত প্রতিরোধ ক্ষমতা তৈরি হয়!',
          ],
        },
        {
          badge: 'ধাপ ৭ / ৭ • কন্ট্রোল ও সেভ',
          title: 'নিচের ডক ও লোকাল সেভ',
          summary:
            'নিচের ৪টি বাটন দিয়ে অফিস চালান — আপনার ক্যারিয়ার, আপগ্রেড ও ডায়েরি অটোমেটিক সেভ হয়।',
          bullets: [
            'চ্যালেঞ্জ: দ্রুত দৈনন্দিন ডেস্কের কাজ (প্রতিটি ৫ এক্সপি) ও র‍্যান্ডম ইভেন্ট।',
            'দক্ষতা: প্রমোশন %, ওয়ালেট আপগ্রেড, ভাষা পরিবর্তন ও টিউটোরিয়াল সেটিংস।',
            'ডায়েরি: সব ৩৩টি এন্ডিং (৩টি গোপন ইস্টার এগসহ!) ও রেজিস্ট্যান্স লগ দেখুন।',
            'পার্ট-টাইম: বেশি হেলথ (-২৪) খরচ করে বাড়তি টাকা আয়, তবে ধরা পড়ার ঝুঁকি আছে (ডায়েরি #৩০!)।',
            'লোকাল সেভ: সব ডেটা অফলাইনে আপনার ডিভাইসেই নিরাপদ থাকে।',
          ],
        },
      ],
    },
    updateModal: {
      requiredBadge: 'আপডেট আবশ্যক • N-1 নীতি',
      optionalBadge: 'নতুন ভার্সন এসেছে',
      requiredTitle: 'খেলতে আপডেট করুন',
      optionalTitle: (ver) => `v${ver}-এ আপডেট করবেন?`,
      requiredBody: (cur, lat) =>
        `আপনার ভার্সন (v${cur}) সর্বশেষ রিলিজ (v${lat}) থেকে একের বেশি ভার্সন পুরোনো। খেলা চালিয়ে যেতে আপডেট ইনস্টল করুন।`,
      optionalBody: (cur, lat) =>
        `GitHub-এ ভার্সন v${lat} পাওয়া যাচ্ছে। আপনি এখনই আপডেট করতে পারেন বা v${cur}-এ খেলতে পারেন।`,
      installedLabel: 'ইনস্টলড',
      latestLabel: 'সর্বশেষ',
      preserveNote:
        'আগের অ্যাপের উপর ইনস্টল করলে আপনার ওয়ালেট, স্কিল আপগ্রেড, অফিস ডায়েরি ও রেজিস্ট্যান্স লগ অক্ষত থাকবে।',
      downloadBtn: (ver) => `আপডেট ডাউনলোড (v${ver})`,
      checking: 'যাচাই চলছে...',
      checkAgain: 'আবার যাচাই করুন',
      later: 'পরে',
      skipVer: (ver) => `v${ver} এড়ান`,
    },
    sectors: {
      Government: 'সরকারি',
      Bank: 'ব্যাংক',
      NBFI: 'এনবিএফআই',
      Software: 'সফটওয়্যার',
      Vendor: 'ভেন্ডর',
      Conglomerate: 'কংগ্লোমারেট',
    },
    engine: {
      repeatCompanyWithFails: (fails) => `আবারও এই কোম্পানিতে! (আগে ${fails} বার ব্যর্থ)`,
      repeatCompany: 'আবারও এই কোম্পানিতে!',
      morningCommutes: [
        'বিজয় সরণি সিগন্যালে ৪৫ মিনিট আটকে ছিলেন, তবু পাঠাও নিয়ে ঠিক ৯:০০ টায় বায়োমেট্রিক পাঞ্চ করেছেন!',
        'দারুণ সকালের ঢাকা! ফ্লোরে ওঠার আগে কোণের টং থেকে এক কাপ চা আর সিঙ্গারা সেরে নিলেন।',
        'হঠাৎ বৃষ্টিতে রাস্তায় হাঁটু পানি — রিকশা ভাড়া দ্বিগুণ, জুতো ভিজে একাকার, তবে অ্যাটেনডেন্স সেফ!',
        'ফার্মগেট ফ্লাইওভারে গাড়ি চলছে ৫ কিমি/ঘণ্টায়। এইচআর দেখার আগেই কোনোমতে পাঞ্চ করে ঢুকলেন।',
        'মেট্রোরেলে তিল ধারণের ঠাঁই নেই, তবু ২ মিনিট হাতে নিয়ে লিফটে পৌঁছালেন। দারুণ শুরু!',
        'সকালের ভারী বৃষ্টি আর জলাবদ্ধতা! ছাতা উল্টে গেছে, তবু কাজের জন্য হাজির।',
      ],
      taskCategories: {
        light: 'হালকা কাজ',
        medium: 'মাঝারি কাজ',
        heavy: 'ভারী কাজ',
      },
      resistedPrefix: 'প্রতিরোধ সফল',
      survivedFiring: (chance) => `${chance}% রেজিস্ট্যান্সের জোরে ছাঁটাই থেকে বেঁচে গেলেন!`,
      resistedBurnout: (chance) => `${chance}% রেজিস্ট্যান্সের জোরে বার্নআউট সামলে নিলেন!`,
      notPromotedNotice: (fails) => `প্রমোশন হয়নি (${fails}/৩)! এক্সপি বাড়াতে থাকুন।`,
      wokeJunior: 'ঘুমন্ত জুনিয়রকে জাগিয়ে দিলেন! (+১০ এক্সপি, +২ পলিটিক্স)',
      upgradedLuck: (pct) => `প্রমোশন লাক +${pct}%-এ আপগ্রেড হয়েছে!`,
      upgradedSpeed: (speed) => `কাজের গতি ${speed} পয়েন্ট/সে.-এ আপগ্রেড হয়েছে!`,
      upgradedQueue: (size) => `সর্বোচ্চ টাস্ক কিউ ${size}টি কাজে আপগ্রেড হয়েছে!`,
      upgradedRegen: (perTick) => `অটো হেলথ রিকভারি +${perTick} হেলথ / ৪ সে.-এ আপগ্রেড হয়েছে!`,
      progressReset: 'সব প্রোগ্রেস রিসেট হয়েছে!',
      clockedIn: (day) => `সকাল ৯:০০ টায় অফিসে ঢুকলেন — দিন ${day}!`,
      acceptedTask: (cat, by, money) => `${by}-এর ${cat} নিয়েছেন (+৳${money})`,
      queuedTask: (len, max, cat, by, money) =>
        `নতুন জরুরি কাজ (${len}/${max}): ${by}-এর ${cat} (+৳${money})`,
      resumingTask: (cat) => `আবার শুরু: ${cat}`,
      purpleGlow: '✨ আপনার পদবী ব্যাজের চারপাশে হালকা বেগুনি আভা ঝলকাচ্ছে...',
      gauntletGleam: '🫰 চেয়ারম্যানের গোল্ডেন গন্টলেট চকচক করছে... আর একবার ট্যাপ করলেই স্ন্যাপ!',
    },
  },

  banglish: {
    common: {
      languageLabel: 'Bhasha',
      close: 'Bondho',
      cancel: 'Cancel',
      continue: 'Chaliye Jao',
      back: 'Pichone',
      next: 'Poroborti',
      skip: 'Skip',
      gotIt: 'Bujhechi!',
      reset: 'Reset',
      max: 'MAX',
      maxed: 'MAXED',
      passive: 'PASSIVE',
      dayPrefix: 'Din',
      daysSuffix: 'Din',
      coSuffix: 'Co.',
      ranksSuffix: 'Ranks',
      on: 'ON',
      off: 'OFF',
    },
    app: {
      gameTitle: 'Survive the Corporate Culture',
      editionLabel: 'Bangladesh Edition',
      tagline: 'Fire na hoye Dhaka-te Intern theke Chairman porjonto utho.',
      startCareer: 'Career Shuru Koro',
      updateRequiredToPlay: 'Khelte Update Lagbe',
      collection: 'Collection',
      audioOn: 'Audio On',
      audioOff: 'Audio Off',
      resetProgress: 'Reset Progress',
      tutorial: 'Tutorial',
      replayIntro: 'Intro Dekho',
      bgmPrefix: '♪ BGM',
    },
    intro: {
      skipArrow: 'Skip →',
      slides: [
        {
          badge: '01 / 04 • DHAKA 8:45 AM',
          title: 'Dhaka Shokal 8:45 AM',
          subtitle: 'Dhaka-r corporate grind-e shagotom...',
        },
        {
          badge: '02 / 04 • 6 SECTORS',
          title: '6 Sector-e 30-ta Office',
          subtitle: 'Rare Heaven team theke toxic Hell tower porjonto.',
        },
        {
          badge: '03 / 04 • OFFICE RUSH',
          title: '6 PM-er Agei Kaaj Shesh',
          subtitle: 'Health, Politics, Boss Favor samle 18-ta rank par hou.',
        },
        {
          badge: '04 / 04 • BANGLADESH EDITION',
          title: 'Survive the Corporate Culture',
          subtitle: 'Bangladeshi corporate industry-te tike thako — Intern to Chairman!',
        },
      ],
    },
    hud: {
      newDay: 'Notun Din',
      day1Intro: 'Day 1 Intro',
      position: 'Podobi',
      health: 'Health',
      exp: 'Exp',
      promotion: 'Promotion',
      chairmanCrown: '👑 Chairman',
      otTooltip: 'Time-valuing company: sadharonoto 6:00 PM sharp chhuti, emergency-te paid OT',
      unmuteSound: 'Sound On Koro',
      muteSound: 'Sound Off Koro',
      quickDeskWork: 'Quick Desk Kaaj',
      xpFullTooltip: 'XP Full! Promotion try korte tap koro!',
      tutorialGuide: 'Tutorial & Guide',
      openConversation: 'Kotha Khulo',
      noActiveConversation: 'Kono active kotha nei',
      backToTitle: 'Title-e Firo',
      switchBgm: (i, count, name) => `BGM Bodlao (${i}/${count}: ${name})`,
    },
    dock: {
      ariaLabel: 'Office Actions',
      challenge: 'Challenge',
      skill: 'Skill',
      collection: 'Diary',
      partTimeJob: 'Part-time',
    },
    interview: {
      levelTitle: 'Level 0: Job Interview',
      target: 'Target:',
      heavenBadge: 'HEAVEN CULTURE — Supportive Team!',
      hellBadge: 'HELL CULTURE — Toxic Nightmare!',
      defaultTitle: 'Dhaka Job Interview',
    },
    newDay: {
      pillPrefix: 'NOTUN DIN • DIN',
      pastFailures: (count) => `Ei company-te ager fail: ${count}×`,
      clockIn: 'Office-e Dhuko (9:00 AM)',
    },
    dialogue: {
      tapToSkip: 'Skip korte tap koro',
      chooseResponse: 'Tomar uttor beche nao',
      closeAria: 'Kotha bondho koro',
      day1Banner: 'DAY 1 • DEPT PORICHITI',
      leavingTimeBanner: (time) => `${time} • CHHUTIR SHOMOYER TWIST!`,
      contextHeaders: {
        whatsapp: 'WhatsApp • Office Group',
        office: '#office-floor • Gulshan HQ',
        meeting: '#boardroom • Mandatory Sync',
        tong: 'Tong-er Dokan • Cha Break',
        commute: 'Dhaka Traffic • Biometric Rush',
      },
    },
    tasksModal: {
      title: 'Daily Desk Task List',
      subtitle: (done) => `Kaaj Shesh: ${done} • Senior event random-e ashe`,
      closeAria: 'Task list bondho koro',
    },
    skillModal: {
      title: 'Promotion Factors & Skill',
      closeAria: 'Skill modal bondho koro',
      maxRank: 'Max Rank',
      promotionChance: (pct) => `Promotion Chance: ${pct}%`,
      breakdown: (luck, diary, stat) =>
        `Base: 0% + Promotion Luck (+${luck}%) + Office Diary (+${diary}%) + Politics & Boss Favor (+${stat}%).`,
      walletUpgrades: 'Wallet Upgrades',
      carryForwardNote: 'Wallet ar upgrades porer company-teo theke jay',
      workSpeedTitle: (speed) => `Kaajer Speed (${speed} / 10 pts/sec)`,
      workSpeedMax: 'Max speed hoye geche!',
      workSpeedDesc: 'Light/Medium/Heavy kaaj druto shesh koro',
      workSpeedBtn: (cost) => `UPGRADE +1 pt/s (৳${cost})`,
      taskQueueTitle: (size) => `Task Queue (${size} / 15 slots)`,
      taskQueueMax: 'Max task queue full!',
      taskQueueDesc: (len, max) => `Notun kaaj age chole (${len}/${max})`,
      taskQueueBtn: (cost) => `+1 Slot (৳${cost})`,
      regenTitle: (lv) => `Auto Health Regen (Lv.${lv})`,
      regenDesc: (perTick) => `+${perTick} HP / 4s`,
      luckTitle: (lv) => `Promotion Luck (Lv.${lv})`,
      luckDesc: (bonus) => `+${bonus}% (Base 0%)`,
      luckBtn: (cost) => `+5% (৳${cost})`,
      diaryRowTitle: (u, tot, bonus) => `Office Diary: ${u}/${tot} (+${bonus}% Promo)`,
      diaryRowDesc: 'Protiti unlocked ending-e +2% promotion chance',
      sanityLabel: 'Sanity (Health)',
      politicsLabel: 'Office Politics',
      bossFavorLabel: 'Boss Favor',
      attemptPromotion: (pct) => `Promotion Try Koro (${pct}%)`,
      autoShow: (enabled) => `Auto-Tips: ${enabled ? 'ON' : 'OFF'}`,
    },
    promotion: {
      crownedChairman: '👑 Chairman Hoye Gecho!',
      appraisalPassed: 'Appraisal Pass!',
      beatLadder: 'Corporate Ladder Joy Korecho!',
      youArePromoted: 'Tomar Promotion Hoyeche!',
      salaryLabel: (s) => `Salary: ৳${s}/mash`,
      promoBonusLabel: (b) => `Promotion Bonus: +৳${b}`,
      newCareer: 'Notun Career',
      appraisalFailed: 'Appraisal Fail',
      notPromoted: 'Promotion Hoyni',
      betterLuck: 'Porer appraisal-e bhalo hobe.',
      firedStamp: 'FIRED!',
      defaultFiredReason: 'HR tomar biometric card off kore diyeche.',
    },
    resetModal: {
      dangerZone: 'Danger Zone',
      title: 'Shob Progress Reset Korbe?',
      bodyIntro: 'Eita tomar device-er local save permanently muche felbe:',
      bulletWallet: 'Wallet balance ar Skill upgrades',
      bulletCareer: 'Bortoman rank, din ar company history',
      bulletDiary: (u, tot) => `Office Diary (${u}/${tot}) ar Resistance Log`,
      confirmBtn: 'Shob Reset Koro',
    },
    endingModal: {
      endingOf: (n, tot) => `Ending #${n} / ${tot}`,
      easterEgg: 'EASTER EGG',
      firedStamp: 'FIRED',
      resignedStamp: 'RESIGNED',
      realWorldNote: 'Bastob Kotha',
      cosmicNote: 'Cosmic Survival Note',
      survivalTip: 'Corporate Survival Tip',
      survivedLabel: 'TIKE CHILE',
      finalRankLabel: 'SHESH RANK',
      walletLabel: 'WALLET',
      carriesForward: 'Poreo thakbe',
      resistanceHit: (count) => `Resistance Log • Hit #${count}`,
      nextResistance: (pct, isMax, delta) =>
        `Next Resistance: ${pct}%${isMax ? ' MAX' : delta > 0 ? ` (+${delta}%)` : ''}`,
      playAgain: 'Abar Khelo',
      officeDiaryBtn: (u, tot) => `Office Diary (${u}/${tot})`,
      titleBtn: 'Home',
    },
    almanac: {
      title: 'Office Diary',
      progressSub: (u, tot, bonus) => `${u}/${tot} (+${bonus}% promo)`,
      collectionProgress: 'Collection Progress',
      resistanceInfo: 'Resistance Log: Eki karone bar bar fire hole 0% → 99% resistance hoy (+10%/hit)',
      filterAll: (tot) => `Shob (${tot})`,
      filterUnlocked: (c) => `Unlocked (${c})`,
      filterLocked: (c) => `Locked (${c})`,
      filterEaster: (c) => `Easter Eggs (${c})`,
      emptyFilter: 'Ei filter-e ekhono kono ending nei. Khelte thako!',
      lockedBadge: 'LOCKED',
      facedPrefix: 'Faced:',
      facePrefix: 'Face:',
      resistanceLabel: (pct, isMax) => `Resistance: ${pct}%${isMax ? ' (MAX)' : ''}`,
      resistanceShort: (pct) => `${pct}% Resistance`,
      notePrefix: 'Note',
      tipPrefix: 'Tip',
      hiddenEasterText: 'Secret Easter Egg ekhono khuje paoa jayni.',
      hiddenRegularText: 'Dhaka HQ-r lukano corporate porinoti ekhono baki.',
    },
    tutorial: {
      skipClose: 'Skip / Bondho',
      autoTipsOn: 'Auto-Tips: ON',
      autoTipsOff: 'Auto-Tips: OFF',
      fullGuide: 'Full Guide',
      demoCollected: '+10 XP Peye Gecho!',
      demoTryTap: 'Alert-e tap kore dekho:',
      demoAvoided: 'Darun! Bomb theke beche gecho.',
      demoTapBubble: 'Holud (!) bubble-e tap koro',
      demoReset: 'Reset Demo',
      demoTapMe: '! Tap Koro',
      milestones: {
        interview: {
          badge: 'Quick Tip • Interview',
          title: 'Level 0: 2-ta Proshne Pass',
          summary: 'Dhaka interview — smart uttor diye offer letter nao.',
          bullets: [
            'Proti interview-te 2-ta random proshno. Dutoi thik hole chakri confirm.',
            'Kichu company telbaji pochondo kore na — vibe bujhe uttor dao!',
            'Ekta fail korle Office Diary #26 unlock hobe.',
          ],
        },
        intern_basics: {
          badge: 'Quick Tip • Intern Basics',
          title: 'Tomar Prothom Shift',
          summary: 'Intern hishebe tike thakar main niyom:',
          bullets: [
            'Senior desk-e holud (!) ba lal (!!) bubble-e tap kore kaaj nao.',
            'Bomb hoye fatar agei kaaj shesh koro (noile auto-fired!).',
            'Health bar kheyal rakho ar 6:00 PM-er age submit koro.',
          ],
        },
        first_promotion: {
          badge: 'Notun Rank • Appraisals',
          title: 'Promotion Kibhabe Kaj Kore',
          summary: 'Tumi upore uthecho! Porer appraisal-er niyom:',
          bullets: [
            'Base promotion chance 0%. Luck, Politics, Boss Favor ar Diary (+2% each) diye barao.',
            'Proti promotion-e notun salary-r 50% bonus pabe.',
            'Tana 3 bar fail korle 4th bar-e fire hoye jabe.',
          ],
        },
        am_leadership: {
          badge: 'Notun Rank • Assistant Manager',
          title: 'Ghumonto Junior-der Jagao (Zzz)',
          summary: 'Leadership unlock hoyeche! Ekhon junior-der dekhbhal korbe.',
          bullets: [
            'Full-time, Contract ar Intern desk-e "z z Z" bubble kheyal rakho.',
            'Ghumonto junior-der tap kore jagale free +10 XP ar +2 Politics pabe!',
          ],
        },
        manager_leadership: {
          badge: 'Notun Rank • Manager',
          title: 'Assistant Manager Samlano',
          summary: 'Boro rank, boro desk: tomar nojor ekhon uporer row-te.',
          bullets: [
            'Ekhon Assistant Manager-der "z z Z" bubble dekhe jagao.',
            'Uporer senior-der kaaje besi taka (৳1,000 middle, ৳2,000 top).',
          ],
        },
        exec_row: {
          badge: 'Notun Rank • Executive Row',
          title: 'Top Floor-e Shagotom',
          summary: 'Ekhon shudhu top leadership tomar upore ache.',
          bullets: [
            'VP/DMD/MD kaaj kom ashe kintu protita ৳2,000 dey.',
            'Health ar Politics thik rakho — Chairman khub kachei!',
          ],
        },
      },
      steps: [
        {
          badge: 'Step 1 of 7 • Chakri Paoa',
          title: 'Shagotom & Level 0 Interview',
          summary:
            'Bangladeshi corporate industry-te tike thako! Protiti career shuru hoy interview table-e — 2-ta random proshner shothik uttor dao.',
          bullets: [
            'Proshno gulo random-e ashe — kono duto interview ek noy.',
            'Shabdhan: kichu company telbaji ghrena kore, ar ethical dilemma-o ashte pare.',
            'Dutoi pass korle Intern (ba ager rank theke 3 dhap niche) join korbe.',
            'Fail korle Office Diary #26 ("Interview Not Passed") unlock hobe!',
          ],
        },
        {
          badge: 'Step 2 of 7 • Office Hierarchy',
          title: 'Office Layout & Task Rewards',
          summary:
            'Office-e 3 row desk ache. Uporer row besi BDT dey, ar task difficulty & XP random!',
          bullets: [
            'Bottom Row (Intern..AM): fixed ৳500.',
            'Middle Row (Manager..GM): fixed ৳1,000.',
            'Top Row (VP, DMD, MD): fixed ৳2,000.',
            'Difficulty: Light (10 pts, 2 XP), Medium (25 pts, 5 XP), Heavy (50 pts, 10 XP).',
            'Notun kaaj desk-er shurute ashe (shurute max 5 hold).',
          ],
        },
        {
          badge: 'Step 3 of 7 • Interactive Demo',
          title: '4-State Overhead Alerts',
          summary:
            'Senior desk-er upore bubble dekho. Bomb hoye fatar agei tap koro!',
          bullets: [
            'Holud (!) -> Notun kaaj. Tap kore XP nao ba scenario khulo.',
            'Lal (!!) -> Urgent! Shomoy shesh howar agei shesh koro.',
            'Bomb -> Neglect of Duty! Fatlei fired (Office Diary #29).',
          ],
        },
        {
          badge: 'Step 4 of 7 • Leadership',
          title: 'Ghumonto Junior-der (Zzz) Jagano',
          summary:
            'Rank barle junior-ra desk-e ghumiye porbe ar "z z Z" bubble bhasbe.',
          bullets: [
            'Assistant Manager hole Zzz management unlock hoy.',
            'Manager+ hole Assistant Manager-der jagate hobe.',
            'Tap kore jagale free +10 XP ar +2 Politics pabe!',
          ],
        },
        {
          badge: 'Step 5 of 7 • Appraisals',
          title: 'Exp Bar, Cutscenes & Firing Rules',
          summary:
            'Exp bar full hole HUD-er glowing Promotion pill-e tap kore Appraisal dao!',
          bullets: [
            'Cutscene: 3x yellow flash -> blackout -> Promoted, Not Promoted, ba Fired.',
            'Proti promotion-e notun salary-r 50% cash bonus!',
            'Intern obosthay prothom promotion fail korlei Fired (Diary #28).',
            'Tana 3 bar fail korar por 4th bar-e Fired (Diary #27).',
            'Fired hole ager rank theke 3 dhap niche abar interview dite parbe.',
          ],
        },
        {
          badge: 'Step 6 of 7 • Strategy',
          title: 'Promotion Chance Barano (Shuru 0%)',
          summary:
            'Proti notun career 0% base chance diye shuru hoy. Bonus jomiye appraisal pass koro!',
          bullets: [
            'Skill Upgrades: Work Speed, Task Queue, Promotion Luck (+5%) ar Auto Health Regen kino.',
            'Stats: Politics ar Boss Favor barale extra % bonus pabe.',
            'Diary: Proti unlocked Ending +2% dey permanently (33-ta = +66% max!).',
            'Resistance Log: Eki karone bar bar fire hole 99% porjonto resistance toiri hoy!',
          ],
        },
        {
          badge: 'Step 7 of 7 • Controls & Saving',
          title: 'Bottom Dock & Local Save',
          summary:
            'Nicher 4-ta button diye office chalao — tomar shob progress device-e auto save hoy.',
          bullets: [
            'Challenge: Quick daily desk tasks (5 XP each) & random events.',
            'Skill: Promotion %, Wallet upgrades, Bhasha change ar tutorial settings.',
            'Diary: Shob 33-ta ending (3-ta secret Easter Egg shoho!) ar Resistance Log.',
            'Part-time: Heavy Health (-24) khoroch kore extra taka, dhora porar risk ache (Diary #30!).',
            'Local Save: Shob data offline-e device-ei save thake.',
          ],
        },
      ],
    },
    updateModal: {
      requiredBadge: 'Update Dorkar • N-1 Policy',
      optionalBadge: 'Notun Version Esheche',
      requiredTitle: 'Khelte Update Koro',
      optionalTitle: (ver) => `v${ver}-e Update Korbe?`,
      requiredBody: (cur, lat) =>
        `Tomar version (v${cur}) latest release (v${lat}) theke ek-er besi purono. Khela chaliye jete update install koro.`,
      optionalBody: (cur, lat) =>
        `GitHub-e version v${lat} esheche. Ekhoni update korte paro ba v${cur}-e khelte paro.`,
      installedLabel: 'INSTALLED',
      latestLabel: 'LATEST',
      preserveNote:
        'Ager app-er upor install korle tomar Wallet, Skill upgrades, Office Diary ar Resistance Log thik thakbe.',
      downloadBtn: (ver) => `Update Download (v${ver})`,
      checking: 'Check hochhe...',
      checkAgain: 'Abar Check Koro',
      later: 'Pore',
      skipVer: (ver) => `Skip v${ver}`,
    },
    sectors: {
      Government: 'Sorkari',
      Bank: 'Bank',
      NBFI: 'NBFI',
      Software: 'Software',
      Vendor: 'Vendor',
      Conglomerate: 'Conglomerate',
    },
    engine: {
      repeatCompanyWithFails: (fails) => `Abar ei company-te! (Age ${fails}× fail korecho)`,
      repeatCompany: 'Abar ei company-te!',
      morningCommutes: [
        'Bijay Sarani signal-e 45 min atke chile, kintu Pathao niye thik 9:00 AM-e biometric punch korecho!',
        'Darun shokal Dhaka-y! Floor-e othar age tong theke cha ar singara kheye nile.',
        'Hothat brishtite rastay pani — rickshaw bhara double, juta bhija, kintu attendance safe!',
        'Farmgate flyover 5 km/h-e cholche. HR dekhar agei konomote biometric punch korle.',
        'Metro Rail-e prochondo bhir, tobu 2 min hate niye lift-e pouchale. Fresh start!',
        'Shokaler bhari brishti ar jolaboddhota! Chata ulte geche, tobu kaajer jonno ready.',
      ],
      taskCategories: {
        light: 'Light Kaaj',
        medium: 'Medium Kaaj',
        heavy: 'Heavy Kaaj',
      },
      resistedPrefix: 'Resisted',
      survivedFiring: (chance) => `${chance}% Resistance-e fire howa theke beche gecho!`,
      resistedBurnout: (chance) => `${chance}% Resistance-e Burnout samle nile!`,
      notPromotedNotice: (fails) => `PROMOTION HOYNI (${fails}/3)! XP barate thako.`,
      wokeJunior: 'Ghumonto junior-ke jagiye dile! (+10 XP, +2 Politics)',
      upgradedLuck: (pct) => `Promotion Luck +${pct}%-e upgrade hoyeche!`,
      upgradedSpeed: (speed) => `Work Speed ${speed} pts/sec-e upgrade hoyeche!`,
      upgradedQueue: (size) => `Max Task Queue ${size}-ta kaaje upgrade hoyeche!`,
      upgradedRegen: (perTick) => `Auto Health Regen +${perTick} HP / 4s-e upgrade hoyeche!`,
      progressReset: 'Shob progress reset hoyeche!',
      clockedIn: (day) => `9:00 AM-e office-e dhukle — Din ${day}!`,
      acceptedTask: (cat, by, money) => `${by} theke ${cat} nile (+৳${money})`,
      queuedTask: (len, max, cat, by, money) =>
        `Notun priority kaaj (${len}/${max}): ${by} theke ${cat} (+৳${money})`,
      resumingTask: (cat) => `Abar shuru: ${cat}`,
      purpleGlow: '✨ Tomar Podobi badge-er charpashe halka beguni alo jolche...',
      gauntletGleam: '🫰 Chairman-er Golden Gauntlet chokchok korche... ar ek tap korlei snap!',
    },
  },
};
