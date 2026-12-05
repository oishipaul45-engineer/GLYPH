import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 009", () => {
    expect(runGlyph("say 108 / 5").output)
        .toEqual(["21.6"]);
});
