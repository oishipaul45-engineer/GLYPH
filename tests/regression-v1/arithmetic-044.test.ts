import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 044", () => {
    expect(runGlyph("say 528 / 5").output)
        .toEqual(["105.6"]);
});
