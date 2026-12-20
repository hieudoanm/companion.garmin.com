# 04 — Architecture

- **`packages/apps/watches/`** — 16 independent Connect IQ apps; each is self-contained
  (`manifest.xml`, `monkey.jungle`, `resources/`, `source/`, `Makefile`)
  and maps to a design in `assets/design/svg/`. Apps do not share code.
- **`packages/landing`** — Next.js static-export site + docs → GitHub
  Pages at `/companion.garmin.com` (`basePath`/`assetPrefix` required in production).
- **`assets/`** — canonical design SVGs; `svg-to-png.sh` renders PNGs;
  `sync-assets.sh` syncs branding into the landing `public/`.
- **`.github/workflows/ci.yaml`** — `monkey check` lint (CLI built from
  `crates/` in CI), toolchain + extension jobs, PRG build matrix with throwaway
  signing key, rolling `latest` release, Pages deploy.
- **`ci/devices/fr55.zip`** — vendored device files (Garmin devices API
  needs login; only `fr55` is vendored).

---

## Layout

```
companion.garmin.com/
├── packages/apps/watches/<name>/           # self-contained Connect IQ app
│   ├── manifest.xml       # product/permissions/API level
│   ├── monkey.jungle      # project file list
│   ├── resources/         # drawables/images
│   ├── source/App.mc      # entry point
│   ├── source/View.mc     # 240x240 rendering
│   ├── Makefile           # build/run DEVICE=fr55 SDK=… KEY=…
│   └── AGENTS.md          # per-app notes
├── packages/landing/      # Next.js static site + docs → Pages
├── assets/
│   ├── design/svg|png/    # 16 canonical design previews
│   ├── branding/          # logos/og (svg → png scripts)
│   └── svg-to-png.sh, sync-assets.sh
├── ci/devices/fr55.zip    # vendored Connect IQ device files
└── .github/workflows/ci.yaml
```

## Build pipeline

```
assets/design/svg/<name>.svg ──design──► packages/apps/watches/<name>/source/*.mc
        │                                     │ make build
        ▼                                     ▼
   png previews (svg-to-png)              bin/<name>.prg
                                               │ CI matrix
                                               ▼
                              rolling `latest` GitHub release
```

## Key decisions

- **App-per-design:** each watchface is fully independent — no shared
  Monkey C code, no workspace coupling; simplest possible build unit.
- **fr55-only target:** every Makefile defaults `DEVICE=fr55`; device
  files vendored for CI to avoid Garmin-login dependency.
- **Ephemeral CI signing:** throwaway openssl key per run — sideloading
  doesn't need a stable signature.
- **Static landing:** same shared-molecule Next.js pattern as other
  `hieudoanm/*` repos; `basePath: /companion.garmin.com` in production.
