# Garmin Companion

[![CI](https://github.com/hieudoanm/companion.garmin.com/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/hieudoanm/companion.garmin.com/actions/workflows/ci.yaml?branch=master) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Topics: `garmin`, `connect-iq`, `monkey-c`, `watchface`

![Garmin Companion — Connect IQ watchfaces for the Garmin Forerunner 55](assets/branding/png/og.png)

**Live demo:** <https://hieudoanm.github.io/companion.garmin.com/>

Connect IQ watchfaces for the **Garmin Forerunner 55** (`fr55`, 240×240 MIP), written in Monkey C.

**Keywords:** `Garmin`, `Forerunner 55`, `FR55`, `Connect IQ`, `Monkey C`, `Watchfaces`.

## Screenshots

![Watchface gallery](packages/landing/screenshots/02-gallery.png)

|                                                      |     |
| ---------------------------------------------------- | --- |
| ![Landing](packages/landing/screenshots/00-home.png) |     |

## What's in this repo

- **[`packages/apps/watches/`](packages/apps/watches/)** — 16 buildable Connect IQ watchface apps. Each app has its own `manifest.xml`, `monkey.jungle`, `resources/`, `App.mc`, and `View.mc` so it can be built/run independently — see [`packages/apps/watches/README.md`](packages/apps/watches/README.md) for the full list.
- **[`packages/landing/`](packages/landing/)** — static landing page and documentation site deployed to GitHub Pages.
- **[`assets/`](assets/)** — design previews (`assets/design/svg|png`, 16 watchface concepts) and branding (`assets/branding/`).
- **[`crates/`](crates/)** — Rust workspace with the `monkey-*` Monkey C toolchain (`monkey` CLI: lint/format/check/parse/lsp/mcp).
- **[`packages/extensions/`](packages/extensions/)** — editor integrations: VS Code, Zed, and JetBrains plugins for Monkey C/Jungle.
- **[`scripts/`](scripts/)** — `install.sh` installs the `monkey` CLI and editor extensions from the latest GitHub release.
- **[`.github/workflows/ci.yaml`](.github/workflows/ci.yaml)** — lints Monkey C sources, builds the toolchain + extensions, builds all watchface apps into `.prg` files, and publishes everything to a rolling `latest` GitHub release; also deploys the landing page to GitHub Pages on `master`.
- **[`ci/devices/`](ci/devices/)** — vendored Connect IQ `fr55` device files for CI builds.

## Repository layout

```text
.
├── .github/workflows/ci.yaml   # CI: toolchain + extensions + apps + Pages deploy
├── crates/                             # monkey-* Rust workspace (monkey CLI)
├── packages/
│   ├── apps/                           # 16 buildable Connect IQ watchface apps
│   ├── extensions/editors/             # VS Code / Zed / JetBrains extensions
│   └── landing/                        # GitHub Pages landing page + docs
├── scripts/                            # install.sh / install-local.sh
└── assets/                             # design previews, logos, OG images
```

## Build and preview an app

Each app is buildable from its own directory with the Connect IQ SDK.

```bash
cd packages/apps/watches/hands
make build                      # builds bin/hands.prg for fr55
make run                        # builds, starts simulator, launches with monkeydo
```

The app `Makefile`s use configurable variables:

```bash
make build DEVICE=fr55 \
  SDK="$HOME/Library/Application Support/Garmin/ConnectIQ/Sdks/<sdk>" \
  DEVELOPER_KEY="$HOME/.config/garmin/developer_key"
```

Direct SDK commands also work:

```bash
monkeyc -f packages/apps/watches/hands/monkey.jungle -d fr55 -o packages/apps/watches/hands/bin/hands.prg -y /path/to/developer_key -w
monkeydo packages/apps/watches/hands/bin/hands.prg fr55
```

## Watchface designs

`assets/design/svg/` holds 16 watchface design previews (240×240 circular MIP
style); `assets/design/png/` holds the rendered PNGs. The landing gallery at
`/gallery` showcases all of them, and `packages/landing/public/watchfaces/`
vendors the SVGs for the site.

## CI and pages

`.github/workflows/ci.yaml` runs for changes under `packages/apps/watches/**`, `assets/**`, `packages/landing/**`, `ci/**`, and on workflow dispatch. On pushes to `master`, it:

- builds every app in `packages/apps/watches/` into a signed `garmin-*.prg` with the Connect IQ SDK and publishes them to the rolling `latest` GitHub release (notes: [`RELEASE.md`](RELEASE.md)) — CI generates a throwaway signing key, so no secrets are needed
- builds the landing page and deploys it to GitHub Pages at <https://hieudoanm.github.io/companion.garmin.com/>

## Device notes

- Primary target: **Garmin Forerunner 55** (`fr55`), 240×240, API level target depends on each app manifest.
- Watchface drawing is generally resolution-independent (`dc.getWidth()` / `dc.getHeight()`), but manifests/products should be checked before targeting other devices.
- Install a built PRG by copying it to `GARMIN/APPS/` on the watch (USB mass storage) or use Garmin tools/simulator workflows.

## Contributing

Monkey C formatting/linting uses the `monkey` CLI built from [`crates/`](crates/)
in this repo (`cargo build --release -p monkey-cli`, then
`monkey check packages/apps/watches/` must pass before `.mc` edits are done;
`monkey format --write packages/apps/watches/` applies formatting). Prebuilt binaries
and editor extensions are on the [latest release](https://github.com/hieudoanm/companion.garmin.com/releases/tag/latest)
— `scripts/install.sh` installs them. App
builds require the Connect IQ SDK and a developer key — see
[`AGENTS.md`](AGENTS.md). Please read [`CONTRIBUTING.md`](CONTRIBUTING.md)
first.

## License

This project is licensed under the [MIT License](LICENSE).
