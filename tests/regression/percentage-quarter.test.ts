import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("percentage-quarter", () => {
  expect(runGlyph("say 25% of 800").output).toEqual(["200"]);
});
