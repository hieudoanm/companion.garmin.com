# 06 — API Specification

No network API. The contracts are build/tooling surfaces:

## Makefile interface (per app)

```bash
make build DEVICE=fr55 SDK=<sdk-dir> DEVELOPER_KEY=<key>
make run                                             # build + simulate
```

## Monkey C surface

Apps use the Connect IQ Monkey C API (WatchUi, Toybox.Time/PersistedContent,
graphics draw APIs) constrained by each `manifest.xml` permissions/API
level — check the manifest before relying on an API.

## CI contract

- `monkey check packages/apps/watches/` must pass (lint + format).
- PR builds run on changes under `packages/apps/watches/**`, `assets/**`,
  `packages/landing/**`, `ci/**`.
