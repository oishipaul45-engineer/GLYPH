import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("discount-half", () => {
  expect(runGlyph("say 800 after 50%").output).toEqual(["400"]);
});
