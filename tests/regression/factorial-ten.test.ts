import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("factorial-ten", () => {
  expect(runGlyph("say factorial(10)").output).toEqual(["3628800"]);
});
