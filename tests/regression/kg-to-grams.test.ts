import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("kg-to-grams", () => {
  expect(runGlyph("say 3 kilograms in grams").output).toEqual(["3000"]);
});
