import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 006", () => {
    expect(runGlyph("say 72 + 2").output)
        .toEqual(["74"]);
});
