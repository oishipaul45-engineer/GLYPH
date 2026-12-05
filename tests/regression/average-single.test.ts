import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("average-single", () => {
  expect(runGlyph("say average([10])").output).toEqual(["10"]);
});
