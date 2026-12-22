export const APP_VERSION = '6.1.0';

/**
 * GitHub repository slug in "owner/repo" format.
 */
export const GITHUB_REPO = 'pheonixsabit/survive-the-corporate-culture';

export function getLatestReleaseApiUrl(repo: string = GITHUB_REPO): string {
  const cleaned = repo.trim().replace(/^\/+|\/+$/g, '');
  return cleaned ? `https://api.github.com/repos/${cleaned}/releases/latest` : '';
}

export function getReleasesListApiUrl(repo: string = GITHUB_REPO): string {
  const cleaned = repo.trim().replace(/^\/+|\/+$/g, '');
  return cleaned
    ? `https://api.github.com/repos/${cleaned}/releases?per_page=100`
    : '';
}

export function getReleasesPageUrl(repo: string = GITHUB_REPO): string {
  const cleaned = repo.trim().replace(/^\/+|\/+$/g, '');
  return cleaned ? `https://github.com/${cleaned}/releases/latest` : '';
}
