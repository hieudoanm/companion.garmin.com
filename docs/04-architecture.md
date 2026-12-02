# 04 — Architecture

See [`architecture.md`](architecture.md) for details.

- **`packages/apps/`** — 16 independent Connect IQ apps; each is self-contained
  (`manifest.xml`, `monkey.jungle`, `resources/`, `source/`, `Makefile`)
  and maps to a design in `assets/design/svg/`. Apps do not share code.
- **`packages/landing`** — Next.js static-export site + docs → GitHub
  Pages at `/fr55` (`basePath`/`assetPrefix` required in production).
- **`assets/`** — canonical design SVGs; `svg-to-png.sh` renders PNGs;
  `sync-assets.sh` syncs branding into the landing `public/`.
- **`.github/workflows/ci.yaml`** — `monkey check` lint (monkey CLI binary
  from `hieudoanm/monkey` releases), PRG build matrix with throwaway
  signing key, rolling `latest` release, Pages deploy.
- **`ci/devices/fr55.zip`** — vendored device files (Garmin devices API
  needs login; only `fr55` is vendored).
