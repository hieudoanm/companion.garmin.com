# Watchface apps

Sixteen watchfaces ship under `packages/apps/watches/` — one per design in
[`assets/design/svg/`](../../../../../assets/design/svg/). Download the compiled
`.prg` for each from the
[`latest` release](https://github.com/hieudoanm/companion.garmin.com/releases/latest).

| App           | Design                                                   | Download                                                                                                             |
| ------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `hands`       | Analog hour/minute hands                                 | [hands.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-hands.prg)             |
| `minimalism`  | Hour/minute dots on a ring with centered heart rate/time | [minimalism.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-minimalism.prg)   |
| `maximalism`  | 12-hour dot ring, minute marker, battery + heart rate    | [maximalism.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-maximalism.prg)   |
| `timezones`   | Stacked London, local/Saigon, and Melbourne times        | [timezones.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-timezones.prg)     |
| `chronograph` | 60-tick chapter ring, hour/minute/second hands           | [chronograph.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-chronograph.prg) |
| `rings`       | Concentric progress rings for hour/minute/second         | [rings.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-rings.prg)             |
| `binary`      | Hour/minute as binary dot rows                           | [binary.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-binary.prg)           |
| `dotmatrix`   | 3×5 dot-matrix digits spelling the time                  | [dotmatrix.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-dotmatrix.prg)     |
| `roman`       | Roman numerals at the cardinal points, analog hands      | [roman.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-roman.prg)             |
| `pie`         | 12 pie sectors, current hour in red                      | [pie.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-pie.prg)                 |
| `ecg`         | Heartbeat trace, time, and live BPM                      | [ecg.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-ecg.prg)                 |
| `barcode`     | Hour/minute encoded as vertical bars                     | [barcode.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-barcode.prg)         |
| `spiral`      | Golden-angle dot spiral                                  | [spiral.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-spiral.prg)           |
| `split`       | Mini analog dial on top, large digital readout           | [split.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-split.prg)             |
| `compass`     | Cardinal markers with time-as-compass needles            | [compass.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-compass.prg)         |
| `moon`        | Crescent moon over a starfield                           | [moon.prg](https://github.com/hieudoanm/companion.garmin.com/releases/download/latest/garmin-moon.prg)               |

Each app has its own `manifest.xml`, `monkey.jungle`, `resources/`,
`source/App.mc`, and `source/View.mc`, so it can be built and run independently
of the others.
