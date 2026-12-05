import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 040", () => {
    expect(runGlyph("say 480 % 1").output)
        .toEqual(["0"]);
});
