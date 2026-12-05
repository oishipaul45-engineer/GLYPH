import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 032", () => {
    expect(runGlyph("say 384 - 3").output)
        .toEqual(["381"]);
});
