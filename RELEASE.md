## Garmin Companion — latest build

Compiled Connect IQ watchface apps (`.prg`) for the **Garmin Forerunner 55**
(`fr55`, 240×240 MIP), built from `master` with the Connect IQ SDK, plus the
**Monkey C toolchain**: `cli-monkey-*` binaries (Linux/macOS ARM64+Intel/Windows)
and editor extensions (`extension-vscode-monkey-c.vsix`,
`extension-zed-monkey-c.tar.gz`, `extension-jetbrains-monkey-c-*.zip`).

Install everything with `scripts/install.sh` from this repo.

### Apps

| File                     | Watchface                                             |
| ------------------------ | ----------------------------------------------------- |
| `garmin-hands.prg`       | Analog hour/minute hands                              |
| `garmin-minimalism.prg`  | Hour/minute dots on a ring with heart rate/time       |
| `garmin-maximalism.prg`  | 12-hour dot ring, minute marker, battery + heart rate |
| `garmin-timezones.prg`   | Stacked London, local/Saigon, and Melbourne times     |
| `garmin-chronograph.prg` | 60-tick chapter ring, hour/minute/second hands        |
| `garmin-rings.prg`       | Concentric progress rings for hour/minute/second      |
| `garmin-binary.prg`      | Hour/minute as binary dot rows                        |
| `garmin-dotmatrix.prg`   | 3×5 dot-matrix digits spelling the time               |
| `garmin-roman.prg`       | Roman numerals at the cardinal points, analog hands   |
| `garmin-pie.prg`         | 12 pie sectors, current hour in red                   |
| `garmin-ecg.prg`         | Heartbeat trace, time, and live BPM                   |
| `garmin-barcode.prg`     | Hour/minute encoded as vertical bars                  |
| `garmin-spiral.prg`      | Golden-angle dot spiral                               |
| `garmin-split.prg`       | Mini analog dial on top, large digital readout        |
| `garmin-compass.prg`     | Cardinal markers with time-as-compass needles         |
| `garmin-moon.prg`        | Crescent moon over a starfield                        |

### Install

Copy the `.prg` to `GARMIN/APPS/` on the watch over USB mass storage, or push
it with Garmin Express / the Connect IQ simulator (`monkeydo <file>.prg fr55`).

### Build from source

Requires the [Connect IQ SDK](https://developer.garmin.com/connect-iq/sdk/)
and a developer key:

```bash
cd packages/apps/watches/hands
make build DEVICE=fr55 \
  SDK="/path/to/connectiq-sdk" \
  DEVELOPER_KEY="/path/to/developer_key.der"
```

### Monkey C toolchain

- `cli-monkey-x86_64-unknown-linux-gnu`, `cli-monkey-aarch64-unknown-linux-gnu`,
  `cli-monkey-aarch64-apple-darwin`, `cli-monkey-x86_64-apple-darwin`,
  `cli-monkey-x86_64-pc-windows-msvc.exe`,
  `cli-monkey-aarch64-pc-windows-msvc.exe` —
  the `monkey` CLI (`check`, `lint`, `format`, `lsp`, `mcp`, …). Source:
  [`crates/`](https://github.com/hieudoanm/companion.garmin.com/tree/master/crates).
- `extension-vscode-monkey-c.vsix` — VS Code extension
  ([`packages/extensions/editors/vscode`](https://github.com/hieudoanm/companion.garmin.com/tree/master/packages/extensions/editors/vscode)).
- `extension-zed-monkey-c.tar.gz` — Zed extension source
  ([`packages/extensions/editors/zed`](https://github.com/hieudoanm/companion.garmin.com/tree/master/packages/extensions/editors/zed)).
- `extension-jetbrains-monkey-c-*.zip` — JetBrains plugin
  ([`packages/extensions/editors/jetbrains`](https://github.com/hieudoanm/companion.garmin.com/tree/master/packages/extensions/editors/jetbrains)).

### Documentation

- [Repo README](https://github.com/hieudoanm/companion.garmin.com#readme)
- [Site & docs](https://hieudoanm.github.io/companion.garmin.com/)
- [Watchface gallery](https://hieudoanm.github.io/companion.garmin.com/gallery/)
- [Monkey C toolchain docs](https://hieudoanm.github.io/monkey/)
