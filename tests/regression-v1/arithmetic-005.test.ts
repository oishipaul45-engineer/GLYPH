import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 005", () => {
    expect(runGlyph("say 60 % 1").output)
        .toEqual(["0"]);
});
