import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("minimum-negative", () => {
  expect(runGlyph("say minimum(-5, -10, -15)").output).toEqual(["-15"]);
});
