import { KEYWORDS } from "./token.js";
export function tokenize(source) {
    source = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    const tokens = [];
    let i = 0;
    let line = 1;
    let column = 1;
    function advance() {
        const char = source[i++];
        if (char === "\n") {
            line++;
            column = 1;
        }
        else {
            column++;
        }
        return char;
    }
    while (i < source.length) {
        const char = source[i];
        const startLine = line;
        const startColumn = column;
        function add(type, value) {
            tokens.push({
                type,
                value,
                line: startLine,
                column: startColumn
            });
        }
        if (char === " " || char === "\t") {
            advance();
            continue;
        }
        if (char === "\n") {
            add("NEWLINE", "\n");
            advance();
            continue;
        }
        if (char === "#" ||
            (char === "/" && source[i + 1] === "/")) {
            while (i < source.length && source[i] !== "\n") {
                advance();
            }
            continue;
        }
        if (char === '"' || char === "'") {
            const quote = advance();
            let value = "";
            while (i < source.length &&
                source[i] !== quote &&
                source[i] !== "\n") {
                if (source[i] === "\\") {
                    advance();
                    if (i >= source.length || source[i] === "\n") {
                        throw new Error(`Line ${line}: Incomplete escape in text.`);
                    }
                    const escaped = advance();
                    const escapes = {
                        n: "\n",
                        t: "\t",
                        "\\": "\\",
                        '"': '"',
                        "'": "'"
                    };
                    if (!(escaped in escapes)) {
                        throw new Error(`Line ${line}: Unknown text escape.`);
                    }
                    value += escapes[escaped];
                }
                else {
                    value += advance();
                }
            }
            if (source[i] !== quote) {
                throw new Error(`Line ${startLine}: Your text needs a closing quotation mark.`);
            }
            advance();
            add("STRING", value);
            continue;
        }
        if (/[0-9]/.test(char)) {
            let value = "";
            while (i < source.length && /[0-9]/.test(source[i])) {
                value += advance();
            }
            if (source[i] === "." &&
                i + 1 < source.length &&
                /[0-9]/.test(source[i + 1])) {
                value += advance();
                while (i < source.length && /[0-9]/.test(source[i])) {
                    value += advance();
                }
            }
            add("NUMBER", value);
            continue;
        }
        if (/[\p{L}_]/u.test(char)) {
            let value = "";
            while (i < source.length &&
                /[\p{L}\p{M}\p{N}_]/u.test(source[i])) {
                value += advance();
            }
            add(KEYWORDS.has(value) ? "KEYWORD" : "IDENTIFIER", value);
            continue;
        }
        const pair = source.slice(i, i + 2);
        if (["==", "!=", ">=", "<="].includes(pair)) {
            advance();
            advance();
            add("OPERATOR", pair);
            continue;
        }
        if ("+-*/%=<>!".includes(char)) {
            add("OPERATOR", advance());
            continue;
        }
        if ("()[]{},:".includes(char)) {
            add("PUNCTUATION", advance());
            continue;
        }
        throw new Error(`Line ${line}, column ${column}: I don't understand '${char}'.`);
    }
    tokens.push({
        type: "EOF",
        value: "",
        line,
        column
    });
    return tokens;
}
