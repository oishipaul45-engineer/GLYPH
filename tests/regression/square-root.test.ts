import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("square-root", () => {
  expect(runGlyph("say sqrt(144)").output).toEqual(["12"]);
});
