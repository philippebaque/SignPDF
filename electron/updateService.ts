export interface UpdateCheckResult {
  updateAvailable: boolean;
  currentVersion: string;
  latestVersion: string;
  publishedAt?: string;
  releaseUrl: string;
  downloadUrl: string;
  error?: string;
}

interface GithubReleaseAsset {
  name: string;
  browser_download_url: string;
}

interface GithubLatestReleaseResponse {
  tag_name: string;
  html_url: string;
  published_at?: string;
  assets?: GithubReleaseAsset[];
}

export function normalizeVersion(version: string): string {
  return version.trim().replace(/^v/i, '').split('-')[0];
}

export function compareSemver(a: string, b: string): number {
  const pa = normalizeVersion(a)
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const pb = normalizeVersion(b)
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

export function pickPlatformDownloadUrl(
  assets: GithubReleaseAsset[] | undefined,
  releaseUrl: string,
  platform: NodeJS.Platform = process.platform,
  arch: string = process.arch,
): string {
  if (!assets || assets.length === 0) return releaseUrl;

  let matcher: ((name: string) => boolean) | null = null;
  if (platform === 'darwin') {
    const macArch = arch === 'arm64' ? 'arm64' : 'x64';
    matcher = (n) => n.endsWith('.dmg') && n.includes(`mac-${macArch}`);
  } else if (platform === 'win32') {
    matcher = (n) => n.endsWith('.exe');
  } else if (platform === 'linux') {
    matcher = (n) => n.endsWith('.AppImage');
  }

  if (matcher) {
    const match = assets.find((a) => matcher(a.name));
    if (match?.browser_download_url) {
      return match.browser_download_url;
    }
  }
  return releaseUrl;
}

export async function checkLatestRelease(
  currentVersion: string,
  fetchImpl: typeof fetch = fetch,
  platform: NodeJS.Platform = process.platform,
  arch: string = process.arch,
): Promise<UpdateCheckResult> {
  const fallbackUrl = 'https://github.com/philippebaque/SignPDF/releases/latest';
  try {
    const res = await fetchImpl(
      'https://api.github.com/repos/philippebaque/SignPDF/releases/latest',
      {
        headers: {
          'User-Agent': 'SignPDF-Desktop',
          Accept: 'application/vnd.github+json',
        },
      },
    );
    if (!res.ok) {
      return {
        updateAvailable: false,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: fallbackUrl,
        downloadUrl: fallbackUrl,
        error: `GitHub API (${res.status})`,
      };
    }

    const release = (await res.json()) as GithubLatestReleaseResponse;
    const latestVersion = normalizeVersion(release.tag_name || currentVersion);
    const releaseUrl = release.html_url || fallbackUrl;
    const downloadUrl = pickPlatformDownloadUrl(
      release.assets,
      releaseUrl,
      platform,
      arch,
    );

    return {
      updateAvailable: compareSemver(latestVersion, currentVersion) > 0,
      currentVersion: normalizeVersion(currentVersion),
      latestVersion,
      publishedAt: release.published_at,
      releaseUrl,
      downloadUrl,
    };
  } catch (err) {
    return {
      updateAvailable: false,
      currentVersion,
      latestVersion: currentVersion,
      releaseUrl: fallbackUrl,
      downloadUrl: fallbackUrl,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
