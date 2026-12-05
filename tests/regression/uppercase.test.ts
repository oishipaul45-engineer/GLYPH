import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("uppercase", () => {
  expect(runGlyph("say upper(\"glyph\")").output).toEqual(["GLYPH"]);
});
