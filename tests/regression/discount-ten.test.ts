import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("discount-ten", () => {
  expect(runGlyph("say 1000 after 10%").output).toEqual(["900"]);
});
