import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 034", () => {
    expect(runGlyph("say 408 / 5").output)
        .toEqual(["81.6"]);
});
