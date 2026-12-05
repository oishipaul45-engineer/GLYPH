import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 027", () => {
    expect(runGlyph("say 324 - 3").output)
        .toEqual(["321"]);
});
