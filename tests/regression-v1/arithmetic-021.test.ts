import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 021", () => {
    expect(runGlyph("say 252 + 2").output)
        .toEqual(["254"]);
});
