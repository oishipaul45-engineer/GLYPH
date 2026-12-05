import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 029", () => {
    expect(runGlyph("say 348 / 5").output)
        .toEqual(["69.6"]);
});
