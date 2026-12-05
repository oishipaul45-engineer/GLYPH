import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 020", () => {
    expect(runGlyph("say 240 % 1").output)
        .toEqual(["0"]);
});
