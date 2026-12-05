import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("contains-true", () => {
  expect(runGlyph("say contains(\"hello\", \"ell\")").output).toEqual(["true"]);
});
