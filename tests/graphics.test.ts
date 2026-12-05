import { describe, it, expect } from "vitest";
import { runGraphics } from "../engine/graphics/index.js";

describe("GLYPH Graphics", () => {
  it("creates a circle", () => {
    const scene = runGraphics("draw circle\nsize 150\nend");
    expect(scene.shapes[0].size).toBe(150);
  });

  it("creates a custom canvas", () => {
    const scene = runGraphics("canvas 500 by 400");
    expect(scene.width).toBe(500);
    expect(scene.height).toBe(400);
  });

  it("sets shape colors", () => {
    const scene = runGraphics("draw square\ncolor blue\nend");
    expect(scene.shapes[0].color).toBe("blue");
  });

  it("supports animation", () => {
    const scene = runGraphics(
      "draw square\nend\nanimate square\nrotate 360\n duration 2 seconds\nend"
    );

    expect(scene.shapes[0].rotation).toBe(360);
    expect(scene.shapes[0].duration).toBe(2);
  });

  it("rejects unknown shapes", () => {
    expect(() => runGraphics("draw unknown\nend")).toThrow();
  });

  it("detects unfinished blocks", () => {
    expect(() => runGraphics("draw circle")).toThrow();
  });

  it("rejects invalid dimensions", () => {
    expect(() => runGraphics("canvas 0 by 600")).toThrow();
  });

  it("supports positioning", () => {
    const scene = runGraphics("draw triangle\nposition 100 200\nend");
    expect(scene.shapes[0].x).toBe(100);
    expect(scene.shapes[0].y).toBe(200);
  });
});
