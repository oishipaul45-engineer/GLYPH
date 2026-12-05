import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 042", () => {
    expect(runGlyph("say 504 - 3").output)
        .toEqual(["501"]);
});
