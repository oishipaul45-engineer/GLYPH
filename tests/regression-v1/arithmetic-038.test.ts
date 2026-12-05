import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 038", () => {
    expect(runGlyph("say 456 * 4").output)
        .toEqual(["1824"]);
});
