import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("percentage-full", () => {
  expect(runGlyph("say 100% of 700").output).toEqual(["700"]);
});
