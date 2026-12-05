import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("list-length", () => {
  expect(runGlyph("say length([1, 2, 3, 4])").output).toEqual(["4"]);
});
