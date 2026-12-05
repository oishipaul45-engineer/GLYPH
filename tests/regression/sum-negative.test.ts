import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("sum-negative", () => {
  expect(runGlyph("say sum([-5, 5])").output).toEqual(["0"]);
});
