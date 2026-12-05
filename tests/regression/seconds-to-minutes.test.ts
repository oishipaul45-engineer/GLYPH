import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("seconds-to-minutes", () => {
  expect(runGlyph("say 120 seconds in minutes").output).toEqual(["2"]);
});
