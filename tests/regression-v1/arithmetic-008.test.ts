import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 008", () => {
    expect(runGlyph("say 96 * 4").output)
        .toEqual(["384"]);
});
