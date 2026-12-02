# 12 — Operations

See [`operations.md`](operations.md) for the runbook.

- **Signing:** CI uses an ephemeral openssl key — fine for sideloading.
  If apps are ever submitted to the Garmin store, sign with the real
  developer key instead.
- **SDK/key:** local builds need the Connect IQ SDK and a developer key —
  never commit them.
- **Device drift:** `ci/devices/fr55.zip` is vendored; refresh it when
  Garmin updates device definitions.
- **Rollback:** releases are rolling `latest`; pin a previous release tag
  if a bad PRG ships. Pages redeploys from `master`.
