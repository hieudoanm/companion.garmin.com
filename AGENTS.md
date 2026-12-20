# AGENTS.md — companion.garmin.com

Connect IQ watchfaces for the **Garmin Forerunner 55** (`fr55`, 240×240 MIP),
plus the **Monkey C toolchain** (`monkey` CLI, VS Code/Zed/JetBrains editor
extensions) that lint, formats, and previews Monkey C/Jungle sources.

## Structure

- `packages/apps/watches/` — 16 buildable Connect IQ watchface apps. Each app is self-contained:
  `manifest.xml`, `monkey.jungle`, `resources/`, `source/App.mc`,
  `source/View.mc`, and a `Makefile` — one app per design in
  `assets/design/svg/` (each has its own `AGENTS.md`).
- `crates/` — Rust workspace with the `monkey-*` toolchain (the canonical
  formatter/linter that editor extensions must stay aligned with):
  - `monkey-cli` — `monkey` binary: `format`, `lint`, `check`, `tokens`,
    `parse`, `doctor`, `sdk`, `device`, `project`, `build`, `run`, `mcp`, `lsp`.
  - `monkey-core`/`monkey-syntax`/`monkey-parser`/`monkey-formatter`/
    `monkey-linter`/`monkey-project`/`monkey-sdk`/`monkey-mcp`/`monkey-lsp` —
    shared libraries. See each crate's `AGENTS.md`/`README.md`.
- `packages/extensions/editors/` — editor integrations:
  - `vscode/` — VS Code extension (TypeScript, own `AGENTS.md`).
  - `zed/` — Zed extension (declarative: Tree-sitter, themes, formatter CLI,
    runtime-preview tasks; own `AGENTS.md`). The Jungle grammar is vendored
    under `grammars/tree-sitter-jungle/` and referenced by `extension.toml`
    with `rev = "master"` — pin to a commit for releases.
  - `jetbrains/` — IntelliJ Platform plugin (Kotlin; own `AGENTS.md`).
- `packages/landing/` — Next.js static-export landing page + docs → GitHub
  Pages (own `AGENTS.md`).
- `scripts/` — `install.sh` (install CLI + editor extensions from the latest
  GitHub release) and `install-local.sh` (build + install the VS Code
  extension from this checkout).
- `assets/` — design previews (`design/svg|png`), branding,
  `svg-to-png.sh`, `sync-assets.sh`.
- `.github/workflows/ci.yaml` — `monkey check` lint (CLI built from `crates/`
  in CI), toolchain jobs (Rust fmt/clippy/tests/coverage, CLI release binaries,
  VS Code/Zed/JetBrains extension builds), apps PRG build (throwaway openssl
  signing key), rolling `latest` GitHub release with `.prg` files +
  `cli-monkey-*` binaries + extension artifacts, and landing build + GitHub
  Pages deploy on `master`/`main`.
- `ci/devices/fr55.zip` — vendored Connect IQ `fr55` device files used by CI
  (the devices API requires Garmin login; only `fr55` is needed since all
  Makefiles build `DEVICE=fr55`).

## Commands

```bash
cargo build --release -p monkey-cli   # build the monkey CLI
target/release/monkey check packages/apps/watches/   # lint + format-check (*.mc / *.jungle)
target/release/monkey format --write packages/apps/watches/

cd packages/landing
pnpm install && pnpm run dev  # landing dev server
pnpm run build                # static export → out/

cd packages/apps/watches/<name>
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
- `packages/apps/watches/*/bin/`, `node_modules/`, `packages/landing/out/`,
  `packages/extensions/**/out|dist`, `target/`, and generated artifacts
  should not be committed unless explicitly intended.
- `monkey check` (or `target/release/monkey check`) must pass before
  considering `.mc`/`.jungle` edits complete.
- The `monkey` CLI, the VS Code formatter (`src/format-monkeyc.ts`), and the
  Zed formatter (`formatter/format-monkeyc.mjs`) must stay behaviorally
  aligned — the Rust formatter in `crates/` is canonical.
- Do not claim an app build/run succeeded unless you actually ran it in an
  environment with the required SDK/key.
- `output: "export"` must stay in the landing `next.config.ts`; `basePath`/
  `assetPrefix` are `/companion.garmin.com` in production.
- CI is triggered on pushes/PRs to `master`. Every run lints `packages/apps/watches/`
  with `monkey check` built from `crates/` in CI. On `master` pushes, CI
  builds all `packages/apps/watches/*` into signed `.prg` files, builds
  `cli-monkey-*` binaries for 4 platforms, packages the editor extensions,
  and publishes everything to the rolling `latest` release.
- The CI signing key is ephemeral — fine for sideloaded PRGs. If the apps are
  ever submitted to the Garmin store, sign with the real developer key.
- Be careful changing `.github/workflows/ci.yaml`: pnpm must be available
  before `actions/setup-node` when using `cache: pnpm`.
- Update `README.md`, `packages/apps/watches/README.md`, `RELEASE.md`, or landing
  docs when behavior/commands/structure change. Design previews live in
  `assets/design/svg|png`; `assets/svg-to-png.sh` regenerates PNGs and
  `assets/sync-assets.sh` syncs branding into `packages/landing/public/`.
- `packages/landing/public/watchfaces/` vendors `assets/design/svg/*.svg` —
  re-copy when designs change.

## Validation

- `cargo build --workspace` / `cargo test --workspace` clean for toolchain
  changes; `cargo fmt --all -- --check` and `cargo clippy --workspace
--all-targets -- -D warnings` must pass.
- `monkey check packages/apps/watches/` clean for Monkey C changes.
- `pnpm run build` produces `packages/landing/out/` for landing changes.
- App builds verified with the real SDK + developer key.
