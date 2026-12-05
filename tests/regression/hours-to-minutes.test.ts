import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("hours-to-minutes", () => {
  expect(runGlyph("say 4 hours in minutes").output).toEqual(["240"]);
});
