import React, { useEffect, useState } from 'react';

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

interface TutorialStep {
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
}

const MILESTONE_CARDS: Record<TutorialMilestoneId, TutorialStep> = {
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
};

const STEPS: TutorialStep[] = [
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
      'Skill Upgrades: Spend Wallet BDT on Work Speed (1 -> 10 pts/sec), Task Queue Hold (5 -> 15 slots), Promotion Luck (+5%), and Auto Health Regen (+1 HP/4s base). Both your Wallet balance and Skill upgrades carry forward across companies unless you reset progress.',
      'Stats: Grow Politics & Boss Favor above baseline for extra % bonus.',
      'Collection: Each unlocked Ending adds +2% permanently (33 total = +66% max!).',
      'Resistance Log: All 33 Fired/Resigned reasons build resistance each time you hit them — starting at 0% on the 1st time and scaling +10% per hit up to 99% max by the 11th time!',
    ],
  },
  {
    badge: 'Step 7 of 7 • Controls & Saving',
    title: 'Navigation Dock & Local Save',
    summary:
      'Use the 4-tile bottom dock to run your workday — your career, upgrades, and Office Diary save automatically on this device.',
    bullets: [
      'Challenge: Quick daily desk tasks (5 XP each) that can trigger random events.',
      'Skill: Check Promotion %, buy Wallet upgrades, or reset/adjust tutorial.',
      'Collection: Browse all 33 Fired/Resigned endings (including 3 hidden Easter Eggs!) and their Resistance Log (0% -> 99%) in your Office Diary.',
      'Part-time job: Drains heavy Health (-24) for extra Wallet BDT and risks getting caught against company policy (Collection entry #30!).',
      'Local Save: Career progress, Wallet balance, Skill upgrades, and unlocked Office Diary entries save automatically on-device (offline-ready).',
    ],
  },
];

export const TutorialModal: React.FC<TutorialModalProps> = ({
  tutorialEnabled,
  milestone = null,
  onClose,
  onToggleTutorialEnabled,
  onOpenFullGuide,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [demoCollected, setDemoCollected] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const isContextual = milestone !== null;
  const step = isContextual ? MILESTONE_CARDS[milestone] : STEPS[stepIdx];
  const isFirst = stepIdx === 0;
  const isLast = stepIdx === STEPS.length - 1;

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
                  {demoCollected ? '+10 XP Collected!' : 'Try tapping the alert:'}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#8D99AE', fontWeight: 600 }}>
                  {demoCollected ? 'Nice! Bomb avoided.' : 'Tap the yellow (!) bubble'}
                </div>
              </div>
            </div>

            {demoCollected ? (
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setDemoCollected(false)}
              >
                Reset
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
                ! Tap Me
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
                  {demoCollected ? '+10 XP Collected!' : 'Try tapping the alert:'}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#8D99AE', fontWeight: 600 }}>
                  {demoCollected ? 'Nice! Bomb avoided.' : 'Tap the yellow (!) bubble'}
                </div>
              </div>
            </div>

            {demoCollected ? (
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setDemoCollected(false)}
              >
                Reset Demo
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
                ! Tap Me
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
            {isContextual ? 'Close' : 'Skip / Close'}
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
            {STEPS.map((s, idx) => (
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
            {tutorialEnabled ? 'Auto-Tips: ON' : 'Auto-Tips: OFF'}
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
                    Full Guide
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm btn-mint"
                  onClick={onClose}
                >
                  Got It!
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
                  Back
                </button>
                {isLast ? (
                  <button
                    type="button"
                    className="btn btn-sm btn-mint"
                    onClick={onClose}
                  >
                    Got It!
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
                  >
                    Next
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
