import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("contains-false", () => {
  expect(runGlyph("say contains(\"hello\", \"xyz\")").output).toEqual(["false"]);
});
