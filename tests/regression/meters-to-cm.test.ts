import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("meters-to-cm", () => {
  expect(runGlyph("say 4 meters in centimeters").output).toEqual(["400"]);
});
