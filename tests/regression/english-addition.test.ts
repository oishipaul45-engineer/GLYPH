import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("english-addition", () => {
  expect(runGlyph("say 15 plus 25").output).toEqual(["40"]);
});
