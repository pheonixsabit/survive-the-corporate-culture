import React, { useEffect } from 'react';
import type { ReleaseInfo } from '../engine/versionCheck';

interface UpdateModalProps {
  required: boolean;
  currentVersion: string;
  release: ReleaseInfo;
  isChecking: boolean;
  onLater?: () => void;
  onSkipVersion?: () => void;
  onRetryCheck?: () => void;
}

export const UpdateModal: React.FC<UpdateModalProps> = ({
  required,
  currentVersion,
  release,
  isChecking,
  onLater,
  onSkipVersion,
  onRetryCheck,
}) => {
  useEffect(() => {
    if (required) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onLater?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [required, onLater]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-modal-title"
      style={{ zIndex: 80 }}
      onClick={(e) => {
        if (!required && e.target === e.currentTarget) {
          onLater?.();
        }
      }}
    >
      <div
        className="modal-sheet"
        style={{
          padding: '1.25rem 1.15rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          backgroundColor: '#FFF7EC',
          textAlign: 'center',
        }}
      >
        <span
          className="pill"
          style={{
            alignSelf: 'center',
            backgroundColor: required ? '#FFF0F0' : '#EEF0FF',
            color: required ? '#DC4B4B' : '#3F4BD8',
            fontSize: '0.72rem',
            padding: '0.28rem 0.8rem',
          }}
        >
          {required ? 'Update Required • N-1 Policy' : 'New Version Available'}
        </span>

        <div>
          <h2
            id="update-modal-title"
            className="font-heading"
            style={{
              margin: 0,
              fontSize: '1.3rem',
              color: required ? '#B91C1C' : '#2B2D42',
            }}
          >
            {required ? 'Please Update to Continue' : `Update to v${release.version}?`}
          </h2>
          <p
            style={{
              margin: '0.35rem 0 0',
              fontSize: '0.88rem',
              color: '#4A4E69',
              fontWeight: 600,
              lineHeight: 1.4,
            }}
          >
            {required
              ? `Your version (v${currentVersion}) is more than one version behind the latest release (v${release.version}). Please install the update to keep playing.`
              : `Version v${release.version} is available on GitHub. You can update now or keep playing on v${currentVersion}.`}
          </p>
        </div>

        <div
          className="card"
          style={{
            padding: '0.75rem 0.85rem',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.7rem', color: '#8D99AE', fontWeight: 700 }}>
              INSTALLED
            </div>
            <div className="font-heading" style={{ fontSize: '1rem', color: '#2B2D42' }}>
              v{currentVersion}
            </div>
          </div>
          <span className="font-heading" style={{ color: '#8D99AE', fontSize: '1.1rem' }}>
            →
          </span>
          <div>
            <div style={{ fontSize: '0.7rem', color: '#1E9E92', fontWeight: 700 }}>
              LATEST
            </div>
            <div className="font-heading" style={{ fontSize: '1rem', color: '#1E9E92' }}>
              v{release.version}
            </div>
          </div>
        </div>

        {release.notes && (
          <div
            className="card-inset"
            style={{
              padding: '0.75rem 0.85rem',
              textAlign: 'left',
              maxHeight: '140px',
              overflowY: 'auto',
              fontSize: '0.8rem',
              lineHeight: 1.42,
              color: '#4A4E69',
              whiteSpace: 'pre-wrap',
            }}
          >
            {release.notes}
          </div>
        )}

        <div
          style={{
            fontSize: '0.78rem',
            color: '#0F766E',
            fontWeight: 700,
            backgroundColor: '#E6F9F7',
            borderRadius: '10px',
            padding: '0.5rem 0.7rem',
          }}
        >
          Your Wallet, Skill upgrades, Office Diary, and Resistance Log are preserved when installing over the existing app.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn ${required ? 'btn-coral' : 'btn-primary'}`}
            style={{
              width: '100%',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
            Download Update (v{release.version})
          </a>

          {required ? (
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ width: '100%' }}
              disabled={isChecking}
              onClick={onRetryCheck}
            >
              {isChecking ? 'Checking...' : 'Check Again'}
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                style={{ flex: 1 }}
                onClick={onLater}
              >
                Later
              </button>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                style={{ flex: 1, color: '#64748B' }}
                onClick={onSkipVersion}
              >
                Skip v{release.version}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
