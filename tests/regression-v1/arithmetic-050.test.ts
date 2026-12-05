import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 050", () => {
    expect(runGlyph("say 600 % 1").output)
        .toEqual(["0"]);
});
