import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 015", () => {
    expect(runGlyph("say 180 % 1").output)
        .toEqual(["0"]);
});
