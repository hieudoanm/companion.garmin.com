# 03 — User Stories

- **As an FR55 owner**, I want to download a `.prg` and sideload it so I
  can use a watchface without the store. _Acceptance:_ release assets are
  valid Connect IQ PRGs for `fr55`.
- **As a watchface developer**, I want `make build` in `packages/apps/watches/<name>` to
  produce a PRG so I can iterate locally. _Acceptance:_ PRG builds with
  the SDK + developer key and runs in `monkeydo`/simulator.
- **As a maintainer**, I want CI to lint all Monkey C and build every app
  so breakage is caught on PRs. _Acceptance:_ `monkey check` + PRG matrix
  green.
