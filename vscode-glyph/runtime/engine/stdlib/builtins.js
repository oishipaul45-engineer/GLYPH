function numeric(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new Error("I expected a valid number.");
    }
    return value;
}
function numericList(args) {
    const values = args.length === 1 && Array.isArray(args[0])
        ? args[0]
        : args;
    if (!values.length) {
        throw new Error("Please provide at least one number.");
    }
    return values.map(numeric);
}
function arity(args, count) {
    if (args.length !== count) {
        throw new Error(`This action needs exactly ${count} values.`);
    }
}
function text(value) {
    if (typeof value !== "string") {
        throw new Error("I expected text.");
    }
    return value;
}
export function callBuiltin(name, args) {
    switch (name) {
        case "maximum":
            return numericList(args).reduce((a, b) => Math.max(a, b));
        case "minimum":
            return numericList(args).reduce((a, b) => Math.min(a, b));
        case "sum":
            return numericList(args).reduce((a, b) => a + b, 0);
        case "average": {
            const values = numericList(args);
            return values.reduce((a, b) => a + b, 0) / values.length;
        }
        case "power": {
            arity(args, 2);
            const result = Math.pow(numeric(args[0]), numeric(args[1]));
            if (!Number.isFinite(result)) {
                throw new Error("The result is outside the supported number range.");
            }
            return result;
        }
        case "factorial": {
            arity(args, 1);
            const n = numeric(args[0]);
            if (!Number.isInteger(n) || n < 0 || n > 170) {
                throw new Error("Factorial needs a whole number from 0 to 170.");
            }
            let result = 1;
            for (let i = 2; i <= n; i++)
                result *= i;
            return result;
        }
        case "reverse": {
            arity(args, 1);
            if (Array.isArray(args[0])) {
                return [...args[0]].reverse();
            }
            return Array.from(text(args[0])).reverse().join("");
        }
        case "contains": {
            arity(args, 2);
            if (Array.isArray(args[0])) {
                return args[0].includes(args[1]);
            }
            return text(args[0]).includes(text(args[1]));
        }
        case "join": {
            arity(args, 2);
            if (!Array.isArray(args[0])) {
                throw new Error("Join needs a list.");
            }
            const result = args[0].map(String).join(text(args[1]));
            if (result.length > 100000) {
                throw new Error("The resulting text is too long.");
            }
            return result;
        }
        case "trim":
            arity(args, 1);
            return text(args[0]).trim();
        case "floor":
            arity(args, 1);
            return Math.floor(numeric(args[0]));
        case "ceil":
            arity(args, 1);
            return Math.ceil(numeric(args[0]));
        default:
            return undefined;
    }
}
