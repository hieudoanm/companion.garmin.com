# 02 — Features

| Feature          | Surface                                 | Description                                 |
| ---------------- | --------------------------------------- | ------------------------------------------- |
| 16 watchfaces    | `packages/apps/watches/*`               | One self-contained app per design           |
| Per-app Makefile | `packages/apps/watches/<name>/Makefile` | `build`/`run` with DEVICE/SDK/DEVELOPER_KEY |
| Design previews  | `assets/design/`                        | SVG → PNG renders of each concept           |
| CI PRG pipeline  | `.github/workflows/`                    | Lint + signed builds + rolling release      |
| Landing + docs   | `packages/landing`                      | Next.js static site → GitHub Pages          |
| Device vendoring | `ci/devices/fr55.zip`                   | Connect IQ device files for CI              |
