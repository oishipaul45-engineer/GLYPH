import { normalizeMeasurements } from "./human/measurements.js";
import { tokenize } from "./lexer/lexer.js";
import { Parser } from "./parser/parser.js";
import { Interpreter } from "./interpreter/interpreter.js";
import { normalizeLanguage } from "./human/multilingual.js";
import { normalizeMath } from "./human/mathematics.js";
export { tokenize, Parser, Interpreter, normalizeLanguage, normalizeMath };
export function runGlyph(source, inputs = []) {
    if (source.length > 100000) {
        throw new Error("This program is too large. Please use fewer than 100000 characters.");
    }
    const normalized = normalizeLanguage(source);
    const tokens = normalizeMeasurements(normalizeMath(tokenize(normalized)));
    const ast = new Parser(tokens).parse();
    const result = new Interpreter(inputs).run(ast);
    return {
        tokens,
        ast,
        ...result
    };
}
