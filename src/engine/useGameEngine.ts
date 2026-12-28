import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import type { Language } from '../i18n/types';
import { UI_STRINGS } from '../i18n/ui';
import { localizeCompany } from '../i18n/localize';
import type {
  ActiveTapTask,
  Choice,
  CompanyProfile,
  CompanyRecord,
  DayPhase,
  DeskId,
  DialogueNode,
  Ending,
  EndingId,
  GamePhase,
  HistoryEntry,
  NormalTask,
  PromotionSequenceState,
  Rank,
  Scenario,
  Stats,
  TaskAlertState,
  TaskCategory,
  WeatherType,
} from '../types/game';
import { RANKS } from '../data/ranks';
import { ENDINGS } from '../data/endings';
import {
  INTERVIEW_QUESTION_POOL,
  INTERVIEW_SCENARIO,
  SCENARIOS,
} from '../data/scenarios';
import { NORMAL_TASKS } from '../data/tasks';
import { COMPANIES } from '../data/companies';
import {
  buildOvertimeScenario,
  rollSixPmOutcome,
} from '../data/overtimeEvents';
import type { TutorialMilestoneId } from '../components/TutorialModal';
import { FACTUAL_INTERVIEW_QUESTION_POOL } from '../data/factualInterviews';
import { ETHICAL_DILEMMA_INTERVIEW_POOL } from '../data/ethicalInterviews';
import {
  EASTER_EGG_HARASSMENT_SCENARIO,
  EASTER_EGG_SICK_FIRED_SCENARIO,
  EASTER_EGG_THANOS_SCENARIO,
} from '../data/easterEggEvents';
import {
  BGM_TRACKS,
  playClick,
  playFired,
  playPing,
  playPromotion,
  playPromotionDenied,
  playPromotionRoll,
  playResign,
  playSeriousEnding,
  playThanosSnap,
  soundEngine,
} from './sound';

const COMPANY_HISTORY_KEY = 'survive_corp_bd_company_history_v2';
const WORK_SPEED_KEY = 'survive_corp_bd_work_speed_v2';
const QUEUE_LEVEL_KEY = 'survive_corp_bd_queue_level_v2';
const REGEN_LEVEL_KEY = 'survive_corp_bd_regen_level_v2';
const LUCK_LEVEL_KEY = 'survive_corp_bd_luck_level_v2';
const WALLET_KEY = 'survive_corp_bd_wallet_v2';
const FACTUAL_COMPANIES_KEY = 'survive_corp_bd_factual_companies_v1';
const FACTUAL_COMPANY_COUNT = 8;
const TIME_RIGID_COMPANIES_KEY = 'survive_corp_bd_time_rigid_companies_v1';
const TIME_RIGID_COMPANY_COUNT = 6;
const RIGID_EMERGENCY_CHANCE = 0.25;
const ETHICAL_DILEMMA_CHANCE = 0.25;
const TUTORIAL_ENABLED_KEY = 'survive_corp_bd_tutorial_enabled_v1';
const TUTORIAL_SEEN_KEY = 'survive_corp_bd_tutorial_seen_v1';
const TUTORIAL_MILESTONES_KEY = 'survive_corp_bd_tutorial_milestones_v1';
const SHIFT_MINUTES_PER_TICK = 30;
const SHIFT_TICK_MS = 1000;

function loadTutorialEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(TUTORIAL_ENABLED_KEY);
    if (raw === null) return true;
    return raw !== 'false';
  } catch {
    return true;
  }
}

function saveTutorialEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TUTORIAL_ENABLED_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

function loadHasSeenTutorial(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(TUTORIAL_SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveHasSeenTutorial(seen: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (seen) {
      window.localStorage.setItem(TUTORIAL_SEEN_KEY, 'true');
    } else {
      window.localStorage.removeItem(TUTORIAL_SEEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function loadSeenTutorialMilestones(): TutorialMilestoneId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(TUTORIAL_MILESTONES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TutorialMilestoneId[]) : [];
  } catch {
    return [];
  }
}

function saveSeenTutorialMilestones(milestones: TutorialMilestoneId[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      TUTORIAL_MILESTONES_KEY,
      JSON.stringify(milestones)
    );
  } catch {
    // Ignore storage errors
  }
}

const STORAGE_KEY = 'survive_corp_bd_unlocked_endings_v2';
const COMPANY_STORAGE_KEY = 'survive_corp_bd_company_v2';
const LAST_FIRED_RANK_KEY = 'survive_corp_bd_last_fired_rank_v2';
const ENDING_COUNTS_STORAGE_KEY = 'survive_corp_bd_ending_counts_v2';
const LEGACY_STORAGE_KEYS = [
  'survive_corp_bd_unlocked_endings_v1',
  'survive_corp_bd_company_number_v1',
];

function clearLegacyStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    for (const key of LEGACY_STORAGE_KEYS) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors
  }
}

clearLegacyStorage();

const INITIAL_STATS: Stats = {
  sanity: 100,
  bossFavor: 50,
  politics: 35,
  walletBdt: 8000,
};

function loadWalletBdt(): number {
  if (typeof window === 'undefined') return INITIAL_STATS.walletBdt;
  try {
    const raw = window.localStorage.getItem(WALLET_KEY);
    if (raw === null || raw.trim() === '') return INITIAL_STATS.walletBdt;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0
      ? Math.floor(parsed)
      : INITIAL_STATS.walletBdt;
  } catch {
    return INITIAL_STATS.walletBdt;
  }
}

function saveWalletBdt(amount: number): void {
  if (typeof window === 'undefined') return;
  try {
    const safe = Number.isFinite(amount) ? Math.max(0, Math.floor(amount)) : 0;
    window.localStorage.setItem(WALLET_KEY, String(safe));
  } catch {
    // Ignore storage errors
  }
}

const DESK_RANK_INDEX: Record<DeskId, number> = {
  intern: 0,
  contract: 1,
  fulltime: 3,
  am: 5,
  manager: 7,
  agm: 9,
  dgm: 10,
  gm: 11,
  vp: 13,
  dmd: 15,
  md: 16,
};

const ALL_DESKS: DeskId[] = Object.keys(DESK_RANK_INDEX) as DeskId[];

const NORMAL_TASK_XP = 5;

const DESK_LABELS: Record<DeskId, string> = {
  intern: 'Intern',
  contract: 'Contract',
  fulltime: 'Full-time',
  am: 'Assistant Manager',
  manager: 'Manager',
  agm: 'A.G.M.',
  dgm: 'D.G.M.',
  gm: 'G.M.',
  vp: 'V.P.',
  dmd: 'D.M.D.',
  md: 'M.D.',
};

interface TaskDifficultySpec {
  category: TaskCategory;
  categoryLabel: 'Light Task' | 'Medium Task' | 'Heavy Task';
  pointsRequired: number;
  xpReward: number;
}

const TASK_DIFFICULTIES: readonly TaskDifficultySpec[] = [
  {
    category: 'light',
    categoryLabel: 'Light Task',
    pointsRequired: 10,
    xpReward: 2,
  },
  {
    category: 'medium',
    categoryLabel: 'Medium Task',
    pointsRequired: 25,
    xpReward: 5,
  },
  {
    category: 'heavy',
    categoryLabel: 'Heavy Task',
    pointsRequired: 50,
    xpReward: 10,
  },
];

function pickRandomTaskDifficulty(): TaskDifficultySpec {
  return TASK_DIFFICULTIES[
    Math.floor(Math.random() * TASK_DIFFICULTIES.length)
  ];
}

function getDeskMoneyReward(deskId: DeskId): number {
  switch (deskId) {
    case 'intern':
    case 'contract':
    case 'fulltime':
    case 'am':
      return 500;
    case 'manager':
    case 'agm':
    case 'dgm':
    case 'gm':
      return 1000;
    case 'vp':
    case 'dmd':
    case 'md':
      return 2000;
  }
}

