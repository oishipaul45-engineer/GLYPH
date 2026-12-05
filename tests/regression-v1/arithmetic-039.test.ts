import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 039", () => {
    expect(runGlyph("say 468 / 5").output)
        .toEqual(["93.6"]);
});
