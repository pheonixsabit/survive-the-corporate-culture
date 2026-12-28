import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/types';

interface LanguageSwitcherProps {
  compact?: boolean;
  label?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  label,
}) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: compact ? 'center' : 'space-between',
        gap: '0.45rem',
        width: compact ? 'auto' : '100%',
      }}
      role="group"
      aria-label={label ?? t.common.languageLabel}
    >
      {!compact && (
        <span
          className="font-heading"
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            color: '#4A4E69',
            whiteSpace: 'nowrap',
          }}
        >
          🌐 {label ?? t.common.languageLabel}
        </span>
      )}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.25rem',
          backgroundColor: '#F3E9DC',
          padding: compact ? '0.18rem' : '0.22rem',
          borderRadius: '999px',
          border: '1px solid rgba(43, 45, 66, 0.1)',
          flex: compact ? undefined : 1,
          justifyContent: 'space-between',
          maxWidth: compact ? undefined : '260px',
        }}
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = lang === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLang(opt.code)}
              aria-pressed={active}
              className="font-heading"
              style={{
                flex: 1,
                border: 'none',
                borderRadius: '999px',
                padding: compact ? '0.2rem 0.5rem' : '0.32rem 0.65rem',
                fontSize: compact ? '0.68rem' : '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                backgroundColor: active ? '#5B6CFF' : 'transparent',
                color: active ? '#FFFFFF' : '#4A4E69',
                boxShadow: active ? '0 2px 8px rgba(91, 108, 255, 0.3)' : 'none',
                transition: 'background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
