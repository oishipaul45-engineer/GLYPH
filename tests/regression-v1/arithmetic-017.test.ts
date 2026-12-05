import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 017", () => {
    expect(runGlyph("say 204 - 3").output)
        .toEqual(["201"]);
});
