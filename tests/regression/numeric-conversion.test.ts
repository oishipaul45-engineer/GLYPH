import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("numeric-conversion", () => {
  expect(runGlyph("say number(\"123\")").output).toEqual(["123"]);
});
