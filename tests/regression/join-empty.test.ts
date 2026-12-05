import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("join-empty", () => {
  expect(runGlyph("say join([\"A\", \"B\"], \"\")").output).toEqual(["AB"]);
});
