import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("power-zero", () => {
  expect(runGlyph("say power(10, 0)").output).toEqual(["1"]);
});
