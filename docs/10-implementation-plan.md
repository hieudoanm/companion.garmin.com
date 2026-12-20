# 10 — Implementation Plan

Delivered phases:

1. **Designs** — 16 watchface concepts as `assets/design/svg`.
2. **Apps** — one self-contained Monkey C app per design under `packages/apps/watches/`.
3. **CI** — monkey lint, PRG build matrix, rolling `latest` release.
4. **Landing** — Next.js site + docs → GitHub Pages.
5. **Assets pipeline** — svg-to-png + sync-assets scripts.

Future candidates: additional designs (only when asked), other device
targets (explicit opt-in per app manifest).
