import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("power-basic", () => {
  expect(runGlyph("say power(2, 10)").output).toEqual(["1024"]);
});
