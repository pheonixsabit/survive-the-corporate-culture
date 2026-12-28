import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { APP_VERSION } from '../config/appVersion';
import { LANGUAGE_OPTIONS, type Language } from './types';
import { UI_STRINGS, type UiDictionary } from './ui';

const LANG_STORAGE_KEY = 'survive_corp_bd_lang_v1';

function isValidLanguage(value: string | null): value is Language {
  return value === 'en' || value === 'bn' || value === 'banglish';
}

function loadSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'banglish';
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLanguage(raw)) return raw;
  } catch {
    // Ignore storage errors
  }
  return 'banglish';
}

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: UiDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'banglish',
  setLang: () => {},
  t: UI_STRINGS.banglish,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => loadSavedLanguage());

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];
    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dataset.lang = lang;
    const dict = UI_STRINGS[lang];
    document.title = `${dict.app.gameTitle} (v${APP_VERSION}) - ${dict.app.editionLabel}`;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_STRINGS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
