# 08 — Tech Stack

| Layer       | Technology                                       |
| ----------- | ------------------------------------------------ |
| Language    | Monkey C (Connect IQ SDK)                        |
| Target      | Garmin Forerunner 55 (`fr55`, 240×240 MIP)       |
| Build       | Per-app Makefile → `monkeyc` → `.prg`            |
| Lint/format | `monkey` CLI (companion repo `hieudoanm/monkey`) |
| Landing     | Next.js 16 static export, Tailwind + DaisyUI     |
| Assets      | SVG → PNG via `rsvg-convert` (`svg-to-png.sh`)   |
| CI          | GitHub Actions: monkey check, PRG matrix, Pages  |
| Package mgr | pnpm (landing only)                              |
