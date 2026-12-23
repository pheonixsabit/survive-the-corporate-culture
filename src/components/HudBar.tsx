import React from 'react';
import type { CompanyCultureTier, DayPhase, Rank, Stats } from '../types/game';

interface HudBarProps {
  day?: number;
  companyNumber: number;
  companyName?: string;
  department?: string;
  cultureTier?: CompanyCultureTier;
  isTimeRigid?: boolean;
  shiftTimeLabel?: string;
  dayPhase?: DayPhase;
  xp: number;
  promotionChance: number;
  canAttemptPromotion: boolean;
  currentRank: Rank;
  nextRank: Rank | null;
  totalRanks: number;
  stats: Stats;
  isMuted: boolean;
  bgmTrackIndex: number;
  bgmTrackName: string;
  bgmTrackCount: number;
  onAttemptPromotion: () => void;
  onQuickTask: () => void;
  onOpenDialogue: () => void;
  hasDialogue?: boolean;
  onOpenTutorial?: () => void;
  onToggleMute: () => void;
  onCycleBgmTrack: () => void;
  onInspectPosition?: () => void;
  onGoTitle: () => void;
}

function formatOrdinal(n: number): string {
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

export const HudBar: React.FC<HudBarProps> = ({
  day,
  companyNumber,
  companyName,
  department,
  cultureTier,
  isTimeRigid,
  shiftTimeLabel,
  dayPhase,
  xp,
  promotionChance,
  canAttemptPromotion,
  currentRank,
  nextRank,
  totalRanks,
  stats,
  isMuted,
  bgmTrackIndex,
  bgmTrackName,
  bgmTrackCount,
  onAttemptPromotion,
  onQuickTask,
  onOpenDialogue,
  hasDialogue = true,
  onOpenTutorial,
  onToggleMute,
  onCycleBgmTrack,
  onInspectPosition,
  onGoTitle,
}) => {
  const isMaxRank = !nextRank || currentRank.index >= totalRanks - 1;
  const xpReq = Math.max(1, currentRank.xpRequired ?? 100);
  const xpPct = isMaxRank ? 100 : Math.min(100, Math.round((xp / xpReq) * 100));
  const healthPct = Math.max(0, Math.min(100, stats.sanity));
  const isLateShift =
    dayPhase === 'five_pm_twist' ||
    Boolean(shiftTimeLabel && /^(5|6|7|8):/.test(shiftTimeLabel) && shiftTimeLabel.includes('PM'));

  const roundBtnStyle: React.CSSProperties = {
    width: '30px',
    height: '30px',
    borderRadius: '999px',
    border: '1.5px solid rgba(43, 45, 66, 0.14)',
    backgroundColor: '#FFFFFF',
    boxShadow: '0 3px 8px rgba(43, 45, 66, 0.12)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0,
    transition: 'transform 0.1s ease',
  };

  return (
    <header
      style={{
        padding: '0.5rem 0.6rem 0.35rem',
        backgroundColor: '#FFF7EC',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        flexShrink: 0,
        zIndex: 5,
      }}
    >
      {/* Modern Rounded Card */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '14px',
          boxShadow: '0 6px 18px rgba(43, 45, 66, 0.12)',
          border: '1.5px solid rgba(43, 45, 66, 0.08)',
          padding: '0.5rem 0.6rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem',
        }}
      >
        {/* Day Pill + Company Name + Dept & Live Office Clock Row */}
        {(day !== undefined || companyName || department || shiftTimeLabel) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.35rem',
            }}
          >
            {day !== undefined && (
              <div
                style={{
                  backgroundColor: '#5B6CFF',
                  borderRadius: '999px',
                  padding: '0.16rem 0.55rem',
                  fontFamily: "'Fredoka', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  color: '#FFFFFF',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                Day {day}
              </div>
            )}

            <div
              style={{
                backgroundColor: '#F3E9DC',
                borderRadius: '999px',
                padding: '0.16rem 0.55rem',
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: '0.68rem',
                color: '#2B2D42',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                flex: 1,
                minWidth: 0,
              }}
              title={companyName && department ? `${companyName} — ${department}` : companyName}
            >
              {cultureTier === 'heaven' ? '✨ ' : cultureTier === 'hell' ? '🔥 ' : ''}
              {companyName ?? `${formatOrdinal(companyNumber)} Co.`}
              {department ? ` • ${department}` : ''}
            </div>

            {isTimeRigid && (
              <span
                title="Time-valuing company: normally exits at 6:00 PM sharp with paid OT on rare emergencies"
                style={{
                  borderRadius: '999px',
                  padding: '0.14rem 0.42rem',
                  backgroundColor: '#E6F9F7',
                  border: '1px solid rgba(46, 196, 182, 0.4)',
                  fontFamily: "'Fredoka', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.62rem',
                  color: '#0F766E',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                OT৳
              </span>
            )}

            {shiftTimeLabel && (
              <div
                style={{
                  borderRadius: '999px',
                  padding: '0.16rem 0.55rem',
                  backgroundColor: isLateShift ? '#FFE8E8' : '#E8F7F5',
                  border: `1.5px solid ${isLateShift ? '#FF6B6B' : '#2EC4B6'}`,
                  fontFamily: "'Fredoka', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  color: isLateShift ? '#D63B3B' : '#0F766E',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {dayPhase === 'new_day'
                  ? 'New Day'
                  : dayPhase === 'onboarding'
                  ? 'Day 1 Intro'
                  : shiftTimeLabel}
              </div>
            )}
          </div>
        )}

        {/* Top Chips: Company | Position | Wallet Coin */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.35fr 1fr',
            gap: '0.35rem',
          }}
        >
          <div
            style={{
              backgroundColor: '#F3E9DC',
              borderRadius: '999px',
              padding: '0.25rem 0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 600,
              fontSize: '0.78rem',
              color: '#2B2D42',
            }}
          >
            {formatOrdinal(companyNumber)} Co.
          </div>

          <div
            onClick={onInspectPosition}
            style={{
              backgroundColor: '#EEF0FF',
              borderRadius: '999px',
              padding: '0.2rem 0.55rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: '0.6rem',
                color: '#8D99AE',
                lineHeight: 1,
                textTransform: 'uppercase',
              }}
            >
              Position
            </span>
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontWeight: 600,
                fontSize: '0.8rem',
                color: '#3F4BD8',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '100%',
                lineHeight: 1.15,
              }}
            >
              {currentRank.title}
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFF6DB',
              borderRadius: '999px',
              padding: '0.25rem 0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.25rem',
              minWidth: 0,
            }}
            title={`৳${stats.walletBdt.toLocaleString()}`}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontWeight: 600,
                fontSize: '0.76rem',
                color: '#2B2D42',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              ৳{stats.walletBdt.toLocaleString()}
            </span>
            <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" style={{ flexShrink: 0 }}>
              <circle cx="10" cy="10" r="9" fill="#FFC145" stroke="#D99B16" strokeWidth="1.5" />
              <circle cx="8" cy="7" r="2.2" fill="#FFF3C4" opacity="0.8" />
              <text
                x="10"
                y="13.5"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#7C5200"
                fontFamily="Fredoka, sans-serif"
              >
                ৳
              </text>
            </svg>
          </div>
        </div>

        {/* Health & Exp Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {/* Mint Health Bar */}
          <div
            style={{
              position: 'relative',
              height: '16px',
              borderRadius: '999px',
              backgroundColor: '#E8F7F5',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${healthPct}%`,
                borderRadius: '999px',
                background:
                  healthPct <= 25
                    ? 'linear-gradient(90deg, #FF6B6B, #FF8E8E)'
                    : 'linear-gradient(90deg, #2EC4B6, #56E0D3)',
                transition: 'width 0.3s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 0.6rem',
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: '0.68rem',
                color: '#2B2D42',
              }}
            >
              <span>Health</span>
              <span>{stats.sanity}/100</span>
            </div>
          </div>

          {/* Indigo -> Lavender Exp Bar */}
          <div
            style={{
              position: 'relative',
              height: '16px',
              borderRadius: '999px',
              backgroundColor: '#EEF0FF',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${xpPct}%`,
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #5B6CFF, #B8B5FF)',
                transition: 'width 0.3s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 0.6rem',
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: '0.68rem',
                color: xpPct > 55 ? '#FFFFFF' : '#2B2D42',
                textShadow: xpPct > 55 ? '0 1px 2px rgba(43,45,66,0.35)' : 'none',
              }}
            >
              <span>Exp</span>
              <span>{isMaxRank ? 'MAX' : `${xp}/${xpReq}`}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Round Action Buttons + Centered Promotion Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.28rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.28rem' }}>
          <button
            type="button"
            style={{
              ...roundBtnStyle,
              backgroundColor: isMuted ? '#F1F5F9' : '#E8F7F5',
            }}
            onClick={onToggleMute}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            aria-label="Toggle Sound"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isMuted ? '#8D99AE' : '#2EC4B6'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill={isMuted ? 'none' : '#2EC4B6'} />
              {isMuted ? (
                <>
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </>
              ) : (
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              )}
            </svg>
          </button>

          <button
            type="button"
            style={{
              ...roundBtnStyle,
              position: 'relative',
              backgroundColor: isMuted ? '#F1F5F9' : '#EEF0FF',
            }}
            onClick={onCycleBgmTrack}
            title={`Switch BGM (${bgmTrackIndex + 1}/${bgmTrackCount}: ${bgmTrackName})`}
            aria-label={`Switch BGM (${bgmTrackName})`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isMuted ? '#8D99AE' : '#5B6CFF'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" fill={isMuted ? 'none' : '#5B6CFF'} />
              <circle cx="18" cy="16" r="3" fill={isMuted ? 'none' : '#5B6CFF'} />
            </svg>
            <span
              style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                minWidth: '13px',
                height: '13px',
                borderRadius: '999px',
                backgroundColor: isMuted ? '#8D99AE' : '#5B6CFF',
                color: '#FFFFFF',
                fontFamily: "'Fredoka', sans-serif",
                fontSize: '0.56rem',
                fontWeight: 700,
                lineHeight: '13px',
                textAlign: 'center',
                padding: '0 2px',
              }}
            >
              {bgmTrackIndex + 1}
            </span>
          </button>

          <button
            type="button"
            style={{
              ...roundBtnStyle,
              backgroundColor: '#FFF6DB',
            }}
            onClick={onQuickTask}
            title="Quick Desk Work"
            aria-label="Quick Desk Work"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D99B16" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" fill="#FFC145" stroke="#D99B16" />
              <line x1="12" y1="8" x2="12" y2="16" stroke="#FFFFFF" />
              <line x1="8" y1="12" x2="16" y2="12" stroke="#FFFFFF" />
            </svg>
          </button>
        </div>

        {/* Promotion XX% Pill Badge */}
        {canAttemptPromotion && !isMaxRank ? (
          <button
            type="button"
            onClick={onAttemptPromotion}
            style={{
              borderRadius: '999px',
              border: '2px solid #2EC4B6',
              background: 'linear-gradient(90deg, #2EC4B6, #5B6CFF)',
              color: '#FFFFFF',
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 600,
              fontSize: '0.78rem',
              padding: '0.24rem 0.65rem',
              whiteSpace: 'nowrap',
              boxShadow: '0 0 14px rgba(46, 196, 182, 0.55)',
              cursor: 'pointer',
            }}
            title="XP Full! Tap to Attempt Promotion!"
          >
            Promotion {promotionChance}% ▲
          </button>
        ) : (
          <div
            style={{
              borderRadius: '999px',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(43, 45, 66, 0.1)',
              boxShadow: '0 3px 10px rgba(43, 45, 66, 0.08)',
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 600,
              fontSize: '0.76rem',
              color: '#2B2D42',
              padding: '0.24rem 0.65rem',
              whiteSpace: 'nowrap',
            }}
          >
            {isMaxRank ? '👑 Chairman' : `Promotion ${promotionChance}%`}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.28rem' }}>
          {onOpenTutorial && (
            <button
              type="button"
              style={{
                ...roundBtnStyle,
                backgroundColor: '#FFF6DB',
              }}
              onClick={onOpenTutorial}
              title="Tutorial & Guide"
              aria-label="Tutorial and Guide"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D99B16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" fill="#FFC145" stroke="#D99B16" />
                <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" stroke="#2B2D42" />
                <circle cx="12" cy="16.5" r="0.8" fill="#2B2D42" stroke="none" />
              </svg>
            </button>
          )}

          <button
            type="button"
            style={{
              ...roundBtnStyle,
              backgroundColor: hasDialogue ? '#EEF0FF' : '#F1F5F9',
              opacity: hasDialogue ? 1 : 0.45,
              cursor: hasDialogue ? 'pointer' : 'not-allowed',
            }}
            disabled={!hasDialogue}
            onClick={onOpenDialogue}
            title={hasDialogue ? 'Open Conversation' : 'No active conversation'}
            aria-label={hasDialogue ? 'Open Conversation' : 'No active conversation'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={hasDialogue ? '#5B6CFF' : '#8D99AE'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={hasDialogue ? '#B8B5FF' : 'none'} />
            </svg>
          </button>

          <button
            type="button"
            style={{
              ...roundBtnStyle,
              backgroundColor: '#F3E9DC',
            }}
            onClick={onGoTitle}
            title="Back to Title"
            aria-label="Back to Title"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2B2D42" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
