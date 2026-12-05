import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("cm-to-meters", () => {
  expect(runGlyph("say 250 centimeters in meters").output).toEqual(["2.5"]);
});
