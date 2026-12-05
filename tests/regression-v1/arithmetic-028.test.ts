import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 028", () => {
    expect(runGlyph("say 336 * 4").output)
        .toEqual(["1344"]);
});
