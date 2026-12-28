import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export type TutorialMilestoneId =
  | 'interview'
  | 'intern_basics'
  | 'first_promotion'
  | 'am_leadership'
  | 'manager_leadership'
  | 'exec_row';

interface TutorialModalProps {
  tutorialEnabled: boolean;
  milestone?: TutorialMilestoneId | null;
  onClose: () => void;
  onToggleTutorialEnabled: () => void;
  onOpenFullGuide?: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({
  tutorialEnabled,
  milestone = null,
  onClose,
  onToggleTutorialEnabled,
  onOpenFullGuide,
}) => {
  const { t } = useLanguage();
  const [stepIdx, setStepIdx] = useState(0);
  const [demoCollected, setDemoCollected] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const localizedSteps = t.tutorial.steps;
  const isContextual = milestone !== null;
  const step = isContextual ? t.tutorial.milestones[milestone] : localizedSteps[stepIdx];
  const isFirst = stepIdx === 0;
  const isLast = stepIdx === localizedSteps.length - 1;

  const renderIllustration = () => {
    if (isContextual) {
      if (milestone === 'intern_basics') {
        return (
          <div
            style={{
              backgroundColor: '#FFFBF4',
              border: '1.5px dashed rgba(91, 108, 255, 0.35)',
              borderRadius: '14px',
              padding: '0.65rem 0.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: '#E9C9A0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  color: '#2B2D42',
                }}
              >
                DGM
              </div>
              <div>
                <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                  {demoCollected ? t.tutorial.demoCollected : t.tutorial.demoTryTap}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#8D99AE', fontWeight: 600 }}>
                  {demoCollected ? t.tutorial.demoAvoided : t.tutorial.demoTapBubble}
                </div>
              </div>
            </div>

            {demoCollected ? (
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setDemoCollected(false)}
              >
                {t.common.reset}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-sunny"
                onClick={() => setDemoCollected(true)}
                style={{
                  borderRadius: '999px',
                  padding: '0.4rem 0.9rem',
                  fontSize: '0.95rem',
                }}
              >
                {t.tutorial.demoTapMe}
              </button>
            )}
          </div>
        );
      }
      if (milestone === 'interview') {
        return (
          <svg width="100%" height="78" viewBox="0 0 280 78" aria-hidden="true">
            <rect x="10" y="8" width="260" height="62" rx="14" fill="#EEF0FF" />
            <circle cx="58" cy="39" r="18" fill="#5B6CFF" />
            <text x="58" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Fredoka, sans-serif">HR</text>
            <rect x="90" y="18" width="162" height="42" rx="12" fill="#FFFFFF" stroke="#D8DCFF" strokeWidth="1.5" />
            <text x="102" y="36" fill="#2B2D42" fontSize="10.5" fontWeight="700" fontFamily="Nunito, sans-serif">2 quick questions.</text>
            <text x="102" y="51" fill="#5B6CFF" fontSize="10" fontWeight="700" fontFamily="Nunito, sans-serif">Pass both -&gt; you are hired!</text>
          </svg>
        );
      }
      if (milestone === 'am_leadership' || milestone === 'manager_leadership') {
        return (
          <svg width="100%" height="78" viewBox="0 0 280 78" aria-hidden="true">
            <rect x="10" y="8" width="260" height="62" rx="14" fill="#F4F3FF" />
            <circle cx="68" cy="42" r="17" fill="#B8B5FF" />
            <circle cx="62" cy="40" r="2" fill="#2B2D42" />
            <circle cx="74" cy="40" r="2" fill="#2B2D42" />
            <text x="94" y="30" fill="#5B6CFF" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">z z Z</text>
            <text x="136" y="38" fill="#2B2D42" fontSize="10.5" fontWeight="700" fontFamily="Nunito, sans-serif">Tap sleeping staff!</text>
            <text x="136" y="53" fill="#8D99AE" fontSize="9.5" fontWeight="700" fontFamily="Nunito, sans-serif">+Politics &amp; +Boss Favor</text>
          </svg>
        );
      }
      return (
        <svg width="100%" height="78" viewBox="0 0 280 78" aria-hidden="true">
          <rect x="10" y="8" width="260" height="62" rx="14" fill="#E6F9F7" />
          <text x="24" y="31" fill="#1E9E92" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">
            {milestone === 'exec_row' ? 'Executive Floor Unlocked' : 'Base Promotion Chance: 0%'}
          </text>
          <rect x="24" y="42" width="232" height="10" rx="5" fill="#FFFFFF" />
          <rect x="24" y="42" width="70" height="10" rx="5" fill="#FFC145" />
          <rect x="94" y="42" width="60" height="10" rx="5" fill="#5B6CFF" />
          <rect x="154" y="42" width="48" height="10" rx="5" fill="#2EC4B6" />
        </svg>
      );
    }

    switch (stepIdx) {
      case 0:
        return (
          <svg width="100%" height="88" viewBox="0 0 280 88" aria-hidden="true">
            <rect x="10" y="10" width="260" height="68" rx="14" fill="#EEF0FF" />
            <circle cx="62" cy="44" r="20" fill="#5B6CFF" />
            <text x="62" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">HR</text>
            <rect x="96" y="22" width="156" height="44" rx="12" fill="#FFFFFF" stroke="#D8DCFF" strokeWidth="1.5" />
            <text x="108" y="41" fill="#2B2D42" fontSize="11" fontWeight="700" fontFamily="Nunito, sans-serif">“Why should we hire you?”</text>
            <text x="108" y="57" fill="#5B6CFF" fontSize="10" fontWeight="700" fontFamily="Nunito, sans-serif">Pass 2 random questions -&gt; Intern!</text>
          </svg>
        );
      case 1:
        return (
          <svg width="100%" height="88" viewBox="0 0 280 88" aria-hidden="true">
            <rect x="10" y="8" width="260" height="22" rx="8" fill="#FFF0F0" />
            <text x="20" y="23" fill="#DC4B4B" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">TOP ROW (VP, DMD, MD)</text>
            <text x="260" y="23" textAnchor="end" fill="#DC4B4B" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">Fixed ৳2,000</text>

            <rect x="10" y="34" width="260" height="22" rx="8" fill="#FFF8E1" />
            <text x="20" y="49" fill="#D97706" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">MIDDLE ROW (Mgr..GM)</text>
            <text x="260" y="49" textAnchor="end" fill="#D97706" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">Fixed ৳1,000</text>

            <rect x="10" y="60" width="260" height="22" rx="8" fill="#E6F9F7" />
            <text x="20" y="75" fill="#1E9E92" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">BOTTOM ROW (Intern..AM)</text>
            <text x="260" y="75" textAnchor="end" fill="#1E9E92" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">Fixed ৳500</text>
          </svg>
        );
      case 2:
        return (
          <div
            style={{
              backgroundColor: '#FFFBF4',
              border: '1.5px dashed rgba(91, 108, 255, 0.35)',
              borderRadius: '14px',
              padding: '0.65rem 0.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: '#E9C9A0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  color: '#2B2D42',
                }}
              >
                DGM
              </div>
              <div>
                <div className="font-heading" style={{ fontSize: '0.84rem', color: '#2B2D42' }}>
                  {demoCollected ? t.tutorial.demoCollected : t.tutorial.demoTryTap}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#8D99AE', fontWeight: 600 }}>
                  {demoCollected ? t.tutorial.demoAvoided : t.tutorial.demoTapBubble}
                </div>
              </div>
            </div>

            {demoCollected ? (
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setDemoCollected(false)}
              >
                {t.tutorial.demoReset}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-sunny"
                onClick={() => setDemoCollected(true)}
                style={{
                  borderRadius: '999px',
                  padding: '0.4rem 0.9rem',
                  fontSize: '0.95rem',
                }}
              >
                {t.tutorial.demoTapMe}
              </button>
            )}
          </div>
        );
      case 3:
        return (
          <svg width="100%" height="88" viewBox="0 0 280 88" aria-hidden="true">
            <rect x="10" y="10" width="260" height="68" rx="14" fill="#F4F3FF" />
            <circle cx="72" cy="48" r="18" fill="#B8B5FF" />
            <circle cx="66" cy="46" r="2" fill="#2B2D42" />
            <circle cx="78" cy="46" r="2" fill="#2B2D42" />
            <text x="98" y="34" fill="#5B6CFF" fontSize="14" fontWeight="700" fontFamily="Fredoka, sans-serif">z z Z</text>
            <text x="142" y="42" fill="#2B2D42" fontSize="11" fontWeight="700" fontFamily="Nunito, sans-serif">Wake sleeping juniors!</text>
            <text x="142" y="58" fill="#8D99AE" fontSize="10" fontWeight="700" fontFamily="Nunito, sans-serif">Unlocks at Assistant Manager</text>
          </svg>
        );
      case 4:
        return (
          <svg width="100%" height="88" viewBox="0 0 280 88" aria-hidden="true">
            <rect x="10" y="10" width="260" height="68" rx="14" fill="#FFF8E1" />
            <rect x="24" y="24" width="66" height="40" rx="10" fill="#FFC145" />
            <text x="57" y="48" textAnchor="middle" fill="#2B2D42" fontSize="10.5" fontWeight="700" fontFamily="Fredoka, sans-serif">FLASH x3</text>
            <path d="M96 44 L110 44" stroke="#2B2D42" strokeWidth="2" strokeLinecap="round" />
            <rect x="116" y="24" width="62" height="40" rx="10" fill="#2B2D42" />
            <text x="147" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">BLACKOUT</text>
            <path d="M184 44 L198 44" stroke="#2B2D42" strokeWidth="2" strokeLinecap="round" />
            <rect x="204" y="24" width="54" height="40" rx="10" fill="#2EC4B6" />
            <text x="231" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Fredoka, sans-serif">RESULT</text>
          </svg>
        );
      case 5:
        return (
          <svg width="100%" height="88" viewBox="0 0 280 88" aria-hidden="true">
            <rect x="10" y="10" width="260" height="68" rx="14" fill="#E6F9F7" />
            <text x="24" y="34" fill="#1E9E92" fontSize="11.5" fontWeight="700" fontFamily="Fredoka, sans-serif">Base Promotion Chance: 0%</text>
            <rect x="24" y="44" width="232" height="12" rx="6" fill="#FFFFFF" />
            <rect x="24" y="44" width="65" height="12" rx="6" fill="#FFC145" />
            <rect x="89" y="44" width="55" height="12" rx="6" fill="#5B6CFF" />
            <rect x="144" y="44" width="45" height="12" rx="6" fill="#2EC4B6" />
            <text x="24" y="70" fill="#4A4E69" fontSize="9.5" fontWeight="700" fontFamily="Nunito, sans-serif">Luck (+5%) + Diary (+2%/entry) + Politics/Favor</text>
          </svg>
        );
      default:
        return (
          <svg width="100%" height="88" viewBox="0 0 280 88" aria-hidden="true">
            <rect x="10" y="10" width="260" height="68" rx="14" fill="#FFFBF4" stroke="#E4DDD2" strokeWidth="1.5" />
            <rect x="20" y="22" width="54" height="44" rx="10" fill="#EEF0FF" />
            <text x="47" y="48" textAnchor="middle" fill="#5B6CFF" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">Challenge</text>
            <rect x="82" y="22" width="54" height="44" rx="10" fill="#E6F9F7" />
            <text x="109" y="48" textAnchor="middle" fill="#1E9E92" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">Skill</text>
            <rect x="144" y="22" width="54" height="44" rx="10" fill="#FFF8E1" />
            <text x="171" y="48" textAnchor="middle" fill="#D97706" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">Collection</text>
            <rect x="206" y="22" width="54" height="44" rx="10" fill="#FFF0F0" />
            <text x="233" y="48" textAnchor="middle" fill="#DC4B4B" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">Part-time</text>
          </svg>
        );
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-sheet"
        style={{
          padding: '1.1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          backgroundColor: '#FFF7EC',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid rgba(43, 45, 66, 0.1)',
          }}
        >
          <div>
            <span
              className="pill"
              style={{
                backgroundColor: '#EEF0FF',
                color: '#5B6CFF',
                fontSize: '0.7rem',
              }}
            >
              {step.badge}
            </span>
            <h2
              className="font-heading"
              style={{ margin: '0.3rem 0 0', fontSize: '1.15rem', color: '#2B2D42' }}
            >
              {step.title}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-coral"
            onClick={onClose}
            aria-label="Skip or close tutorial"
          >
            {isContextual ? t.common.close : t.tutorial.skipClose}
          </button>
        </div>

        {/* Mini Illustration / Interactive Demo */}
        {renderIllustration()}

        {/* Summary & Bullets */}
        <div className="card" style={{ padding: '0.85rem 0.95rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <p style={{ margin: 0, fontSize: '0.94rem', color: '#2B2D42', fontWeight: 700, lineHeight: 1.4 }}>
            {step.summary}
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: '1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.32rem',
              fontSize: '0.86rem',
              color: '#4A4E69',
              fontWeight: 600,
              lineHeight: 1.38,
            }}
          >
            {step.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        {/* Progress Dots (full guide only) */}
        {!isContextual && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem' }}>
            {localizedSteps.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to step ${idx + 1}`}
                onClick={() => setStepIdx(idx)}
                style={{
                  width: idx === stepIdx ? '22px' : '9px',
                  height: '9px',
                  borderRadius: '999px',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  backgroundColor: idx === stepIdx ? '#5B6CFF' : '#D9D1C5',
                  transition: 'width 0.2s ease, background-color 0.2s ease',
                }}
              />
            ))}
          </div>
        )}

        {/* Navigation + Turn Off Tutorial Toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            className={`btn btn-sm ${tutorialEnabled ? 'btn-ghost' : 'btn-sunny'}`}
            onClick={onToggleTutorialEnabled}
          >
            {tutorialEnabled ? t.tutorial.autoTipsOn : t.tutorial.autoTipsOff}
          </button>

          <div style={{ display: 'flex', gap: '0.45rem', marginLeft: 'auto' }}>
            {isContextual ? (
              <>
                {onOpenFullGuide && (
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={onOpenFullGuide}
                  >
                    {t.tutorial.fullGuide}
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm btn-mint"
                  onClick={onClose}
                >
                  {t.common.gotIt}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  disabled={isFirst}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  {t.common.back}
                </button>
                {isLast ? (
                  <button
                    type="button"
                    className="btn btn-sm btn-mint"
                    onClick={onClose}
                  >
                    {t.common.gotIt}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => setStepIdx((i) => Math.min(localizedSteps.length - 1, i + 1))}
                  >
                    {t.common.next}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
