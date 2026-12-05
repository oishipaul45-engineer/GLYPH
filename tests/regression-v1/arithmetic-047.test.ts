import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 047", () => {
    expect(runGlyph("say 564 - 3").output)
        .toEqual(["561"]);
});
