import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("trim-spaces", () => {
  expect(runGlyph("say trim(\"  GLYPH  \")").output).toEqual(["GLYPH"]);
});
