import { useCallback, useEffect, useState } from 'react';
import type * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import {
  FileText,
  FolderOpen,
  Github,
  HelpCircle,
  PenTool,
  Save,
  X,
} from 'lucide-react';
import {
  DEFAULT_CUTOUT_OPTIONS,
  type CutoutOptions,
} from './lib/imageCutout';
import {
  LANGUAGE_LABELS,
  TRANSLATIONS,
  type AppLanguage,
} from './lib/i18n';
import { loadPdfDocument } from './lib/pdfEngine';
import { exportSignedPdf, type PlacedSignature } from './lib/pdfExport';
import { PageThumbnails } from './components/PageThumbnails';
import { SignaturePicker } from './components/SignaturePicker';
import { PagePlacer } from './components/PagePlacer';
import { GithubSettingsModal } from './components/GithubSettingsModal';
import { HelpModal } from './components/HelpModal';
import { UpdateModal } from './components/UpdateModal';
import type {
  CutoutSignature,
  LoadedSignatureSource,
  PublicGithubConfig,
  UpdateCheckResult,
} from './types';

type WorkflowStep = 'pages' | 'signature' | 'place';

const DEFAULT_GITHUB_CONFIG: PublicGithubConfig = {
  repo: '',
  branch: 'main',
  folder: '',
  language: 'fr',
  hasToken: false,
  maskedToken: '',
  encryptionAvailable: true,
};

