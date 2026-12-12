import { describe, expect, it, vi } from 'vitest';
import {
  checkLatestRelease,
  compareSemver,
  pickPlatformDownloadUrl,
} from '../electron/updateService';

describe('updateService', () => {
  it('compares semantic versions accurately', () => {
    expect(compareSemver('1.0.2', '1.0.1')).toBe(1);
    expect(compareSemver('v1.1.0', '1.0.9')).toBe(1);
    expect(compareSemver('1.0.1', '1.0.1')).toBe(0);
    expect(compareSemver('1.0.0', '1.0.1')).toBe(-1);
  });

  it('picks matching platform download asset URL', () => {
    const assets = [
      {
        name: 'SignPDF-1.0.2-mac-arm64.dmg',
        browser_download_url: 'https://example.com/arm64.dmg',
      },
      {
        name: 'SignPDF-1.0.2-mac-x64.dmg',
        browser_download_url: 'https://example.com/x64.dmg',
      },
      {
        name: 'SignPDF-1.0.2-win-x64.exe',
        browser_download_url: 'https://example.com/win.exe',
      },
      {
        name: 'SignPDF-1.0.2-linux-x86_64.AppImage',
        browser_download_url: 'https://example.com/linux.AppImage',
      },
    ];
    const fallback = 'https://github.com/philippebaque/SignPDF/releases/tag/v1.0.2';

    expect(pickPlatformDownloadUrl(assets, fallback, 'darwin', 'arm64')).toBe(
      'https://example.com/arm64.dmg',
    );
    expect(pickPlatformDownloadUrl(assets, fallback, 'darwin', 'x64')).toBe(
      'https://example.com/x64.dmg',
    );
    expect(pickPlatformDownloadUrl(assets, fallback, 'win32', 'x64')).toBe(
      'https://example.com/win.exe',
    );
    expect(pickPlatformDownloadUrl(assets, fallback, 'linux', 'x64')).toBe(
      'https://example.com/linux.AppImage',
    );
  });

  it('detects newer GitHub release via API', async () => {
    const fetchMock = vi.fn(async () =>
      new Response(
        JSON.stringify({
          tag_name: 'v1.0.2',
          html_url: 'https://github.com/philippebaque/SignPDF/releases/tag/v1.0.2',
          published_at: '2026-12-12T03:00:00Z',
          assets: [
            {
              name: 'SignPDF-1.0.2-mac-arm64.dmg',
              browser_download_url:
                'https://github.com/philippebaque/SignPDF/releases/download/v1.0.2/SignPDF-1.0.2-mac-arm64.dmg',
            },
          ],
        }),
        { status: 200 },
      ),
    );

    const res = await checkLatestRelease(
      '1.0.1',
      fetchMock as unknown as typeof fetch,
      'darwin',
      'arm64',
    );

    expect(res.updateAvailable).toBe(true);
    expect(res.latestVersion).toBe('1.0.2');
    expect(res.downloadUrl).toContain('SignPDF-1.0.2-mac-arm64.dmg');
  });

  it('handles offline/error responses gracefully without throwing', async () => {
    const fetchMock = vi.fn(async () => {
      throw new Error('Network offline');
    });

    const res = await checkLatestRelease(
      '1.0.1',
      fetchMock as unknown as typeof fetch,
    );

    expect(res.updateAvailable).toBe(false);
    expect(res.error).toContain('Network offline');
  });
});
