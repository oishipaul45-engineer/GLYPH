import { describe, it, expect } from "vitest";
import { runGlyph } from "../engine/index.js";

describe("GLYPH Interpreter", () => {
  it("prints text", () => {
    expect(runGlyph('say "Hello"').output)
      .toEqual(["Hello"]);
  });

  it("performs arithmetic", () => {
    expect(runGlyph("say 2 + 3 * 4").output)
      .toEqual(["14"]);
  });

  it("stores variables", () => {
    expect(runGlyph("x = 100").memory.x).toBe(100);
  });

  it("executes conditions", () => {
    expect(runGlyph('if true\nsay "yes"\nend').output)
      .toEqual(["yes"]);
  });

  it("executes repeat loops", () => {
    expect(runGlyph('repeat 3 times\nsay "Hi"\nend').output)
      .toEqual(["Hi", "Hi", "Hi"]);
  });

  it("executes while loops", () => {
    expect(runGlyph("x = 3\nwhile x > 0\nsay x\nx = x - 1\nend").output)
      .toEqual(["3", "2", "1"]);
  });

  it("supports lists", () => {
    expect(runGlyph("say length([1, 2, 3])").output)
      .toEqual(["3"]);
  });

  it("supports for loops", () => {
    expect(runGlyph("for x in [1, 2]\nsay x\nend").output)
      .toEqual(["1", "2"]);
  });

  it("reports undefined variables", () => {
    expect(() => runGlyph("say missing")).toThrow();
  });

  it("prevents infinite loops", () => {
    expect(() => runGlyph("while true\nend")).toThrow();
  });

  it("prevents division by zero", () => {
    expect(() => runGlyph("say 10 / 0")).toThrow();
  });

  it("generates execution traces", () => {
    expect(runGlyph("x = 42").traces.length).toBeGreaterThan(0);
  });
});
