import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 037", () => {
    expect(runGlyph("say 444 - 3").output)
        .toEqual(["441"]);
});
