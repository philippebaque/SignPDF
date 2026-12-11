import { describe, expect, it, vi } from 'vitest';
import {
  fetchGithubSignatureBytes,
  listGithubSignatures,
  parseRepoSlug,
  testGithubConnection,
  uploadGithubSignature,
} from '../electron/githubService';

describe('githubService', () => {
  it('parses owner/repo slugs and GitHub URLs', () => {
    expect(parseRepoSlug('philippebaque/signatures')).toEqual({
      owner: 'philippebaque',
      repo: 'signatures',
    });
    expect(parseRepoSlug('https://github.com/philippebaque/signatures.git')).toEqual({
      owner: 'philippebaque',
      repo: 'signatures',
    });
    expect(() => parseRepoSlug('invalid')).toThrow();
  });

  it('lists only image files recursively from a private repository', async () => {
    const fetchMock = vi.fn(async (input: string | URL | Request) => {
      const url = String(input);
      if (url.endsWith('/contents?ref=main')) {
        return new Response(
          JSON.stringify([
            { type: 'file', name: 'README.md', path: 'README.md', sha: '1', size: 10 },
            { type: 'file', name: 'sig-pro.png', path: 'sig-pro.png', sha: '2', size: 1200 },
            { type: 'dir', name: 'perso', path: 'perso', sha: '3', size: 0 },
          ]),
          { status: 200 },
        );
      }
      if (url.includes('/contents/perso?ref=main')) {
        return new Response(
          JSON.stringify([
            { type: 'file', name: 'paraphe.jpg', path: 'perso/paraphe.jpg', sha: '4', size: 800 },
          ]),
          { status: 200 },
        );
      }
      return new Response('Not found', { status: 404 });
    });

    const items = await listGithubSignatures(
      { repo: 'philippebaque/signatures', branch: 'main', token: 'ghp_test' },
      fetchMock as unknown as typeof fetch,
    );

    expect(items).toHaveLength(2);
    expect(items.map((i) => i.path)).toEqual(['perso/paraphe.jpg', 'sig-pro.png']);
  });

  it('fetches raw bytes for a signature file with Authorization header', async () => {
    const payload = new Uint8Array([1, 2, 3, 4]);
    const fetchMock = vi.fn(async (_url, init?: RequestInit) => {
      const headers = init?.headers as Record<string, string>;
      expect(headers.Authorization).toBe('Bearer secret_tok');
      expect(headers.Accept).toBe('application/vnd.github.raw+json');
      return new Response(payload, { status: 200 });
    });

    const res = await fetchGithubSignatureBytes(
      { repo: 'philippebaque/signatures', token: 'secret_tok' },
      'perso/paraphe.png',
      fetchMock as unknown as typeof fetch,
    );

    expect(res.name).toBe('paraphe.png');
    expect(res.mimeType).toBe('image/png');
    expect(Array.from(res.bytes)).toEqual([1, 2, 3, 4]);
  });

  it('tests connection and reports file count', async () => {
    const fetchMock = vi.fn(async (input: string | URL | Request) => {
      const url = String(input);
      if (url.endsWith('/repos/philippebaque/signatures')) {
        return new Response(
          JSON.stringify({
            full_name: 'philippebaque/signatures',
            private: true,
            default_branch: 'main',
          }),
          { status: 200 },
        );
      }
      return new Response(
        JSON.stringify([
          { type: 'file', name: 'main.png', path: 'main.png', sha: '1', size: 500 },
        ]),
        { status: 200 },
      );
    });

    const status = await testGithubConnection(
      { repo: 'philippebaque/signatures', token: 'ghp_test' },
      fetchMock as unknown as typeof fetch,
    );

    expect(status.ok).toBe(true);
    expect(status.isPrivate).toBe(true);
    expect(status.fileCount).toBe(1);
  });

  it('uploads cutout PNG signature to GitHub repo', async () => {
    const fetchMock = vi.fn(async (_input: string | URL | Request, init?: RequestInit) => {
      if (!init?.method || init.method === 'GET') {
        return new Response('Not Found', { status: 404 });
      }
      return new Response(
        JSON.stringify({ content: { path: 'signatures/my-sig.png', sha: 'abc123' } }),
        { status: 201 },
      );
    });

    const uploaded = await uploadGithubSignature(
      { repo: 'philippebaque/signatures', folder: 'signatures', token: 'ghp_test' },
      'my-sig',
      new Uint8Array([137, 80, 78, 71]),
      fetchMock as unknown as typeof fetch,
    );

    expect(uploaded.path).toBe('signatures/my-sig.png');
    expect(uploaded.sha).toBe('abc123');
  });
});
