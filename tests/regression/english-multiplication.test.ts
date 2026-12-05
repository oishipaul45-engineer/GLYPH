import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("english-multiplication", () => {
  expect(runGlyph("say 7 multiplied by 8").output).toEqual(["56"]);
});
