import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("factorial-five", () => {
  expect(runGlyph("say factorial(5)").output).toEqual(["120"]);
});
