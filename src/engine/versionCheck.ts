import { Capacitor } from '@capacitor/core';
import {
  APP_VERSION,
  GITHUB_REPO,
  getReleasesListApiUrl,
  getReleasesPageUrl,
} from '../config/appVersion';

const SKIPPED_VERSION_KEY = 'survive_corp_bd_skipped_version_v1';
const LAST_KNOWN_RELEASE_KEY = 'survive_corp_bd_latest_release_v1';
const REQUEST_TIMEOUT_MS = 6000;

export type UpdatePolicy = 'up_to_date' | 'optional' | 'required';

export interface ParsedVersion {
  major: number;
  minor: number;
  patch: number;
  raw: string;
}

export interface ReleaseInfo {
  version: string;
  tagName: string;
  title: string;
  notes: string;
  releaseUrl: string;
  downloadUrl: string;
  publishedAt?: string;
}

export interface VersionCheckResult {
  status: 'unconfigured' | 'checked' | 'offline';
  policy: UpdatePolicy;
  currentVersion: string;
  release: ReleaseInfo | null;
}

interface CachedReleaseState {
  latest: ReleaseInfo;
  previous: ReleaseInfo | null;
}

interface GitHubReleaseAsset {
  name?: unknown;
  browser_download_url?: unknown;
}

interface GitHubReleaseResponse {
  tag_name?: unknown;
  name?: unknown;
  body?: unknown;
  html_url?: unknown;
  published_at?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  assets?: unknown;
}

export function parseVersion(input: string): ParsedVersion | null {
  const cleaned = input.trim().replace(/^v/i, '');
  const match = /^(\d+)(?:\.(\d+))?(?:\.(\d+))?/.exec(cleaned);
  if (!match) return null;
  const major = Number(match[1]);
  const minor = match[2] !== undefined ? Number(match[2]) : 0;
  const patch = match[3] !== undefined ? Number(match[3]) : 0;
  if (
    !Number.isInteger(major) ||
    !Number.isInteger(minor) ||
    !Number.isInteger(patch)
  ) {
    return null;
  }
  return { major, minor, patch, raw: `${major}.${minor}.${patch}` };
}

export function compareVersions(a: ParsedVersion, b: ParsedVersion): number {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  return a.patch - b.patch;
}

/**
 * Any-version N-1 Update Policy (major, minor, or patch all count equally):
 * - current >= latest: 'up_to_date'
 * - current < previous (i.e. 2+ published releases behind latest): 'required' (blocks play)
 * - otherwise (exactly 1 published release behind, i.e. N-1): 'optional'
 */
export function evaluateUpdatePolicyFromHistory(
  currentVersion: string,
  latestVersion: string,
  previousVersion?: string | null
): UpdatePolicy {
  const current = parseVersion(currentVersion);
  const latest = parseVersion(latestVersion);
  if (!current || !latest) return 'up_to_date';
  if (compareVersions(current, latest) >= 0) return 'up_to_date';

  if (previousVersion) {
    const previous = parseVersion(previousVersion);
    if (previous && compareVersions(current, previous) < 0) {
      return 'required';
    }
  }
  return 'optional';
}

function isSafeGitHubUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname === 'github.com';
  } catch {
    return false;
  }
}

function sanitizeNotes(body: unknown): string {
  if (typeof body !== 'string') return '';
  const trimmed = body.replace(/\r\n/g, '\n').trim();
  if (!trimmed) return '';
  return trimmed.length > 360 ? `${trimmed.slice(0, 357)}...` : trimmed;
}

export function getSkippedVersion(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(SKIPPED_VERSION_KEY);
  } catch {
    return null;
  }
}

export function setSkippedVersion(version: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SKIPPED_VERSION_KEY, version);
  } catch {
    // Ignore storage errors
  }
}

function isValidReleaseInfo(value: unknown): value is ReleaseInfo {
  if (!value || typeof value !== 'object') return false;
  const r = value as Partial<ReleaseInfo>;
  return (
    typeof r.version === 'string' &&
    parseVersion(r.version) !== null &&
    typeof r.releaseUrl === 'string' &&
    isSafeGitHubUrl(r.releaseUrl)
  );
}

function normalizeCachedRelease(raw: ReleaseInfo): ReleaseInfo {
  return {
    version: raw.version,
    tagName: typeof raw.tagName === 'string' ? raw.tagName : `v${raw.version}`,
    title: typeof raw.title === 'string' ? raw.title : `v${raw.version}`,
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    releaseUrl: raw.releaseUrl,
    downloadUrl:
      typeof raw.downloadUrl === 'string' && isSafeGitHubUrl(raw.downloadUrl)
        ? raw.downloadUrl
        : raw.releaseUrl,
    publishedAt: typeof raw.publishedAt === 'string' ? raw.publishedAt : undefined,
  };
}

