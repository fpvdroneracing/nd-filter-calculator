# ND Filter Calculator for Drone Video

ND filter calculator for drone video: the filter that gives the 180° rule shutter speed at your frame rate.

This is the maths behind the free [ND filter calculator](https://fpvdrone.racing/tools/nd-filter-calculator) on fpvdrone.racing, published as plain TypeScript with tests so anyone can read it, check it and reuse it. Texts and number formats are available in English and Romanian.

**Use it online:** <https://fpvdrone.racing/tools/nd-filter-calculator>

## Estimates only

This calculator gives an estimate for planning only. Always check exposure on the drone's screen (histogram, zebras) before you record. fpvdrone.racing accepts no liability for decisions or results based on these numbers.

Real results can differ. They depend on:

- Light changing during the shoot: clouds, sun height, and reflections from snow, water or sand.
- Your camera's metering, exposure mode, ISO and aperture; auto ISO can change the result.
- The real density of the filter, which can differ from its nominal value, especially with variable ND filters.
- Filter quality: colour cast, vignetting and loss of sharpness are not modelled here.
- Your camera's limits: lowest ISO, fixed or limited aperture and the shutter range of your drone.
- Creative choice: fast FPV or sports shots sometimes look better with a faster shutter than the 180° rule.
- Rounding: filters come in whole steps, so the closest filter is rarely an exact match.

Any app built on this code should show this list and the note next to the numbers, as the site does. `report()` returns both.

## Use it

The package is not on npm. Clone and build:

```sh
git clone https://github.com/fpvdroneracing/nd-filter-calculator.git
cd nd-filter-calculator
npm install
npm run build
node examples/run.mjs
```

```js
import { report } from "./dist/index.js";

const r = report({ mode: "known", fps: 30, shutterDenominator: 2000 });
for (const row of r.rows) console.log(`${row.label}: ${row.value}`);
console.log(r.disclaimer);
```

Output:

```
Target shutter speed: 1/60
Stops of light to remove: 5.1 stops
Recommended filter: ND32 — 5 stops
Shutter speed with this filter: 1/63
Weaker filter: ND16 — 4 stops
Stronger filter: ND64 — 6 stops
This calculator gives an estimate for planning only. Always check exposure on the drone's screen (histogram, zebras) before you record. fpvdrone.racing accepts no liability for decisions or results based on these numbers.
```

`report(input, locale)` checks the input, runs the maths and returns the values, the formatted lines, the factors and the note. `locale` is `"en"` (default) or `"ro"`. If the input is not valid, `ok` is `false` and `message` says what to fix; no number is returned.

### Input

| Field | Type | Meaning |
|---|---|---|
| `mode` | `"known"` or `"light"` | What you know: the shutter speed without a filter, or the light conditions |
| `fps` | number | Frame rate |
| `angle` | number, optional | Shutter angle, 1–360. Default 180 |
| `shutterDenominator` | number | Mode `known`: the camera shows 1/x s without a filter; pass x |
| `light` | string | Mode `light`: one of the keys of `LIGHT_EV100` (for example `"sun"`, `"snow"`) |
| `aperture` | number | Mode `light`: f-number |
| `iso` | number | Mode `light`: ISO |

`computeNd(input)` returns the raw values without rounding. The single formulas in [`src/nd.ts`](src/nd.ts) are pure functions with no dependencies.

## How it works

- The 180° rule sets the shutter time to half the frame interval: 1/(2 × frame rate), so 30 fps means 1/60 s. This gives the natural motion blur people expect from video.
- Each ND stop halves the light. An NDx filter lets through 1/x of the light, so it removes log2(x) stops: ND8 removes 3 stops, ND64 removes 6.
- The stops needed are log2(target shutter time ÷ shutter time without a filter). When you choose light conditions instead of a measured shutter, the calculator estimates the shutter from the exposure value: t = N² ÷ 2^(EV100 + log2(ISO/100)).

Sources:

- [Exposure value (Wikipedia, after ANSI PH2.7)](https://en.wikipedia.org/wiki/Exposure_value)
- [Neutral-density filter (Wikipedia)](https://en.wikipedia.org/wiki/Neutral-density_filter)
- [B&H: A guide to neutral density filters](https://www.bhphotovideo.com/explora/photography/hands-on-review/a-guide-to-neutral-density-filters)
- [Shutter angle and the 180-degree rule](https://www.dfirentals.com/news/what-is-shutter-angle-180-degree-rule)

## How the numbers are checked

```sh
npm test
```

- `src/nd.test.ts` checks the formulas against published reference values.
- `test/site.test.ts` compares the package with the live calculator: `test/site-fixtures.json` holds the result lines that fpvdrone.racing showed for these inputs in each language, and the package must return the same lines, character for character.

## Related

All nine calculators, an MCP server for AI assistants and a Chrome extension live in [fpv-calculators](https://github.com/fpvdroneracing/fpv-calculators). The other calculators on their own:

- [GSD Calculator for Drone Mapping](https://github.com/fpvdroneracing/gsd-calculator)
- [FPV Range Calculator](https://github.com/fpvdroneracing/fpv-range-calculator)
- [Drone Flight Time Calculator](https://github.com/fpvdroneracing/drone-flight-time-calculator)
- [Motor KV Calculator: KV to RPM and Tip Speed](https://github.com/fpvdroneracing/motor-kv-calculator)
- [LiPo Battery Calculator](https://github.com/fpvdroneracing/lipo-battery-calculator)
- [Thrust-to-Weight Ratio Calculator for Drones](https://github.com/fpvdroneracing/thrust-to-weight-calculator)
- [FPV Frequency & IMD Calculator](https://github.com/fpvdroneracing/fpv-imd-calculator)
- [Motor Noise & RPM Filter Calculator](https://github.com/fpvdroneracing/motor-noise-filter-calculator)
- [FPV Line of Sight Map](https://github.com/fpvdroneracing/fpv-line-of-sight)

## Privacy

The code runs where you run it. It makes no network requests, reads no files and stores nothing.

## Licence

[MIT](LICENSE)
