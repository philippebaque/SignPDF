import type { AppLanguage } from './lib/i18n';

export interface OpenedPdfFile {
  path: string;
  name: string;
  data: Uint8Array;
}

export interface OpenedImageFile {
  path: string;
  name: string;
  mimeType: string;
  data: Uint8Array;
}

export interface SavePdfResult {
  canceled: boolean;
  savedPath?: string;
}

export interface PublicGithubConfig {
  repo: string;
  branch: string;
  folder: string;
  language: AppLanguage;
  hasToken: boolean;
  maskedToken: string;
  encryptionAvailable: boolean;
}

export interface GithubSignatureItem {
  name: string;
  path: string;
  sha: string;
  size: number;
  mimeType: string;
}

export interface GithubConnectionStatus {
  ok: boolean;
  repoFullName?: string;
  isPrivate?: boolean;
  defaultBranch?: string;
  fileCount?: number;
  error?: string;
}

export interface UpdateCheckResult {
  updateAvailable: boolean;
  currentVersion: string;
  latestVersion: string;
  publishedAt?: string;
  releaseUrl: string;
  downloadUrl: string;
  error?: string;
}

export interface SignPdfBridge {
  openPdf: () => Promise<OpenedPdfFile | null>;
  readPdfPath: (filePath: string) => Promise<OpenedPdfFile>;
  openImage: () => Promise<OpenedImageFile | null>;
  readImagePath: (filePath: string) => Promise<OpenedImageFile>;
  savePdf: (defaultName: string, bytes: Uint8Array) => Promise<SavePdfResult>;

  getGithubConfig: () => Promise<PublicGithubConfig>;
  saveGithubConfig: (payload: {
    repo: string;
    branch: string;
    folder: string;
    language?: AppLanguage;
    token?: string;
  }) => Promise<PublicGithubConfig>;
  clearGithubToken: () => Promise<PublicGithubConfig>;
  testGithubConnection: (override?: {
    repo?: string;
    branch?: string;
    folder?: string;
    token?: string;
  }) => Promise<GithubConnectionStatus>;
  listGithubSignatures: () => Promise<GithubSignatureItem[]>;
  fetchGithubSignature: (filePath: string) => Promise<{
    name: string;
    path: string;
    mimeType: string;
    bytes: Uint8Array;
  }>;
  uploadGithubSignature: (
    fileName: string,
    pngBytes: Uint8Array,
  ) => Promise<{ path: string; sha: string }>;

  openExternal: (url: string) => Promise<void>;
  checkForUpdates: () => Promise<UpdateCheckResult>;
  downloadUpdateAndQuit: (url: string) => Promise<void>;
}

declare global {
  interface Window {
    signPdfApi: SignPdfBridge;
  }
}

export interface LoadedSignatureSource {
  name: string;
  mimeType: string;
  rawBytes: Uint8Array;
  origin: 'local' | 'github';
}

export interface CutoutSignature {
  name: string;
  pngBytes: Uint8Array;
  dataUrl: string;
  width: number;
  height: number;
}
