import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("km-to-meters", () => {
  expect(runGlyph("say 3 km in meters").output).toEqual(["3000"]);
});
