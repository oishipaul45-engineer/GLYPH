import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("ceil-positive", () => {
  expect(runGlyph("say ceil(8.1)").output).toEqual(["9"]);
});
