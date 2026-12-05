import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("reverse-empty", () => {
  expect(runGlyph("say reverse(\"\")").output).toEqual([""]);
});
