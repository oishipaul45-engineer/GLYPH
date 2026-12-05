import { describe, it, expect } from "vitest";
import { runGlyph } from "../engine/index.js";

describe("Advanced GLYPH", () => {
  it("supports custom actions", () => {
    expect(runGlyph(
      "action square(x)\nreturn x * x\nend\nsay square(5)"
    ).output).toEqual(["25"]);
  });

  it("supports multiple parameters", () => {
    expect(runGlyph(
      "action add(a,b)\nreturn a+b\nend\nsay add(10,20)"
    ).output).toEqual(["30"]);
  });

  it("supports input", () => {
    expect(runGlyph(
      'name = ask "Your name?"\nsay name',
      ["Alex"]
    ).output).toEqual(["Alex"]);
  });

  it("converts distance", () => {
    expect(runGlyph(
      'say convert(5, "km", "m")'
    ).output).toEqual(["5000"]);
  });

  it("converts time", () => {
    expect(runGlyph(
      'say convert(2, "hours", "minutes")'
    ).output).toEqual(["120"]);
  });

  it("rejects incompatible units", () => {
    expect(() => runGlyph(
      'say convert(5, "km", "kg")'
    )).toThrow();
  });

  it("rejects return outside actions", () => {
    expect(() => runGlyph("return 5")).toThrow();
  });
});
