// Every case in site-fixtures.json holds the result lines that the calculator on fpvdrone.racing
// showed for that input. The package must return exactly the same lines.
import { describe, expect, it } from "vitest";
import fixtures from "./site-fixtures.json";
import { report, type NdInput } from "../src/index";

describe(`same numbers as the site (captured ${fixtures.captured})`, () => {
  for (const c of fixtures.cases) {
    it(`${c.locale} ${c.id}`, () => {
      const r = report(c.input as NdInput, c.locale as "en" | "ro");
      expect(r.rows).toEqual(c.rows);
      expect(r.ok ? null : r.message).toBe(c.message);
      expect(r.notes).toEqual(c.notes);
      expect(r.disclaimer.length).toBeGreaterThan(40);
    });
  }
  it("covers both languages", () => {
    expect(new Set(fixtures.cases.map((c) => c.locale)).size).toBe(2);
  });
  it("invalid input gives a message and no numbers", () => {
    const r = report({} as NdInput);
    expect(r.ok).toBe(false);
    expect(r.rows).toEqual([]);
    expect(r.message).toBeTruthy();
    expect(report(null as unknown as NdInput).ok).toBe(false);
  });
});
