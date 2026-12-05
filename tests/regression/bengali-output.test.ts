import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("bengali-output", () => {
  expect(runGlyph("বলো \"নমস্কার\"").output).toEqual(["নমস্কার"]);
});
