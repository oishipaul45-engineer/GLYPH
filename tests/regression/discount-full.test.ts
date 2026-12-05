import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("discount-full", () => {
  expect(runGlyph("say 500 after 100%").output).toEqual(["0"]);
});
