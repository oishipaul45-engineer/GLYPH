import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 046", () => {
    expect(runGlyph("say 552 + 2").output)
        .toEqual(["554"]);
});
