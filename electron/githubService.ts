export interface GithubRepoConfig {
  repo: string;
  branch?: string;
  folder?: string;
  token: string;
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

interface GithubContentEntry {
  type: 'file' | 'dir' | 'symlink' | 'submodule';
  name: string;
  path: string;
  sha: string;
  size: number;
}

const IMAGE_EXTENSIONS: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
  '.svg': 'image/svg+xml',
};

export function inferImageMimeType(fileName: string): string | null {
  const lower = fileName.toLowerCase();
  const dot = lower.lastIndexOf('.');
  if (dot === -1) return null;
  return IMAGE_EXTENSIONS[lower.slice(dot)] ?? null;
}

export function parseRepoSlug(input: string): { owner: string; repo: string } {
  const trimmed = input.trim().replace(/\.git$/i, '');
  const urlMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/i);
  if (urlMatch) {
    return { owner: urlMatch[1], repo: urlMatch[2] };
  }
  const slugMatch = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (slugMatch) {
    return { owner: slugMatch[1], repo: slugMatch[2] };
  }
  throw new Error('Invalid GitHub repository format. Expected "owner/repo".');
}

function normalizeFolderPath(folder?: string): string {
  if (!folder) return '';
  return folder.trim().replace(/^\/+|\/+$/g, '');
}

function encodeGithubPath(repoPath: string): string {
  return repoPath
    .split('/')
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function buildHeaders(token: string, raw = false): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent': 'SignPDF-Desktop',
    'X-GitHub-Api-Version': '2022-11-28',
    Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
  };
  if (token.trim()) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

async function parseErrorMessage(res: Response): Promise<string> {
  try {
    const data = (await res.json()) as { message?: string };
    if (data?.message) {
      return `GitHub API (${res.status}): ${data.message}`;
    }
  } catch {
    // Ignore JSON parse errors and fall back to status text.
  }
  return `GitHub API (${res.status}): ${res.statusText || 'Request failed'}`;
}

export async function testGithubConnection(
  config: GithubRepoConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<GithubConnectionStatus> {
  try {
    if (!config.token.trim()) {
      return { ok: false, error: 'GitHub Personal Access Token is required.' };
    }
    const { owner, repo } = parseRepoSlug(config.repo);
    const repoUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
    const repoRes = await fetchImpl(repoUrl, {
      headers: buildHeaders(config.token),
    });
    if (!repoRes.ok) {
      return { ok: false, error: await parseErrorMessage(repoRes) };
    }
    const repoJson = (await repoRes.json()) as {
      full_name: string;
      private: boolean;
      default_branch: string;
    };

    const items = await listGithubSignatures(
      {
        ...config,
        branch: config.branch?.trim() || repoJson.default_branch,
      },
      fetchImpl,
    );

    return {
      ok: true,
      repoFullName: repoJson.full_name,
      isPrivate: repoJson.private,
      defaultBranch: repoJson.default_branch,
      fileCount: items.length,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function listGithubSignatures(
  config: GithubRepoConfig,
  fetchImpl: typeof fetch = fetch,
  maxDepth = 3,
): Promise<GithubSignatureItem[]> {
  if (!config.token.trim()) {
    throw new Error('GitHub Personal Access Token is required.');
  }
  const { owner, repo } = parseRepoSlug(config.repo);
  const rootFolder = normalizeFolderPath(config.folder);
  const branch = config.branch?.trim();
  const collected: GithubSignatureItem[] = [];

  async function walk(folderPath: string, depth: number): Promise<void> {
    if (depth > maxDepth) return;
    const encodedPath = encodeGithubPath(folderPath);
    const baseUrl = encodedPath
      ? `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`
      : `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents`;
    const url = branch ? `${baseUrl}?ref=${encodeURIComponent(branch)}` : baseUrl;

    const res = await fetchImpl(url, {
      headers: buildHeaders(config.token),
    });
    if (!res.ok) {
      throw new Error(await parseErrorMessage(res));
    }
    const payload = (await res.json()) as GithubContentEntry | GithubContentEntry[];
    const entries = Array.isArray(payload) ? payload : [payload];

    for (const entry of entries) {
      if (entry.type === 'file') {
        const mimeType = inferImageMimeType(entry.name);
        if (mimeType) {
          collected.push({
            name: entry.name,
            path: entry.path,
            sha: entry.sha,
            size: entry.size,
            mimeType,
          });
        }
      } else if (entry.type === 'dir' && depth < maxDepth) {
        await walk(entry.path, depth + 1);
      }
    }
  }

  await walk(rootFolder, 0);
  return collected.sort((a, b) => a.path.localeCompare(b.path));
}

export async function fetchGithubSignatureBytes(
  config: GithubRepoConfig,
  filePath: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ name: string; path: string; mimeType: string; bytes: Uint8Array }> {
  if (!config.token.trim()) {
    throw new Error('GitHub Personal Access Token is required.');
  }
  const { owner, repo } = parseRepoSlug(config.repo);
  const encodedPath = encodeGithubPath(filePath);
  const branch = config.branch?.trim();
  const baseUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;
  const url = branch ? `${baseUrl}?ref=${encodeURIComponent(branch)}` : baseUrl;

  const res = await fetchImpl(url, {
    headers: buildHeaders(config.token, true),
  });
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res));
  }
  const arrayBuffer = await res.arrayBuffer();
  const name = filePath.split('/').pop() || 'signature.png';
  const mimeType = inferImageMimeType(name) || 'image/png';
  return {
    name,
    path: filePath,
    mimeType,
    bytes: new Uint8Array(arrayBuffer),
  };
}

export async function uploadGithubSignature(
  config: GithubRepoConfig,
  fileName: string,
  pngBytes: Uint8Array,
  fetchImpl: typeof fetch = fetch,
): Promise<{ path: string; sha: string }> {
  if (!config.token.trim()) {
    throw new Error('GitHub Personal Access Token is required.');
  }
  const { owner, repo } = parseRepoSlug(config.repo);
  const safeName = fileName.replace(/[^A-Za-z0-9._-]/g, '_');
  const finalName = safeName.toLowerCase().endsWith('.png') ? safeName : `${safeName}.png`;
  const folder = normalizeFolderPath(config.folder);
  const targetPath = folder ? `${folder}/${finalName}` : finalName;
  const encodedPath = encodeGithubPath(targetPath);
  const branch = config.branch?.trim();
  const baseUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;

  // Check if file already exists to include its sha for updates.
  let existingSha: string | undefined;
  const checkUrl = branch ? `${baseUrl}?ref=${encodeURIComponent(branch)}` : baseUrl;
  const checkRes = await fetchImpl(checkUrl, {
    headers: buildHeaders(config.token),
  });
  if (checkRes.ok) {
    const existing = (await checkRes.json()) as { sha?: string };
    existingSha = existing.sha;
  }

  const body: Record<string, string> = {
    message: `Add/update signature ${finalName} via SignPDF`,
    content: Buffer.from(pngBytes).toString('base64'),
  };
  if (branch) body.branch = branch;
  if (existingSha) body.sha = existingSha;

  const putRes = await fetchImpl(baseUrl, {
    method: 'PUT',
    headers: {
      ...buildHeaders(config.token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!putRes.ok) {
    throw new Error(await parseErrorMessage(putRes));
  }
  const result = (await putRes.json()) as { content: { path: string; sha: string } };
  return {
    path: result.content.path,
    sha: result.content.sha,
  };
}
