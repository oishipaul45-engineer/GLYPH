import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 002", () => {
    expect(runGlyph("say 24 - 3").output)
        .toEqual(["21"]);
});
