import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 048", () => {
    expect(runGlyph("say 576 * 4").output)
        .toEqual(["2304"]);
});
