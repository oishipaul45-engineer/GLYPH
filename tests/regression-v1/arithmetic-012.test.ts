import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 012", () => {
    expect(runGlyph("say 144 - 3").output)
        .toEqual(["141"]);
});
