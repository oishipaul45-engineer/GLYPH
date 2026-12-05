const operators = {
    "+": "plus",
    "-": "minus",
    "*": "multiplied by",
    "/": "divided by",
    "%": "remainder of division by",
    ">": "greater than",
    "<": "less than",
    ">=": "greater than or equal to",
    "<=": "less than or equal to",
    "==": "equal to",
    "!=": "not equal to",
    "and": "and",
    "or": "or",
    "after": "after a discount of"
};
function describe(expression) {
    switch (expression.kind) {
        case "Literal":
            return typeof expression.value === "string"
                ? `"${expression.value}"`
                : String(expression.value);
        case "Variable":
            return expression.name;
        case "Binary":
            return `${describe(expression.left)} ${operators[expression.operator] ?? expression.operator} ${describe(expression.right)}`;
        case "Unary":
            return `${expression.operator} ${describe(expression.operand)}`;
        case "List":
            return `a list containing ${expression.items.map(describe).join(", ")}`;
        case "Call":
            return `the result of ${expression.name}(${expression.args.map(describe).join(", ")})`;
    }
}
export function explainProgram(program) {
    const explanations = [];
    function visit(statement, depth = 0) {
        let description = "";
        switch (statement.kind) {
            case "Assign":
                description = `Store ${describe(statement.value)} in a variable called ${statement.name}.`;
                break;
            case "Say":
                description = `Display ${describe(statement.value)}.`;
                break;
            case "If":
                description = `Check whether ${describe(statement.condition)}.`;
                break;
            case "Repeat":
                description = `Repeat the following instructions ${describe(statement.count)} times.`;
                break;
            case "While":
                description = `Keep repeating while ${describe(statement.condition)} is true.`;
                break;
            case "For":
                description = `Visit every item in ${describe(statement.iterable)}, calling each item ${statement.name}.`;
                break;
            case "Action":
                description = `Define a reusable action called ${statement.name} with parameters: ${statement.params.join(", ") || "none"}.`;
                break;
            case "Return":
                description = `Return ${describe(statement.value)} to the caller.`;
                break;
            case "Expression":
                description = `Evaluate ${describe(statement.value)}.`;
                break;
        }
        explanations.push({
            line: statement.line,
            depth,
            description
        });
        if (statement.kind === "If") {
            statement.body.forEach(item => visit(item, depth + 1));
            if (statement.otherwise.length) {
                explanations.push({
                    line: statement.line,
                    depth,
                    description: "Otherwise, execute the alternative instructions."
                });
                statement.otherwise.forEach(item => visit(item, depth + 1));
            }
        }
        if (statement.kind === "Repeat" ||
            statement.kind === "While" ||
            statement.kind === "For" ||
            statement.kind === "Action") {
            statement.body.forEach(item => visit(item, depth + 1));
        }
    }
    program.body.forEach(statement => visit(statement));
    return explanations;
}
