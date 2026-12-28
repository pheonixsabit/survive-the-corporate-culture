import React from 'react';
import type { Ending, Rank } from '../types/game';
import { getEndingResistanceChance } from '../engine/useGameEngine';
import { useLanguage } from '../i18n/LanguageContext';

interface EndingModalProps {
  ending: Ending;
  day: number;
  currentRank: Rank;
  walletBdt: number;
  unlockedCount: number;
  totalEndings: number;
  triggerCount: number;
  onPlayAgain: () => void;
  onOpenAlmanac: () => void;
  onGoTitle: () => void;
}

export const EndingModal: React.FC<EndingModalProps> = ({
  ending,
  day,
  currentRank,
  walletBdt,
  unlockedCount,
  totalEndings,
  triggerCount,
  onPlayAgain,
  onOpenAlmanac,
  onGoTitle,
}) => {
  const { t } = useLanguage();
  const isFired = ending.type === 'FIRED';
  const isSerious = ending.tone === 'serious';
  const isCosmic = ending.tone === 'cosmic';
  const stampColor = isSerious
    ? '#475569'
    : isCosmic
      ? '#6D28D9'
      : isFired
        ? '#FF6B6B'
        : '#E09F1F';
  const stampBg = isSerious
    ? '#F1F5F9'
    : isCosmic
      ? '#EDE9FE'
      : isFired
        ? '#FFF0F0'
        : '#FFF8E1';
  const sheetBg = isSerious ? '#F8FAFC' : isCosmic ? '#F5F3FF' : '#FFF7EC';
  const subtitleColor = isSerious
    ? '#334155'
    : isCosmic
      ? '#7C3AED'
      : '#D97706';
  const tipCardBg = isSerious ? '#F1F5F9' : isCosmic ? '#EDE9FE' : '#E6F9F7';
  const tipCardBorder = isSerious
    ? '1px solid rgba(71, 85, 105, 0.25)'
    : isCosmic
      ? '1px solid rgba(109, 40, 217, 0.28)'
      : '1px solid rgba(46, 196, 182, 0.35)';
  const tipHeadingColor = isSerious
    ? '#334155'
    : isCosmic
      ? '#6D28D9'
      : '#1E9E92';
  const tipBodyColor = isSerious
    ? '#1E293B'
    : isCosmic
      ? '#4C1D95'
      : '#145852';
  const tipHeadingText = isSerious
    ? t.endingModal.realWorldNote
    : isCosmic
      ? t.endingModal.cosmicNote
      : t.endingModal.survivalTip;
  const safeCount = Math.max(1, Math.floor(triggerCount));
  const prevRes = getEndingResistanceChance(safeCount - 1);
  const nextRes = getEndingResistanceChance(safeCount);
  const deltaRes = nextRes - prevRes;
  const barPct = Math.min(100, Math.round((nextRes / 99) * 100));

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div
        className="modal-sheet"
        style={{
          padding: '1.2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.9rem',
          backgroundColor: sheetBg,
        }}
      >
        {/* Top Stamp + Badge Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            paddingBottom: '0.8rem',
            borderBottom: '1px solid rgba(43, 45, 66, 0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: '1 1 200px' }}>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #2B2D42 0%, #3F4362 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem',
                flexShrink: 0,
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              {ending.badgeIcon}
            </div>
            <div>
              <div
                className="font-heading"
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  color: '#8D99AE',
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.4rem',
                }}
              >
                <span>
                  {t.endingModal.endingOf(ending.number, totalEndings)}
                </span>
                {ending.isEasterEgg && (
                  <span
                    className="pill"
                    style={{
                      fontSize: '0.62rem',
                      padding: '1px 7px',
                      backgroundColor: '#EDE9FE',
                      color: '#6D28D9',
                    }}
                  >
                    {t.endingModal.easterEgg}
                  </span>
                )}
              </div>
              <h2
                className="font-heading"
                style={{
                  margin: '0.15rem 0 0',
                  fontSize: '1.15rem',
                  lineHeight: 1.25,
                  color: '#2B2D42',
                }}
              >
                {ending.title}
              </h2>
            </div>
          </div>

          <div
            className="stamp-slam font-heading"
            style={{
              border: `3.5px solid ${stampColor}`,
              borderRadius: '10px',
              backgroundColor: stampBg,
              color: stampColor,
              padding: '0.35rem 0.8rem',
              fontSize: '1.05rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              boxShadow: '0 4px 12px rgba(43, 45, 66, 0.12)',
            }}
          >
            {isFired ? t.endingModal.firedStamp : t.endingModal.resignedStamp}
          </div>
        </div>

        {/* Subtitle */}
        <div
          className="font-heading"
          style={{
            fontSize: '1rem',
            color: subtitleColor,
            fontWeight: 600,
          }}
        >
          “{ending.subtitle}”
        </div>

        {/* Summary Card */}
        <div
          className="card"
          style={{
            padding: '0.85rem 0.95rem',
            fontSize: '0.96rem',
            lineHeight: 1.48,
            color: '#2B2D42',
          }}
        >
          {ending.description}
        </div>

        {/* Survival Tip Card */}
        <div
          style={{
            backgroundColor: tipCardBg,
            border: tipCardBorder,
            borderRadius: '14px',
            padding: '0.75rem 0.9rem',
          }}
        >
          <div
            className="font-heading"
            style={{
              fontSize: '0.76rem',
              fontWeight: 700,
              color: tipHeadingColor,
              marginBottom: '0.2rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            {tipHeadingText}
          </div>
          <div style={{ fontSize: '0.92rem', color: tipBodyColor, fontWeight: 600 }}>
            {ending.survivalTip}
          </div>
        </div>

        {/* Run Stats Summary */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.5rem',
          }}
        >
          <div className="card" style={{ padding: '0.6rem 0.4rem', textAlign: 'center' }}>
            <div className="font-heading" style={{ fontSize: '0.68rem', color: '#8D99AE' }}>
              {t.endingModal.survivedLabel}
            </div>
            <div className="font-heading" style={{ fontSize: '0.95rem', fontWeight: 700, color: '#5B6CFF', marginTop: '0.15rem' }}>
              {day} {t.common.daysSuffix}
            </div>
          </div>
          <div className="card" style={{ padding: '0.6rem 0.4rem', textAlign: 'center' }}>
            <div className="font-heading" style={{ fontSize: '0.68rem', color: '#8D99AE' }}>
              {t.endingModal.finalRankLabel}
            </div>
            <div className="font-heading" style={{ fontSize: '0.86rem', fontWeight: 700, color: '#2B2D42', marginTop: '0.15rem' }}>
              {currentRank.title}
            </div>
          </div>
          <div className="card" style={{ padding: '0.6rem 0.4rem', textAlign: 'center' }}>
            <div className="font-heading" style={{ fontSize: '0.68rem', color: '#8D99AE' }}>
              {t.endingModal.walletLabel}
            </div>
            <div className="font-heading" style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1E9E92', marginTop: '0.15rem' }}>
              ৳{walletBdt.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#1E9E92', marginTop: '0.1rem' }}>
              {t.endingModal.carriesForward}
            </div>
          </div>
        </div>

        {/* Resistance Log Banner */}
        <div
          style={{
            backgroundColor: '#EEF0FF',
            border: '1px solid rgba(91, 108, 255, 0.25)',
            borderRadius: '14px',
            padding: '0.65rem 0.85rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}
          >
            <span
              className="font-heading"
              style={{ fontSize: '0.76rem', color: '#3F4BD8', fontWeight: 700 }}
            >
              {t.endingModal.resistanceHit(safeCount)}
            </span>
            <span
              className="pill"
              style={{
                backgroundColor: nextRes >= 99 ? '#E6F9F7' : '#FFFFFF',
                color: nextRes >= 99 ? '#0F766E' : '#3F4BD8',
                fontSize: '0.7rem',
                padding: '2px 8px',
              }}
            >
              {t.endingModal.nextResistance(nextRes, nextRes >= 99, deltaRes)}
            </span>
          </div>
          <div
            style={{
              height: '6px',
              backgroundColor: 'rgba(43, 45, 66, 0.1)',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${barPct}%`,
                background: 'linear-gradient(90deg, #5B6CFF 0%, #2EC4B6 100%)',
                borderRadius: '999px',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.55rem',
            marginTop: '0.2rem',
          }}
        >
          <button
            type="button"
            className="btn btn-mint"
            style={{ flex: '1 1 150px' }}
            onClick={onPlayAgain}
          >
            {t.endingModal.playAgain}
          </button>
          <button
            type="button"
            className="btn btn-sunny"
            style={{ flex: '1 1 150px' }}
            onClick={onOpenAlmanac}
          >
            {t.endingModal.officeDiaryBtn(unlockedCount, totalEndings)}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ flex: '0 1 auto' }}
            onClick={onGoTitle}
          >
            {t.endingModal.titleBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
