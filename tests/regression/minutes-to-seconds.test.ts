import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("minutes-to-seconds", () => {
  expect(runGlyph("say 5 minutes in seconds").output).toEqual(["300"]);
});