export function App() {
  const [lang, setLang] = useState<AppLanguage>('fr');
  const [githubConfig, setGithubConfig] =
    useState<PublicGithubConfig>(DEFAULT_GITHUB_CONFIG);
  const [showGithubModal, setShowGithubModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [availableUpdate, setAvailableUpdate] = useState<UpdateCheckResult | null>(null);

  const [pdfName, setPdfName] = useState<string | null>(null);
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [selectedPage, setSelectedPage] = useState(1);

  const [step, setStep] = useState<WorkflowStep>('pages');
  const [draggingPdf, setDraggingPdf] = useState(false);

  const [sigSource, setSigSource] = useState<LoadedSignatureSource | null>(null);
  const [cutoutOptions, setCutoutOptions] = useState<CutoutOptions>(
    DEFAULT_CUTOUT_OPTIONS,
  );
  const [cutoutResult, setCutoutResult] = useState<CutoutSignature | null>(null);

  const [placements, setPlacements] = useState<PlacedSignature[]>([]);
  const [savingPdf, setSavingPdf] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    void window.signPdfApi
      .getGithubConfig()
      .then((cfg) => {
        setGithubConfig(cfg);
        if (cfg.language && TRANSLATIONS[cfg.language]) {
          setLang(cfg.language);
        }
      })
      .catch(() => {
        // Ignore startup config read error
      });

    void window.signPdfApi
      .checkForUpdates()
      .then((res) => {
        if (res.updateAvailable) {
          setAvailableUpdate(res);
        }
      })
      .catch(() => {
        // Silent fail if offline
      });
  }, []);

  async function handleLanguageChange(nextLang: AppLanguage) {
    setLang(nextLang);
    try {
      const updated = await window.signPdfApi.saveGithubConfig({
        repo: githubConfig.repo,
        branch: githubConfig.branch,
        folder: githubConfig.folder,
        language: nextLang,
      });
      setGithubConfig(updated);
    } catch {
      // Non-blocking
    }
  }

  async function loadPdfData(name: string, bytes: Uint8Array) {
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const doc = await loadPdfDocument(bytes);
      setPdfName(name);
      setPdfBytes(bytes);
      setPdfDoc(doc);
      setNumPages(doc.numPages);
      setSelectedPage(1);
      setPlacements([]);
      setStep('pages');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  }

  async function handleOpenPdf() {
    try {
      const opened = await window.signPdfApi.openPdf();
      if (!opened) return;
      await loadPdfData(opened.name, opened.data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  }

  async function handleDropPdf(e: React.DragEvent) {
    e.preventDefault();
    setDraggingPdf(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    try {
      const filePath = (file as File & { path?: string }).path;
      if (filePath) {
        const opened = await window.signPdfApi.readPdfPath(filePath);
        await loadPdfData(opened.name, opened.data);
      } else {
        const bytes = new Uint8Array(await file.arrayBuffer());
        await loadPdfData(file.name, bytes);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  }

  const handleAddPlacement = useCallback((item: PlacedSignature) => {
    setPlacements((prev) => [...prev, item]);
  }, []);

  const handleUpdatePlacement = useCallback(
    (id: string, patch: Partial<PlacedSignature>) => {
      setPlacements((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      );
    },
    [],
  );

  const handleDeletePlacement = useCallback((id: string) => {
    setPlacements((prev) => prev.filter((item) => item.id !== id));
  }, []);

  async function handleSaveSignedPdf() {
    if (!pdfBytes || !pdfName || placements.length === 0) return;
    setSavingPdf(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const signedBytes = await exportSignedPdf(pdfBytes, placements);
      const defaultOutName = pdfName.replace(/\.pdf$/i, '') + '_signed.pdf';
      const result = await window.signPdfApi.savePdf(defaultOutName, signedBytes);
      if (!result.canceled && result.savedPath) {
        setSuccessMsg(`${t.placeStep.savedSuccess} ${result.savedPath}`);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setSavingPdf(false);
    }
  }

  const isGithubReady = Boolean(githubConfig.repo.trim() && githubConfig.hasToken);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand">
            <span className="brand-badge">
              <PenTool size={17} />
            </span>
            <span>{t.appName}</span>
          </div>

          <button type="button" className="btn" onClick={handleOpenPdf}>
            <FolderOpen size={15} />
            {t.openPdf}
          </button>

          {pdfName && (
            <span
              style={{
                fontSize: 12.5,
                color: '#94a3b8',
                maxWidth: 180,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              title={pdfName}
            >
              {pdfName}
            </span>
          )}
        </div>

        <div className="topbar-center">
          <nav className="stepper">
            <button
              type="button"
              className={`step-btn ${step === 'pages' ? 'active' : ''}`}
              disabled={!pdfDoc}
              onClick={() => setStep('pages')}
            >
              {t.steps.pages}
            </button>
            <button
              type="button"
              className={`step-btn ${step === 'signature' ? 'active' : ''}`}
              disabled={!pdfDoc}
              onClick={() => setStep('signature')}
            >
              {t.steps.signature}
            </button>
            <button
              type="button"
              className={`step-btn ${step === 'place' ? 'active' : ''}`}
              disabled={!pdfDoc || (!cutoutResult && placements.length === 0)}
              onClick={() => setStep('place')}
            >
              {t.steps.place}
            </button>
          </nav>
        </div>

        <div className="topbar-right">
          <select
            className="select-lang"
            value={lang}
            onChange={(e) => void handleLanguageChange(e.target.value as AppLanguage)}
            aria-label="Language"
          >
            {(Object.keys(LANGUAGE_LABELS) as AppLanguage[]).map((code) => (
              <option key={code} value={code}>
                {LANGUAGE_LABELS[code]}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn"
            onClick={() => setShowGithubModal(true)}
          >
            <span className={`status-dot ${isGithubReady ? 'connected' : ''}`} />
            <Github size={15} />
            {t.githubSettingsBtn}
          </button>

          <button
            type="button"
            className="btn"
            onClick={() => setShowHelpModal(true)}
          >
            <HelpCircle size={15} />
            {t.helpBtn}
          </button>

          <button
            type="button"
            className="btn btn-success"
            disabled={!pdfDoc || placements.length === 0 || savingPdf}
            onClick={handleSaveSignedPdf}
          >
            <Save size={15} />
            {t.saveSignedPdf}
            {placements.length > 0 ? ` (${placements.length})` : ''}
          </button>
        </div>
      </header>

      {errorMsg && (
        <div className="banner banner-error">
          <span>
            <strong>{t.errors.prefix}</strong> {errorMsg}
          </span>
          <button
            type="button"
            className="btn"
            style={{ padding: '3px 8px' }}
            onClick={() => setErrorMsg(null)}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {successMsg && (
        <div className="banner banner-success">
          <span>{successMsg}</span>
          <button
            type="button"
            className="btn"
            style={{ padding: '3px 8px' }}
            onClick={() => setSuccessMsg(null)}
          >
            <X size={14} />
          </button>
        </div>
      )}

      <main className="main-content">
        {!pdfDoc ? (
          <div
            className={`empty-dropzone ${draggingPdf ? 'dragging' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDraggingPdf(true);
            }}
            onDragLeave={() => setDraggingPdf(false)}
            onDrop={handleDropPdf}
          >
            <FileText size={54} color="#60a5fa" />
            <h1>{t.emptyState.title}</h1>
            <p>{t.emptyState.subtitle}</p>
            <span style={{ fontSize: 13, color: '#94a3b8' }}>
              {t.emptyState.dropHint}
            </span>
            <button type="button" className="btn btn-primary" onClick={handleOpenPdf}>
              <FolderOpen size={16} />
              {t.emptyState.choosePdf}
            </button>
          </div>
        ) : step === 'pages' ? (
          <PageThumbnails
            pdfDoc={pdfDoc}
            numPages={numPages}
            selectedPage={selectedPage}
            placements={placements}
            t={t}
            onSelectPage={(pageNumber) => {
              setSelectedPage(pageNumber);
              setStep(cutoutResult ? 'place' : 'signature');
            }}
          />
        ) : step === 'signature' ? (
          <SignaturePicker
            t={t}
            selectedPage={selectedPage}
            githubConfig={githubConfig}
            source={sigSource}
            cutoutOptions={cutoutOptions}
            cutoutResult={cutoutResult}
            onChangeSource={(src) => {
              setErrorMsg(null);
              setSigSource(src);
            }}
            onChangeCutoutOptions={setCutoutOptions}
            onChangeCutoutResult={setCutoutResult}
            onOpenGithubSettings={() => setShowGithubModal(true)}
            onBackToPages={() => setStep('pages')}
            onProceedToPlace={() => setStep('place')}
            onError={(msg) => setErrorMsg(msg)}
          />
        ) : (
          <PagePlacer
            pdfDoc={pdfDoc}
            numPages={numPages}
            selectedPage={selectedPage}
            activeSignature={cutoutResult}
            placements={placements}
            t={t}
            onAddPlacement={handleAddPlacement}
            onUpdatePlacement={handleUpdatePlacement}
            onDeletePlacement={handleDeletePlacement}
            onChangePage={() => setStep('pages')}
            onChangeSignature={() => setStep('signature')}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>
          Philippe BAQUÉ — philippe@baque.fr · v{__APP_VERSION__} ({__APP_BUILD_DATE__})
        </span>
      </footer>

      {showGithubModal && (
        <GithubSettingsModal
          config={githubConfig}
          t={t}
          onClose={() => setShowGithubModal(false)}
          onSaved={(updated) => setGithubConfig(updated)}
        />
      )}

      {showHelpModal && (
        <HelpModal
          t={t}
          onClose={() => setShowHelpModal(false)}
          onUpdateFound={(res) => setAvailableUpdate(res)}
        />
      )}

      {availableUpdate && (
        <UpdateModal
          t={t}
          update={availableUpdate}
          onClose={() => setAvailableUpdate(null)}
        />
      )}
    </div>
  );
}
