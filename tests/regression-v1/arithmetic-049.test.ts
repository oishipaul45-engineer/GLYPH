import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 049", () => {
    expect(runGlyph("say 588 / 5").output)
        .toEqual(["117.6"]);
});
