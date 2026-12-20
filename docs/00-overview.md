# 00 — Overview

Product vision and scope for Garmin Companion.

- **What it is:** a collection of 16 Connect IQ watchface apps for the
  Garmin Forerunner 55 (240×240 MIP monochrome display), each a
  self-contained Monkey C project, plus a landing/docs site.
- **Why it exists:** share purpose-built watchface designs and let users
  sideload `.prg` builds without the Connect IQ store.
- **Surfaces:** `packages/apps/watches/<name>/` (manifest.xml, monkey.jungle, resources/,
  source/App.mc, source/View.mc, Makefile), `packages/landing`,
  `assets/design/svg|png` previews.
- **Scope boundary:** `fr55` is the primary and only CI target; do not add
  device targets or new apps without being asked. Monkey C tooling (the `monkey` CLI and editor extensions) lives
  in this repo under `crates/` and `packages/extensions/`.
