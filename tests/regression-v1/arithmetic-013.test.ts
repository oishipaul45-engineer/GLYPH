import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 013", () => {
    expect(runGlyph("say 156 * 4").output)
        .toEqual(["624"]);
});
