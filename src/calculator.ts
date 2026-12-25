// Generated from the fpv-calculators core (https://github.com/fpvdroneracing/fpv-calculators). Do not edit by hand.
// Input checks, result lines with the rounding and wording of fpvdrone.racing/tools/nd-filter-calculator, and `report`.
import { LIGHT_EV100, meteredShutterFromEv, pickNd, targetShutter, type LightPreset, type NdPick } from "./nd.js";
import { formatShutter, ndStops } from "./nd.js";
import { LABELS } from "./labels.js";
import { TEXTS, type Locale } from "./texts.js";

export type ComputeError = "invalid" | "overlapInvalid" | "usableInvalid" | "rateInvalid" | "packsInvalid";
export type Computed<T> = { ok: true; value: T } | { ok: false; error: ComputeError };

const bad = (error: ComputeError = "invalid"): { ok: false; error: ComputeError } => ({ ok: false, error });
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const pos = (v: unknown): v is number => num(v) && v > 0;

export const ND_MAX_STOPS = 10.5; // above ND1000 the form says "stack filters"

export type NdInput =
  | { mode: "known"; fps: number; angle?: number; shutterDenominator: number } // camera shows 1/shutterDenominator s
  | { mode: "light"; fps: number; angle?: number; light: LightPreset; aperture: number; iso: number };

export interface NdResult {
  mode: "known" | "light";
  targetS: number;
  meteredS: number;
  pick: NdPick;
  stopsToRemove: number; // never below 0
  noFilter: boolean;
  tooStrong: boolean;
}

export function computeNd(i: NdInput): Computed<NdResult> {
  const angle = i.angle ?? 180;
  if (!pos(i.fps) || !num(angle) || angle < 1 || angle > 360) return bad();
  const targetS = targetShutter(i.fps, angle);
  let meteredS: number;
  if (i.mode === "known") {
    if (!pos(i.shutterDenominator)) return bad();
    meteredS = 1 / i.shutterDenominator;
  } else if (i.mode === "light") {
    if (!(i.light in LIGHT_EV100) || !pos(i.aperture) || !pos(i.iso)) return bad();
    meteredS = meteredShutterFromEv(LIGHT_EV100[i.light], i.aperture, i.iso);
  } else return bad();
  if (!pos(meteredS)) return bad();
  const pick = pickNd(meteredS, targetS);
  return {
    ok: true,
    value: {
      mode: i.mode,
      targetS,
      meteredS,
      pick,
      stopsToRemove: Math.max(0, pick.stops),
      noFilter: pick.factor === null,
      tooStrong: pick.stops > ND_MAX_STOPS,
    },
  };
}

export interface Row { label: string; value: string }
export interface Lines { rows: Row[]; notes: string[] }

const tag = (l: Locale) => (l === "ro" ? "ro-RO" : "en-GB");
const fmt = (l: Locale, n: number, digits: number) =>
  new Intl.NumberFormat(tag(l), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);

/** Fills "{name}" and "{name, plural, one {# x} other {# y}}" placeholders. */
export function fill(template: string, values: Record<string, number>, locale: Locale): string {
  const plural = template.replace(/\{(\w+), plural, ((?:\w+ \{[^{}]*\}\s*)+)\}/g, (_, name: string, forms: string) => {
    const n = values[name];
    const map: Record<string, string> = {};
    for (const m of forms.matchAll(/(\w+) \{([^{}]*)\}/g)) map[m[1]] = m[2];
    const form = map[new Intl.PluralRules(tag(locale)).select(n)] ?? map.other ?? "";
    return form.replace(/#/g, String(n));
  });
  return plural.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
}

export function ndLines(r: NdResult, l: Locale): Lines {
  const t = LABELS[l].nd;
  const filter = (factor: number) => fill(t.filterLabel, { factor, stops: Math.round(ndStops(factor)) }, l);
  const rows: Row[] = [{ label: t.target, value: formatShutter(r.targetS) }];
  if (r.mode === "light") rows.push({ label: t.metered, value: formatShutter(r.meteredS) });
  rows.push({ label: t.stopsNeeded, value: `${fmt(l, r.stopsToRemove, 1)} ${t.stopsUnit}` });
  const notes: string[] = [];
  if (r.noFilter) notes.push(t.noFilter);
  else if (r.tooStrong) notes.push(t.tooStrong);
  else {
    rows.push({ label: t.recommended, value: filter(r.pick.factor!) });
    rows.push({ label: t.withFilter, value: formatShutter(r.pick.resultShutterS) });
    if (r.pick.weaker) rows.push({ label: t.weaker, value: filter(r.pick.weaker) });
    if (r.pick.stronger) rows.push({ label: t.stronger, value: filter(r.pick.stronger) });
  }
  return { rows, notes };
}

export interface Report {
  title: string;
  ok: boolean;
  /** Present when ok is false: what to fix. */
  message?: string;
  values?: NdResult;
  rows: Row[];
  notes: string[];
  factorsTitle: string;
  factors: readonly string[];
  disclaimer: string;
  url: string;
}

/** Checks the input, runs the maths and returns the values, the formatted lines, the factors that change real results and the no-liability note. */
export function report(input: NdInput, locale: Locale = "en"): Report {
  const text = TEXTS[locale];
  const base = { title: text.title, factorsTitle: text.factorsTitle, factors: text.factors, disclaimer: text.disclaimer, url: TEXTS.url[locale] };
  const c: Computed<NdResult> = typeof input === "object" && input !== null ? computeNd(input) : { ok: false, error: "invalid" };
  if (!c.ok) {
    const L = LABELS[locale];
    return { ...base, ok: false, message: L.invalid, rows: [], notes: [] };
  }
  return { ...base, ok: true, values: c.value, ...ndLines(c.value, locale) };
}
