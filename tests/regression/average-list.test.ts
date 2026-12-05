import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("average-list", () => {
  expect(runGlyph("say average([2, 4, 6])").output).toEqual(["4"]);
});
