import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 035", () => {
    expect(runGlyph("say 420 % 1").output)
        .toEqual(["0"]);
});
