import { app, safeStorage } from 'electron';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

export interface StoredConfig {
  repo: string;
  branch: string;
  folder: string;
  language: 'en' | 'fr' | 'it' | 'de' | 'es';
  encryptedToken?: string;
  plainTokenFallback?: string;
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

export interface SaveConfigPayload {
  repo: string;
  branch: string;
  folder: string;
  language?: 'en' | 'fr' | 'it' | 'de' | 'es';
  token?: string;
}

const DEFAULT_CONFIG: StoredConfig = {
  repo: '',
  branch: 'main',
  folder: '',
  language: 'fr',
};

function getConfigPath(): string {
  return join(app.getPath('userData'), 'signpdf-config.json');
}

function readStoredConfig(): StoredConfig {
  const path = getConfigPath();
  if (!existsSync(path)) {
    return { ...DEFAULT_CONFIG };
  }
  try {
    const raw = readFileSync(path, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

function writeStoredConfig(config: StoredConfig): void {
  const path = getConfigPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(config, null, 2), { encoding: 'utf8', mode: 0o600 });
}

export function getDecryptedToken(config = readStoredConfig()): string {
  if (config.encryptedToken && safeStorage.isEncryptionAvailable()) {
    try {
      return safeStorage.decryptString(Buffer.from(config.encryptedToken, 'base64'));
    } catch {
      return '';
    }
  }
  return config.plainTokenFallback ?? '';
}

function maskToken(token: string): string {
  const trimmed = token.trim();
  if (!trimmed) return '';
  if (trimmed.length <= 8) return '••••••••';
  return `${trimmed.slice(0, 4)}••••${trimmed.slice(-4)}`;
}

export function getPublicConfig(): PublicGithubConfig {
  const config = readStoredConfig();
  const token = getDecryptedToken(config);
  return {
    repo: config.repo,
    branch: config.branch || 'main',
    folder: config.folder,
    language: config.language || 'fr',
    hasToken: token.length > 0,
    maskedToken: maskToken(token),
    encryptionAvailable: safeStorage.isEncryptionAvailable(),
  };
}

export function saveConfig(payload: SaveConfigPayload): PublicGithubConfig {
  const current = readStoredConfig();
  const next: StoredConfig = {
    ...current,
    repo: payload.repo.trim(),
    branch: payload.branch.trim() || 'main',
    folder: payload.folder.trim().replace(/^\/+|\/+$/g, ''),
    language: payload.language ?? current.language,
  };

  if (payload.token !== undefined && payload.token.trim() !== '') {
    const cleanToken = payload.token.trim();
    if (safeStorage.isEncryptionAvailable()) {
      next.encryptedToken = safeStorage.encryptString(cleanToken).toString('base64');
      delete next.plainTokenFallback;
    } else {
      next.plainTokenFallback = cleanToken;
      delete next.encryptedToken;
    }
  }

  writeStoredConfig(next);
  return getPublicConfig();
}

export function clearToken(): PublicGithubConfig {
  const current = readStoredConfig();
  delete current.encryptedToken;
  delete current.plainTokenFallback;
  writeStoredConfig(current);
  return getPublicConfig();
}

export function getResolvedGithubCredentials(): {
  repo: string;
  branch: string;
  folder: string;
  token: string;
} {
  const config = readStoredConfig();
  return {
    repo: config.repo,
    branch: config.branch || 'main',
    folder: config.folder,
    token: getDecryptedToken(config),
  };
}
