import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("discount-zero", () => {
  expect(runGlyph("say 500 after 0%").output).toEqual(["500"]);
});
