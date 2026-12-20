# AGENTS.md — packages/landing

Next.js 16 (App Router) static-export landing page + docs site, deployed to
GitHub Pages at `https://hieudoanm.github.io/companion.garmin.com/` (project
site — `basePath: "/companion.garmin.com"`, `assetPrefix` likewise in
production). Content is watchface-focused: the four `packages/apps/watches/`
faces, the 16-design gallery, and docs.

## Commands

```bash
pnpm install
pnpm run dev      # dev server (basePath applies)
pnpm run build    # static export → out/ (uploaded to Pages by CI)
pnpm run lint
pnpm run typecheck
```

## Structure

- `src/app/layout.tsx` — metadata, fonts, and the global `Navbar`/`Footer` (all
  content passed as props).
- `src/app/page.tsx` — home page content as data passed to shared components.
- `src/app/gallery/page.tsx` — watchface gallery (component + metadata + route
  in one file).
- `src/app/docs/` — docs routes generated from `docs/**/*.md` via
  `src/lib/docs.ts` (`getDocPages()`).
- `src/components/molecules/` — shared components (`Navbar`, `Hero`, `Features`,
  `CTA`, `Footer`, `SectionHead`, `Terminal`, `DocsSearch`). These files are
  shared across `hieudoanm/*/packages/landing` repos — pass content via props
  instead of forking them where possible.
- `src/app/globals.css` — Tailwind v4 imports + the custom DaisyUI `fr55` light
  theme.
- `public/` — `favicon.ico`, `favicon.svg`, `logo.*`, `og.png`, `robots.txt`,
  `sitemap.xml`, `humans.txt`, `llms.txt`, served under `/companion.garmin.com/`
  in production.
- `public/watchfaces/*.svg` — vendored copies of `assets/design/svg/*.svg` from
  the repo root, used by the gallery. Re-copy them if the watchface designs
  change (and update `public/sitemap.xml` when docs pages are added/removed).
- `docs/` — Markdown documentation rendered by `src/app/docs/`.

## Conventions

- Keep `output: "export"` in `next.config.ts` — the site must build to static
  HTML in `out/`; no server features or API routes.
- `basePath`/`assetPrefix` are `/companion.garmin.com` in production builds;
  `next/link` and metadata get it automatically, raw `<img src>` paths must
  include it (see the `LOGO`/`WATCHFACE_BASE` constants).
- Themes are `garmin-light`/`garmin-dark` (dark default) via `data-theme` on
  `<html>`;.
- Fonts: Inter via `next/font`; mono stack for terminal/code only.
- Design follows the "AI unslop" rules: no filler badges, monospace only for
  code/commands, real CLI output in demos.
- `public/assets/*.png` are vendored copies of `assets/design/png/*.png` from
  the repo root — re-copy them if the watchface designs change.
- Monkey C toolchain/editor docs live on the `hieudoanm/monkey` docs site (the
  toolchain source is `crates/` + `packages/extensions/` in this repo) — this
  site documents watchfaces only.

## Validation

`pnpm run lint` + `pnpm run typecheck` + `pnpm run build` (static export must
produce `out/`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->
