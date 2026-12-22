import React, { useEffect, useState } from 'react';

interface IntroSlideshowProps {
  onComplete: () => void;
}

const SLIDE_DURATION_MS = 1250;
const TOTAL_DURATION_MS = 5000;

interface IntroSlide {
  badge: string;
  title: string;
  subtitle: string;
  bgGradient: string;
  accent: string;
}

const SLIDES: IntroSlide[] = [
  {
    badge: '01 / 04 • DHAKA 8:45 AM',
    title: 'Dhaka 8:45 AM',
    subtitle: 'Welcome to the Dhaka corporate grind...',
    bgGradient: 'linear-gradient(160deg, #EEF0FF 0%, #FFF7EC 100%)',
    accent: '#5B6CFF',
  },
  {
    badge: '02 / 04 • 6 SECTORS',
    title: '30 Offices Across 6 Sectors',
    subtitle: 'From rare Heaven teams to toxic Hell towers.',
    bgGradient: 'linear-gradient(160deg, #E6F9F7 0%, #FFF7EC 100%)',
    accent: '#2EC4B6',
  },
  {
    badge: '03 / 04 • OFFICE RUSH',
    title: 'Beat the 5 PM Clock',
    subtitle: 'Manage Health, Politics, Boss Favor & climb 18 ranks.',
    bgGradient: 'linear-gradient(160deg, #FFF8E1 0%, #FFF7EC 100%)',
    accent: '#E09F1F',
  },
  {
    badge: '04 / 04 • BANGLADESH EDITION',
    title: 'Survive the Corporate Culture',
    subtitle: 'Survive the Bangladeshi industry — Intern to Chairman!',
    bgGradient: 'linear-gradient(160deg, #FFEAEA 0%, #FFF7EC 100%)',
    accent: '#FF6B6B',
  },
];

