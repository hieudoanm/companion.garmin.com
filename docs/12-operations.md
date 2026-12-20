# 12 — Operations

- **Signing:** CI uses an ephemeral openssl key — fine for sideloading.
  If apps are ever submitted to the Garmin store, sign with the real
  developer key instead.
- **SDK/key:** local builds need the Connect IQ SDK and a developer key —
  never commit them.
- **Device drift:** `ci/devices/fr55.zip` is vendored; refresh it when
  Garmin updates device definitions.
- **Rollback:** releases are rolling `latest`; pin a previous release tag
  if a bad PRG ships. Pages redeploys from `master`.

---

## Build an app locally

```bash
monkey check packages/apps/watches/            # lint + format-check all *.mc/*.jungle
monkey format --write packages/apps/watches/   # apply formatting

cd packages/apps/watches/<name>
make build DEVICE=fr55 \
  SDK="$HOME/Library/Application Support/Garmin/ConnectIQ/Sdks/<sdk>" \
  DEVELOPER_KEY="$HOME/.config/garmin/developer_key"
make run                      # build + simulator/monkeydo
```

Requirements: Connect IQ SDK, a Garmin developer key, `monkey` CLI on PATH
(built from `crates/` in this repo or installed from its releases).

## Landing

```bash
cd packages/landing && pnpm install && pnpm run dev   # :3000/companion.garmin.com
pnpm run build                                        # static export → out/
```

## Assets

- `assets/svg-to-png.sh` — SVG → PNG previews.
- `assets/sync-assets.sh` — sync branding into `packages/landing/public/`.
- `packages/landing/public/watchfaces/` vendors design SVGs — re-copy
  when designs change.

## CI

`.github/workflows/ci.yaml`: runs on pushes/PRs to `master` and workflow
dispatch. Lints `packages/apps/watches/` with `monkey check` (builds the `monkey` CLI
from `crates/` in CI), runs toolchain quality jobs (fmt/clippy/tests/coverage)
and extension builds, builds all PRGs on `master`/`main`, publishes the
`latest` release (PRGs + `cli-monkey-*` binaries + extension artifacts), and
deploys Pages.

## Debugging

- Monkey C errors: `monkey check packages/apps/watches/` first; then `make build` for
  compile errors; `make run` for runtime/simulator issues.
- PRG won't sideload: check `manifest.xml` product id matches `fr55` and
  API level compatibility.
