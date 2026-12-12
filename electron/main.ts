import { app, BrowserWindow, dialog, ipcMain, shell } from 'electron';
import { readFile, writeFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import {
  clearToken,
  getPublicConfig,
  getResolvedGithubCredentials,
  saveConfig,
  type SaveConfigPayload,
} from './configStore';
import {
  fetchGithubSignatureBytes,
  inferImageMimeType,
  listGithubSignatures,
  testGithubConnection,
  uploadGithubSignature,
} from './githubService';
import { checkLatestRelease } from './updateService';

let mainWindow: BrowserWindow | null = null;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 880,
    minWidth: 1024,
    minHeight: 700,
    title: 'SignPDF',
    backgroundColor: '#0f172a',
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    void mainWindow.loadURL(devUrl);
  } else {
    void mainWindow.loadFile(join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

async function readPdfFile(filePath: string) {
  if (extname(filePath).toLowerCase() !== '.pdf') {
    throw new Error('Selected file is not a PDF.');
  }
  const buffer = await readFile(filePath);
  return {
    path: filePath,
    name: basename(filePath),
    data: new Uint8Array(buffer),
  };
}

async function readImageFile(filePath: string) {
  const mimeType = inferImageMimeType(filePath);
  if (!mimeType) {
    throw new Error('Unsupported image format.');
  }
  const buffer = await readFile(filePath);
  return {
    path: filePath,
    name: basename(filePath),
    mimeType,
    data: new Uint8Array(buffer),
  };
}

function registerIpcHandlers(): void {
  ipcMain.handle('dialog:openPdf', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'PDF Documents', extensions: ['pdf'] }],
    });
    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }
    return readPdfFile(result.filePaths[0]);
  });

  ipcMain.handle('file:readPdfPath', async (_event, filePath: string) => {
    return readPdfFile(filePath);
  });

  ipcMain.handle('dialog:openImage', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [
        {
          name: 'Images',
          extensions: ['png', 'jpg', 'jpeg', 'webp', 'bmp', 'gif', 'svg'],
        },
      ],
    });
    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }
    return readImageFile(result.filePaths[0]);
  });

  ipcMain.handle('file:readImagePath', async (_event, filePath: string) => {
    return readImageFile(filePath);
  });

  ipcMain.handle(
    'dialog:savePdf',
    async (_event, defaultName: string, bytes: Uint8Array) => {
      const result = await dialog.showSaveDialog({
        defaultPath: defaultName,
        filters: [{ name: 'PDF Documents', extensions: ['pdf'] }],
      });
      if (result.canceled || !result.filePath) {
        return { canceled: true };
      }
      await writeFile(result.filePath, Buffer.from(bytes));
      return { canceled: false, savedPath: result.filePath };
    },
  );

  ipcMain.handle('github:getConfig', () => getPublicConfig());

  ipcMain.handle('github:saveConfig', (_event, payload: SaveConfigPayload) =>
    saveConfig(payload),
  );

  ipcMain.handle('github:clearToken', () => clearToken());

  ipcMain.handle(
    'github:testConnection',
    async (
      _event,
      override?: { repo?: string; branch?: string; folder?: string; token?: string },
    ) => {
      const saved = getResolvedGithubCredentials();
      return testGithubConnection({
        repo: override?.repo?.trim() || saved.repo,
        branch: override?.branch?.trim() || saved.branch,
        folder: override?.folder !== undefined ? override.folder : saved.folder,
        token: override?.token?.trim() || saved.token,
      });
    },
  );

  ipcMain.handle('github:listSignatures', async () => {
    const creds = getResolvedGithubCredentials();
    return listGithubSignatures(creds);
  });

  ipcMain.handle('github:fetchSignature', async (_event, filePath: string) => {
    const creds = getResolvedGithubCredentials();
    return fetchGithubSignatureBytes(creds, filePath);
  });

  ipcMain.handle(
    'github:uploadSignature',
    async (_event, fileName: string, pngBytes: Uint8Array) => {
      const creds = getResolvedGithubCredentials();
      return uploadGithubSignature(creds, fileName, pngBytes);
    },
  );

  ipcMain.handle('shell:openExternal', async (_event, url: string) => {
    if (/^https:\/\//i.test(url)) {
      await shell.openExternal(url);
    }
  });

  ipcMain.handle('app:checkForUpdates', () => checkLatestRelease(app.getVersion()));

  ipcMain.handle('app:downloadUpdateAndQuit', async (_event, url: string) => {
    if (/^https:\/\//i.test(url)) {
      await shell.openExternal(url);
    }
    app.quit();
  });
}

app.whenReady().then(() => {
  registerIpcHandlers();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
