import { useEffect, useState } from 'react';
import {
  KEEPFRAME_INSTALLERS_V220,
  KEEPFRAME_PUBLISHED_AT,
  KEEPFRAME_RELEASES_API,
  KEEPFRAME_RELEASES_SNAPSHOT,
  KEEPFRAME_SHA256SUMS_URL,
  KEEPFRAME_TAG,
  KEEPFRAME_TOTAL_DL_SNAPSHOT,
  KEEPFRAME_VERSION,
  type InstallerAsset,
  type ReleaseEntry,
} from '@/data/keepframe';

export interface LiveReleaseState {
  version: string;
  tag: string;
  publishedAt: string;
  installers: InstallerAsset[];
  releases: ReleaseEntry[];
  totalDownloads: number;
  shaSumsUrl: string;
  source: 'snapshot' | 'live';
  isRefreshing: boolean;
}

interface GitHubAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  name: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubAsset[];
}

const CACHE_KEY = 'lduc_keepframe_releases_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function matchInstallerMeta(
  fileName: string,
  baseList: InstallerAsset[]
): Partial<InstallerAsset> | undefined {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('-setup.exe')) return baseList.find((a) => a.id === 'windows-exe');
  if (lower.endsWith('.msi')) return baseList.find((a) => a.id === 'windows-msi');
  if (lower.includes('aarch64') && lower.endsWith('.dmg')) return baseList.find((a) => a.id === 'macos-arm64');
  if (lower.includes('x64') && lower.endsWith('.dmg')) return baseList.find((a) => a.id === 'macos-x64');
  if (lower.endsWith('.deb')) return baseList.find((a) => a.id === 'linux-deb');
  if (lower.endsWith('.appimage')) return baseList.find((a) => a.id === 'linux-appimage');
  return undefined;
}

function buildLiveState(ghReleases: GitHubRelease[]): LiveReleaseState | null {
  const valid = ghReleases.filter((r) => !r.draft && !r.prerelease);
  if (valid.length === 0) return null;

  const latest = valid[0];
  let totalDownloads = 0;
  for (const rel of valid) {
    for (const asset of rel.assets) {
      totalDownloads += asset.download_count || 0;
    }
  }

  const shaAsset = latest.assets.find((a) => a.name.toUpperCase() === 'SHA256SUMS.TXT');
  const isSameAsSnapshot = latest.tag_name === KEEPFRAME_TAG;

  const installers: InstallerAsset[] = KEEPFRAME_INSTALLERS_V220.map((snap) => {
    const matched = latest.assets.find((a) => {
      const meta = matchInstallerMeta(a.name, KEEPFRAME_INSTALLERS_V220);
      return meta?.id === snap.id;
    });
    if (!matched) return snap;
    return {
      ...snap,
      fileName: matched.name,
      sizeBytes: matched.size || snap.sizeBytes,
      url: matched.browser_download_url,
      downloadCount: matched.download_count,
      sha256: isSameAsSnapshot ? snap.sha256 : '',
    };
  });

  const releases: ReleaseEntry[] = KEEPFRAME_RELEASES_SNAPSHOT.map((snap) => {
    const remote = valid.find((r) => r.tag_name === snap.tag);
    if (!remote) return snap;
    return {
      ...snap,
      publishedAt: remote.published_at || snap.publishedAt,
      assets: remote.assets
        .filter((a) => a.name.toUpperCase() !== 'SHA256SUMS.TXT')
        .map((a) => ({
          name: a.name,
          size: a.size,
          url: a.browser_download_url,
          downloadCount: a.download_count,
        })),
      shaSumsUrl:
        remote.assets.find((a) => a.name.toUpperCase() === 'SHA256SUMS.TXT')?.browser_download_url ||
        snap.shaSumsUrl,
    };
  });

  // Prepend newer releases if any exist beyond snapshot
  const snapTags = new Set(KEEPFRAME_RELEASES_SNAPSHOT.map((r) => r.tag));
  for (const remote of valid) {
    if (!snapTags.has(remote.tag_name)) {
      releases.unshift({
        tag: remote.tag_name,
        version: remote.tag_name.replace(/^v/, ''),
        publishedAt: remote.published_at,
        title: { vi: remote.name || remote.tag_name, en: remote.name || remote.tag_name },
        summary: {
          vi: 'Phiên bản mới nhất được đồng bộ tự động từ GitHub Releases.',
          en: 'Latest release synced automatically from GitHub Releases.',
        },
        tags: ['feature'],
        highlights: {
          vi: ['Xem chi tiết release notes đầy đủ trên GitHub Releases.'],
          en: ['See full release notes on GitHub Releases.'],
        },
        assets: remote.assets
          .filter((a) => a.name.toUpperCase() !== 'SHA256SUMS.TXT')
          .map((a) => ({
            name: a.name,
            size: a.size,
            url: a.browser_download_url,
            downloadCount: a.download_count,
          })),
        shaSumsUrl: remote.assets.find((a) => a.name.toUpperCase() === 'SHA256SUMS.TXT')
          ?.browser_download_url,
      });
    }
  }

  return {
    version: latest.tag_name.replace(/^v/, ''),
    tag: latest.tag_name,
    publishedAt: latest.published_at || KEEPFRAME_PUBLISHED_AT,
    installers,
    releases,
    totalDownloads: totalDownloads || KEEPFRAME_TOTAL_DL_SNAPSHOT,
    shaSumsUrl: shaAsset?.browser_download_url || KEEPFRAME_SHA256SUMS_URL,
    source: 'live',
    isRefreshing: false,
  };
}

export const INITIAL_RELEASE_STATE: LiveReleaseState = {
  version: KEEPFRAME_VERSION,
  tag: KEEPFRAME_TAG,
  publishedAt: KEEPFRAME_PUBLISHED_AT,
  installers: KEEPFRAME_INSTALLERS_V220,
  releases: KEEPFRAME_RELEASES_SNAPSHOT,
  totalDownloads: KEEPFRAME_TOTAL_DL_SNAPSHOT,
  shaSumsUrl: KEEPFRAME_SHA256SUMS_URL,
  source: 'snapshot',
  isRefreshing: false,
};

export function useKeepframeRelease(): LiveReleaseState {
  const [state, setState] = useState<LiveReleaseState>(INITIAL_RELEASE_STATE);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as { ts: number; data: LiveReleaseState };
          if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data?.version) {
            if (active) setState({ ...parsed.data, isRefreshing: false });
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      if (active) setState((prev) => ({ ...prev, isRefreshing: true }));

      try {
        const res = await fetch(KEEPFRAME_RELEASES_API, {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as GitHubRelease[];
        const next = buildLiveState(json);
        if (!next) return;

        if (active) setState(next);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: next }));
        } catch {
          // Ignore quota errors
        }
      } catch {
        if (active) setState((prev) => ({ ...prev, isRefreshing: false }));
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return state;
}

