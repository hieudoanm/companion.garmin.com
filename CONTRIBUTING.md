# Contributing

Thanks for contributing to the Forerunner 55 Connect IQ watchface repo.

## Scope

This repo contains:

- `packages/apps/watches/*` — buildable Connect IQ watchface apps (Monkey C).
- `crates/*` — Rust workspace with the `monkey-*` toolchain (`monkey` CLI).
- `packages/extensions/editors/*` — VS Code, Zed, and JetBrains editor
  extensions for Monkey C/Jungle.
- `packages/landing` — static landing page + docs deployed to GitHub Pages.
- `assets/*` — design previews, logos, and OG assets.

## Prerequisites

- [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/) for the landing page and editor extensions.
- [Rust](https://rustup.rs/) for the `monkey` CLI toolchain (`crates/`).
- [Garmin Connect IQ SDK](https://developer.garmin.com/connect-iq/sdk/) and a developer key for building/running watchface apps.
- `monkeyc`/`monkeydo`/simulator access as needed for Connect IQ workflows.

## Setup

```bash
git clone https://github.com/hieudoanm/companion.garmin.com.git
cd companion.garmin.com
```

Landing page dependencies:

```bash
cd packages/landing
pnpm install
```

## Watchface apps (`packages/apps/watches/*`)

Each app is self-contained (`manifest.xml`, `monkey.jungle`, `resources/`, `source/*App.mc`, `source/*View.mc`).

Build/run from an app directory:

```bash
cd packages/apps/watches/hands
make build
make run
```

Override SDK/device/key as needed:

```bash
make build DEVICE=fr55 SDK="/path/to/ConnectIQ/Sdks/<sdk>" DEVELOPER_KEY="/path/to/developer_key"
```

Keep changes focused, preserve the Forerunner 55 (`fr55`) target unless intentionally expanding device support, and check manifests when adding products/permissions.

Monkey C formatting/linting uses the `monkey` CLI built from `crates/` in this
repo (`cargo build --release -p monkey-cli`; prebuilt binaries are on the
latest release, `scripts/install.sh` installs them):
`monkey check packages/apps/watches/` and `monkey format --write packages/apps/watches/`.

## Landing page (`packages/landing`)

Next.js 16 static export (Tailwind v4 + DaisyUI). See `packages/landing/AGENTS.md` for conventions.

```bash
cd packages/landing
pnpm run typecheck
pnpm run lint
pnpm run build
```

## CI

`.github/workflows/ci.yaml` lints Monkey C sources with `monkey check` (CLI built from `crates/`), runs the toolchain quality jobs (fmt/clippy/tests/coverage), builds the CLI binaries and editor extensions, builds the landing page, builds all watchface PRGs on pushes to `master`/`main`, and publishes everything to the rolling `latest` release; it also deploys the landing page to GitHub Pages.

## Pull requests

- Make small, focused changes.
- Update docs/assets when behavior or structure changes.
- Run relevant checks locally (landing `pnpm run typecheck && pnpm run lint && pnpm run build` for `packages/landing` changes).
- Do not commit secrets, developer keys, or local SDK credentials.

## License

By contributing, you agree that your contributions will be licensed under the repository license in [`LICENSE`](LICENSE).
