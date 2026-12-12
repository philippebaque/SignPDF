import { useState } from 'react';
import { Github, HelpCircle, Info, RefreshCw, X } from 'lucide-react';
import type { Translations } from '../lib/i18n';
import type { UpdateCheckResult } from '../types';

interface HelpModalProps {
  t: Translations;
  onClose: () => void;
  onUpdateFound: (result: UpdateCheckResult) => void;
}

export function HelpModal({ t, onClose, onUpdateFound }: HelpModalProps) {
  const [checking, setChecking] = useState(false);
  const [checkFeedback, setCheckFeedback] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  async function handleManualUpdateCheck() {
    setChecking(true);
    setCheckFeedback(null);
    try {
      const res = await window.signPdfApi.checkForUpdates();
      if (res.error) {
        setCheckFeedback({
          kind: 'error',
          text: `${t.helpModal.updateErrorMsg} ${res.error}`,
        });
      } else if (res.updateAvailable) {
        onUpdateFound(res);
        onClose();
      } else {
        setCheckFeedback({
          kind: 'success',
          text: `${t.helpModal.upToDateMsg} (v${res.currentVersion})`,
        });
      }
    } catch (err) {
      setCheckFeedback({
        kind: 'error',
        text: `${t.helpModal.updateErrorMsg} ${err instanceof Error ? err.message : String(err)}`,
      });
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        style={{ width: 'min(740px, 100%)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <HelpCircle size={18} />
            {t.helpModal.title}
          </h3>
          <button type="button" className="btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="help-section">
            <h4>{t.helpModal.whatItDoesTitle}</h4>
            {t.helpModal.whatItDoesBody.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="help-section">
            <h4>{t.helpModal.howToUseTitle}</h4>
            {t.helpModal.howToUseSteps.map((step, idx) => (
              <div className="help-step" key={idx}>
                <strong>{step.title}</strong>
                <p style={{ margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="help-section">
            <h4 style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Github size={16} />
              {t.helpModal.githubGuideTitle}
            </h4>
            <p>{t.helpModal.githubGuideIntro}</p>
            {t.helpModal.githubGuideSteps.map((step, idx) => (
              <div className="help-step" key={idx}>
                <strong>{step.title}</strong>
                <p style={{ margin: 0 }}>{step.desc}</p>
              </div>
            ))}

            <div className="help-step" style={{ marginTop: 10 }}>
              <strong>{t.helpModal.githubFieldsTitle}</strong>
              <ul style={{ margin: '6px 0 0 0', paddingLeft: 18 }}>
                {t.helpModal.githubFields.map((item, idx) => (
                  <li key={idx}>
                    <strong>{item.field} :</strong> {item.desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="help-section">
            <h4>{t.helpModal.tipsTitle}</h4>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {t.helpModal.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="help-section">
            <h4 style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Info size={16} />
              {t.helpModal.aboutTitle}
            </h4>
            <div className="help-step">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 8,
                  fontSize: 13.5,
                }}
              >
                <div>
                  <span style={{ color: '#94a3b8' }}>{t.helpModal.authorLabel} : </span>
                  <strong>Philippe BAQUÉ</strong>
                </div>
                <div>
                  <span style={{ color: '#94a3b8' }}>{t.helpModal.emailLabel} : </span>
                  <strong>philippe@baque.fr</strong>
                </div>
                <div>
                  <span style={{ color: '#94a3b8' }}>{t.helpModal.versionLabel} : </span>
                  <strong>v{__APP_VERSION__}</strong>
                </div>
                <div>
                  <span style={{ color: '#94a3b8' }}>
                    {t.helpModal.versionDateLabel} :{' '}
                  </span>
                  <strong>{__APP_BUILD_DATE__}</strong>
                </div>
              </div>

              <div
                style={{
                  marginTop: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  className="btn"
                  onClick={handleManualUpdateCheck}
                  disabled={checking}
                >
                  <RefreshCw size={14} />
                  {checking ? t.helpModal.checkingUpdates : t.helpModal.checkUpdatesBtn}
                </button>
                {checkFeedback && (
                  <span
                    style={{
                      fontSize: 12.5,
                      color: checkFeedback.kind === 'success' ? '#6ee7b7' : '#fca5a5',
                    }}
                  >
                    {checkFeedback.text}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.helpModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
