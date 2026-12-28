import React, { useEffect, useState } from 'react';
import type { Ending, EndingId } from '../types/game';
import { getEndingResistanceChance } from '../engine/useGameEngine';
import { useLanguage } from '../i18n/LanguageContext';

type AlmanacFilter = 'all' | 'unlocked' | 'locked' | 'easter';

interface AlmanacModalProps {
  allEndings: Ending[];
  unlockedEndings: EndingId[];
  endingTriggerCounts: Partial<Record<EndingId, number>>;
  onClose: () => void;
}

export const AlmanacModal: React.FC<AlmanacModalProps> = ({
  allEndings,
  unlockedEndings,
  endingTriggerCounts,
  onClose,
}) => {
  const { t } = useLanguage();
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const [filter, setFilter] = useState<AlmanacFilter>('all');
  const unlockedSet = new Set(unlockedEndings);
  const total = allEndings.length;
  const pct = total > 0 ? Math.round((unlockedSet.size / total) * 100) : 0;
  const promoBonus = unlockedSet.size * 2;
  const lockedCount = total - unlockedSet.size;
  const easterCount = allEndings.filter((e) => e.isEasterEgg).length;
  const filteredEndings = allEndings.filter((ending) => {
    if (filter === 'unlocked') return unlockedSet.has(ending.id);
    if (filter === 'locked') return !unlockedSet.has(ending.id);
    if (filter === 'easter') return Boolean(ending.isEasterEgg);
    return true;
  });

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
          }}
        >
          <div>
            <h2
              className="font-heading"
              style={{ margin: 0, fontSize: '1.15rem', color: '#2B2D42' }}
            >
              {t.almanac.title}
            </h2>
            <div style={{ fontSize: '0.88rem', color: '#8D99AE', fontWeight: 700, marginTop: '0.1rem' }}>
              {t.almanac.progressSub(unlockedSet.size, total, promoBonus)}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-coral"
            onClick={onClose}
            aria-label={t.common.close}
          >
            {t.common.close}
          </button>
        </div>

        {/* Header Progress Bar */}
        <div className="card" style={{ padding: '0.65rem 0.8rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
            }}
          >
            <span className="font-heading" style={{ fontSize: '0.78rem', color: '#2B2D42' }}>
              {t.almanac.collectionProgress}
            </span>
            <span className="font-heading" style={{ fontSize: '0.78rem', color: '#5B6CFF' }}>
              {t.almanac.progressSub(unlockedSet.size, total, promoBonus)}
            </span>
          </div>
          <div
            style={{
              height: '12px',
              backgroundColor: '#F3E9DC',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #5B6CFF 0%, #2EC4B6 100%)',
                borderRadius: '999px',
                transition: 'width 0.35s ease',
              }}
            />
          </div>
          <div style={{ fontSize: '0.72rem', color: '#8D99AE', fontWeight: 700, marginTop: '0.35rem' }}>
            {t.almanac.resistanceInfo}
          </div>
        </div>

        {/* Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.35rem',
          }}
        >
          {(
            [
              { id: 'all', label: t.almanac.filterAll(total) },
              { id: 'unlocked', label: t.almanac.filterUnlocked(unlockedSet.size) },
              { id: 'locked', label: t.almanac.filterLocked(lockedCount) },
              { id: 'easter', label: t.almanac.filterEaster(easterCount) },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className="pill"
                onClick={() => setFilter(tab.id)}
                style={{
                  border: active
                    ? '1.5px solid #5B6CFF'
                    : '1.5px solid rgba(43, 45, 66, 0.12)',
                  backgroundColor: active ? '#5B6CFF' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#2B2D42',
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  padding: '0.26rem 0.65rem',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Endings Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: '0.65rem',
          }}
        >
          {filteredEndings.length === 0 ? (
            <div
              className="card-inset"
              style={{
                gridColumn: '1 / -1',
                padding: '1.25rem 0.9rem',
                textAlign: 'center',
                color: '#8D99AE',
                fontWeight: 700,
                fontSize: '0.88rem',
              }}
            >
              {t.almanac.emptyFilter}
            </div>
          ) : (
          filteredEndings.map((ending) => {
            const isUnlocked = unlockedSet.has(ending.id);
            const isFired = ending.type === 'FIRED';
            const isEasterEgg = Boolean(ending.isEasterEgg);
            const isSerious = ending.tone === 'serious';
            const isCosmic = ending.tone === 'cosmic';
            const hitCount = Math.max(
              0,
              Math.floor(endingTriggerCounts[ending.id] ?? 0)
            );
            const resPct = getEndingResistanceChance(hitCount);

            return (
              <div
                key={ending.id}
                className="card"
                style={{
                  padding: '0.75rem',
                  backgroundColor: isUnlocked
                    ? isSerious
                      ? '#F8FAFC'
                      : isCosmic
                        ? '#FAF5FF'
                        : '#FFFFFF'
                    : isEasterEgg
                      ? '#F3EEFF'
                      : '#F3E9DC',
                  border: isUnlocked
                    ? isSerious
                      ? '1.5px solid rgba(71, 85, 105, 0.22)'
                      : isCosmic
                        ? '1.5px solid rgba(109, 40, 217, 0.28)'
                        : undefined
                    : isEasterEgg
                      ? '1.5px dashed rgba(109, 40, 217, 0.28)'
                      : undefined,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.35rem',
                  }}
                >
                  <span
                    className="font-heading"
                    style={{ fontSize: '0.74rem', color: '#8D99AE' }}
                  >
                    #{String(ending.number).padStart(2, '0')}
                  </span>
                  {isUnlocked ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        flexWrap: 'wrap',
                        justifyContent: 'flex-end',
                      }}
                    >
                      {isEasterEgg && (
                        <span
                          className="pill"
                          style={{
                            fontSize: '0.6rem',
                            padding: '2px 7px',
                            backgroundColor: '#EDE9FE',
                            color: '#6D28D9',
                          }}
                        >
                          {t.endingModal.easterEgg}
                        </span>
                      )}
                      <span
                        className="pill"
                        style={{
                          fontSize: '0.65rem',
                          padding: '2px 8px',
                          backgroundColor: isSerious
                            ? '#E2E8F0'
                            : isFired
                              ? '#FFF0F0'
                              : '#FFF8E1',
                          color: isSerious
                            ? '#475569'
                            : isFired
                              ? '#FF6B6B'
                              : '#D97706',
                        }}
                      >
                        {isFired ? t.endingModal.firedStamp : t.endingModal.resignedStamp}
                      </span>
                    </div>
                  ) : isEasterEgg ? (
                    <span
                      className="pill"
                      style={{
                        fontSize: '0.62rem',
                        padding: '2px 8px',
                        backgroundColor: '#EDE9FE',
                        color: '#6D28D9',
                      }}
                    >
                      {t.endingModal.easterEgg}
                    </span>
                  ) : (
                    <span
                      className="pill"
                      style={{
                        fontSize: '0.65rem',
                        padding: '2px 8px',
                        backgroundColor: 'rgba(43, 45, 66, 0.08)',
                        color: '#8D99AE',
                      }}
                    >
                      {t.almanac.lockedBadge}
                    </span>
                  )}
                </div>

                {isUnlocked ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                      }}
                    >
                      <span
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '10px',
                          backgroundColor: '#FFF7EC',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.15rem',
                          flexShrink: 0,
                        }}
                      >
                        {ending.badgeIcon}
                      </span>
                      <span
                        className="font-heading"
                        style={{
                          fontSize: '0.86rem',
                          lineHeight: 1.25,
                          color: '#2B2D42',
                        }}
                      >
                        {ending.title}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: isSerious
                          ? '#334155'
                          : isCosmic
                            ? '#6D28D9'
                            : '#D97706',
                        fontWeight: 700,
                      }}
                    >
                      {ending.subtitle}
                    </div>
                    {ending.facedCharacter && (
                      <span
                        className="pill"
                        style={{
                          alignSelf: 'flex-start',
                          fontSize: '0.66rem',
                          padding: '2px 8px',
                          backgroundColor: '#EEF0FF',
                          color: '#3F4BD8',
                        }}
                      >
                        {t.almanac.facedPrefix} {ending.facedCharacter}
                      </span>
                    )}
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: '#4A4E69',
                        lineHeight: 1.35,
                      }}
                    >
                      {ending.description}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.22rem',
                        padding: '0.32rem 0.45rem',
                        borderRadius: '10px',
                        backgroundColor: resPct >= 99 ? '#E6F9F7' : '#F6F7FF',
                        border: `1px solid ${
                          resPct >= 99
                            ? 'rgba(46, 196, 182, 0.3)'
                            : 'rgba(91, 108, 255, 0.16)'
                        }`,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.3rem',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                        }}
                      >
                        <span style={{ color: resPct >= 99 ? '#0F766E' : '#3F4BD8' }}>
                          {t.almanac.resistanceLabel(resPct, resPct >= 99)}
                        </span>
                        <span style={{ color: '#8D99AE' }}>
                          {hitCount}×
                        </span>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          backgroundColor: 'rgba(43, 45, 66, 0.08)',
                          borderRadius: '999px',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: `${Math.min(100, Math.round((resPct / 99) * 100))}%`,
                            background:
                              resPct >= 99
                                ? '#2EC4B6'
                                : 'linear-gradient(90deg, #5B6CFF 0%, #2EC4B6 100%)',
                            borderRadius: '999px',
                          }}
                        />
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '0.4rem',
                        borderTop: '1px dashed rgba(43, 45, 66, 0.12)',
                        fontSize: '0.76rem',
                        color: isSerious
                          ? '#475569'
                          : isCosmic
                            ? '#6D28D9'
                            : '#1E9E92',
                        fontWeight: 700,
                      }}
                    >
                      {isSerious ? t.almanac.notePrefix : t.almanac.tipPrefix}: {ending.survivalTip}
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      style={{
                        position: 'relative',
                        padding: '0.9rem 0.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <div
                        style={{
                          filter: 'blur(4px)',
                          opacity: 0.45,
                          fontSize: '0.78rem',
                          color: '#2B2D42',
                          userSelect: 'none',
                          pointerEvents: 'none',
                        }}
                      >
                        {isEasterEgg
                          ? t.almanac.hiddenEasterText
                          : t.almanac.hiddenRegularText}
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.25rem',
                        }}
                      >
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '999px',
                            backgroundColor: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: isEasterEgg ? '#6D28D9' : '#5B6CFF',
                            boxShadow: 'var(--shadow-soft)',
                            fontSize: isEasterEgg ? '1rem' : undefined,
                          }}
                        >
                          {isEasterEgg ? (
                            '✨'
                          ) : (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                          )}
                        </div>
                        {isEasterEgg ? (
                          ending.easterEggHint && (
                            <span
                              className="pill"
                              style={{
                                fontSize: '0.62rem',
                                padding: '2px 8px',
                                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                                color: '#6D28D9',
                                whiteSpace: 'normal',
                                lineHeight: 1.25,
                              }}
                            >
                              {ending.easterEggHint}
                            </span>
                          )
                        ) : (
                          ending.facedCharacter && (
                            <span
                              className="pill"
                              style={{
                                fontSize: '0.64rem',
                                padding: '2px 8px',
                                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                                color: '#5B6CFF',
                              }}
                            >
                              {t.almanac.facePrefix} {ending.facedCharacter}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.22rem 0.45rem',
                        borderRadius: '999px',
                        backgroundColor: 'rgba(255, 255, 255, 0.72)',
                        fontSize: '0.64rem',
                        fontWeight: 700,
                        color: '#8D99AE',
                      }}
                    >
                      <span>{t.almanac.resistanceShort(resPct)}</span>
                      <span>{hitCount}×</span>
                    </div>
                  </>
                )}
              </div>
            );
          })
          )}
        </div>
      </div>
    </div>
  );
};
