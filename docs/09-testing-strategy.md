# 09 — Testing Strategy

- **Lint/format gate** — `monkey check packages/apps/watches/` in CI and locally before
  considering `.mc` edits done.
- **Build verification** — each app's Makefile must build a `.prg` with
  the real Connect IQ SDK + developer key; `make run` launches
  `monkeydo`/simulator for visual checks.
- **CI** — full matrix builds all apps on `master`/`main`; PRs lint.
- **Acceptance:** `monkey check` clean + `make build` produces a PRG +
  landing `pnpm build` succeeds for landing changes.
