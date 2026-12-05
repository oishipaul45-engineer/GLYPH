import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("grams-to-kg", () => {
  expect(runGlyph("say 500 grams in kilograms").output).toEqual(["0.5"]);
});
