import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("floor-positive", () => {
  expect(runGlyph("say floor(8.9)").output).toEqual(["8"]);
});
