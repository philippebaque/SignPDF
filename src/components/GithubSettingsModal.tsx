import { useState } from 'react';
import { CheckCircle2, KeyRound, Lock, ShieldAlert, X } from 'lucide-react';
import type { Translations } from '../lib/i18n';
import type { GithubConnectionStatus, PublicGithubConfig } from '../types';

interface GithubSettingsModalProps {
  config: PublicGithubConfig;
  t: Translations;
  onClose: () => void;
  onSaved: (updated: PublicGithubConfig) => void;
}

export function GithubSettingsModal({
  config,
  t,
  onClose,
  onSaved,
}: GithubSettingsModalProps) {
  const [repo, setRepo] = useState(config.repo);
  const [branch, setBranch] = useState(config.branch || 'main');
  const [folder, setFolder] = useState(config.folder);
  const [token, setToken] = useState('');
  const [testing, setTesting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<GithubConnectionStatus | null>(null);

  async function handleTest() {
    setTesting(true);
    setStatus(null);
    try {
      const res = await window.signPdfApi.testGithubConnection({
        repo,
        branch,
        folder,
        token: token.trim() || undefined,
      });
      setStatus(res);
    } finally {
      setTesting(false);
    }
  }

  async function handleClearToken() {
    const updated = await window.signPdfApi.clearGithubToken();
    onSaved(updated);
    setToken('');
    setStatus(null);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const updated = await window.signPdfApi.saveGithubConfig({
        repo,
        branch,
        folder,
        token: token.trim() || undefined,
      });
      onSaved(updated);
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{t.githubModal.title}</h3>
          </div>
          <button type="button" className="btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0, fontSize: 13.5, color: '#94a3b8' }}>
            {t.githubModal.subtitle}
          </p>

          <div className="field">
            <label>{t.githubModal.repoLabel}</label>
            <input
              type="text"
              value={repo}
              onChange={(e) => setRepo(e.target.value)}
              placeholder={t.githubModal.repoPlaceholder}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="field">
              <label>{t.githubModal.branchLabel}</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="main"
              />
            </div>
            <div className="field">
              <label>{t.githubModal.folderLabel}</label>
              <input
                type="text"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
                placeholder={t.githubModal.folderPlaceholder}
              />
            </div>
          </div>

          <div className="field">
            <label>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <KeyRound size={14} /> {t.githubModal.tokenLabel}
              </span>
            </label>
            {config.hasToken && (
              <div style={{ fontSize: 12, color: '#6ee7b7' }}>
                {t.githubModal.tokenSavedHint} <code>{config.maskedToken}</code>
              </div>
            )}
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder={t.githubModal.tokenPlaceholder}
            />
            <div
              style={{
                fontSize: 12,
                color: '#94a3b8',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {config.encryptionAvailable ? (
                <>
                  <Lock size={12} /> {t.githubModal.encryptionOn}
                </>
              ) : (
                <>
                  <ShieldAlert size={12} /> {t.githubModal.encryptionOff}
                </>
              )}
            </div>
          </div>

          {status && (
            <div
              className={`banner ${status.ok ? 'banner-success' : 'banner-error'}`}
              style={{ borderRadius: 10 }}
            >
              {status.ok ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} />
                  {t.githubModal.connectedOk}: <strong>{status.repoFullName}</strong> (
                  {status.fileCount ?? 0} image(s))
                </span>
              ) : (
                <span>{status.error}</span>
              )}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn"
              onClick={handleTest}
              disabled={testing || !repo.trim()}
            >
              {testing ? t.githubModal.testing : t.githubModal.testBtn}
            </button>
            {config.hasToken && (
              <button type="button" className="btn btn-danger" onClick={handleClearToken}>
                {t.githubModal.clearTokenBtn}
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn" onClick={onClose}>
              {t.githubModal.cancelBtn}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSave}
              disabled={saving}
            >
              {t.githubModal.saveBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
