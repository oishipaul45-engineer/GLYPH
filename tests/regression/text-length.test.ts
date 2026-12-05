import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("text-length", () => {
  expect(runGlyph("say length(\"GLYPH\")").output).toEqual(["5"]);
});
