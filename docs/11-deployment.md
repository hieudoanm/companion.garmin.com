# 11 — Deployment

- **Apps:** CI builds `packages/apps/watches/*` into signed `.prg`s (throwaway openssl key
  generated per run — sideload-grade, not store-grade) and publishes them
  to the rolling `latest` GitHub release.
- **Landing:** `packages/landing` static export → GitHub Pages at
  `https://hieudoanm.github.io/companion.garmin.com/` (`basePath: /companion.garmin.com`).
- **Device files:** `ci/devices/fr55.zip` vendored because the Connect IQ
  devices API requires Garmin login.
