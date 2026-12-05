import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 007", () => {
    expect(runGlyph("say 84 - 3").output)
        .toEqual(["81"]);
});
