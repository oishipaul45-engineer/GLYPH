import { it, expect } from "vitest";
import { runGlyph } from "../../engine/index.js";

it("evaluates arithmetic regression 031", () => {
    expect(runGlyph("say 372 + 2").output)
        .toEqual(["374"]);
});
