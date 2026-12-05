import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("lowercase", () => {
  expect(runGlyph("say lower(\"GLYPH\")").output).toEqual(["glyph"]);
});
