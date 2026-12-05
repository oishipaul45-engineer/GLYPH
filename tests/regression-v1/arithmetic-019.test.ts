import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 019", () => {
    expect(runGlyph("say 228 / 5").output)
        .toEqual(["45.6"]);
});
