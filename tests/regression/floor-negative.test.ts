import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("floor-negative", () => {
  expect(runGlyph("say floor(-3.2)").output).toEqual(["-4"]);
});
