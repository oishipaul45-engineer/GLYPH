import fs from "node:fs";
import { runGlyph } from "./runtime/engine/index.js";

try {
    const request = JSON.parse(
        fs.readFileSync(0, "utf8")
    );

    const source = request.source.replace(/^\uFEFF/, "");

    const result = runGlyph(
        source,
        request.inputs || []
    );

    console.log(JSON.stringify({
        success: true,
        output: result.output,
        steps: result.steps
    }));

} catch (error) {
    console.log(JSON.stringify({
        success: false,
        error: error instanceof Error
            ? error.message
            : String(error)
    }));
}
