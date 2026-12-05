import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 041", () => {
    expect(runGlyph("say 492 + 2").output)
        .toEqual(["494"]);
});
