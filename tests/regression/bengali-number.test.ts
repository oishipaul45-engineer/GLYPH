import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("bengali-number", () => {
  expect(runGlyph("বলো ৫০ + ২০").output).toEqual(["70"]);
});
