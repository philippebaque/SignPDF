import { HelpCircle, X } from 'lucide-react';
import type { Translations } from '../lib/i18n';

interface HelpModalProps {
  t: Translations;
  onClose: () => void;
}

export function HelpModal({ t, onClose }: HelpModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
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
            <h4>{t.helpModal.tipsTitle}</h4>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {t.helpModal.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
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
