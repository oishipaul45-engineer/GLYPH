import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 023", () => {
    expect(runGlyph("say 276 * 4").output)
        .toEqual(["1104"]);
});
