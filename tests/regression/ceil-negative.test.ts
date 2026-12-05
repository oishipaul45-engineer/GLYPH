import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("ceil-negative", () => {
  expect(runGlyph("say ceil(-3.8)").output).toEqual(["-3"]);
});
