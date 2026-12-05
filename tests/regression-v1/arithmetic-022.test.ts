import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 022", () => {
    expect(runGlyph("say 264 - 3").output)
        .toEqual(["261"]);
});