function formatShiftTime(shiftMinutes: number): string {
  const totalMins = 9 * 60 + clamp(shiftMinutes, 0, 660);
  const h24 = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`;
}

function maybePickEasterEggScenario(
  context: 'five_pm' | 'task',
  currentSanity: number,
  unlocked: EndingId[],
  lastScenarioId?: string
): Scenario | null {
  if (context === 'task') {
    if (currentSanity > 0 && currentSanity <= 30) {
      const sickChance = unlocked.includes('ending_32') ? 0.04 : 0.14;
      if (Math.random() < sickChance) {
        return EASTER_EGG_SICK_FIRED_SCENARIO;
      }
    }
    return null;
  }

  if (currentSanity === 50 && Math.random() < 0.25) {
    return EASTER_EGG_THANOS_SCENARIO;
  }

  const harassChance = unlocked.includes('ending_31') ? 0.025 : 0.08;
  const thanosChance = unlocked.includes('ending_33') ? 0.015 : 0.04;
  const sickChance =
    currentSanity <= 35 ? (unlocked.includes('ending_32') ? 0.04 : 0.12) : 0;

  const r = Math.random();
  if (r < harassChance && lastScenarioId !== EASTER_EGG_HARASSMENT_SCENARIO.id) {
    return EASTER_EGG_HARASSMENT_SCENARIO;
  }
  if (
    r >= harassChance &&
    r < harassChance + thanosChance &&
    lastScenarioId !== EASTER_EGG_THANOS_SCENARIO.id
  ) {
    return EASTER_EGG_THANOS_SCENARIO;
  }
  if (
    sickChance > 0 &&
    r >= harassChance + thanosChance &&
    r < harassChance + thanosChance + sickChance &&
    lastScenarioId !== EASTER_EGG_SICK_FIRED_SCENARIO.id
  ) {
    return EASTER_EGG_SICK_FIRED_SCENARIO;
  }
  return null;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function loadUnlockedEndings(): EndingId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EndingId[]) : [];
  } catch {
    return [];
  }
}

function saveUnlockedEndings(endings: EndingId[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(endings));
  } catch {
    // Ignore storage quota errors
  }
}

function loadCompanyNumber(): number {
  if (typeof window === 'undefined') return 1;
  try {
    const raw = window.localStorage.getItem(COMPANY_STORAGE_KEY);
    if (!raw) return 1;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  } catch {
    return 1;
  }
}

function saveCompanyNumber(num: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPANY_STORAGE_KEY, String(num));
  } catch {
    // Ignore storage quota errors
  }
}

function loadLastFiredRankIndex(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_FIRED_RANK_KEY);
    if (raw === null) return null;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function saveLastFiredRankIndex(rankIdx: number | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (rankIdx === null) {
      window.localStorage.removeItem(LAST_FIRED_RANK_KEY);
    } else {
      window.localStorage.setItem(LAST_FIRED_RANK_KEY, String(rankIdx));
    }
  } catch {
    // Ignore storage quota errors
  }
}

function loadEndingTriggerCounts(): Partial<Record<EndingId, number>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(ENDING_COUNTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Partial<Record<EndingId, number>>)
      : {};
  } catch {
    return {};
  }
}

function saveEndingTriggerCounts(
  counts: Partial<Record<EndingId, number>>
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      ENDING_COUNTS_STORAGE_KEY,
      JSON.stringify(counts)
    );
  } catch {
    // Ignore storage quota errors
  }
}

function loadCompanyHistory(): Record<string, CompanyRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(COMPANY_HISTORY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, CompanyRecord>)
      : {};
  } catch {
    return {};
  }
}

function saveCompanyHistory(history: Record<string, CompanyRecord>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPANY_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors
  }
}

function pickRandomCompany(): CompanyProfile {
  return COMPANIES[Math.floor(Math.random() * COMPANIES.length)];
}

function pickFactualCompanyIds(): string[] {
  const ids = COMPANIES.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = ids[i];
    ids[i] = ids[j];
    ids[j] = tmp;
  }
  return ids.slice(0, FACTUAL_COMPANY_COUNT);
}

function saveFactualCompanyIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FACTUAL_COMPANIES_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function loadFactualCompanyIds(): string[] {
  const validIds = new Set(COMPANIES.map((c) => c.id));
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(FACTUAL_COMPANIES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const uniqueValid = Array.from(
            new Set(
              parsed.filter(
                (id): id is string =>
                  typeof id === 'string' && validIds.has(id)
              )
            )
          );
          if (uniqueValid.length === FACTUAL_COMPANY_COUNT) {
            return uniqueValid;
          }
        }
      }
    } catch {
      // Fall through to re-pick
    }
  }
  const picked = pickFactualCompanyIds();
  saveFactualCompanyIds(picked);
  return picked;
}

function pickTimeRigidCompanyIds(preferredIds: string[] = []): string[] {
  const chosen: string[] = [];
  const heaven = COMPANIES.find((c) => c.cultureTier === 'heaven');
  if (heaven) chosen.push(heaven.id);

  const nonHellIds = COMPANIES.filter(
    (c) => c.cultureTier !== 'hell' && !chosen.includes(c.id)
  ).map((c) => c.id);
  const preferredPool = nonHellIds.filter((id) => preferredIds.includes(id));
  const otherPool = nonHellIds.filter((id) => !preferredIds.includes(id));

  const shuffle = (arr: string[]) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  };

  for (const id of [...shuffle(preferredPool), ...shuffle(otherPool)]) {
    if (chosen.length >= TIME_RIGID_COMPANY_COUNT) break;
    if (!chosen.includes(id)) chosen.push(id);
  }
  return chosen;
}

function saveTimeRigidCompanyIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TIME_RIGID_COMPANIES_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

function loadTimeRigidCompanyIds(preferredIds: string[] = []): string[] {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(TIME_RIGID_COMPANIES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const validIds = new Set(
            COMPANIES.filter((c) => c.cultureTier !== 'hell').map((c) => c.id)
          );
          const uniqueValid = Array.from(
            new Set(
              parsed.filter(
                (id): id is string =>
                  typeof id === 'string' && validIds.has(id)
              )
            )
          );
          if (uniqueValid.length === TIME_RIGID_COMPANY_COUNT) {
            return uniqueValid;
          }
        }
      }
    } catch {
      // Fall through to re-pick
    }
  }
  const picked = pickTimeRigidCompanyIds(preferredIds);
  saveTimeRigidCompanyIds(picked);
  return picked;
}

function loadWorkSpeedLevel(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(WORK_SPEED_KEY);
    if (raw === null) return 0;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? clamp(parsed, 0, 9) : 0;
  } catch {
    return 0;
  }
}

function saveWorkSpeedLevel(level: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WORK_SPEED_KEY, String(clamp(level, 0, 9)));
  } catch {
    // Ignore storage quota errors
  }
}

function loadQueueLevel(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(QUEUE_LEVEL_KEY);
    if (raw === null) return 0;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? clamp(parsed, 0, 10) : 0;
  } catch {
    return 0;
  }
}

function saveQueueLevel(level: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(QUEUE_LEVEL_KEY, String(clamp(level, 0, 10)));
  } catch {
    // Ignore storage quota errors
  }
}

function loadRegenLevel(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(REGEN_LEVEL_KEY);
    if (raw === null) return 0;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveRegenLevel(level: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      REGEN_LEVEL_KEY,
      String(Math.max(0, Math.floor(level)))
    );
  } catch {
    // Ignore storage quota errors
  }
}

function loadLuckLevel(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(LUCK_LEVEL_KEY);
    if (raw === null) return 0;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveLuckLevel(level: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      LUCK_LEVEL_KEY,
      String(Math.max(0, Math.floor(level)))
    );
  } catch {
    // Ignore storage quota errors
  }
}

const MORNING_COMMUTES: Array<{ weather: WeatherType; summary: string }> = [
  {
    weather: 'traffic',
    summary:
      'Bijay Sarani signal was stuck for 45 minutes, but you squeezed onto a Pathao and made the 9:00 AM biometric punch!',
  },
  {
    weather: 'sunny',
    summary:
      'Clear Dhaka morning! Grabbed a quick cha & singara at the corner tong before heading up to the floor.',
  },
  {
    weather: 'rain',
    summary:
      'Sudden monsoon drizzle flooded the main road — rickshaw fare doubled, shoes soaked, but attendance is safe!',
  },
  {
    weather: 'traffic',
    summary:
      'Farmgate flyover crawled at 5 km/h. Barely slid past the biometric scanner before HR noticed.',
  },
  {
    weather: 'sunny',
    summary:
      'Metro Rail was packed, yet you reached the elevator with 2 minutes to spare. Fresh start!',
  },
  {
    weather: 'rain',
    summary:
      'Heavy morning rain + waterlogging! Umbrella flipped inside-out, but you clocked in ready to grind.',
  },
];

function rollMorningCommute(lang: Language = 'en'): { weather: WeatherType; summary: string } {
  const idx = Math.floor(Math.random() * MORNING_COMMUTES.length);
  const localizedList = UI_STRINGS[lang].engine.morningCommutes;
  return {
    weather: MORNING_COMMUTES[idx].weather,
    summary: localizedList[idx] ?? MORNING_COMMUTES[idx].summary,
  };
}

export function getEndingResistanceChance(priorCount: number): number {
  if (priorCount <= 0) return 0;
  return Math.min(99, Math.floor(priorCount) * 10);
}

function pickNextScenario(
  rankIndex: number,
  lastScenarioId?: string
): Scenario {
  const eligible = SCENARIOS.filter((s) => (s.minRank ?? 0) <= rankIndex);
  const basePool = eligible.length > 0 ? eligible : SCENARIOS;
  const pool =
    basePool.length > 1 && lastScenarioId
      ? basePool.filter((s) => s.id !== lastScenarioId)
      : basePool;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
}

function pickRandomInterviewQuestion(
  excludeId?: string,
  factual: boolean = false
): DialogueNode {
  const useEthicalDilemma =
    Math.random() < ETHICAL_DILEMMA_CHANCE &&
    ETHICAL_DILEMMA_INTERVIEW_POOL.length > 0;
  const source = useEthicalDilemma
    ? ETHICAL_DILEMMA_INTERVIEW_POOL
    : factual
      ? FACTUAL_INTERVIEW_QUESTION_POOL
      : INTERVIEW_QUESTION_POOL;
  const pool =
    source.length > 1 && excludeId
      ? source.filter((q) => q.id !== excludeId)
      : source;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  const shuffledChoices = [...picked.choices];
  for (let i = shuffledChoices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = shuffledChoices[i];
    shuffledChoices[i] = shuffledChoices[j];
    shuffledChoices[j] = tmp;
  }
  return {
    ...picked,
    choices: shuffledChoices,
  };
}

export function useGameEngine(lang: Language = 'en') {
  const langRef = useRef<Language>(lang);
  langRef.current = lang;
  const [phase, setPhase] = useState<GamePhase>('title');
  const [stats, setStats] = useState<Stats>(() => ({
    ...INITIAL_STATS,
    walletBdt: loadWalletBdt(),
  }));
  const [day, setDay] = useState<number>(1);
  const [daysInRank, setDaysInRank] = useState<number>(0);
  const [rankIndex, setRankIndex] = useState<number>(0);
  const [xp, setXp] = useState<number>(0);
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [currentNode, setCurrentNode] = useState<DialogueNode | null>(null);
  const [isDialogueOpen, setIsDialogueOpen] = useState<boolean>(false);
  const [companyNumber, setCompanyNumber] = useState<number>(() =>
    loadCompanyNumber()
  );
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);
  const [totalTasksCompleted, setTotalTasksCompleted] = useState<number>(0);
  const [partTimeCount, setPartTimeCount] = useState<number>(0);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [unlockedEndings, setUnlockedEndings] = useState<EndingId[]>(() =>
    loadUnlockedEndings()
  );
  const unlockedEndingsRef = useRef<EndingId[]>(unlockedEndings);
  unlockedEndingsRef.current = unlockedEndings;
  const [activeEnding, setActiveEnding] = useState<Ending | null>(null);
  const [lastNotice, setLastNotice] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [bgmTrackIndex, setBgmTrackIndex] = useState<number>(() =>
    soundEngine.getTrackIndex()
  );
  const [tutorialEnabled, setTutorialEnabled] = useState<boolean>(() =>
    loadTutorialEnabled()
  );
  const tutorialEnabledRef = useRef<boolean>(tutorialEnabled);
  tutorialEnabledRef.current = tutorialEnabled;
  const [, setHasSeenTutorial] = useState<boolean>(() =>
    loadHasSeenTutorial()
  );
  const [seenTutorialMilestones, setSeenTutorialMilestones] = useState<
    TutorialMilestoneId[]
  >(() => loadSeenTutorialMilestones());
  const seenTutorialMilestonesRef = useRef<TutorialMilestoneId[]>(
    seenTutorialMilestones
  );
  seenTutorialMilestonesRef.current = seenTutorialMilestones;
  const [activeTutorialMilestone, setActiveTutorialMilestone] =
    useState<TutorialMilestoneId | null>(null);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);

  const maybeShowTutorialMilestone = useCallback(
    (milestone: TutorialMilestoneId) => {
      if (!tutorialEnabledRef.current) return;
      if (seenTutorialMilestonesRef.current.includes(milestone)) return;
      const next = [...seenTutorialMilestonesRef.current, milestone];
      seenTutorialMilestonesRef.current = next;
      setSeenTutorialMilestones(next);
      saveSeenTutorialMilestones(next);
      setActiveTutorialMilestone(milestone);
      setIsTutorialOpen(true);
    },
    []
  );
  const [deskTasks, setDeskTasks] = useState<Partial<Record<DeskId, TaskAlertState>>>({});
  const [sleepingDesks, setSleepingDesks] = useState<DeskId[]>([]);
  const [activeTaskDeskId, setActiveTaskDeskId] = useState<DeskId | null>(null);
  const [dayPhase, setDayPhase] = useState<DayPhase>('workday');
  const [shiftMinutes, setShiftMinutes] = useState<number>(0);
  const [tasksSubmittedToday, setTasksSubmittedToday] = useState<number>(0);
  const [taskQueue, setTaskQueue] = useState<ActiveTapTask[]>([]);
  const activeTapTask: ActiveTapTask | null = taskQueue[0] ?? null;
  const [needsOnboarding, setNeedsOnboarding] = useState<boolean>(false);
  const [morningWeather, setMorningWeather] = useState<WeatherType>('sunny');
  const [morningSummary, setMorningSummary] = useState<string>(
    MORNING_COMMUTES[0].summary
  );
  const taskQueueRef = useRef<ActiveTapTask[]>([]);
  taskQueueRef.current = taskQueue;
  const [consecutivePromotionFails, setConsecutivePromotionFails] = useState<number>(0);
  const [promotionSequence, setPromotionSequence] =
    useState<PromotionSequenceState>({ phase: 'idle' });
  const promotionPhaseRef = useRef<PromotionSequenceState['phase']>('idle');
  promotionPhaseRef.current = promotionSequence.phase;
  const resumeDialogueAfterPromoRef = useRef<boolean>(false);
  const [regenLevel, setRegenLevel] = useState<number>(() => loadRegenLevel());
  const regenLevelRef = useRef<number>(regenLevel);
  regenLevelRef.current = regenLevel;
  const [luckLevel, setLuckLevel] = useState<number>(() => loadLuckLevel());
  const luckLevelRef = useRef<number>(luckLevel);
  luckLevelRef.current = luckLevel;
  const [workSpeedLevel, setWorkSpeedLevel] = useState<number>(() =>
    loadWorkSpeedLevel()
  );
  const workSpeedLevelRef = useRef<number>(workSpeedLevel);
  workSpeedLevelRef.current = workSpeedLevel;
  const [queueLevel, setQueueLevel] = useState<number>(() => loadQueueLevel());
  const queueLevelRef = useRef<number>(queueLevel);
  queueLevelRef.current = queueLevel;
  const shiftMinutesRef = useRef<number>(shiftMinutes);
  shiftMinutesRef.current = shiftMinutes;
  const tasksSubmittedTodayRef = useRef<number>(tasksSubmittedToday);
  tasksSubmittedTodayRef.current = tasksSubmittedToday;
  const statsRef = useRef<Stats>(stats);
  statsRef.current = stats;

  useEffect(() => {
    saveWalletBdt(stats.walletBdt);
  }, [stats.walletBdt]);
  const currentScenarioRef = useRef<Scenario | null>(currentScenario);
  currentScenarioRef.current = currentScenario;
  const [lastFiredRankIndex, setLastFiredRankIndex] = useState<number | null>(
    () => loadLastFiredRankIndex()
  );
  const [endingTriggerCounts, setEndingTriggerCounts] = useState<
    Partial<Record<EndingId, number>>
  >(() => loadEndingTriggerCounts());
  const endingTriggerCountsRef = useRef<Partial<Record<EndingId, number>>>(
    endingTriggerCounts
  );
  endingTriggerCountsRef.current = endingTriggerCounts;
  const [companyHistory, setCompanyHistory] = useState<
    Record<string, CompanyRecord>
  >(() => loadCompanyHistory());
  const companyHistoryRef = useRef<Record<string, CompanyRecord>>(companyHistory);
  companyHistoryRef.current = companyHistory;
  const [factualCompanyIds, setFactualCompanyIds] = useState<string[]>(() =>
    loadFactualCompanyIds()
  );
  const factualCompanyIdsRef = useRef<string[]>(factualCompanyIds);
  factualCompanyIdsRef.current = factualCompanyIds;
  const [timeRigidCompanyIds, setTimeRigidCompanyIds] = useState<string[]>(() =>
    loadTimeRigidCompanyIds(factualCompanyIdsRef.current)
  );
  const timeRigidCompanyIdsRef = useRef<string[]>(timeRigidCompanyIds);
  timeRigidCompanyIdsRef.current = timeRigidCompanyIds;
  const [currentCompany, setCurrentCompany] = useState<CompanyProfile>(() =>
    pickRandomCompany()
  );
  const currentCompanyRef = useRef<CompanyProfile>(currentCompany);
  currentCompanyRef.current = currentCompany;
  const [isRepeatCompany, setIsRepeatCompany] = useState<boolean>(false);
  const [currentCompanyPastFailures, setCurrentCompanyPastFailures] =
    useState<number>(0);
  const [interviewStep, setInterviewStep] = useState<1 | 2>(1);
  const [interviewNode, setInterviewNode] = useState<DialogueNode | null>(() =>
    pickRandomInterviewQuestion()
  );
  const rankIndexRef = useRef<number>(rankIndex);
  rankIndexRef.current = rankIndex;
  const deskTasksRef = useRef<Partial<Record<DeskId, TaskAlertState>>>({});
  const deskTimersRef = useRef<Partial<Record<DeskId, number>>>({});
  const activeTaskDeskIdRef = useRef<DeskId | null>(null);
  activeTaskDeskIdRef.current = activeTaskDeskId;
  const recentIntroEventIdsRef = useRef<string[]>([]);
  const promoTimersRef = useRef<number[]>([]);
  const promoRunIdRef = useRef<number>(0);
  const positionTapCountRef = useRef<number>(0);
  const positionTapTimerRef = useRef<number | null>(null);

  const setPromoState = useCallback((next: PromotionSequenceState) => {
    promotionPhaseRef.current = next.phase;
    setPromotionSequence(next);
  }, []);

  const clearPromoTimers = useCallback(() => {
    promoRunIdRef.current += 1;
    promoTimersRef.current.forEach((id) => window.clearTimeout(id));
    promoTimersRef.current = [];
  }, []);

  const clearPositionTapEasterEgg = useCallback(() => {
    positionTapCountRef.current = 0;
    if (positionTapTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(positionTapTimerRef.current);
      positionTapTimerRef.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      clearPromoTimers();
      clearPositionTapEasterEgg();
    },
    [clearPromoTimers, clearPositionTapEasterEgg, setPromoState]
  );

  const currentRank: Rank = useMemo(
    () => RANKS[clamp(rankIndex, 0, RANKS.length - 1)],
    [rankIndex]
  );

  const nextRank: Rank | null = useMemo(
    () => RANKS[rankIndex + 1] ?? null,
    [rankIndex]
  );

  const dailySalary = Math.round(currentRank.salaryBdt / 30);

  const repeatCompanyNote: string | null = useMemo(() => {
    if (!isRepeatCompany) return null;
    const eng = UI_STRINGS[lang].engine;
    return currentCompanyPastFailures > 0
      ? eng.repeatCompanyWithFails(currentCompanyPastFailures)
      : eng.repeatCompany;
  }, [isRepeatCompany, currentCompanyPastFailures, lang]);

  const isFactualInterviewCompany = useMemo(
    () => factualCompanyIds.includes(currentCompany.id),
    [factualCompanyIds, currentCompany.id]
  );

  const isTimeRigidCompany = useMemo(
    () => timeRigidCompanyIds.includes(currentCompany.id),
    [timeRigidCompanyIds, currentCompany.id]
  );

  const shiftTimeLabel = useMemo(
    () => formatShiftTime(shiftMinutes),
    [shiftMinutes]
  );

  const cultureTier = currentCompany.cultureTier ?? 'normal';
  const regenPerTick = 1 + regenLevel + (cultureTier === 'heaven' ? 1 : 0);
  const regenCost = 1500 * (regenLevel + 1);
  const luckBonus = luckLevel * 5;
  const luckCost = 2000 * (luckLevel + 1);
  const workSpeed = 1 + workSpeedLevel;
  const isMaxWorkSpeed = workSpeed >= 10;
  const workSpeedCost = 1000 * Math.pow(2, workSpeedLevel);
  const maxQueueSize = 5 + queueLevel;
  const isMaxQueueSize = maxQueueSize >= 15;
  const queueUpgradeCost = 1500 * Math.pow(2, queueLevel);
  const almanacBonus = unlockedEndings.length * 2;

  const statBonus = useMemo(
    () =>
      Math.round(
        Math.max(0, stats.politics - INITIAL_STATS.politics) * 0.25 +
          Math.max(0, stats.bossFavor - INITIAL_STATS.bossFavor) * 0.25
      ),
    [stats.politics, stats.bossFavor]
  );

  const promotionChance = useMemo(
    () => Math.max(0, Math.min(98, statBonus + luckBonus + almanacBonus)),
    [statBonus, luckBonus, almanacBonus]
  );

  const canAttemptPromotion =
    xp >= (currentRank.xpRequired ?? 100) &&
    rankIndex < RANKS.length - 1 &&
    promotionSequence.phase === 'idle';

  const allEndings: Ending[] = useMemo(
    () => Object.values(ENDINGS).sort((a, b) => a.number - b.number),
    []
  );

  const triggerEnding = useCallback(
    (
      endingId: EndingId,
      customNotice?: string,
      options?: { skipSfx?: boolean }
    ) => {
      clearPromoTimers();
      clearPositionTapEasterEgg();
      const firedRank = rankIndexRef.current;
      setLastFiredRankIndex(firedRank);
      saveLastFiredRankIndex(firedRank);
      const ending = ENDINGS[endingId] ?? Object.values(ENDINGS)[0] ?? null;
      setActiveEnding(ending);
      setIsDialogueOpen(false);
      resumeDialogueAfterPromoRef.current = false;
      setPromoState({ phase: 'idle' });
      deskTasksRef.current = {};
      deskTimersRef.current = {};
      setDeskTasks({});
      setSleepingDesks([]);
      activeTaskDeskIdRef.current = null;
      setActiveTaskDeskId(null);
      taskQueueRef.current = [];
      setTaskQueue([]);
      setDayPhase('workday');
      shiftMinutesRef.current = 0;
      setShiftMinutes(0);
      tasksSubmittedTodayRef.current = 0;
      setTasksSubmittedToday(0);
      if (customNotice) {
        setLastNotice(customNotice);
      }
      setPhase('ending');
      soundEngine.stopBgm();
      if (!options?.skipSfx) {
        if (ending?.tone === 'serious') {
          playSeriousEnding();
        } else if (ending?.tone === 'cosmic') {
          playThanosSnap();
        } else if (ending?.type === 'RESIGNED') {
          playResign();
        } else {
          playFired();
        }
      }

      setUnlockedEndings((prev) => {
        if (prev.includes(endingId)) return prev;
        const next = [...prev, endingId];
        unlockedEndingsRef.current = next;
        saveUnlockedEndings(next);
        return next;
      });

      const nextCounts: Partial<Record<EndingId, number>> = {
        ...endingTriggerCountsRef.current,
        [endingId]: (endingTriggerCountsRef.current[endingId] ?? 0) + 1,
      };
      endingTriggerCountsRef.current = nextCounts;
      saveEndingTriggerCounts(nextCounts);
      setEndingTriggerCounts(nextCounts);

      const compId = currentCompanyRef.current.id;
      const prevRec = companyHistoryRef.current[compId];
      const nextHistory: Record<string, CompanyRecord> = {
        ...companyHistoryRef.current,
        [compId]: {
          visits: prevRec?.visits ?? 1,
          failures: (prevRec?.failures ?? 0) + 1,
        },
      };
      companyHistoryRef.current = nextHistory;
      setCompanyHistory(nextHistory);
      saveCompanyHistory(nextHistory);
    },
    [clearPromoTimers, clearPositionTapEasterEgg, setPromoState]
  );

  const rollEndingResistance = useCallback((endingId: EndingId) => {
    const priorCount = endingTriggerCountsRef.current[endingId] ?? 0;
    const chance = getEndingResistanceChance(priorCount);
    const resisted = chance > 0 && Math.random() * 100 < chance;
    return { resisted, chance, priorCount };
  }, []);

  const resolveStatZeroWithResistance = useCallback(
    (
      candidateStats: Stats,
      checkWallet: boolean
    ): {
      stats: Stats;
      triggeredEndingId: EndingId | null;
      resistedEvents: Array<{ endingId: EndingId; chance: number }>;
    } => {
      let adjusted: Stats = { ...candidateStats };
      const resistedEvents: Array<{ endingId: EndingId; chance: number }> = [];

      const sanityEndingId: EndingId =
        adjusted.sanity <= 0 &&
        !unlockedEndingsRef.current.includes('ending_32') &&
        Math.random() < 0.2
          ? 'ending_32'
          : 'ending_2';

      const checks: Array<{
        active: boolean;
        endingId: EndingId;
        rescue: (s: Stats) => Stats;
      }> = [
        {
          active: adjusted.sanity <= 0,
          endingId: sanityEndingId,
          rescue: (s) => ({ ...s, sanity: 10 }),
        },
        {
          active: adjusted.bossFavor <= 0,
          endingId: 'ending_1',
          rescue: (s) => ({ ...s, bossFavor: 10 }),
        },
        {
          active: adjusted.politics <= 0,
          endingId: 'ending_4',
          rescue: (s) => ({ ...s, politics: 10 }),
        },
        {
          active: checkWallet && adjusted.walletBdt <= 0,
          endingId: 'ending_5',
          rescue: (s) => ({ ...s, walletBdt: 500 }),
        },
      ];

      for (const check of checks) {
        if (!check.active) continue;
        const res = rollEndingResistance(check.endingId);
        if (!res.resisted) {
          return {
            stats: adjusted,
            triggeredEndingId: check.endingId,
            resistedEvents,
          };
        }
        adjusted = check.rescue(adjusted);
        resistedEvents.push({ endingId: check.endingId, chance: res.chance });
      }

      return { stats: adjusted, triggeredEndingId: null, resistedEvents };
    },
    [rollEndingResistance]
  );

  const startGame = useCallback(() => {
    playClick();
    const nextCompany = pickRandomCompany();
    const prevRec = companyHistoryRef.current[nextCompany.id];
    const visits = prevRec?.visits ?? 0;
    const pastFailures = prevRec?.failures ?? 0;
    setCurrentCompany(nextCompany);
    currentCompanyRef.current = nextCompany;
    setIsRepeatCompany(visits >= 1);
    setCurrentCompanyPastFailures(pastFailures);
    const nextHistory: Record<string, CompanyRecord> = {
      ...companyHistoryRef.current,
      [nextCompany.id]: {
        visits: visits + 1,
        failures: pastFailures,
      },
    };
    companyHistoryRef.current = nextHistory;
    setCompanyHistory(nextHistory);
    saveCompanyHistory(nextHistory);

    const carriedWallet = Math.max(0, Math.floor(statsRef.current.walletBdt));
    const nextStats: Stats = {
      ...INITIAL_STATS,
      walletBdt: carriedWallet,
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    saveWalletBdt(carriedWallet);
    setDay(1);
    setDaysInRank(0);
    setRankIndex(0);
    setXp(0);
    setCurrentScenario(null);
    setCurrentNode(null);
    setInterviewStep(1);
    const isFactual = factualCompanyIdsRef.current.includes(nextCompany.id);
    setInterviewNode(pickRandomInterviewQuestion(undefined, isFactual));
    setIsDialogueOpen(false);
    resumeDialogueAfterPromoRef.current = false;
    clearPromoTimers();
    setPromoState({ phase: 'idle' });
    setConsecutivePromotionFails(0);
    deskTasksRef.current = {};
    deskTimersRef.current = {};
    setDeskTasks({});
    setSleepingDesks([]);
    activeTaskDeskIdRef.current = null;
    setActiveTaskDeskId(null);
    taskQueueRef.current = [];
    setTaskQueue([]);
    setDayPhase('workday');
    shiftMinutesRef.current = 0;
    setShiftMinutes(0);
    tasksSubmittedTodayRef.current = 0;
    setTasksSubmittedToday(0);
    setCompletedTaskIds([]);
    setTotalTasksCompleted(0);
    setPartTimeCount(0);
    setHistory([]);
    setActiveEnding(null);
    setLastNotice(null);
    setPhase('interview');
    maybeShowTutorialMilestone('interview');
    playPing();
  }, [clearPromoTimers, setPromoState, maybeShowTutorialMilestone]);

  const restartGame = useCallback(() => {
    if (phase === 'ending' || activeEnding !== null) {
      setCompanyNumber((prev) => {
        const next = prev + 1;
        saveCompanyNumber(next);
        return next;
      });
    }
    startGame();
  }, [phase, activeEnding, startGame]);

  const goToTitle = useCallback(() => {
    playClick();
    soundEngine.stopBgm();
    clearPromoTimers();
    clearPositionTapEasterEgg();
    resumeDialogueAfterPromoRef.current = false;
    setPromoState({ phase: 'idle' });
    setIsDialogueOpen(false);
    setPhase('title');
    setActiveEnding(null);
    setLastNotice(null);
  }, [clearPromoTimers, clearPositionTapEasterEgg, setPromoState]);

  const openDialogue = useCallback(() => {
    if (!currentNode || !currentScenario) return;
    playClick();
    setIsDialogueOpen(true);
  }, [currentNode, currentScenario]);

  const closeDialogue = useCallback(() => {
    if (dayPhase === 'onboarding' || dayPhase === 'five_pm_twist') {
      return;
    }
    playClick();
    setIsDialogueOpen(false);
  }, [dayPhase]);

  const toggleMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      playClick();
    }
  }, []);

  const cycleBgmTrack = useCallback(() => {
    const track = soundEngine.nextTrack({
      preview: phase !== 'playing',
      userSelected: true,
    });
    const idx = soundEngine.getTrackIndex();
    setBgmTrackIndex(idx);
    if (phase === 'playing') {
      setLastNotice(
        `Music (${idx + 1}/${BGM_TRACKS.length}): ${track.name}${
          soundEngine.isMuted() ? ' (Audio Muted)' : ''
        }`
      );
    }
  }, [phase]);

  const inspectPositionEasterEgg = useCallback(() => {
    if (
      phase !== 'playing' ||
      dayPhase === 'new_day' ||
      promotionSequence.phase !== 'idle'
    ) {
      return;
    }

    const nextCount = positionTapCountRef.current + 1;
    positionTapCountRef.current = nextCount;

    if (positionTapTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(positionTapTimerRef.current);
    }
    if (typeof window !== 'undefined') {
      positionTapTimerRef.current = window.setTimeout(() => {
        positionTapCountRef.current = 0;
        positionTapTimerRef.current = null;
      }, 3500);
    }

    if (nextCount === 4) {
      playClick();
      setLastNotice(UI_STRINGS[langRef.current].engine.purpleGlow);
    } else if (nextCount === 5) {
      playPing();
      setLastNotice(UI_STRINGS[langRef.current].engine.gauntletGleam);
    } else if (nextCount >= 6) {
      clearPositionTapEasterEgg();
      const snapRes = rollEndingResistance('ending_33');
      if (!snapRes.resisted) {
        triggerEnding(
          'ending_33',
          '🫰 SNAP! Half the org chart — including your position — turned to dust.'
        );
        return;
      }
      playPing();
      setLastNotice(
        `Resisted Thanos Snap (${snapRes.chance}% resistance)! You held onto your chair as the dust cleared!`
      );
    }
  }, [
    phase,
    dayPhase,
    promotionSequence.phase,
    clearPositionTapEasterEgg,
    rollEndingResistance,
    triggerEnding,
  ]);

  const selectChoice = useCallback(
    (choice: Choice) => {
      if (phase !== 'playing' || !currentNode || !currentScenario) return;

      playClick();

      // Record history
      const entry: HistoryEntry = {
        day,
        speaker: currentNode.speaker,
        speakerName: currentNode.speakerName,
        text: currentNode.text,
        choiceLabel: choice.label,
        replyText: choice.replyText,
      };
      setHistory((prev) => [...prev.slice(-49), entry]);

      // Apply stat effects
      const prevStats = statsRef.current;
      const walletDelta = choice.effects.walletBdt ?? 0;
      const nextStats: Stats = {
        sanity: clamp(prevStats.sanity + (choice.effects.sanity ?? 0), 0, 100),
        bossFavor: clamp(
          prevStats.bossFavor + (choice.effects.bossFavor ?? 0),
          0,
          100
        ),
        politics: clamp(
          prevStats.politics + (choice.effects.politics ?? 0),
          0,
          100
        ),
        walletBdt: Math.max(0, prevStats.walletBdt + walletDelta),
      };
      statsRef.current = nextStats;
      setStats(nextStats);

      // 1. Explicit ending trigger from choice (Resistance Log)
      const resistanceMessages: string[] = [];
      if (choice.triggerEndingId) {
        const res = rollEndingResistance(choice.triggerEndingId);
        if (!res.resisted) {
          triggerEnding(choice.triggerEndingId);
          return;
        }
        resistanceMessages.push(
          `Resisted "${ENDINGS[choice.triggerEndingId].title}" (${res.chance}% resistance)!`
        );
      }

      // 2. Stat-zero ending check (with Resistance Log)
      const statResolved = resolveStatZeroWithResistance(
        nextStats,
        walletDelta < 0
      );
      if (statResolved.triggeredEndingId) {
        triggerEnding(statResolved.triggeredEndingId);
        return;
      }
      let effectiveStats = nextStats;
      if (statResolved.resistedEvents.length > 0) {
        effectiveStats = statResolved.stats;
        statsRef.current = effectiveStats;
        setStats(effectiveStats);
        for (const ev of statResolved.resistedEvents) {
          resistanceMessages.push(
            `Resisted "${ENDINGS[ev.endingId].title}" (${ev.chance}% resistance)!`
          );
        }
      }
      const resistedSummary = resistanceMessages.join(' ');

      const gainedXp =
        choice.xpReward ?? taskQueueRef.current[0]?.xpReward ?? NORMAL_TASK_XP;
      setXp((prev) => prev + gainedXp);

      // 3. Continue within current scenario if nextNodeId exists
      if (choice.nextNodeId && currentScenario.nodes[choice.nextNodeId]) {
        setLastNotice(resistedSummary || null);
        setCurrentNode(currentScenario.nodes[choice.nextNodeId]);
        playPing();
        return;
      }

      // 4. Scenario finished -> handle onboarding vs workday/5pm twist
      activeTaskDeskIdRef.current = null;
      setActiveTaskDeskId(null);

      if (dayPhase === 'onboarding') {
        setDayPhase('workday');
        shiftMinutesRef.current = 0;
        setShiftMinutes(0);
        tasksSubmittedTodayRef.current = 0;
        setTasksSubmittedToday(0);
        setIsDialogueOpen(false);
        setLastNotice(
          resistedSummary || `Shift started at ${currentCompany.name}! (9:00 AM)`
        );
        playPing();
        return;
      }

      const nextDay = day + 1;
      const nextDaysInRank = daysInRank + 1;

      let walletAfterDay = Math.max(0, effectiveStats.walletBdt + dailySalary);

      if (walletAfterDay <= 0) {
        const walletRes = rollEndingResistance('ending_5');
        if (!walletRes.resisted) {
          const bankruptStats: Stats = { ...effectiveStats, walletBdt: 0 };
          statsRef.current = bankruptStats;
          setStats(bankruptStats);
          triggerEnding('ending_5');
          return;
        }
        walletAfterDay = 500;
        resistanceMessages.push(
          `Resisted "${ENDINGS.ending_5.title}" (${walletRes.chance}% resistance)!`
        );
      }

      playPing();

      const endDayStats: Stats = { ...effectiveStats, walletBdt: walletAfterDay };
      statsRef.current = endDayStats;
      setStats(endDayStats);
      setDay(nextDay);
      setDaysInRank(nextDaysInRank);
      const morning = rollMorningCommute(langRef.current);
      setMorningWeather(morning.weather);
      setMorningSummary(
        `${morning.summary} Daily salary: +৳${dailySalary.toLocaleString()}.`
      );
      setNeedsOnboarding(false);
      setDayPhase('new_day');
      shiftMinutesRef.current = 0;
      setShiftMinutes(0);
      tasksSubmittedTodayRef.current = 0;
      setTasksSubmittedToday(0);
      const finalResistedSummary = resistanceMessages.join(' ');
      const replyPrefix =
        dayPhase === 'five_pm_twist' && choice.replyText
          ? `${choice.replyText} `
          : '';
      setLastNotice(
        finalResistedSummary
          ? `${replyPrefix}${finalResistedSummary} Daily salary: +৳${dailySalary.toLocaleString()}`
          : `${replyPrefix}Daily salary: +৳${dailySalary.toLocaleString()}`
      );

      const nextScenario = pickNextScenario(rankIndex, currentScenario.id);
      setCurrentScenario(nextScenario);
      setCurrentNode(nextScenario.nodes[nextScenario.startNodeId] ?? null);
      setIsDialogueOpen(false);
    },
    [
      phase,
      dayPhase,
      currentCompany.name,
      currentNode,
      currentScenario,
      day,
      daysInRank,
      rankIndex,
      dailySalary,
      rollEndingResistance,
      resolveStatZeroWithResistance,
      triggerEnding,
    ]
  );

  const doNormalTask = useCallback(
    (task: NormalTask) => {
      if (phase !== 'playing') return;
      playClick();

      const incrementDenied = day > 3 && Math.random() < 0.12;
      const extraSanityCost = incrementDenied ? 4 : 0;

      const prevStats = statsRef.current;
      const walletDelta = task.walletDelta + dailySalary;
      const nextStats: Stats = {
        ...prevStats,
        sanity: clamp(
          prevStats.sanity - task.sanityCost - extraSanityCost,
          0,
          100
        ),
        walletBdt: Math.max(0, prevStats.walletBdt + walletDelta),
      };
      statsRef.current = nextStats;
      setStats(nextStats);

      const statResolved = resolveStatZeroWithResistance(
        nextStats,
        walletDelta < 0
      );
      if (statResolved.triggeredEndingId) {
        triggerEnding(statResolved.triggeredEndingId);
        return;
      }
      let resNotice = '';
      if (statResolved.resistedEvents.length > 0) {
        statsRef.current = statResolved.stats;
        setStats(statResolved.stats);
        resNotice = `${statResolved.resistedEvents
          .map(
            (ev) =>
              `Resisted "${ENDINGS[ev.endingId].title}" (${ev.chance}% resistance)!`
          )
          .join(' ')} `;
      }

      setXp((prev) => prev + NORMAL_TASK_XP);
      setDay((prev) => prev + 1);
      setDaysInRank((prev) => prev + 1);
      setTotalTasksCompleted((prev) => prev + 1);
      setCompletedTaskIds((prev) => {
        const next = prev.includes(task.id) ? prev : [...prev, task.id];
        return next.length >= NORMAL_TASKS.length ? [] : next;
      });

      const eggScenario = maybePickEasterEggScenario(
        'task',
        nextStats.sanity,
        unlockedEndingsRef.current,
        currentScenario?.id
      );
      const triggerScenario = Boolean(eggScenario) || Math.random() < 0.5;
      let notice = `Completed "${task.title}" (+${NORMAL_TASK_XP} XP, Daily salary: +৳${dailySalary.toLocaleString()})`;

      if (triggerScenario) {
        activeTaskDeskIdRef.current = null;
        setActiveTaskDeskId(null);
        const nextScenario =
          eggScenario ?? pickNextScenario(rankIndex, currentScenario?.id);
        setCurrentScenario(nextScenario);
        setCurrentNode(nextScenario.nodes[nextScenario.startNodeId] ?? null);
        setIsDialogueOpen(true);
        notice = `Incoming ping! ${nextScenario.title}`;
      }

      if (incrementDenied) {
        notice =
          "INCREMENT DENIED! HR sent a 'We are a family' email instead of a raise. (-4 Sanity)";
      }

      setLastNotice(`${resNotice}${notice}`);
      playPing();
    },
    [
      phase,
      day,
      rankIndex,
      dailySalary,
      currentScenario?.id,
      resolveStatZeroWithResistance,
      triggerEnding,
    ]
  );

  const doPartTimeJob = useCallback(() => {
    if (phase !== 'playing') return;
    playClick();

    const earned = Math.round(800 + Math.random() * 600);
    const sanityCost = 24;
    const prevStats = statsRef.current;
    const nextStats: Stats = {
      ...prevStats,
      sanity: clamp(prevStats.sanity - sanityCost, 0, 100),
      walletBdt: prevStats.walletBdt + earned,
    };
    statsRef.current = nextStats;
    setStats(nextStats);

    const statResolved = resolveStatZeroWithResistance(nextStats, false);
    if (statResolved.triggeredEndingId) {
      triggerEnding(statResolved.triggeredEndingId);
      return;
    }
    const resMessages: string[] = [];
    if (statResolved.resistedEvents.length > 0) {
      statsRef.current = statResolved.stats;
      setStats(statResolved.stats);
      for (const ev of statResolved.resistedEvents) {
        resMessages.push(
          `Resisted "${ENDINGS[ev.endingId].title}" (${ev.chance}% resistance)!`
        );
      }
    }

    const bustChance = Math.min(85, 12 + partTimeCount * 18);
    setPartTimeCount((prev) => prev + 1);

    if (Math.random() * 100 < bustChance) {
      const bustRes = rollEndingResistance('ending_30');
      if (!bustRes.resisted) {
        triggerEnding(
          'ending_30',
          'TERMINATED: Caught in Part-Time Job (Against Company Policy)!'
        );
        return;
      }
      resMessages.push(
        `Resisted HR Moonlighting Bust (${bustRes.chance}% resistance)!`
      );
    }

    setDay((prev) => prev + 1);

    const resPrefix = resMessages.length > 0 ? `${resMessages.join(' ')} ` : '';
    const eggScenario = maybePickEasterEggScenario(
      'task',
      nextStats.sanity,
      unlockedEndingsRef.current,
      currentScenario?.id
    );
    const triggerScenario = Boolean(eggScenario) || Math.random() < 0.3;
    if (triggerScenario) {
      const nextScenario =
        eggScenario ?? pickNextScenario(rankIndex, currentScenario?.id);
      setCurrentScenario(nextScenario);
      setCurrentNode(nextScenario.nodes[nextScenario.startNodeId] ?? null);
      setIsDialogueOpen(true);
      setLastNotice(
        `${resPrefix}Part-time hustle done! +৳${earned.toLocaleString()}! Incoming ping: ${nextScenario.title}`
      );
      playPing();
    } else {
      setLastNotice(
        `${resPrefix}Part-time hustle done! +৳${earned.toLocaleString()} (Exhausted! -${sanityCost} Health)`
      );
      if (resPrefix) playPing();
    }
  }, [
    phase,
    partTimeCount,
    rankIndex,
    currentScenario?.id,
    rollEndingResistance,
    resolveStatZeroWithResistance,
    triggerEnding,
  ]);

  const startPromotionSequence = useCallback(() => {
    if (
      phase !== 'playing' ||
      rankIndex >= RANKS.length - 1 ||
      promotionPhaseRef.current !== 'idle'
    ) {
      return;
    }

    const req = currentRank.xpRequired ?? 100;
    if (xp < req) return;

    clearPromoTimers();
    const runId = promoRunIdRef.current;
    const won = Math.random() * 100 < promotionChance;
    const capturedRankIndex = rankIndex;
    const capturedFails = consecutivePromotionFails;

    resumeDialogueAfterPromoRef.current =
      isDialogueOpen ||
      dayPhase === 'onboarding' ||
      dayPhase === 'five_pm_twist';

    setIsDialogueOpen(false);
    setPromoState({ phase: 'flashing' });
    playPromotionRoll();

    const t1 = window.setTimeout(() => {
      if (promoRunIdRef.current !== runId) return;
      setPromoState({ phase: 'blackout' });

      const t2 = window.setTimeout(() => {
        if (promoRunIdRef.current !== runId) return;
        try {
          if (won) {
            const nextRankIdx = capturedRankIndex + 1;
            const promotedRank = RANKS[nextRankIdx];
            if (!promotedRank) {
              setPromoState({ phase: 'idle' });
              return;
            }
            const bonus = Math.round(promotedRank.salaryBdt * 0.5);
            setRankIndex(nextRankIdx);
            setDaysInRank(0);
            setXp(0);
            setConsecutivePromotionFails(0);

            // Immediately clear any active tasks from desks at or below the new rank
            const clearedTasks: Partial<Record<DeskId, TaskAlertState>> = {
              ...deskTasksRef.current,
            };
            let clearedAny = false;
            for (const d of ALL_DESKS) {
              if (
                DESK_RANK_INDEX[d] <= nextRankIdx &&
                clearedTasks[d] &&
                clearedTasks[d] !== 'none'
              ) {
                clearedTasks[d] = 'none';
                deskTimersRef.current[d] = 0;
                clearedAny = true;
              }
            }
            if (clearedAny) {
              deskTasksRef.current = clearedTasks;
              setDeskTasks(clearedTasks);
            }
            const nextWallet = statsRef.current.walletBdt + bonus;
            statsRef.current = { ...statsRef.current, walletBdt: nextWallet };
            saveWalletBdt(nextWallet);
            setStats((prev) => ({
              ...prev,
              walletBdt: prev.walletBdt + bonus,
            }));
            setLastNotice(
              `PROMOTED to ${promotedRank.title}! (+৳${bonus.toLocaleString()} bonus)`
            );
            setPromoState({
              phase: 'promoted',
              newRankTitle: promotedRank.title,
              newSalaryBdt: promotedRank.salaryBdt,
              promotionBonusBdt: bonus,
            });
            playPromotion();
          } else if (capturedRankIndex === 0 || capturedFails >= 3) {
            const firedId: EndingId =
              capturedRankIndex === 0 ? 'ending_28' : 'ending_27';
            const fireRes = rollEndingResistance(firedId);
            if (fireRes.resisted) {
              let nextSanity = clamp(statsRef.current.sanity - 6, 0, 100);
              let extraBurnout = '';
              if (nextSanity <= 0) {
                const burnoutRes = rollEndingResistance('ending_2');
                if (!burnoutRes.resisted) {
                  statsRef.current = { ...statsRef.current, sanity: 0 };
                  setStats((prev) => ({ ...prev, sanity: 0 }));
                  resumeDialogueAfterPromoRef.current = false;
                  setPromoState({ phase: 'idle' });
                  triggerEnding('ending_2');
                  return;
                }
                nextSanity = 10;
                extraBurnout = ` + Resisted Burnout (${burnoutRes.chance}%)`;
              }
              setXp(Math.floor(req * 0.5));
              statsRef.current = { ...statsRef.current, sanity: nextSanity };
              setStats((prev) => ({ ...prev, sanity: nextSanity }));
              setLastNotice(
                `Resisted "${ENDINGS[firedId].title}" (${fireRes.chance}% resistance)!${extraBurnout}`
              );
              setPromoState({
                phase: 'not_promoted',
                failCount: capturedFails,
                resistedNotice: UI_STRINGS[langRef.current].engine.survivedFiring(fireRes.chance),
              });
              playPing();
            } else {
              setPromoState({
                phase: 'fired',
                firedEndingId: firedId,
                firedReason:
                  capturedRankIndex === 0
                    ? 'Intern failed promotion -> Fired!'
                    : 'Not Promoted 3 times straight — 4th time: Fired!',
              });
              soundEngine.stopBgm();
              playFired();
            }
          } else {
            const nextFails = capturedFails + 1;
            const nextSanity = clamp(statsRef.current.sanity - 6, 0, 100);
            setConsecutivePromotionFails(nextFails);
            setXp(Math.floor(req * 0.5));
            if (nextSanity <= 0) {
              const burnoutRes = rollEndingResistance('ending_2');
              if (!burnoutRes.resisted) {
                statsRef.current = { ...statsRef.current, sanity: 0 };
                setStats((prev) => ({ ...prev, sanity: 0 }));
                resumeDialogueAfterPromoRef.current = false;
                setPromoState({ phase: 'idle' });
                triggerEnding('ending_2');
                return;
              }
              statsRef.current = { ...statsRef.current, sanity: 10 };
              setStats((prev) => ({ ...prev, sanity: 10 }));
              setLastNotice(
                `Resisted Burnout (${burnoutRes.chance}% resistance)! NOT PROMOTED (${nextFails}/3).`
              );
              setPromoState({
                phase: 'not_promoted',
                failCount: nextFails,
                resistedNotice: UI_STRINGS[langRef.current].engine.resistedBurnout(burnoutRes.chance),
              });
              playPing();
              return;
            }
            statsRef.current = { ...statsRef.current, sanity: nextSanity };
            setStats((prev) => ({ ...prev, sanity: nextSanity }));
            setLastNotice(UI_STRINGS[langRef.current].engine.notPromotedNotice(nextFails));
            setPromoState({
              phase: 'not_promoted',
              failCount: nextFails,
            });
            playPromotionDenied();
          }
        } catch {
          setPromoState({ phase: 'idle' });
        }
      }, 900);

      promoTimersRef.current = [t2];
    }, 1000);

    promoTimersRef.current = [t1];
  }, [
    phase,
    dayPhase,
    isDialogueOpen,
    rankIndex,
    currentRank.xpRequired,
    xp,
    promotionChance,
    consecutivePromotionFails,
    clearPromoTimers,
    setPromoState,
    rollEndingResistance,
    triggerEnding,
  ]);

  useEffect(() => {
    if (
      phase === 'playing' &&
      dayPhase === 'workday' &&
      !isDialogueOpen &&
      !isTutorialOpen &&
      rankIndex < RANKS.length - 1 &&
      promotionSequence.phase === 'idle' &&
      xp >= (currentRank.xpRequired ?? 100)
    ) {
      startPromotionSequence();
    }
  }, [
    phase,
    dayPhase,
    isDialogueOpen,
    isTutorialOpen,
    rankIndex,
    promotionSequence.phase,
    xp,
    currentRank.xpRequired,
    startPromotionSequence,
  ]);

  // Safety invariant: never allow onboarding or 5 PM twist to stall with a closed dialogue
  useEffect(() => {
    if (
      phase === 'playing' &&
      (dayPhase === 'onboarding' || dayPhase === 'five_pm_twist') &&
      !isDialogueOpen &&
      promotionSequence.phase === 'idle'
    ) {
      if (currentNode && currentScenario) {
        setIsDialogueOpen(true);
      } else {
        setDayPhase('workday');
      }
    }
  }, [
    phase,
    dayPhase,
    isDialogueOpen,
    promotionSequence.phase,
    currentNode,
    currentScenario,
  ]);

  const attemptPromotion = useCallback(() => {
    startPromotionSequence();
  }, [startPromotionSequence]);

  const dismissPromotionSequence = useCallback(() => {
    clearPromoTimers();
    playClick();
    const prevPhase = promotionSequence.phase;
    if (prevPhase === 'fired') {
      const firedId = promotionSequence.firedEndingId ?? 'ending_27';
      resumeDialogueAfterPromoRef.current = false;
      setPromoState({ phase: 'idle' });
      triggerEnding(firedId, undefined, { skipSfx: true });
      return;
    }
    setPromoState({ phase: 'idle' });
    const shouldResumeDialogue =
      resumeDialogueAfterPromoRef.current ||
      dayPhase === 'onboarding' ||
      dayPhase === 'five_pm_twist';
    resumeDialogueAfterPromoRef.current = false;
    if (shouldResumeDialogue) {
      if (currentNode && currentScenario) {
        setIsDialogueOpen(true);
      } else if (dayPhase === 'onboarding' || dayPhase === 'five_pm_twist') {
        setDayPhase('workday');
      }
      return;
    }
    if (prevPhase === 'promoted') {
      if (rankIndex >= 13) {
        maybeShowTutorialMilestone('exec_row');
      } else if (rankIndex >= 7) {
        maybeShowTutorialMilestone('manager_leadership');
      } else if (rankIndex >= 5) {
        maybeShowTutorialMilestone('am_leadership');
      } else if (rankIndex >= 1) {
        maybeShowTutorialMilestone('first_promotion');
      }
    }
  }, [
    clearPromoTimers,
    setPromoState,
    promotionSequence.phase,
    promotionSequence.firedEndingId,
    triggerEnding,
    dayPhase,
    currentNode,
    currentScenario,
    rankIndex,
    maybeShowTutorialMilestone,
  ]);

  useEffect(() => {
    if (
      phase !== 'playing' ||
      dayPhase !== 'workday' ||
      isDialogueOpen ||
      isTutorialOpen ||
      promotionSequence.phase !== 'idle'
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      const prevTasks = deskTasksRef.current;
      const nextTasks: Partial<Record<DeskId, TaskAlertState>> = { ...prevTasks };
      let changed = false;
      let shouldPing = false;

      for (const deskId of ALL_DESKS) {
        const state = nextTasks[deskId];
        if (!state || state === 'none') continue;

        if (DESK_RANK_INDEX[deskId] <= rankIndex) {
          nextTasks[deskId] = 'none';
          deskTimersRef.current[deskId] = 0;
          changed = true;
          continue;
        }

        const elapsed = (deskTimersRef.current[deskId] ?? 0) + 1;
        deskTimersRef.current[deskId] = elapsed;

        const tier = currentCompanyRef.current.cultureTier ?? 'normal';
        const yellowThreshold = tier === 'heaven' ? 10 : tier === 'hell' ? 5 : 7;
        const redThreshold = tier === 'heaven' ? 9 : tier === 'hell' ? 4 : 6;

        if (state === 'yellow' && elapsed >= yellowThreshold) {
          nextTasks[deskId] = 'red';
          deskTimersRef.current[deskId] = 0;
          changed = true;
          shouldPing = true;
        } else if (state === 'red' && elapsed >= redThreshold) {
          nextTasks[deskId] = 'bomb';
          deskTimersRef.current[deskId] = 0;
          changed = true;
        } else if (state === 'bomb' && elapsed >= 1) {
          const bombRes = rollEndingResistance('ending_29');
          if (!bombRes.resisted) {
            triggerEnding(
              'ending_29',
              'TERMINATED: Neglect of Duty (Bomb exploded!)'
            );
            return;
          }
          nextTasks[deskId] = 'none';
          deskTimersRef.current[deskId] = 0;
          changed = true;
          shouldPing = true;
          setLastNotice(
            `Resisted Task Bomb from ${DESK_LABELS[deskId]} (${bombRes.chance}% resistance)! Crisis defused!`
          );
        }
      }

      const activeCount = ALL_DESKS.filter((d) => {
        const s = nextTasks[d];
        return s === 'yellow' || s === 'red' || s === 'bomb';
      }).length;

      if (activeCount < 3 && Math.random() < 0.42) {
        const seniorCandidates = ALL_DESKS.filter(
          (d) =>
            DESK_RANK_INDEX[d] > rankIndex &&
            (!nextTasks[d] || nextTasks[d] === 'none')
        );
        if (seniorCandidates.length > 0) {
          const picked =
            seniorCandidates[
              Math.floor(Math.random() * seniorCandidates.length)
            ];
          nextTasks[picked] = 'yellow';
          deskTimersRef.current[picked] = 0;
          changed = true;
          shouldPing = true;
        }
      }

      if (changed) {
        deskTasksRef.current = nextTasks;
        setDeskTasks(nextTasks);
      }
      if (shouldPing) {
        playPing();
      }

      if (rankIndex < 5) {
        setSleepingDesks((prev) => (prev.length === 0 ? prev : []));
      } else {
        const allowed: DeskId[] =
          rankIndex >= 7 ? ['am'] : ['fulltime', 'contract', 'intern'];
        setSleepingDesks((prev) => {
          const filtered = prev.filter((d) => allowed.includes(d));
          if (filtered.length < 2 && Math.random() < 0.28) {
            const avail = allowed.filter((d) => !filtered.includes(d));
            if (avail.length > 0) {
              const pick = avail[Math.floor(Math.random() * avail.length)];
              return [...filtered, pick];
            }
          }
          return filtered.length !== prev.length ? filtered : prev;
        });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [
    phase,
    dayPhase,
    isDialogueOpen,
    isTutorialOpen,
    promotionSequence.phase,
    rankIndex,
    rollEndingResistance,
    triggerEnding,
  ]);

  const finishDayToNextMorning = useCallback(
    (customNotice?: string) => {
      const nextDay = day + 1;
      const nextDaysInRank = daysInRank + 1;
      const curStats = statsRef.current;
      let walletAfterDay = Math.max(0, curStats.walletBdt + dailySalary);
      const resistanceMessages: string[] = [];

      if (walletAfterDay <= 0) {
        const walletRes = rollEndingResistance('ending_5');
        if (!walletRes.resisted) {
          const bankruptStats: Stats = { ...curStats, walletBdt: 0 };
          statsRef.current = bankruptStats;
          setStats(bankruptStats);
          triggerEnding('ending_5');
          return;
        }
        walletAfterDay = 500;
        resistanceMessages.push(
          `Resisted "${ENDINGS.ending_5.title}" (${walletRes.chance}% resistance)!`
        );
      }

      const endDayStats: Stats = { ...curStats, walletBdt: walletAfterDay };
      statsRef.current = endDayStats;
      saveWalletBdt(walletAfterDay);
      setStats(endDayStats);
      setDay(nextDay);
      setDaysInRank(nextDaysInRank);
      const morning = rollMorningCommute(langRef.current);
      setMorningWeather(morning.weather);
      setMorningSummary(
        `${morning.summary} Daily salary: +৳${dailySalary.toLocaleString()}.`
      );
      setNeedsOnboarding(false);
      setDayPhase('new_day');
      shiftMinutesRef.current = 0;
      setShiftMinutes(0);
      tasksSubmittedTodayRef.current = 0;
      setTasksSubmittedToday(0);
      setCurrentScenario(null);
      setCurrentNode(null);
      setIsDialogueOpen(false);
      const prefix = customNotice ? `${customNotice} ` : '';
      const resist = resistanceMessages.length
        ? `${resistanceMessages.join(' ')} `
        : '';
      setLastNotice(
        `${prefix}${resist}Daily salary: +৳${dailySalary.toLocaleString()}`
      );
      playPing();
    },
    [day, daysInRank, dailySalary, rollEndingResistance, triggerEnding]
  );

  const triggerSixPmEndOfDay = useCallback(() => {
    const company = currentCompanyRef.current;
    const isRigid = timeRigidCompanyIdsRef.current.includes(company.id);

    // Check easter eggs rarely before rolling normal 6 PM outcome
    const easterEgg = maybePickEasterEggScenario(
      'five_pm',
      statsRef.current.sanity,
      unlockedEndingsRef.current,
      currentScenarioRef.current?.id
    );
    if (easterEgg) {
      shiftMinutesRef.current = 540;
      setShiftMinutes(540);
      setDayPhase('five_pm_twist');
      setCurrentScenario(easterEgg);
      setCurrentNode(easterEgg.nodes[easterEgg.startNodeId] ?? null);
      setIsDialogueOpen(true);
      setLastNotice(`6:00 PM! ${easterEgg.title}`);
      playPing();
      return;
    }

    if (isRigid) {
      // 6 rigid time-valuing companies normally let you leave at 6:00 PM sharp.
      // Only on a rare emergency do they ask with overtime compensation.
      const isEmergency = Math.random() < RIGID_EMERGENCY_CHANCE;
      if (!isEmergency) {
        finishDayToNextMorning(
          `6:00 PM sharp! ${company.name} respects your time — clocked out!`
        );
        return;
      }
      const extraHours: 1 | 2 = Math.random() < 0.5 ? 1 : 2;
      const otMins = extraHours === 1 ? 600 : 660;
      const localizedCo = localizeCompany(company, langRef.current);
      const otScenario = buildOvertimeScenario(localizedCo, extraHours, true, langRef.current);
      shiftMinutesRef.current = otMins;
      setShiftMinutes(otMins);
      setDayPhase('five_pm_twist');
      setCurrentScenario(otScenario);
      setCurrentNode(otScenario.nodes[otScenario.startNodeId] ?? null);
      setIsDialogueOpen(true);
      setLastNotice(
        `6:00 PM Emergency at ${company.name} — Paid OT requested!`
      );
      playPing();
      return;
    }

    // Standard / Hell companies: strict uniform 3-way randomizer (leave 6 PM / stay 7 PM / stay 8 PM)
    const outcome = rollSixPmOutcome();
    if (outcome === 'leave_6pm') {
      finishDayToNextMorning(`6:00 PM! Clocked out cleanly — see you tomorrow!`);
      return;
    }

    const extraHours: 1 | 2 = outcome === 'stay_7pm' ? 1 : 2;
    const otMins = extraHours === 1 ? 600 : 660;
    const localizedCo = localizeCompany(company, langRef.current);
    const otScenario = buildOvertimeScenario(localizedCo, extraHours, false, langRef.current);
    shiftMinutesRef.current = otMins;
    setShiftMinutes(otMins);
    setDayPhase('five_pm_twist');
    setCurrentScenario(otScenario);
    setCurrentNode(otScenario.nodes[otScenario.startNodeId] ?? null);
    setIsDialogueOpen(true);
    setLastNotice(
      `6:00 PM! Boss wants you until ${extraHours === 1 ? '7:00 PM' : '8:00 PM'}!`
    );
    playPing();
  }, [finishDayToNextMorning]);

  useEffect(() => {
    if (
      phase !== 'playing' ||
      dayPhase !== 'workday' ||
      isDialogueOpen ||
      isTutorialOpen ||
      promotionSequence.phase !== 'idle'
    ) {
      return;
    }

    const id = window.setInterval(() => {
      const nextMins = Math.min(
        540,
        shiftMinutesRef.current + SHIFT_MINUTES_PER_TICK
      );
      shiftMinutesRef.current = nextMins;
      setShiftMinutes(nextMins);
      if (nextMins >= 540 && taskQueueRef.current.length === 0) {
        triggerSixPmEndOfDay();
      }
    }, SHIFT_TICK_MS);

    return () => window.clearInterval(id);
  }, [
    phase,
    dayPhase,
    isDialogueOpen,
    isTutorialOpen,
    promotionSequence.phase,
    triggerSixPmEndOfDay,
  ]);

  const collectDeskTask = useCallback(
    (deskId: DeskId) => {
      if (phase !== 'playing' || dayPhase !== 'workday') return;
      if (DESK_RANK_INDEX[deskId] <= rankIndex) return;
      const state = deskTasksRef.current[deskId];
      if (state !== 'yellow' && state !== 'red') return;

      if (taskQueueRef.current.length >= maxQueueSize) {
        playClick();
        setLastNotice(
          `Task Queue FULL (${maxQueueSize}/${maxQueueSize})! Upgrade Queue or Work Speed in Skill.`
        );
        return;
      }

      const nextTasks: Partial<Record<DeskId, TaskAlertState>> = {
        ...deskTasksRef.current,
        [deskId]: 'none',
      };
      deskTasksRef.current = nextTasks;
      deskTimersRef.current[deskId] = 0;
      setDeskTasks(nextTasks);

      const randomTask =
        NORMAL_TASKS[Math.floor(Math.random() * NORMAL_TASKS.length)];
      const assignedBy = DESK_LABELS[deskId];
      const difficulty = pickRandomTaskDifficulty();
      const xpReward = difficulty.xpReward;
      const moneyReward = getDeskMoneyReward(deskId);
      const nextQueuedTask: ActiveTapTask = {
        deskId,
        category: difficulty.category,
        categoryLabel: difficulty.categoryLabel,
        title: randomTask?.title ?? `${assignedBy} Priority Task`,
        assignedBy,
        pointsDone: 0,
        pointsRequired: difficulty.pointsRequired,
        xpReward,
        moneyReward,
        startedAtMinutes: shiftMinutesRef.current,
      };
      const updatedQueue = [nextQueuedTask, ...taskQueueRef.current];
      taskQueueRef.current = updatedQueue;
      setTaskQueue(updatedQueue);

      activeTaskDeskIdRef.current = updatedQueue[0].deskId;
      setActiveTaskDeskId(updatedQueue[0].deskId);

      if (updatedQueue.length === 1) {
        setLastNotice(
          `Accepted ${difficulty.categoryLabel} from ${assignedBy} (+৳${moneyReward.toLocaleString()})`
        );
      } else {
        setLastNotice(
          `New priority task (${updatedQueue.length}/${maxQueueSize}): ${difficulty.categoryLabel} from ${assignedBy} (+৳${moneyReward.toLocaleString()})`
        );
      }
      playPing();
    },
    [phase, dayPhase, rankIndex, maxQueueSize]
  );

  useEffect(() => {
    if (
      phase !== 'playing' ||
      dayPhase !== 'workday' ||
      taskQueue.length === 0 ||
      isDialogueOpen ||
      isTutorialOpen ||
      promotionSequence.phase !== 'idle'
    ) {
      return;
    }

    const id = window.setInterval(() => {
      const queue = taskQueueRef.current;
      const currentTask = queue[0];
      if (!currentTask) return;

      const nextPoints = currentTask.pointsDone + workSpeed * 0.25;
      if (nextPoints < currentTask.pointsRequired) {
        const updatedQueue = [
          { ...currentTask, pointsDone: nextPoints },
          ...queue.slice(1),
        ];
        taskQueueRef.current = updatedQueue;
        setTaskQueue(updatedQueue);
        return;
      }

      const remainingQueue = queue.slice(1);
      taskQueueRef.current = remainingQueue;
      setTaskQueue(remainingQueue);
      activeTaskDeskIdRef.current = remainingQueue[0]?.deskId ?? null;
      setActiveTaskDeskId(remainingQueue[0]?.deskId ?? null);

      const curShift = shiftMinutesRef.current;
      const isEarly = curShift < 480;
      setXp((prev) => prev + currentTask.xpReward);

      let notice: string;
      if (isEarly) {
        const earlyWallet = statsRef.current.walletBdt + currentTask.moneyReward;
        const earlyFavor = clamp(statsRef.current.bossFavor + 4, 0, 100);
        statsRef.current = {
          ...statsRef.current,
          walletBdt: earlyWallet,
          bossFavor: earlyFavor,
        };
        saveWalletBdt(earlyWallet);
        setStats((prev) => ({
          ...prev,
          walletBdt: prev.walletBdt + currentTask.moneyReward,
          bossFavor: clamp(prev.bossFavor + 4, 0, 100),
        }));
        notice = `Submitted EARLY (${formatShiftTime(curShift)})! +৳${currentTask.moneyReward.toLocaleString()}, +${currentTask.xpReward} XP, +4 Boss Favor`;
      } else {
        const latePenalty =
          (currentCompanyRef.current.cultureTier ?? 'normal') === 'hell'
            ? 10
            : 6;
        const nextSanity = clamp(
          statsRef.current.sanity - latePenalty,
          0,
          100
        );
        const lateWallet = statsRef.current.walletBdt + currentTask.moneyReward;
        let finalSanity = nextSanity;
        let taskResistedMsg = '';
        if (nextSanity <= 0) {
          const burnoutRes = rollEndingResistance('ending_2');
          if (!burnoutRes.resisted) {
            statsRef.current = {
              ...statsRef.current,
              walletBdt: lateWallet,
              sanity: 0,
            };
            saveWalletBdt(lateWallet);
            setStats((prev) => ({
              ...prev,
              walletBdt: prev.walletBdt + currentTask.moneyReward,
              sanity: 0,
            }));
            triggerEnding('ending_2');
            return;
          }
          finalSanity = 10;
          taskResistedMsg = `Resisted Burnout (${burnoutRes.chance}% resistance)! `;
        }
        statsRef.current = {
          ...statsRef.current,
          walletBdt: lateWallet,
          sanity: finalSanity,
        };
        saveWalletBdt(lateWallet);
        setStats((prev) => ({
          ...prev,
          walletBdt: prev.walletBdt + currentTask.moneyReward,
          sanity: finalSanity,
        }));
        notice = `${taskResistedMsg}Submitted LATE (${formatShiftTime(curShift)})! +৳${currentTask.moneyReward.toLocaleString()}, +${currentTask.xpReward} XP, -${latePenalty} Health`;
      }

      const nextSubmitted = tasksSubmittedTodayRef.current + 1;
      tasksSubmittedTodayRef.current = nextSubmitted;
      setTasksSubmittedToday(nextSubmitted);

      if (remainingQueue.length === 0 && (nextSubmitted >= 2 || curShift >= 480)) {
        shiftMinutesRef.current = Math.max(curShift, 540);
        setShiftMinutes(Math.max(curShift, 540));
        triggerSixPmEndOfDay();
      } else {
        setLastNotice(
          remainingQueue.length > 0
            ? `${notice} • Resuming: ${remainingQueue[0].categoryLabel}`
            : notice
        );
        playPing();
      }
    }, 250);

    return () => window.clearInterval(id);
  }, [
    phase,
    dayPhase,
    taskQueue.length,
    isDialogueOpen,
    isTutorialOpen,
    promotionSequence.phase,
    workSpeed,
    triggerSixPmEndOfDay,
    rollEndingResistance,
    triggerEnding,
  ]);

  const tapWorkTask = useCallback(() => {
    // Work progresses automatically at workSpeed (1..10 pts/sec)
  }, []);

  const wakeSleepingDesk = useCallback(
    (deskId: DeskId) => {
      if (phase !== 'playing') return;
      if (!sleepingDesks.includes(deskId)) return;

      playClick();
      setSleepingDesks((prev) => prev.filter((d) => d !== deskId));
      setXp((prev) => prev + 10);
      setStats((prev) => ({
        ...prev,
        politics: clamp(prev.politics + 2, 0, 100),
      }));
      setLastNotice(UI_STRINGS[langRef.current].engine.wokeJunior);
    },
    [phase, sleepingDesks]
  );

  useEffect(() => {
    if (phase !== 'playing' || dayPhase === 'new_day' || isTutorialOpen) return;
    const id = window.setInterval(() => {
      setStats((prev) => ({
        ...prev,
        sanity: clamp(prev.sanity + regenPerTick, 0, 100),
      }));
    }, 4000);
    return () => window.clearInterval(id);
  }, [phase, dayPhase, isTutorialOpen, regenPerTick]);

  const buyRegenUpgrade = useCallback(() => {
    if (phase !== 'playing') return;
    const curLevel = regenLevelRef.current;
    const cost = 1500 * (curLevel + 1);
    if (statsRef.current.walletBdt < cost) return;
    playClick();
    const nextWallet = Math.max(0, statsRef.current.walletBdt - cost);
    statsRef.current = { ...statsRef.current, walletBdt: nextWallet };
    saveWalletBdt(nextWallet);
    setStats((prev) => ({
      ...prev,
      walletBdt: Math.max(0, prev.walletBdt - cost),
    }));
    const nextLevel = curLevel + 1;
    regenLevelRef.current = nextLevel;
    saveRegenLevel(nextLevel);
    setRegenLevel(nextLevel);
    const tier = currentCompanyRef.current.cultureTier ?? 'normal';
    const nextRegenPerTick = 1 + nextLevel + (tier === 'heaven' ? 1 : 0);
    setLastNotice(
      UI_STRINGS[langRef.current].engine.upgradedRegen(nextRegenPerTick)
    );
  }, [phase]);

  const buyLuckUpgrade = useCallback(() => {
    if (phase !== 'playing') return;
    const curLevel = luckLevelRef.current;
    const cost = 2000 * (curLevel + 1);
    if (statsRef.current.walletBdt < cost) return;
    playClick();
    const nextWallet = Math.max(0, statsRef.current.walletBdt - cost);
    statsRef.current = { ...statsRef.current, walletBdt: nextWallet };
    saveWalletBdt(nextWallet);
    setStats((prev) => ({
      ...prev,
      walletBdt: Math.max(0, prev.walletBdt - cost),
    }));
    const nextLevel = curLevel + 1;
    luckLevelRef.current = nextLevel;
    saveLuckLevel(nextLevel);
    setLuckLevel(nextLevel);
    setLastNotice(UI_STRINGS[langRef.current].engine.upgradedLuck(nextLevel * 5));
  }, [phase]);

  const buyWorkSpeedUpgrade = useCallback(() => {
    if (phase !== 'playing') return;
    const curLevel = workSpeedLevelRef.current;
    if (curLevel >= 9) return;
    const cost = 1000 * Math.pow(2, curLevel);
    if (statsRef.current.walletBdt < cost) return;
    playClick();
    const nextWallet = Math.max(0, statsRef.current.walletBdt - cost);
    statsRef.current = { ...statsRef.current, walletBdt: nextWallet };
    saveWalletBdt(nextWallet);
    setStats((prev) => ({
      ...prev,
      walletBdt: Math.max(0, prev.walletBdt - cost),
    }));
    const nextLevel = clamp(curLevel + 1, 0, 9);
    workSpeedLevelRef.current = nextLevel;
    saveWorkSpeedLevel(nextLevel);
    setWorkSpeedLevel(nextLevel);
    setLastNotice(UI_STRINGS[langRef.current].engine.upgradedSpeed(1 + nextLevel));
  }, [phase]);

  const buyQueueUpgrade = useCallback(() => {
    if (phase !== 'playing') return;
    const curLevel = queueLevelRef.current;
    if (curLevel >= 10) return;
    const cost = 1500 * Math.pow(2, curLevel);
    if (statsRef.current.walletBdt < cost) return;
    playClick();
    const nextWallet = Math.max(0, statsRef.current.walletBdt - cost);
    statsRef.current = { ...statsRef.current, walletBdt: nextWallet };
    saveWalletBdt(nextWallet);
    setStats((prev) => ({
      ...prev,
      walletBdt: Math.max(0, prev.walletBdt - cost),
    }));
    const nextLevel = clamp(curLevel + 1, 0, 10);
    queueLevelRef.current = nextLevel;
    saveQueueLevel(nextLevel);
    setQueueLevel(nextLevel);
    setLastNotice(UI_STRINGS[langRef.current].engine.upgradedQueue(5 + nextLevel));
  }, [phase]);

  const selectInterviewChoice = useCallback(
    (choice: Choice) => {
      if (phase !== 'interview') return;
      playClick();

      const passed =
        !choice.id.startsWith('fail_') &&
        (choice.id.startsWith('pass_') || (choice.xpReward ?? 0) > 0);

      const isFactual = factualCompanyIdsRef.current.includes(currentCompany.id);
      const isEthicalQuestion = Boolean(interviewNode?.id.startsWith('eiq_'));
      let resistedInterviewMsg = '';
      if (!passed) {
        const interviewRes = rollEndingResistance('ending_26');
        if (!interviewRes.resisted) {
          triggerEnding(
            'ending_26',
            isEthicalQuestion
              ? 'Interview Not Passed! Panel rejected your ethical judgment.'
              : isFactual
                ? 'Interview Not Passed! This panel expected a proper, factual answer.'
                : 'Interview Not Passed! Rejected by panel.'
          );
          return;
        }
        resistedInterviewMsg = `Resisted Interview Rejection (${interviewRes.chance}% resistance)! `;
      }

      if (interviewStep === 1) {
        setInterviewStep(2);
        setInterviewNode(
          pickRandomInterviewQuestion(interviewNode?.id, isFactual)
        );
        if (resistedInterviewMsg) {
          setLastNotice(
            `${resistedInterviewMsg}Recovered smoothly — on to Question 2!`
          );
        }
        playPing();
        return;
      }

      const nextRankIdx =
        lastFiredRankIndex !== null ? Math.max(0, lastFiredRankIndex - 3) : 0;
      const morning = rollMorningCommute(langRef.current);
      setRankIndex(nextRankIdx);
      setXp(0);
      setConsecutivePromotionFails(0);
      setMorningWeather(morning.weather);
      setMorningSummary(morning.summary);
      setNeedsOnboarding(true);
      setDayPhase('new_day');
      shiftMinutesRef.current = 0;
      setShiftMinutes(0);
      tasksSubmittedTodayRef.current = 0;
      setTasksSubmittedToday(0);
      taskQueueRef.current = [];
      setTaskQueue([]);
      setCurrentScenario(null);
      setCurrentNode(null);
      setIsDialogueOpen(false);
      setPhase('playing');
      const autoTrackIdx = soundEngine.isUserPinnedTrack()
        ? undefined
        : (companyNumber - 1) % BGM_TRACKS.length;
      soundEngine.startBgm(autoTrackIdx);
      setBgmTrackIndex(soundEngine.getTrackIndex());
      playPromotion();
      setLastNotice(
        `${resistedInterviewMsg}Passed Interview! Hired as ${RANKS[nextRankIdx].title} at ${currentCompany.name}.`
      );
    },
    [
      phase,
      interviewStep,
      interviewNode?.id,
      lastFiredRankIndex,
      currentCompany,
      companyNumber,
      rollEndingResistance,
      triggerEnding,
    ]
  );

  const resetProgression = useCallback(() => {
    playClick();
    soundEngine.stopBgm();
    soundEngine.resetTrackPreference();
    setBgmTrackIndex(soundEngine.getTrackIndex());
    clearPromoTimers();
    clearPositionTapEasterEgg();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(COMPANY_STORAGE_KEY);
        window.localStorage.removeItem(LAST_FIRED_RANK_KEY);
        window.localStorage.removeItem(ENDING_COUNTS_STORAGE_KEY);
        window.localStorage.removeItem(COMPANY_HISTORY_KEY);
        window.localStorage.removeItem(WORK_SPEED_KEY);
        window.localStorage.removeItem(QUEUE_LEVEL_KEY);
        window.localStorage.removeItem(REGEN_LEVEL_KEY);
        window.localStorage.removeItem(LUCK_LEVEL_KEY);
        window.localStorage.removeItem(WALLET_KEY);
        window.localStorage.removeItem(FACTUAL_COMPANIES_KEY);
        window.localStorage.removeItem(TIME_RIGID_COMPANIES_KEY);
        window.localStorage.removeItem(TUTORIAL_SEEN_KEY);
        window.localStorage.removeItem(TUTORIAL_MILESTONES_KEY);
        clearLegacyStorage();
      } catch {
        // Ignore storage errors
      }
    }
    const freshFactual = pickFactualCompanyIds();
    saveFactualCompanyIds(freshFactual);
    factualCompanyIdsRef.current = freshFactual;
    setFactualCompanyIds(freshFactual);
    const freshTimeRigid = pickTimeRigidCompanyIds(freshFactual);
    saveTimeRigidCompanyIds(freshTimeRigid);
    timeRigidCompanyIdsRef.current = freshTimeRigid;
    setTimeRigidCompanyIds(freshTimeRigid);
    deskTasksRef.current = {};
    deskTimersRef.current = {};
    activeTaskDeskIdRef.current = null;
    recentIntroEventIdsRef.current = [];
    const freshStats = { ...INITIAL_STATS };
    statsRef.current = freshStats;
    setStats(freshStats);
    setDay(1);
    setDaysInRank(0);
    setRankIndex(0);
    setXp(0);
    setCompanyNumber(1);
    regenLevelRef.current = 0;
    setRegenLevel(0);
    luckLevelRef.current = 0;
    setLuckLevel(0);
    workSpeedLevelRef.current = 0;
    setWorkSpeedLevel(0);
    queueLevelRef.current = 0;
    setQueueLevel(0);
    setConsecutivePromotionFails(0);
    setLastFiredRankIndex(null);
    unlockedEndingsRef.current = [];
    setUnlockedEndings([]);
    endingTriggerCountsRef.current = {};
    setEndingTriggerCounts({});
    companyHistoryRef.current = {};
    setCompanyHistory({});
    setIsRepeatCompany(false);
    setCurrentCompanyPastFailures(0);
    const freshCompany = pickRandomCompany();
    setCurrentCompany(freshCompany);
    currentCompanyRef.current = freshCompany;
    setCompletedTaskIds([]);
    setTotalTasksCompleted(0);
    setPartTimeCount(0);
    setHistory([]);
    setCurrentScenario(null);
    setCurrentNode(null);
    setActiveTaskDeskId(null);
    taskQueueRef.current = [];
    setTaskQueue([]);
    setDayPhase('workday');
    shiftMinutesRef.current = 0;
    setShiftMinutes(0);
    tasksSubmittedTodayRef.current = 0;
    setTasksSubmittedToday(0);
    setDeskTasks({});
    setSleepingDesks([]);
    setActiveEnding(null);
    setIsDialogueOpen(false);
    setIsTutorialOpen(false);
    setActiveTutorialMilestone(null);
    seenTutorialMilestonesRef.current = [];
    setSeenTutorialMilestones([]);
    setHasSeenTutorial(false);
    resumeDialogueAfterPromoRef.current = false;
    setPromoState({ phase: 'idle' });
    setLastNotice(UI_STRINGS[langRef.current].engine.progressReset);
    setPhase('title');
  }, [clearPromoTimers, setPromoState]);

  const openTutorial = useCallback(() => {
    playClick();
    setActiveTutorialMilestone(null);
    setIsTutorialOpen(true);
  }, []);

  const openFullTutorialGuide = useCallback(() => {
    playClick();
    setActiveTutorialMilestone(null);
    setIsTutorialOpen(true);
  }, []);

  const closeTutorial = useCallback((markSeen: boolean = true) => {
    playClick();
    setIsTutorialOpen(false);
    setActiveTutorialMilestone(null);
    if (markSeen) {
      setHasSeenTutorial(true);
      saveHasSeenTutorial(true);
    }
  }, []);

  const beginNewDay = useCallback(() => {
    if (phase !== 'playing' || dayPhase !== 'new_day') return;
    playClick();

    setDayPhase('workday');
    shiftMinutesRef.current = 0;
    setShiftMinutes(0);
    tasksSubmittedTodayRef.current = 0;
    setTasksSubmittedToday(0);

    if (needsOnboarding) {
      setNeedsOnboarding(false);
      const tierTag =
        currentCompany.cultureTier === 'heaven'
          ? 'Heaven Culture!'
          : currentCompany.cultureTier === 'hell'
          ? 'Hell Culture — stay sharp!'
          : `${currentCompany.sector} • ${currentCompany.location}`;
      setLastNotice(
        `Welcome to ${currentCompany.name} (${tierTag}) — Clocked in 9:00 AM!`
      );
      if (rankIndex >= 13) {
        maybeShowTutorialMilestone('exec_row');
      } else if (rankIndex >= 7) {
        maybeShowTutorialMilestone('manager_leadership');
      } else if (rankIndex >= 5) {
        maybeShowTutorialMilestone('am_leadership');
      } else {
        maybeShowTutorialMilestone('intern_basics');
      }
      playPing();
      return;
    }

    setLastNotice(UI_STRINGS[langRef.current].engine.clockedIn(day));
    playPing();
  }, [phase, dayPhase, needsOnboarding, currentCompany, day, rankIndex, maybeShowTutorialMilestone]);

  const toggleTutorialEnabled = useCallback(() => {
    playClick();
    setTutorialEnabled((prev) => {
      const next = !prev;
      saveTutorialEnabled(next);
      if (!next) {
        setIsTutorialOpen(false);
        setHasSeenTutorial(true);
        saveHasSeenTutorial(true);
      }
      return next;
    });
  }, []);

  return {
    phase,
    stats,
    day,
    daysInRank,
    rankIndex,
    xp,
    promotionChance,
    canAttemptPromotion,
    regenLevel,
    luckLevel,
    workSpeedLevel,
    workSpeed,
    triggerSixPmEndOfDay,
    workSpeedCost,
    isMaxWorkSpeed,
    queueLevel,
    maxQueueSize,
    queueUpgradeCost,
    isMaxQueueSize,
    taskQueue,
    regenCost,
    luckCost,
    regenPerTick,
    luckBonus,
    almanacBonus,
    statBonus,
    lastFiredRankIndex,
    interviewScenario: INTERVIEW_SCENARIO,
    interviewNode,
    currentCompany,
    companyHistory,
    isRepeatCompany,
    currentCompanyPastFailures,
    repeatCompanyNote,
    isFactualInterviewCompany,
    factualCompanyIds,
    isTimeRigidCompany,
    timeRigidCompanyIds,
    dayPhase,
    shiftMinutes,
    shiftTimeLabel,
    morningWeather,
    morningSummary,
    activeTapTask,
    currentRank,
    dailySalary,
    nextRank,
    totalRanks: RANKS.length,
    currentScenario,
    currentNode,
    isDialogueOpen,
    companyNumber,
    deskTasks,
    sleepingDesks,
    promotionSequence,
    consecutivePromotionFails,
    completedTaskIds,
    totalTasksCompleted,
    history,
    unlockedEndings,
    endingTriggerCounts,
    allEndings,
    activeEnding,
    lastNotice,
    isMuted,
    bgmTrackIndex,
    bgmTrackName: BGM_TRACKS[bgmTrackIndex]?.name ?? BGM_TRACKS[0].name,
    bgmTrackCount: BGM_TRACKS.length,
    isTutorialOpen,
    activeTutorialMilestone,
    tutorialEnabled,
    startGame,
    selectChoice,
    doNormalTask,
    doPartTimeJob,
    openDialogue,
    closeDialogue,
    collectDeskTask,
    tapWorkTask,
    wakeSleepingDesk,
    attemptPromotion,
    dismissPromotionSequence,
    buyRegenUpgrade,
    buyLuckUpgrade,
    buyWorkSpeedUpgrade,
    buyQueueUpgrade,
    selectInterviewChoice,
    restartGame,
    resetProgression,
    goToTitle,
    toggleMute,
    cycleBgmTrack,
    inspectPositionEasterEgg,
    openTutorial,
    openFullTutorialGuide,
    closeTutorial,
    toggleTutorialEnabled,
    beginNewDay,
  };
}
