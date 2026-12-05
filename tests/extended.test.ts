import { describe, it, expect } from "vitest";
import { runGlyph } from "../engine/index.js";

describe("GLYPH Extended Language", () => {
  const examples = [
    ["say 5 km in meters", "5000"],
    ["say 2 hours in minutes", "120"],
    ["say 2 kilograms in grams", "2000"],
    ["say 100 centimeters in meters", "1"],
    ["say 30 minutes in seconds", "1800"],
    ["say maximum(10, 20, 30)", "30"],
    ["say minimum(10, 20, 30)", "10"],
    ["say average([10, 20, 30])", "20"],
    ["say sum([10, 20, 30])", "60"],
    ["say power(2, 8)", "256"],
    ["say factorial(5)", "120"],
    ["say factorial(0)", "1"],
    ['say reverse("GLYPH")', "HPYLG"],
    ['say contains("GLYPH", "G")', "true"],
    ['say contains("GLYPH", "Z")', "false"],
    ['say join(["A", "B"], "-")', "A-B"],
    ['say trim("  Hello  ")', "Hello"],
    ["say floor(5.8)", "5"],
    ["say ceil(5.2)", "6"],
    ["say 25% of 400", "100"]
  ];

  it.each(examples)("executes %s", (source, output) => {
    expect(runGlyph(source).output).toEqual([output]);
  });

  it("formats discounted rupees", () => {
    expect(
      runGlyph("say 1000 rupees after 20%").output
    ).toEqual([
      new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
      }).format(800)
    ]);
  });

  it("rejects incompatible measurements", () => {
    expect(() =>
      runGlyph("say 5 km in kilograms")
    ).toThrow();
  });

  it("rejects negative factorials", () => {
    expect(() =>
      runGlyph("say factorial(-5)")
    ).toThrow();
  });

  it("rejects excessive factorials", () => {
    expect(() =>
      runGlyph("say factorial(500)")
    ).toThrow();
  });

  it("rejects invalid powers", () => {
    expect(() =>
      runGlyph("say power(10, 1000)")
    ).toThrow();
  });
});
