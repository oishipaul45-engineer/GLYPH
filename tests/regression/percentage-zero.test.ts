import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("percentage-zero", () => {
  expect(runGlyph("say 0% of 900").output).toEqual(["0"]);
});
