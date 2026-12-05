import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 018", () => {
    expect(runGlyph("say 216 * 4").output)
        .toEqual(["864"]);
});