export const IntroSlideshow: React.FC<IntroSlideshowProps> = ({ onComplete }) => {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const tick = window.setInterval(() => {
      const next = Math.min(TOTAL_DURATION_MS, Date.now() - startedAt);
      setElapsedMs(next);
    }, 50);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, TOTAL_DURATION_MS);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const slideIndex = Math.min(
    SLIDES.length - 1,
    Math.floor(elapsedMs / SLIDE_DURATION_MS)
  );
  const progressPct = Math.min(100, (elapsedMs / TOTAL_DURATION_MS) * 100);
  const slide = SLIDES[slideIndex];

  const renderSlideSvg = () => {
    switch (slideIndex) {
      case 0:
        return (
          <svg width="240" height="170" viewBox="0 0 240 170" aria-hidden="true">
            <defs>
              <linearGradient id="introSky1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8EC5FC" />
                <stop offset="100%" stopColor="#E0C3FC" />
              </linearGradient>
            </defs>
            <rect x="12" y="12" width="216" height="146" rx="20" fill="url(#introSky1)" />
            <rect x="28" y="64" width="36" height="94" rx="6" fill="#5B6CFF" opacity="0.7" />
            <rect x="72" y="42" width="44" height="116" rx="6" fill="#3F4BD8" opacity="0.82" />
            <rect x="126" y="74" width="34" height="84" rx="6" fill="#5B6CFF" opacity="0.65" />
            <rect x="166" y="54" width="42" height="104" rx="6" fill="#2B2D42" opacity="0.75" />
            {/* Biometric Clock Card */}
            <rect x="64" y="92" width="112" height="54" rx="14" fill="#FFFFFF" />
            <circle cx="90" cy="119" r="14" fill="#2EC4B6" />
            <path d="M84 119 L88 123 L97 114" stroke="#FFFFFF" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="112" y="115" fill="#2B2D42" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">8:45 AM</text>
            <text x="112" y="131" fill="#8D99AE" fontSize="9.5" fontWeight="700" fontFamily="Nunito, sans-serif">BIOMETRIC IN</text>
          </svg>
        );
      case 1:
        return (
          <svg width="240" height="170" viewBox="0 0 240 170" aria-hidden="true">
            <rect x="12" y="12" width="216" height="146" rx="20" fill="#FFFFFF" />
            {[
              { x: 24, y: 26, label: 'GOVT', bg: '#EEF0FF', color: '#3F4BD8' },
              { x: 90, y: 26, label: 'BANK', bg: '#E6F9F7', color: '#1E9E92' },
              { x: 156, y: 26, label: 'NBFI', bg: '#FFF8E1', color: '#D97706' },
              { x: 24, y: 92, label: 'HEAVEN', bg: '#2EC4B6', color: '#FFFFFF' },
              { x: 90, y: 92, label: 'VENDOR', bg: '#F3E9DC', color: '#2B2D42' },
              { x: 156, y: 92, label: 'HELL', bg: '#FF6B6B', color: '#FFFFFF' },
            ].map((item) => (
              <g key={item.label}>
                <rect x={item.x} y={item.y} width="60" height="52" rx="12" fill={item.bg} />
                <text
                  x={item.x + 30}
                  y={item.y + 31}
                  textAnchor="middle"
                  fill={item.color}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Fredoka, sans-serif"
                >
                  {item.label}
                </text>
              </g>
            ))}
          </svg>
        );
      case 2:
        return (
          <svg width="240" height="170" viewBox="0 0 240 170" aria-hidden="true">
            <rect x="12" y="12" width="216" height="146" rx="20" fill="#FFFFFF" />
            <circle cx="120" cy="68" r="36" fill="#FFF8E1" stroke="#FFC145" strokeWidth="4" />
            <line x1="120" y1="68" x2="120" y2="46" stroke="#2B2D42" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="120" y1="68" x2="138" y2="74" stroke="#FF6B6B" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="28" y="116" width="54" height="24" rx="12" fill="#E6F9F7" />
            <text x="55" y="132" textAnchor="middle" fill="#1E9E92" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">LIGHT 10</text>
            <rect x="92" y="116" width="56" height="24" rx="12" fill="#FFF8E1" />
            <text x="120" y="132" textAnchor="middle" fill="#D97706" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">MED 25</text>
            <rect x="158" y="116" width="54" height="24" rx="12" fill="#FFF0F0" />
            <text x="185" y="132" textAnchor="middle" fill="#DC4B4B" fontSize="9.5" fontWeight="700" fontFamily="Fredoka, sans-serif">HEAVY 50</text>
          </svg>
        );
      default:
        return (
          <svg width="240" height="170" viewBox="0 0 240 170" aria-hidden="true">
            <rect x="12" y="12" width="216" height="146" rx="20" fill="#FFFFFF" />
            <path d="M52 126 L88 94 L120 104 L156 64 L188 44" fill="none" stroke="#5B6CFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="52" cy="126" r="8" fill="#B8B5FF" />
            <circle cx="120" cy="104" r="8" fill="#2EC4B6" />
            <circle cx="188" cy="44" r="14" fill="#FFC145" />
            <text x="188" y="49" textAnchor="middle" fill="#2B2D42" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">18</text>
            <text x="120" y="144" textAnchor="middle" fill="#2B2D42" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">INTERN → CHAIRMAN</text>
          </svg>
        );
    }
  };

  return (
    <main
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.1rem',
        background: slide.bgGradient,
        transition: 'background 0.4s ease',
        position: 'relative',
      }}
    >
      {/* Top Progress Bar & Skip Button */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div
          style={{
            height: '8px',
            backgroundColor: 'rgba(43, 45, 66, 0.1)',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #5B6CFF 0%, #2EC4B6 100%)',
              borderRadius: '999px',
              transition: 'width 0.08s linear',
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            className="pill"
            style={{
              backgroundColor: '#FFFFFF',
              color: slide.accent,
              fontSize: '0.7rem',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            {slide.badge}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onComplete}
            style={{ backgroundColor: '#FFFFFF' }}
          >
            Skip →
          </button>
        </div>
      </div>

      {/* Center Animated Slide Card */}
      <div
        key={slideIndex}
        className="card"
        style={{
          padding: '1.25rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '0.85rem',
          animation: 'sheetSlideUp 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {renderSlideSvg()}
        <h2
          className="font-heading"
          style={{
            margin: 0,
            fontSize: '1.38rem',
            lineHeight: 1.2,
            color: '#2B2D42',
          }}
        >
          {slide.title}
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: '0.96rem',
            lineHeight: 1.4,
            color: '#4A4E69',
            fontWeight: 700,
          }}
        >
          {slide.subtitle}
        </p>
      </div>

      {/* Bottom Slide Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.45rem', paddingBottom: '0.25rem' }}>
        {SLIDES.map((s, idx) => (
          <span
            key={s.title}
            style={{
              width: idx === slideIndex ? '24px' : '9px',
              height: '9px',
              borderRadius: '999px',
              backgroundColor: idx === slideIndex ? slide.accent : 'rgba(43, 45, 66, 0.18)',
              transition: 'width 0.25s ease, background-color 0.25s ease',
            }}
          />
        ))}
      </div>
    </main>
  );
};
