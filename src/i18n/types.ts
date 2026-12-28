export type Language = 'en' | 'bn' | 'banglish';

export interface LanguageOption {
  code: Language;
  label: string;
  shortLabel: string;
  htmlLang: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'en', label: 'English', shortLabel: 'EN', htmlLang: 'en' },
  { code: 'bn', label: 'বাংলা', shortLabel: 'বাংলা', htmlLang: 'bn' },
  { code: 'banglish', label: 'Banglish', shortLabel: 'BNG', htmlLang: 'bn-Latn' },
];

export type LocalizedText = Record<Language, string>;

export interface EndingTranslation {
  title: string;
  subtitle: string;
  description: string;
  survivalTip: string;
  facedCharacter?: string;
  easterEggHint?: string;
}

export interface ChoiceTranslation {
  label?: string;
  hint?: string;
  replyText?: string;
}

export interface DialogueNodeTranslation {
  speakerName?: string;
  speakerRole?: string;
  text?: string;
  choices?: Record<string, ChoiceTranslation>;
}

export interface ScenarioTranslation {
  title?: string;
  nodes: Record<string, DialogueNodeTranslation>;
}

export interface CompanyTranslation {
  name?: string;
  location?: string;
  department?: string;
  tagline?: string;
  introNodes?: Record<string, DialogueNodeTranslation>;
}
