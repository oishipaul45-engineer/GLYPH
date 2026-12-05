import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("sum-list", () => {
  expect(runGlyph("say sum([1, 2, 3, 4])").output).toEqual(["10"]);
});
