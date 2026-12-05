import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("hindi-number", () => {
  expect(runGlyph("बोलो ५० + २०").output).toEqual(["70"]);
});
