import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 001", () => {
    expect(runGlyph("say 12 + 2").output)
        .toEqual(["14"]);
});
