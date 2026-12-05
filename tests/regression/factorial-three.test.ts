import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("factorial-three", () => {
  expect(runGlyph("say factorial(3)").output).toEqual(["6"]);
});
