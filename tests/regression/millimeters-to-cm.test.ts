import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("millimeters-to-cm", () => {
  expect(runGlyph("say 50 millimeters in centimeters").output).toEqual(["5"]);
});
