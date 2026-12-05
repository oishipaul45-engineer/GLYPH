import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("days-to-hours", () => {
  expect(runGlyph("say 2 days in hours").output).toEqual(["48"]);
});
