export function callCollection(name, args) {
    function list(value) {
        if (!Array.isArray(value)) {
            throw new Error("This action needs a list.");
        }
        return value;
    }
    function arity(count) {
        if (args.length !== count) {
            throw new Error(`${name} needs ${count} values.`);
        }
    }
    switch (name) {
        case "sort": {
            arity(1);
            const values = [...list(args[0])];
            if (values.every(v => typeof v === "number")) {
                return values.sort((a, b) => Number(a) - Number(b));
            }
            if (values.every(v => typeof v === "string")) {
                return values.sort((a, b) => String(a).localeCompare(String(b)));
            }
            throw new Error("Sort needs a list of numbers or a list of text.");
        }
        case "unique":
            arity(1);
            return [...new Set(list(args[0]))];
        case "first":
            arity(1);
            return list(args[0])[0] ?? null;
        case "last":
            arity(1);
            return list(args[0]).at(-1) ?? null;
        case "at": {
            arity(2);
            const values = list(args[0]);
            const index = args[1];
            if (typeof index !== "number" ||
                !Number.isInteger(index) ||
                index < 1 ||
                index > values.length) {
                throw new Error("List positions start at 1. Choose a valid position.");
            }
            return values[index - 1];
        }
        case "append": {
            arity(2);
            const values = list(args[0]);
            if (values.length >= 10000) {
                throw new Error("This list is too large.");
            }
            return [...values, args[1]];
        }
        case "remove":
            arity(2);
            return list(args[0]).filter(value => value !== args[1]);
        case "count":
            arity(2);
            return list(args[0]).filter(value => value === args[1]).length;
        case "range": {
            arity(2);
            const [start, end] = args;
            if (typeof start !== "number" ||
                typeof end !== "number" ||
                !Number.isSafeInteger(start) ||
                !Number.isSafeInteger(end) ||
                Math.abs(end - start) > 9999) {
                throw new Error("Range needs whole numbers and at most 10000 items.");
            }
            const direction = start <= end ? 1 : -1;
            return Array.from({ length: Math.abs(end - start) + 1 }, (_, i) => start + i * direction);
        }
        case "split":
            arity(2);
            if (typeof args[0] !== "string" ||
                typeof args[1] !== "string") {
                throw new Error("Split needs two text values.");
            }
            return args[0].split(args[1], 10000);
        default:
            return undefined;
    }
}
