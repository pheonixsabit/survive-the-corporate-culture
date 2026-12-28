import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  Choice,
  DialogueNode,
  HistoryEntry,
  SceneContext,
  SpeakerId,
} from '../types/game';

interface DialogueBoxProps {
  scenarioTitle: string;
  node: DialogueNode;
  phaseBanner?: string;
  lastHistory?: HistoryEntry;
  onSelectChoice: (choice: Choice) => void;
  onClose?: () => void;
  onTypingChange?: (isTyping: boolean) => void;
}

const SPEAKER_META: Record<
  SpeakerId,
  { badge: string; avatarBg: string; roleBg: string; roleColor: string }
> = {
  boss: {
    badge: 'KS',
    avatarBg: 'linear-gradient(135deg, #5B6CFF 0%, #3F4BD8 100%)',
    roleBg: '#EEF0FF',
    roleColor: '#3F4BD8',
  },
  hr: {
    badge: 'HR',
    avatarBg: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
    roleBg: '#FCE7F3',
    roleColor: '#9D174D',
  },
  senior: {
    badge: 'SB',
    avatarBg: 'linear-gradient(135deg, #2EC4B6 0%, #1E9E92 100%)',
    roleBg: '#E6F9F7',
    roleColor: '#117A70',
  },
  peon: {
    badge: 'RM',
    avatarBg: 'linear-gradient(135deg, #FFC145 0%, #E09F1F 100%)',
    roleBg: '#FFF6DF',
    roleColor: '#9A6700',
  },
  player: {
    badge: 'ME',
    avatarBg: 'linear-gradient(135deg, #64748B 0%, #334155 100%)',
    roleBg: '#F1F5F9',
    roleColor: '#334155',
  },
  system: {
    badge: '!!',
    avatarBg: 'linear-gradient(135deg, #FF6B6B 0%, #DC4B4B 100%)',
    roleBg: '#FFEAEA',
    roleColor: '#B91C1C',
  },
};

const CONTEXT_HEADER: Record<
  SceneContext,
  { title: string; gradient: string }
