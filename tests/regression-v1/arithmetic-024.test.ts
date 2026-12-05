import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 024", () => {
    expect(runGlyph("say 288 / 5").output)
        .toEqual(["57.6"]);
});
