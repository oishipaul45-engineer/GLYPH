import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 036", () => {
    expect(runGlyph("say 432 + 2").output)
        .toEqual(["434"]);
});
