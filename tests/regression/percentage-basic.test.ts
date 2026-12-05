import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("percentage-basic", () => {
  expect(runGlyph("say 10% of 500").output).toEqual(["50"]);
});
