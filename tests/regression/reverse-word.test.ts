import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("reverse-word", () => {
  expect(runGlyph("say reverse(\"hello\")").output).toEqual(["olleh"]);
});
