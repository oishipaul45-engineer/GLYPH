import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("percentage-half", () => {
  expect(runGlyph("say 50% of 200").output).toEqual(["100"]);
});
