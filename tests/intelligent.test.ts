import { describe, it, expect } from "vitest";
import { runGlyph } from "../engine/index.js";
import { explainProgram } from "../engine/explain/index.js";

describe("GLYPH Intelligent Runtime", () => {
  const cases = [
    ["say sort([5, 2, 9])", "[2, 5, 9]"],
    ["say unique([1, 1, 2])", "[1, 2]"],
    ["say first([10, 20])", "10"],
    ["say last([10, 20])", "20"],
    ["say at([10, 20], 1)", "10"],
    ["say append([1, 2], 3)", "[1, 2, 3]"],
    ["say remove([1, 2, 1], 1)", "[2]"],
    ["say count([1, 2, 1], 1)", "2"],
    ["say range(1, 5)", "[1, 2, 3, 4, 5]"],
    ["say range(3, 1)", "[3, 2, 1]"],
    ['say split("A,B,C", ",")', "[A, B, C]"],
    ["say first([])", "nothing"],
    ["say last([])", "nothing"]
  ];

  it.each(cases)("executes %s", (source, expected) => {
    expect(runGlyph(source).output).toEqual([expected]);
  });

  it("rejects zero-based list access", () => {
    expect(() => runGlyph("say at([1,2], 0)")).toThrow();
  });

  it("rejects excessive ranges", () => {
    expect(() => runGlyph("say range(1, 1000000)")).toThrow();
  });

  it("explains assignments", () => {
    const result = runGlyph("age = 20");
    expect(explainProgram(result.ast)[0].description)
      .toContain("age");
  });

  it("explains output statements", () => {
    const result = runGlyph('say "Hello"');
    expect(explainProgram(result.ast)[0].description)
      .toContain("Display");
  });

  it("explains nested instructions", () => {
    const result = runGlyph('repeat 2 times\nsay "Hi"\nend');
    expect(explainProgram(result.ast)[1].depth).toBe(1);
  });
});
