# 01 — Requirements

## Functional requirements

- **FR-1** Each app under `packages/apps/watches/` builds a `.prg` for `fr55` via its
  Makefile (`DEVICE=fr55 SDK=… DEVELOPER_KEY=…`).
- **FR-2** Apps render a watchface on a 240×240 MIP display using Monkey C
  (`App.mc`/`View.mc` + `resources/`).
- **FR-3** `monkey check packages/apps/watches/` (lint + format-check) must pass for `*.mc`
  and `*.jungle` changes.
- **FR-4** CI builds every app into a signed `.prg` and publishes them to
  the rolling `latest` GitHub release on `master`/`main`.
- **FR-5** Landing site deploys to GitHub Pages (`/companion.garmin.com`) with app docs.
- **FR-6** Design previews generated from `assets/design/svg` via
  `assets/svg-to-png.sh`; `sync-assets.sh` syncs branding.

## Non-functional requirements

- **NFR-1** `fr55` stays the primary target; check each app's
  `manifest.xml` before changing products/permissions/API level.
- **NFR-2** No secrets/developer keys committed; CI uses a throwaway
  openssl signing key (sideload-grade).
- **NFR-3** `packages/apps/watches/*/bin/`, `node_modules/`, `out/` not committed.
- **NFR-4** Do not claim a build succeeded without running the real SDK +
  developer key.
