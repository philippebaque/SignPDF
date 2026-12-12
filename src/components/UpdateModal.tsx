import { Download, ExternalLink, Sparkles, X } from 'lucide-react';
import type { Translations } from '../lib/i18n';
import type { UpdateCheckResult } from '../types';

interface UpdateModalProps {
  t: Translations;
  update: UpdateCheckResult;
  onClose: () => void;
}

export function UpdateModal({ t, update, onClose }: UpdateModalProps) {
  function handleOpenWithoutQuit() {
    void window.signPdfApi.openExternal(update.downloadUrl);
  }

  function handleDownloadAndQuit() {
    void window.signPdfApi.downloadUpdateAndQuit(update.downloadUrl);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color="#60a5fa" />
            {t.updateModal.title}
          </h3>
          <button type="button" className="btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0, fontSize: 14, color: '#cbd5e1' }}>
            {t.updateModal.subtitle}
          </p>

          <div className="help-step">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                fontSize: 13.5,
              }}
            >
              <div>
                <span style={{ color: '#94a3b8' }}>
                  {t.updateModal.currentVersionLabel} :{' '}
                </span>
                <strong>v{update.currentVersion}</strong>
              </div>
              <div>
                <span style={{ color: '#94a3b8' }}>
                  {t.updateModal.newVersionLabel} :{' '}
                </span>
                <strong style={{ color: '#6ee7b7' }}>v{update.latestVersion}</strong>
              </div>
            </div>
          </div>

          <div className="field">
            <label>{t.updateModal.downloadLinkLabel}</label>
            <button
              type="button"
              className="btn"
              style={{ justifyContent: 'space-between', textAlign: 'left' }}
              onClick={handleOpenWithoutQuit}
            >
              <span
                style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {update.downloadUrl}
              </span>
              <ExternalLink size={14} />
            </button>
          </div>
        </div>

        <div className="modal-footer" style={{ flexWrap: 'wrap' }}>
          <button type="button" className="btn" onClick={onClose}>
            {t.updateModal.laterBtn}
          </button>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn" onClick={handleOpenWithoutQuit}>
              <ExternalLink size={14} />
              {t.updateModal.openReleaseBtn}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleDownloadAndQuit}
            >
              <Download size={15} />
              {t.updateModal.downloadAndQuitBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