> = {
  whatsapp: {
    title: 'WhatsApp • Office Group',
    gradient: 'linear-gradient(135deg, #2EC4B6 0%, #1E9E92 100%)',
  },
  office: {
    title: '#office-floor • Gulshan HQ',
    gradient: 'linear-gradient(135deg, #5B6CFF 0%, #3F4BD8 100%)',
  },
  meeting: {
    title: '#boardroom • Mandatory Sync',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
  },
  tong: {
    title: 'Tong-er Dokan • Cha Break',
    gradient: 'linear-gradient(135deg, #C08457 0%, #9A5B2C 100%)',
  },
  commute: {
    title: 'Dhaka Traffic • Biometric Rush',
    gradient: 'linear-gradient(135deg, #FF6B6B 0%, #DC4B4B 100%)',
  },
};

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  scenarioTitle,
  node,
  phaseBanner,
  lastHistory,
  onSelectChoice,
  onClose,
  onTypingChange,
}) => {
  const { t } = useLanguage();
  const [displayedCount, setDisplayedCount] = useState(0);
  const fullText = node.text;
  const isTyping = displayedCount < fullText.length;

  useEffect(() => {
    setDisplayedCount(0);
  }, [node.id, fullText]);

  useEffect(() => {
    onTypingChange?.(isTyping);
  }, [isTyping, onTypingChange]);

  useEffect(() => {
    if (displayedCount >= fullText.length) return;
    const timer = window.setTimeout(() => {
      setDisplayedCount((c) => Math.min(fullText.length, c + 2));
    }, 18);
    return () => window.clearTimeout(timer);
  }, [displayedCount, fullText]);

  const skipTypewriter = () => {
    if (isTyping) {
      setDisplayedCount(fullText.length);
    }
  };

  const speakerStyle = SPEAKER_META[node.speaker] ?? SPEAKER_META.system;
  const ctxHeader = CONTEXT_HEADER[node.context] ?? CONTEXT_HEADER.office;
  const ctxTitle = t.dialogue.contextHeaders[node.context] ?? ctxHeader.title;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <section
        className="modal-sheet"
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Chat App Context Header */}
        <div
          style={{
            background: ctxHeader.gradient,
            padding: '0.75rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            color: '#FFFFFF',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
            {phaseBanner && (
              <span
                className="pill"
                style={{
                  alignSelf: 'flex-start',
                  fontSize: '0.66rem',
                  padding: '2px 8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  color: '#FFFFFF',
                  marginBottom: '2px',
                }}
              >
                {phaseBanner}
              </span>
            )}
            <span
              className="font-heading"
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.03em',
                opacity: 0.9,
              }}
            >
              {ctxTitle}
            </span>
            <span
              className="font-heading"
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {scenarioTitle}
            </span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t.dialogue.closeAria}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: 'rgba(255, 255, 255, 0.22)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Chat Thread Body */}
        <div
          onClick={skipTypewriter}
          style={{
            padding: '0.9rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.7rem',
            cursor: isTyping ? 'pointer' : 'default',
            backgroundColor: '#FFF7EC',
          }}
        >
          {lastHistory?.replyText && (
            <div
              style={{
                alignSelf: 'flex-end',
                maxWidth: '84%',
                backgroundColor: '#5B6CFF',
                color: '#FFFFFF',
                borderRadius: '16px 16px 4px 16px',
                padding: '0.5rem 0.8rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                boxShadow: '0 3px 10px rgba(91, 108, 255, 0.22)',
              }}
            >
              {lastHistory.replyText}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
            }}
          >
            {/* Speaker Avatar Circle */}
            <div
              className="font-heading"
              style={{
                flexShrink: 0,
                width: '44px',
                height: '44px',
                borderRadius: '999px',
                background: speakerStyle.avatarBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#FFFFFF',
                boxShadow: '0 4px 10px rgba(43, 45, 66, 0.16)',
                border: '2px solid #FFFFFF',
              }}
            >
              {speakerStyle.badge}
            </div>

            {/* Message Bubble */}
            <div
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: '4px 16px 16px 16px',
                padding: '0.7rem 0.85rem',
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(43, 45, 66, 0.07)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.4rem',
                  marginBottom: '0.35rem',
                }}
              >
                <span
                  className="font-heading"
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: '#2B2D42',
                  }}
                >
                  {node.speakerName}
                </span>
                <span
                  className="pill"
                  style={{
                    fontSize: '0.68rem',
                    padding: '2px 8px',
                    backgroundColor: speakerStyle.roleBg,
                    color: speakerStyle.roleColor,
                  }}
                >
                  {node.speakerRole}
                </span>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.98rem',
                  lineHeight: 1.45,
                  color: '#2B2D42',
                  minHeight: '2.8rem',
                }}
              >
                {fullText.slice(0, displayedCount)}
                {isTyping && (
                  <span style={{ color: '#5B6CFF', marginLeft: '2px', fontWeight: 700 }}>|</span>
                )}
              </p>

              {isTyping && (
                <div
                  className="font-heading"
                  style={{
                    fontSize: '0.7rem',
                    color: '#8D99AE',
                    textAlign: 'right',
                    marginTop: '0.25rem',
                  }}
                >
                  {t.dialogue.tapToSkip}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* No-Clue Choice Buttons Tray */}
        <div
          style={{
            padding: '0.8rem 1rem 1rem',
            borderTop: '1px solid rgba(43, 45, 66, 0.08)',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          <div
            className="font-heading"
            style={{
              fontSize: '0.74rem',
              fontWeight: 600,
              color: '#8D99AE',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            {t.dialogue.chooseResponse}
          </div>

          {node.choices.map((choice, idx) => (
            <button
              key={choice.id}
              type="button"
              className="choice-btn"
              onClick={() => {
                if (isTyping) {
                  skipTypewriter();
                } else {
                  onSelectChoice(choice);
                }
              }}
            >
              <span
                className="font-heading"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '999px',
                  backgroundColor: '#EEF0FF',
                  color: '#5B6CFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  flexShrink: 0,
                  marginTop: '1px',
                }}
              >
                {idx + 1}
              </span>
              <span>{choice.label}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
