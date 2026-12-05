import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("maximum-positive", () => {
  expect(runGlyph("say maximum(5, 10, 15)").output).toEqual(["15"]);
});
