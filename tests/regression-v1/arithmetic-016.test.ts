import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 016", () => {
    expect(runGlyph("say 192 + 2").output)
        .toEqual(["194"]);
});
