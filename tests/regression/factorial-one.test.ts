import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("factorial-one", () => {
  expect(runGlyph("say factorial(1)").output).toEqual(["1"]);
});
