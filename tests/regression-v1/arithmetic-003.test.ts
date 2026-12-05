import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 003", () => {
    expect(runGlyph("say 36 * 4").output)
        .toEqual(["144"]);
});
