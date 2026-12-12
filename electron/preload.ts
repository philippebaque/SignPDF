import { contextBridge, ipcRenderer } from 'electron';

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
  language: 'en' | 'fr' | 'it' | 'de' | 'es';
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

const api = {
  openPdf: (): Promise<OpenedPdfFile | null> => ipcRenderer.invoke('dialog:openPdf'),
  readPdfPath: (filePath: string): Promise<OpenedPdfFile> =>
    ipcRenderer.invoke('file:readPdfPath', filePath),
  openImage: (): Promise<OpenedImageFile | null> => ipcRenderer.invoke('dialog:openImage'),
  readImagePath: (filePath: string): Promise<OpenedImageFile> =>
    ipcRenderer.invoke('file:readImagePath', filePath),
  savePdf: (defaultName: string, bytes: Uint8Array): Promise<SavePdfResult> =>
    ipcRenderer.invoke('dialog:savePdf', defaultName, bytes),

  getGithubConfig: (): Promise<PublicGithubConfig> => ipcRenderer.invoke('github:getConfig'),
  saveGithubConfig: (payload: {
    repo: string;
    branch: string;
    folder: string;
    language?: 'en' | 'fr' | 'it' | 'de' | 'es';
    token?: string;
  }): Promise<PublicGithubConfig> => ipcRenderer.invoke('github:saveConfig', payload),
  clearGithubToken: (): Promise<PublicGithubConfig> => ipcRenderer.invoke('github:clearToken'),
  testGithubConnection: (override?: {
    repo?: string;
    branch?: string;
    folder?: string;
    token?: string;
  }): Promise<GithubConnectionStatus> => ipcRenderer.invoke('github:testConnection', override),
  listGithubSignatures: (): Promise<GithubSignatureItem[]> =>
    ipcRenderer.invoke('github:listSignatures'),
  fetchGithubSignature: (
    filePath: string,
  ): Promise<{ name: string; path: string; mimeType: string; bytes: Uint8Array }> =>
    ipcRenderer.invoke('github:fetchSignature', filePath),
  uploadGithubSignature: (
    fileName: string,
    pngBytes: Uint8Array,
  ): Promise<{ path: string; sha: string }> =>
    ipcRenderer.invoke('github:uploadSignature', fileName, pngBytes),

  openExternal: (url: string): Promise<void> => ipcRenderer.invoke('shell:openExternal', url),
  checkForUpdates: (): Promise<UpdateCheckResult> => ipcRenderer.invoke('app:checkForUpdates'),
  downloadUpdateAndQuit: (url: string): Promise<void> =>
    ipcRenderer.invoke('app:downloadUpdateAndQuit', url),
};

contextBridge.exposeInMainWorld('signPdfApi', api);
