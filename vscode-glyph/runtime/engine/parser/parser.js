export class Parser {
    position = 0;
    tokens;
    constructor(tokens) {
        this.tokens = tokens;
    }
    current() {
        return this.tokens[this.position];
    }
    advance() {
        const token = this.current();
        if (token.type !== "EOF")
            this.position++;
        return token;
    }
    check(value) {
        const t = this.current();
        return t.type !== "STRING" &&
            t.type !== "NUMBER" &&
            t.value === value;
    }
    match(value) {
        if (!this.check(value))
            return false;
        this.advance();
        return true;
    }
    expect(value) {
        if (!this.check(value)) {
            throw new Error(`Line ${this.current().line}: Expected '${value}', but found '${this.current().value || "end of file"}'.`);
        }
        return this.advance();
    }
    identifier() {
        const token = this.current();
        if (token.type !== "IDENTIFIER") {
            throw new Error(`Line ${token.line}: Please provide a variable name.`);
        }
        return this.advance().value;
    }
    skipLines() {
        while (this.current().type === "NEWLINE")
            this.advance();
    }
    endLine() {
        if (this.current().type !== "NEWLINE" &&
            this.current().type !== "EOF") {
            throw new Error(`Line ${this.current().line}: Please start a new line.`);
        }
        this.skipLines();
    }
    parse() {
        return { kind: "Program", body: this.block([]) };
    }
    block(stops) {
        const body = [];
        this.skipLines();
        while (this.current().type !== "EOF" &&
            !stops.some(stop => this.check(stop))) {
            body.push(this.statement());
            this.endLine();
        }
        return body;
    }
    statement() {
        const line = this.current().line;
        if (this.match("action")) {
            const name = this.identifier();
            const params = [];
            this.expect("(");
            if (!this.check(")")) {
                do {
                    const param = this.identifier();
                    if (params.includes(param)) {
                        throw new Error(`Line ${line}: Duplicate parameter '${param}'.`);
                    }
                    params.push(param);
                } while (this.match(","));
            }
            this.expect(")");
            this.endLine();
            const body = this.block(["end"]);
            this.expect("end");
            return {
                kind: "Action",
                name,
                params,
                body,
                line
            };
        }
        if (this.match("return")) {
            return {
                kind: "Return",
                value: this.expression(),
                line
            };
        }
        if (this.match("say")) {
            return { kind: "Say", value: this.expression(), line };
        }
        if (this.match("if")) {
            const condition = this.expression();
            this.endLine();
            const body = this.block(["else", "end"]);
            let otherwise = [];
            if (this.match("else")) {
                this.endLine();
                otherwise = this.block(["end"]);
            }
            this.expect("end");
            return { kind: "If", condition, body, otherwise, line };
        }
        if (this.match("repeat")) {
            const count = this.expression();
            this.expect("times");
            this.endLine();
            const body = this.block(["end"]);
            this.expect("end");
            return { kind: "Repeat", count, body, line };
        }
        if (this.match("while")) {
            const condition = this.expression();
            this.endLine();
            const body = this.block(["end"]);
            this.expect("end");
            return { kind: "While", condition, body, line };
        }
        if (this.match("for")) {
            const name = this.identifier();
            this.expect("in");
            const iterable = this.expression();
            this.endLine();
            const body = this.block(["end"]);
            this.expect("end");
            return { kind: "For", name, iterable, body, line };
        }
        if (this.current().type === "IDENTIFIER" &&
            this.tokens[this.position + 1]?.type === "OPERATOR" &&
            this.tokens[this.position + 1]?.value === "=") {
            const name = this.advance().value;
            this.advance();
            return { kind: "Assign", name, value: this.expression(), line };
        }
        return { kind: "Expression", value: this.expression(), line };
    }
    expression(min = 0) {
        let left = this.primary();
        const precedence = {
            or: 1,
            "after": 4,
            and: 2,
            "==": 3,
            "!=": 3,
            ">": 4,
            "<": 4,
            ">=": 4,
            "<=": 4,
            "+": 5,
            "-": 5,
            "*": 6,
            "/": 6,
            "%": 6
        };
        while (true) {
            const token = this.current();
            if (token.type !== "OPERATOR" && token.type !== "KEYWORD")
                break;
            const op = token.value;
            const priority = Object.prototype.hasOwnProperty.call(precedence, op)
                ? precedence[op]
                : undefined;
            if (priority === undefined || priority < min)
                break;
            this.advance();
            const right = this.expression(priority + 1);
            left = { kind: "Binary", left, operator: op, right };
        }
        return left;
    }
    primary() {
        const token = this.advance();
        if (token.type === "KEYWORD" && token.value === "ask") {
            return {
                kind: "Call",
                name: "ask",
                args: [this.expression(7)]
            };
        }
        if (token.type === "NUMBER") {
            return { kind: "Literal", value: Number(token.value) };
        }
        if (token.type === "STRING") {
            return { kind: "Literal", value: token.value };
        }
        if (token.type === "KEYWORD") {
            if (token.value === "true")
                return { kind: "Literal", value: true };
            if (token.value === "false")
                return { kind: "Literal", value: false };
            if (token.value === "nothing")
                return { kind: "Literal", value: null };
        }
        if ((token.type === "OPERATOR" && token.value === "-") ||
            (token.type === "KEYWORD" && token.value === "not")) {
            return {
                kind: "Unary",
                operator: token.value,
                operand: this.expression(7)
            };
        }
        if (token.type === "PUNCTUATION" && token.value === "(") {
            const value = this.expression();
            this.expect(")");
            return value;
        }
        if (token.type === "PUNCTUATION" && token.value === "[") {
            const items = [];
            if (!this.check("]")) {
                do {
                    items.push(this.expression());
                } while (this.match(","));
            }
            this.expect("]");
            return { kind: "List", items };
        }
        if (token.type === "IDENTIFIER") {
            if (this.match("(")) {
                const args = [];
                if (!this.check(")")) {
                    do {
                        args.push(this.expression());
                    } while (this.match(","));
                }
                this.expect(")");
                return { kind: "Call", name: token.value, args };
            }
            return { kind: "Variable", name: token.value };
        }
        throw new Error(`Line ${token.line}: I don't understand '${token.value || "end of file"}'.`);
    }
}
