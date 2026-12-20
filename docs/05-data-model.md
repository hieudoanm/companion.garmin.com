# 05 — Data Model

- **App manifest** — each app's `manifest.xml` declares app id, name,
  version, products (`fr55`), permissions, languages, API level.
- **Monkey C project** — `monkey.jungle` lists source/resources; `App.mc`
  is the entry point; `View.mc` renders the 240×240 face; `resources/`
  holds images/drawables.
- **Design assets** — `assets/design/svg/<name>.svg` is the canonical
  preview; `png/` renders are generated.
- **Release artifacts** — `packages/apps/watches/*/bin/*.prg` (gitignored) → CI packages
  into the `latest` release.
