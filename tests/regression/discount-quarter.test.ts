import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("discount-quarter", () => {
  expect(runGlyph("say 400 after 25%").output).toEqual(["300"]);
});
