import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("english-subtraction", () => {
  expect(runGlyph("say 100 minus 25").output).toEqual(["75"]);
});
