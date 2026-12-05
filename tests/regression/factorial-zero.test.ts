import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("factorial-zero", () => {
  expect(runGlyph("say factorial(0)").output).toEqual(["1"]);
});
