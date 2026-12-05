import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("hindi-output", () => {
  expect(runGlyph("बोलो \"नमस्ते\"").output).toEqual(["नमस्ते"]);
});
