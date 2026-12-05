import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("join-dash", () => {
  expect(runGlyph("say join([\"A\", \"B\", \"C\"], \"-\")").output).toEqual(["A-B-C"]);
});
