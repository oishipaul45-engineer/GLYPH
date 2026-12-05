import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("english-division", () => {
  expect(runGlyph("say 144 divided by 12").output).toEqual(["12"]);
});
