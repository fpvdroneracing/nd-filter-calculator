import { describe, expect, it } from "vitest";
import { formatShutter, meteredShutterFromEv, ndStops, pickNd, stopsNeeded, targetShutter } from "./nd";

describe("ND maths", () => {
  it("180° rule", () => {
    expect(targetShutter(30)).toBeCloseTo(1 / 60, 10);
    expect(targetShutter(24)).toBeCloseTo(1 / 48, 10);
    expect(targetShutter(60, 90)).toBeCloseTo(1 / 240, 10);
  });
  it("ND naming ↔ stops", () => {
    expect(ndStops(8)).toBe(3);
    expect(ndStops(64)).toBe(6);
    expect(ndStops(1000)).toBeCloseTo(9.97, 2);
  });
  it("Sunny 16: EV15, f/16, ISO 100 → about 1/125 s", () => {
    expect(1 / meteredShutterFromEv(15, 16, 100)).toBeCloseTo(128, 0);
    // one stop more ISO halves the time
    expect(meteredShutterFromEv(15, 16, 200)).toBeCloseTo(meteredShutterFromEv(15, 16, 100) / 2, 10);
  });
  it("30 fps, camera meters 1/2000 → ~5 stops → ND32", () => {
    const p = pickNd(1 / 2000, targetShutter(30));
    expect(p.stops).toBeCloseTo(5.06, 2);
    expect(p.factor).toBe(32);
    expect(p.weaker).toBe(16);
    expect(p.stronger).toBe(64);
    expect(formatShutter(p.resultShutterS)).toBe("1/63");
  });
  it("no filter when the metered shutter is already slow enough", () => {
    const p = pickNd(1 / 60, targetShutter(30));
    expect(p.factor).toBeNull();
    expect(stopsNeeded(1 / 50, 1 / 60)).toBeLessThan(0);
  });
  it("ND1000 is the top of the range", () => {
    expect(pickNd(1 / 60000, 1 / 50).factor).toBe(1000);
  });
});
