import { describe, it, expect } from "vitest";
import { runGlyph } from "../engine/index.js";
import { runGraphics } from "../engine/graphics/index.js";

describe("GLYPH Structured Data", () => {
  it("creates and reads records", () => {
    expect(runGlyph(
      'student = record("name", "Alex")\nsay get(student, "name")'
    ).output).toEqual(["Alex"]);
  });

  it("updates records", () => {
    expect(runGlyph(
      'student = record("marks", 85)\nstudent = put(student, "marks", 95)\nsay get(student, "marks")'
    ).output).toEqual(["95"]);
  });

  it("reads record keys", () => {
    expect(runGlyph(
      'say keys(record("name", "Alex", "age", 20))'
    ).output).toEqual(["[name, age]"]);
  });

  it("checks existing keys", () => {
    expect(runGlyph(
      'say has(record("name", "Alex"), "name")'
    ).output).toEqual(["true"]);
  });

  it("rejects missing keys", () => {
    expect(() => runGlyph(
      'say get(record("name", "Alex"), "age")'
    )).toThrow();
  });

  it("rejects incomplete record pairs", () => {
    expect(() => runGlyph(
      'say record("name")'
    )).toThrow();
  });

  it("supports nested records", () => {
    expect(runGlyph(
      'person = record("address", record("city", "Kolkata"))\nsay get(get(person, "address"), "city")'
    ).output).toEqual(["Kolkata"]);
  });
});

describe("GLYPH Programmable Graphics", () => {
  it("generates a drawing", () => {
    const result = runGlyph(
      'say circle(100, "orange", 200, 300)'
    );

    const scene = runGraphics(result.output.join("\n"));

    expect(scene.shapes[0].type).toBe("circle");
    expect(scene.shapes[0].size).toBe(100);
  });

  it("generates shapes using loops", () => {
    const result = runGlyph(
      'repeat 5 times\nsay circle(50, "blue", 100, 100)\nend'
    );

    expect(
      runGraphics(result.output.join("\n")).shapes.length
    ).toBe(5);
  });

  it("generates custom artboards", () => {
    const result = runGlyph(
      'say artboard(400, 300, "white")'
    );

    expect(
      runGraphics(result.output.join("\n")).width
    ).toBe(400);
  });
});

describe("GLYPH Runtime Safety", () => {
  it("rejects excessively large programs", () => {
    expect(() => runGlyph(" ".repeat(100001))).toThrow();
  });

  it("stops infinite loops", () => {
    expect(() => runGlyph("while true\nend")).toThrow();
  });

  it("rejects invalid drawing colors", () => {
    expect(() => runGlyph(
      'say circle(100, "invalid color!", 100, 100)'
    )).toThrow();
  });
});
