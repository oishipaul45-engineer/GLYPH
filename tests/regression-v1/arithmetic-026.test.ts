import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 026", () => {
    expect(runGlyph("say 312 + 2").output)
        .toEqual(["314"]);
});
