import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 004", () => {
    expect(runGlyph("say 48 / 5").output)
        .toEqual(["9.6"]);
});
