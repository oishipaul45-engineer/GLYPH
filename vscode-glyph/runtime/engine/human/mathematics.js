export function normalizeMath(tokens) {
    const result = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        const next = tokens[i + 1];
        const previous = tokens[i - 1];
        const word = token.type === "IDENTIFIER" ||
            token.type === "KEYWORD";
        if (word &&
            next?.value === "by" &&
            next.type === "IDENTIFIER" &&
            ["multiplied", "divided"].includes(token.value)) {
            result.push({
                ...token,
                type: "OPERATOR",
                value: token.value === "multiplied" ? "*" : "/"
            });
            i++;
            continue;
        }
        const operators = new Map([
            ["plus", "+"],
            ["minus", "-"],
            ["of", "*"],
            ["after", "after"]
        ]);
        if (word && operators.has(token.value)) {
            result.push({
                ...token,
                type: "OPERATOR",
                value: operators.get(token.value)
            });
            continue;
        }
        if (token.type === "OPERATOR" &&
            token.value === "%" &&
            previous?.type === "NUMBER" &&
            token.column === previous.column + previous.value.length) {
            const following = tokens[i + 1];
            const remainder = following?.type === "NUMBER" ||
                following?.type === "STRING" ||
                (following?.type === "IDENTIFIER" &&
                    !operators.has(following.value) &&
                    !["multiplied", "divided"].includes(following.value)) ||
                (following?.type === "PUNCTUATION" &&
                    ["(", "["].includes(following.value));
            if (!remainder) {
                const last = result[result.length - 1];
                if (last?.type === "NUMBER") {
                    last.value = String(Number(last.value) / 100);
                    continue;
                }
            }
        }
        result.push({ ...token });
    }
    return result;
}
