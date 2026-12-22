export type StatKey = 'sanity' | 'bossFavor' | 'politics' | 'walletBdt';

export interface Stats {
  sanity: number;
  bossFavor: number;
  politics: number;
  walletBdt: number;
}

export type EndingId =
  | 'ending_1'
  | 'ending_2'
  | 'ending_3'
  | 'ending_4'
  | 'ending_5'
  | 'ending_6'
  | 'ending_7'
  | 'ending_8'
  | 'ending_9'
  | 'ending_10'
  | 'ending_11'
  | 'ending_12'
  | 'ending_13'
  | 'ending_14'
  | 'ending_15'
  | 'ending_16'
  | 'ending_17'
  | 'ending_18'
  | 'ending_19'
  | 'ending_20'
  | 'ending_21'
  | 'ending_22'
  | 'ending_23'
  | 'ending_24'
  | 'ending_25'
  | 'ending_26'
  | 'ending_27'
  | 'ending_28'
  | 'ending_29'
  | 'ending_30'
  | 'ending_31'
  | 'ending_32'
  | 'ending_33';

export interface Ending {
  id: EndingId;
  number: number;
  title: string;
  type: 'FIRED' | 'RESIGNED';
  subtitle: string;
  description: string;
  survivalTip: string;
  badgeIcon: string;
  facedCharacter?: string;
  isEasterEgg?: boolean;
  tone?: 'satire' | 'serious' | 'cosmic';
  easterEggHint?: string;
}

export interface Rank {
  index: number;
  title: string;
  salaryBdt: number;
  monthlyExpenseBdt: number;
  daysRequired: number;
  xpRequired: number;
}

export type SpeakerId = 'boss' | 'hr' | 'senior' | 'peon' | 'player' | 'system';

export type WeatherType = 'sunny' | 'rain' | 'traffic' | 'night';

export type SceneContext = 'office' | 'whatsapp' | 'tong' | 'meeting' | 'commute';

export interface Choice {
  id: string;
  label: string;
  hint?: string;
  effects: Partial<Stats>;
  nextNodeId?: string;
  triggerEndingId?: EndingId;
  replyText?: string;
  xpReward?: number;
}

export interface NormalTask {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  sanityCost: number;
  walletDelta: number;
}

export interface DialogueNode {
  id: string;
  speaker: SpeakerId;
  speakerName: string;
  speakerRole: string;
  context: SceneContext;
  weather?: WeatherType;
  text: string;
  choices: Choice[];
}

export interface Scenario {
  id: string;
  title: string;
  minRank?: number;
  startNodeId: string;
  nodes: Record<string, DialogueNode>;
}

export type GamePhase = 'title' | 'interview' | 'playing' | 'ending';

export type PromotionSequencePhase =
  | 'idle'
  | 'flashing'
  | 'blackout'
  | 'promoted'
  | 'not_promoted'
  | 'fired';

export interface PromotionSequenceState {
  phase: PromotionSequencePhase;
  newRankTitle?: string;
  newSalaryBdt?: number;
  promotionBonusBdt?: number;
  failCount?: number;
  firedReason?: string;
  firedEndingId?: EndingId;
  resistedNotice?: string;
}

export type TaskAlertState = 'none' | 'yellow' | 'red' | 'bomb';

export type DeskId =
  | 'vp'
  | 'dmd'
  | 'md'
  | 'agm'
  | 'gm'
  | 'dgm'
  | 'manager'
  | 'am'
  | 'fulltime'
  | 'contract'
  | 'intern';

export type CompanySector =
  | 'Government'
  | 'Bank'
  | 'NBFI'
  | 'Software'
  | 'Vendor'
  | 'Conglomerate';

export type CompanyCultureTier = 'heaven' | 'normal' | 'hell';

export interface CompanyProfile {
  id: string;
  name: string;
  location: string;
  department: string;
  sector: CompanySector;
  cultureTier?: CompanyCultureTier;
  tagline: string;
  introNodes: DialogueNode[];
}

export interface CompanyRecord {
  visits: number;
  failures: number;
}

export type DayPhase = 'new_day' | 'onboarding' | 'workday' | 'five_pm_twist';

export type TaskCategory = 'light' | 'medium' | 'heavy';

export interface ActiveTapTask {
  deskId: DeskId;
  category: TaskCategory;
  categoryLabel: 'Light Task' | 'Medium Task' | 'Heavy Task';
  title: string;
  assignedBy: string;
  pointsDone: number;
  pointsRequired: number;
  xpReward: number;
  moneyReward: number;
  startedAtMinutes: number;
}

export interface HistoryEntry {
  day: number;
  speaker: SpeakerId;
  speakerName: string;
  text: string;
  choiceLabel?: string;
  replyText?: string;
}
