# AGENTS.md — fr55

Connect IQ watchfaces for the **Garmin Forerunner 55** (`fr55`, 240×240 MIP).
Monkey C editor tooling (VS Code/Zed extensions, `monkey` CLI) lives in the
companion repo `hieudoanm/monkey` — do not re-add it here.

## Structure

- `packages/apps/` — 16 buildable Connect IQ watchface apps. Each app is self-contained:
  `manifest.xml`, `monkey.jungle`, `resources/`, `source/App.mc`,
  `source/View.mc`, and a `Makefile` — one app per design in
  `assets/design/svg/` (each has its own `AGENTS.md`).
- `packages/landing/` — Next.js static-export landing page + docs → GitHub
  Pages (own `AGENTS.md`).
- `assets/` — design previews (`design/svg|png`), branding,
  `svg-to-png.sh`, `sync-assets.sh`.
- `.github/workflows/ci.yaml` — apps PRG build (throwaway openssl signing key
  generated in CI), rolling `latest` GitHub release with `.prg` files, and
  landing build + GitHub Pages deploy on `master`/`main`.
- `ci/devices/fr55.zip` — vendored Connect IQ `fr55` device files used by CI
  (the devices API requires Garmin login; only `fr55` is needed since all
  Makefiles build `DEVICE=fr55`).

## Commands

```bash
monkey check packages/apps/            # lint + format-check (*.mc / *.jungle)
monkey format --write packages/apps/   # apply formatting

cd packages/landing
pnpm install && pnpm run dev  # landing dev server
pnpm run build                # static export → out/

cd packages/apps/<name>
make build DEVICE=fr55 SDK="$HOME/Library/Application Support/Garmin/ConnectIQ/Sdks/<sdk>" DEVELOPER_KEY="$HOME/.config/garmin/developer_key"
```

## Conventions

- Keep changes focused and match existing project structure; prefer editing
  existing files — do not create new watchface apps unless requested.
- Preserve `fr55` as the primary target unless intentionally changing device
  support. Check each app `manifest.xml` before changing products,
  permissions, languages, or API level.
- Do not commit secrets, developer keys, SDK credentials, or local machine
  paths as required defaults beyond existing local-dev conventions.
- `packages/apps/*/bin/`, `node_modules/`, `packages/landing/out/`, and generated
  artifacts should not be committed unless explicitly intended.
- `monkey check packages/apps/` must pass before considering `.mc` edits complete.
- Do not claim an app build/run succeeded unless you actually ran it in an
  environment with the required SDK/key.
- `output: "export"` must stay in the landing `next.config.ts`; `basePath`/
  `assetPrefix` are `/companion.garmin.com` in production.
- CI is triggered by changes under `packages/apps/**`, `assets/**`,
  `packages/landing/**`, `ci/**`, and workflow dispatch. Every run lints
  `packages/apps/` with `monkey check` (CI downloads the prebuilt
  `cli-monkey-x86_64-unknown-linux-gnu` binary from the `hieudoanm/monkey`
  `latest` release). On `master`/`main` pushes, CI builds all `packages/apps/*` into
  signed `.prg` files and publishes them to the rolling `latest` release.
- The CI signing key is ephemeral — fine for sideloaded PRGs. If the apps are
  ever submitted to the Garmin store, sign with the real developer key.
- Be careful changing `.github/workflows/ci.yaml`: pnpm must be available
  before `actions/setup-node` when using `cache: pnpm`.
- Update `README.md`, `packages/apps/README.md`, or landing docs when
  behavior/commands/structure change. Design previews live in
  `assets/design/svg|png`; `assets/svg-to-png.sh` regenerates PNGs and
  `assets/sync-assets.sh` syncs branding into `packages/landing/public/`.
- `packages/landing/public/watchfaces/` vendors `assets/design/svg/*.svg` —
  re-copy when designs change.

## Validation

- `monkey check packages/apps/` clean for Monkey C changes.
- `pnpm run build` produces `packages/landing/out/` for landing changes.
- App builds verified with the real SDK + developer key.