function loadCachedReleaseState(): CachedReleaseState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_KNOWN_RELEASE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedReleaseState & ReleaseInfo>;
    if (isValidReleaseInfo(parsed.latest)) {
      return {
        latest: normalizeCachedRelease(parsed.latest),
        previous: isValidReleaseInfo(parsed.previous)
          ? normalizeCachedRelease(parsed.previous)
          : null,
      };
    }
    if (isValidReleaseInfo(parsed)) {
      return { latest: normalizeCachedRelease(parsed), previous: null };
    }
    return null;
  } catch {
    return null;
  }
}

function saveCachedReleaseState(state: CachedReleaseState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_KNOWN_RELEASE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function extractReleaseInfo(
  payload: GitHubReleaseResponse,
  repo: string
): ReleaseInfo | null {
  if (payload.draft === true || payload.prerelease === true) return null;

  const tagName = typeof payload.tag_name === 'string' ? payload.tag_name.trim() : '';
  const parsed = parseVersion(tagName);
  if (!parsed) return null;

  const fallbackPage = getReleasesPageUrl(repo);
  const rawHtmlUrl =
    typeof payload.html_url === 'string' ? payload.html_url.trim() : fallbackPage;
  const releaseUrl = isSafeGitHubUrl(rawHtmlUrl) ? rawHtmlUrl : fallbackPage;
  if (!releaseUrl) return null;

  let downloadUrl = releaseUrl;
  if (Array.isArray(payload.assets)) {
    const apkAsset = (payload.assets as GitHubReleaseAsset[]).find(
      (a) =>
        typeof a?.name === 'string' &&
        a.name.toLowerCase().endsWith('.apk') &&
        typeof a?.browser_download_url === 'string' &&
        isSafeGitHubUrl(a.browser_download_url)
    );
    if (apkAsset && typeof apkAsset.browser_download_url === 'string') {
      downloadUrl = apkAsset.browser_download_url;
    }
  }

  return {
    version: parsed.raw,
    tagName,
    title:
      typeof payload.name === 'string' && payload.name.trim()
        ? payload.name.trim()
        : tagName,
    notes: sanitizeNotes(payload.body),
    releaseUrl,
    downloadUrl,
    publishedAt:
      typeof payload.published_at === 'string' ? payload.published_at : undefined,
  };
}

export async function checkForAppUpdate(
  repo: string = GITHUB_REPO,
  currentVersion: string = APP_VERSION
): Promise<VersionCheckResult> {
  // Web builds (GitHub Pages) always serve the latest version directly;
  // only enforce APK update prompts inside the native Android app.
  if (!Capacitor.isNativePlatform()) {
    return {
      status: 'unconfigured',
      policy: 'up_to_date',
      currentVersion,
      release: null,
    };
  }

  const apiUrl = getReleasesListApiUrl(repo);
  if (!apiUrl) {
    return {
      status: 'unconfigured',
      policy: 'up_to_date',
      currentVersion,
      release: null,
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = (await response.json()) as unknown;
    const rawList = Array.isArray(data) ? (data as GitHubReleaseResponse[]) : [];

    // Extract unique published releases sorted newest-first by semver
    const seen = new Set<string>();
    const releases: ReleaseInfo[] = [];
    for (const item of rawList) {
      const info = extractReleaseInfo(item, repo);
      if (info && !seen.has(info.version)) {
        seen.add(info.version);
        releases.push(info);
      }
    }

    releases.sort((a, b) => {
      const pa = parseVersion(a.version);
      const pb = parseVersion(b.version);
      if (!pa || !pb) return 0;
      return compareVersions(pb, pa);
    });

    if (releases.length === 0) {
      return {
        status: 'checked',
        policy: 'up_to_date',
        currentVersion,
        release: null,
      };
    }

    const latest = releases[0];
    const previous = releases[1] ?? null;
    saveCachedReleaseState({ latest, previous });

    const policy = evaluateUpdatePolicyFromHistory(
      currentVersion,
      latest.version,
      previous?.version ?? null
    );
    return {
      status: 'checked',
      policy,
      currentVersion,
      release: latest,
    };
  } catch {
    // Offline or API error: fail open for optional/unseen releases,
    // but enforce a previously cached mandatory (N-2+) update.
    const cached = loadCachedReleaseState();
    if (cached) {
      const cachedPolicy = evaluateUpdatePolicyFromHistory(
        currentVersion,
        cached.latest.version,
        cached.previous?.version ?? null
      );
      if (cachedPolicy === 'required') {
        return {
          status: 'offline',
          policy: 'required',
          currentVersion,
          release: cached.latest,
        };
      }
    }
    return {
      status: 'offline',
      policy: 'up_to_date',
      currentVersion,
      release: null,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
