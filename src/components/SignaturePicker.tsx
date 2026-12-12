import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CloudUpload,
  FolderOpen,
  Github,
  RefreshCw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  renderCutoutSignaturePng,
  type CutoutOptions,
  type InkMode,
} from '../lib/imageCutout';
import type { Translations } from '../lib/i18n';
import type {
  CutoutSignature,
  GithubSignatureItem,
  LoadedSignatureSource,
  PublicGithubConfig,
} from '../types';

interface SignaturePickerProps {
  t: Translations;
  selectedPage: number;
  githubConfig: PublicGithubConfig;
  source: LoadedSignatureSource | null;
  cutoutOptions: CutoutOptions;
  cutoutResult: CutoutSignature | null;
  onChangeSource: (src: LoadedSignatureSource) => void;
  onChangeCutoutOptions: (opts: CutoutOptions) => void;
  onChangeCutoutResult: (res: CutoutSignature | null) => void;
  onOpenGithubSettings: () => void;
  onBackToPages: () => void;
  onProceedToPlace: () => void;
  onError: (msg: string) => void;
}

export function SignaturePicker({
  t,
  selectedPage,
  githubConfig,
  source,
  cutoutOptions,
  cutoutResult,
  onChangeSource,
  onChangeCutoutOptions,
  onChangeCutoutResult,
  onOpenGithubSettings,
  onBackToPages,
  onProceedToPlace,
  onError,
}: SignaturePickerProps) {
  const [sourceTab, setSourceTab] = useState<'local' | 'github'>(
    source?.origin === 'github' ? 'github' : 'local',
  );
  const [draggingImg, setDraggingImg] = useState(false);
  const [repoItems, setRepoItems] = useState<GithubSignatureItem[]>([]);
  const [loadingRepo, setLoadingRepo] = useState(false);
  const [loadingItemPath, setLoadingItemPath] = useState<string | null>(null);
  const [selectedGithubPath, setSelectedGithubPath] = useState<string | null>(null);
  const [previewBg, setPreviewBg] = useState<'checkerboard' | 'white'>('checkerboard');
  const [uploadingGithub, setUploadingGithub] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
  const [showSaveGithubForm, setShowSaveGithubForm] = useState(false);
  const [saveGithubFilename, setSaveGithubFilename] = useState('');

  const isGithubConfigured = Boolean(githubConfig.repo.trim() && githubConfig.hasToken);

  async function loadGithubList() {
    if (!isGithubConfigured) return;
    setLoadingRepo(true);
    try {
      const items = await window.signPdfApi.listGithubSignatures();
      setRepoItems(items);
    } catch (err) {
      onError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingRepo(false);
    }
  }

  useEffect(() => {
    if (sourceTab === 'github' && isGithubConfigured) {
      void loadGithubList();
    }
  }, [sourceTab, isGithubConfigured]);

  useEffect(() => {
    if (!source) {
      onChangeCutoutResult(null);
      return;
    }
    let cancelled = false;
    void renderCutoutSignaturePng(source.rawBytes, source.mimeType, cutoutOptions)
      .then((res) => {
        if (!cancelled) {
          onChangeCutoutResult({
            name: source.name,
            ...res,
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          onError(err instanceof Error ? err.message : String(err));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [source, cutoutOptions]);

  async function handlePickLocal() {
    try {
      const picked = await window.signPdfApi.openImage();
      if (!picked) return;
      onChangeSource({
        name: picked.name,
        mimeType: picked.mimeType,
        rawBytes: picked.data,
        origin: 'local',
      });
    } catch (err) {
      onError(err instanceof Error ? err.message : String(err));
    }
  }

  async function handleDropImage(e: React.DragEvent) {
    e.preventDefault();
    setDraggingImg(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    try {
      const filePath = (file as File & { path?: string }).path;
      if (filePath) {
        const opened = await window.signPdfApi.readImagePath(filePath);
        onChangeSource({
          name: opened.name,
          mimeType: opened.mimeType,
          rawBytes: opened.data,
          origin: 'local',
        });
      } else {
        const buf = new Uint8Array(await file.arrayBuffer());
        onChangeSource({
          name: file.name,
          mimeType: file.type || 'image/png',
          rawBytes: buf,
          origin: 'local',
        });
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : String(err));
    }
  }

  async function handleSelectGithubItem(item: GithubSignatureItem) {
    setLoadingItemPath(item.path);
    setSelectedGithubPath(item.path);
    try {
      const fetched = await window.signPdfApi.fetchGithubSignature(item.path);
      onChangeSource({
        name: fetched.name,
        mimeType: fetched.mimeType,
        rawBytes: fetched.bytes,
        origin: 'github',
      });
    } catch (err) {
      onError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingItemPath(null);
    }
  }

  function openSaveToGithubForm() {
    if (!cutoutResult || !isGithubConfigured) return;
    const base = cutoutResult.name.replace(/\.[^.]+$/, '') + '-cutout.png';
    setSaveGithubFilename(base);
    setUploadSuccessMsg(null);
    setShowSaveGithubForm(true);
  }

  async function confirmSaveToGithub(e: React.FormEvent) {
    e.preventDefault();
    if (!cutoutResult || !isGithubConfigured || !saveGithubFilename.trim()) return;

    setUploadingGithub(true);
    setUploadSuccessMsg(null);
    try {
      const res = await window.signPdfApi.uploadGithubSignature(
        saveGithubFilename.trim(),
        cutoutResult.pngBytes,
      );
      setUploadSuccessMsg(`${t.signatureStep.savedToGithubOk} ${res.path}`);
      setShowSaveGithubForm(false);
      await loadGithubList();
    } catch (err) {
      onError(err instanceof Error ? err.message : String(err));
    } finally {
      setUploadingGithub(false);
    }
  }

  const inkModes: { id: InkMode; label: string }[] = [
    { id: 'original', label: t.signatureStep.inkOriginal },
    { id: 'darken', label: t.signatureStep.inkDarken },
    { id: 'black', label: t.signatureStep.inkBlack },
    { id: 'navy', label: t.signatureStep.inkNavy },
  ];

  return (
    <div>
      <div className="section-header">
        <div>
          <h2>
            {t.signatureStep.title} — Page {selectedPage}
          </h2>
          <p>{t.signatureStep.subtitle}</p>
        </div>
        <button type="button" className="btn" onClick={onBackToPages}>
          <ArrowLeft size={15} />
          {t.signatureStep.backToPages}
        </button>
      </div>

      <div className="signature-layout">
        {/* Left: Choose Signature Source */}
        <div className="panel-card">
          <div className="tabs">
            <button
              type="button"
              className={`tab-btn ${sourceTab === 'local' ? 'active' : ''}`}
              onClick={() => setSourceTab('local')}
            >
              <FolderOpen size={15} />
              {t.signatureStep.localTab}
            </button>
            <button
              type="button"
              className={`tab-btn ${sourceTab === 'github' ? 'active' : ''}`}
              onClick={() => setSourceTab('github')}
            >
              <Github size={15} />
              {t.signatureStep.githubTab}
            </button>
          </div>

          {sourceTab === 'local' ? (
            <div
              className={`image-dropzone ${draggingImg ? 'dragging' : ''}`}
              onClick={handlePickLocal}
              onDragOver={(e) => {
                e.preventDefault();
                setDraggingImg(true);
              }}
              onDragLeave={() => setDraggingImg(false)}
              onDrop={handleDropImage}
            >
              <FolderOpen size={30} color="#60a5fa" />
              <button type="button" className="btn btn-primary">
                {t.signatureStep.pickLocalImage}
              </button>
              <span style={{ fontSize: 12.5, color: '#94a3b8' }}>
                {t.signatureStep.dropImageHint}
              </span>
              {source && source.origin === 'local' && (
                <span className="pill">{source.name}</span>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {!isGithubConfigured ? (
                <div
                  style={{
                    padding: 18,
                    borderRadius: 12,
                    background: 'rgba(15, 23, 42, 0.55)',
                    border: '1px solid #2e3b52',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    alignItems: 'flex-start',
                  }}
                >
                  <p style={{ margin: 0, fontSize: 13.5, color: '#cbd5e1' }}>
                    {t.signatureStep.githubNotConfigured}
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onOpenGithubSettings}
                  >
                    <Github size={15} />
                    {t.signatureStep.configureGithub}
                  </button>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 12.5, color: '#94a3b8' }}>
                      <code>{githubConfig.repo}</code>
                      {githubConfig.folder ? ` / ${githubConfig.folder}` : ''}
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button type="button" className="btn" onClick={onOpenGithubSettings}>
                        {t.githubSettingsBtn}
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={loadGithubList}
                        disabled={loadingRepo}
                      >
                        <RefreshCw size={14} />
                        {t.signatureStep.refreshRepo}
                      </button>
                    </div>
                  </div>

                  {loadingRepo ? (
                    <p style={{ color: '#94a3b8', fontSize: 13 }}>
                      {t.signatureStep.loadingRepo}
                    </p>
                  ) : repoItems.length === 0 ? (
                    <p style={{ color: '#94a3b8', fontSize: 13 }}>
                      {t.signatureStep.noImagesInRepo}
                    </p>
                  ) : (
                    <div className="github-list">
                      {repoItems.map((item) => (
                        <button
                          key={item.path}
                          type="button"
                          className={`github-item ${selectedGithubPath === item.path ? 'selected' : ''}`}
                          onClick={() => handleSelectGithubItem(item)}
                          disabled={loadingItemPath === item.path}
                        >
                          <span>{item.path}</span>
                          <span style={{ fontSize: 11.5, color: '#94a3b8' }}>
                            {loadingItemPath === item.path
                              ? '...'
                              : `${Math.max(1, Math.round(item.size / 1024))} KB`}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Background Removal Controls */}
          <div
            style={{
              borderTop: '1px solid #2e3b52',
              paddingTop: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Scissors size={16} color="#60a5fa" />
              <strong style={{ fontSize: 14 }}>{t.signatureStep.cutoutTitle}</strong>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={cutoutOptions.enabled}
                onChange={(e) =>
                  onChangeCutoutOptions({
                    ...cutoutOptions,
                    enabled: e.target.checked,
                  })
                }
              />
              {t.signatureStep.enableCutout}
            </label>

            {cutoutOptions.enabled && (
              <>
                <div className="control-group">
                  <div className="control-row">
                    <span>{t.signatureStep.threshold}</span>
                    <strong>{cutoutOptions.threshold}%</strong>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={85}
                    value={cutoutOptions.threshold}
                    onChange={(e) =>
                      onChangeCutoutOptions({
                        ...cutoutOptions,
                        threshold: Number(e.target.value),
                      })
                    }
                  />
                </div>

                <div className="control-group">
                  <div className="control-row">
                    <span>{t.signatureStep.softness}</span>
                    <strong>{cutoutOptions.softness}</strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={cutoutOptions.softness}
                    onChange={(e) =>
                      onChangeCutoutOptions({
                        ...cutoutOptions,
                        softness: Number(e.target.value),
                      })
                    }
                  />
                </div>
              </>
            )}

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={cutoutOptions.trim}
                onChange={(e) =>
                  onChangeCutoutOptions({
                    ...cutoutOptions,
                    trim: e.target.checked,
                  })
                }
              />
              {t.signatureStep.trimMargins}
            </label>

            <div className="control-group">
              <div className="control-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Sparkles size={13} />
                  {t.signatureStep.inkStyle}
                </span>
              </div>
              <div className="ink-modes">
                {inkModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className={`ink-btn ${cutoutOptions.inkMode === mode.id ? 'active' : ''}`}
                    onClick={() =>
                      onChangeCutoutOptions({
                        ...cutoutOptions,
                        inkMode: mode.id,
                      })
                    }
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Cutout Signature Preview */}
        <div className="panel-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <strong style={{ fontSize: 15 }}>{t.signatureStep.previewTitle}</strong>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className={`ink-btn ${previewBg === 'checkerboard' ? 'active' : ''}`}
                onClick={() => setPreviewBg('checkerboard')}
              >
                {t.signatureStep.previewCheckerboard}
              </button>
              <button
                type="button"
                className={`ink-btn ${previewBg === 'white' ? 'active' : ''}`}
                onClick={() => setPreviewBg('white')}
              >
                {t.signatureStep.previewWhite}
              </button>
            </div>
          </div>

          <div
            className={`preview-box ${previewBg === 'checkerboard' ? 'checkerboard' : 'white-paper'}`}
          >
            {cutoutResult ? (
              <img src={cutoutResult.dataUrl} alt={cutoutResult.name} />
            ) : (
              <span style={{ color: '#475569', fontSize: 13.5 }}>
                {t.signatureStep.pickLocalImage}
              </span>
            )}
          </div>

          {cutoutResult && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12.5,
                color: '#94a3b8',
              }}
            >
              <span>{cutoutResult.name}</span>
              <span>
                {cutoutResult.width} × {cutoutResult.height} px
              </span>
            </div>
          )}

          {uploadSuccessMsg && (
            <div className="banner banner-success" style={{ borderRadius: 8 }}>
              <span>{uploadSuccessMsg}</span>
            </div>
          )}

          {showSaveGithubForm && cutoutResult && (
            <form
              onSubmit={confirmSaveToGithub}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                padding: 12,
                borderRadius: 10,
                background: 'rgba(15, 23, 42, 0.75)',
                border: '1px solid #3b82f6',
              }}
            >
              <label style={{ fontSize: 12.5, color: '#cbd5e1' }}>
                {t.signatureStep.saveToGithubPrompt}
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  value={saveGithubFilename}
                  onChange={(e) => setSaveGithubFilename(e.target.value)}
                  autoFocus
                  style={{
                    flex: 1,
                    minWidth: 180,
                    background: '#0b1120',
                    border: '1px solid #2e3b52',
                    color: '#f1f5f9',
                    padding: '7px 10px',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={uploadingGithub || !saveGithubFilename.trim()}
                >
                  {uploadingGithub ? '...' : t.githubModal.saveBtn}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setShowSaveGithubForm(false)}
                  disabled={uploadingGithub}
                >
                  {t.githubModal.cancelBtn}
                </button>
              </div>
            </form>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
              marginTop: 4,
            }}
          >
            {isGithubConfigured && cutoutResult ? (
              <button
                type="button"
                className="btn"
                onClick={openSaveToGithubForm}
                disabled={uploadingGithub}
              >
                <CloudUpload size={15} />
                {t.signatureStep.saveToGithubBtn}
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              className="btn btn-primary"
              disabled={!cutoutResult}
              onClick={onProceedToPlace}
            >
              {t.signatureStep.placeOnPageBtn}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
