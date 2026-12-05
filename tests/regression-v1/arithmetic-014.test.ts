import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 014", () => {
    expect(runGlyph("say 168 / 5").output)
        .toEqual(["33.6"]);
});
