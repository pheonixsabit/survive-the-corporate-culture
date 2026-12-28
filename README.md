# Survive the Corporate Culture (Bangladesh Edition)

A *Don't Get Fired!*-inspired 2D office survival game set in Dhaka's corporate culture — playable in **English**, **বাংলা (Bangla)**, and **Banglish**. Pass randomized interviews, climb 18 ranks from **Intern** to **Chairman**, survive 6 PM leaving-time twists, and collect 33 Fired/Resigned endings (including 3 hidden Easter eggs).

Built with **React 18**, **TypeScript**, **Vite**, **Web Audio**, and **Capacitor** for Android (`com.bdcorp.survive`).

## Play & Download

- **Play in Browser (GitHub Pages):** https://pheonixsabit.github.io/survive-the-corporate-culture/
- **Android APK (`v8.0.0`, `versionCode 12`):** Grab the latest signed `.apk` from [GitHub Releases](https://github.com/pheonixsabit/survive-the-corporate-culture/releases/latest).
- **Progress Preservation:** Installing a newer signed APK directly over an older version preserves your Wallet, Skill upgrades, Office Diary, Resistance Log, and company history.

## Update Policy (N-1)

On launch, the app checks GitHub Releases against the installed version:
- **Latest version:** Plays normally.
- **1 release behind (`N-1`):** Optional update prompt (**Download Update**, **Later**, or **Skip**).
- **2 or more releases behind (`N-2+`):** Mandatory update prompt before playing (any published version counts, major, minor, or patch).

## Privacy Notice

All game progress (Wallet, Skill upgrades, Office Diary, Resistance Log, and company history) is stored **locally on your device** — there are no accounts, ads, or analytics. On Android, the app makes an unauthenticated HTTPS `GET` request to `https://api.github.com` at most **once every 6 hours** (or when you tap **Check Again**) solely to check whether a newer release is available.

## License

**All Rights Reserved** — see [LICENSE](./LICENSE). No permission is granted to copy, modify, or redistribute this software or its assets.
