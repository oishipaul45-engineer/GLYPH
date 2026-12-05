import type { Token } from "../lexer/token.js";

const units = new Map<string, string>([
  ["millimeter", "mm"], ["millimeters", "mm"],
  ["centimeter", "cm"], ["centimeters", "cm"],
  ["meter", "m"], ["meters", "m"],
  ["kilometer", "km"], ["kilometers", "km"],
  ["metre", "m"], ["metres", "m"],
  ["kilometre", "km"], ["kilometres", "km"],
  ["mm", "mm"], ["cm", "cm"], ["m", "m"], ["km", "km"],
  ["milligram", "mg"], ["milligrams", "mg"],
  ["gram", "g"], ["grams", "g"],
  ["kilogram", "kg"], ["kilograms", "kg"],
  ["mg", "mg"], ["g", "g"], ["kg", "kg"],
  ["second", "seconds"], ["seconds", "seconds"],
  ["minute", "minutes"], ["minutes", "minutes"],
  ["hour", "hours"], ["hours", "hours"],
  ["day", "days"], ["days", "days"]
]);

const currencies = new Map([
  ["rupee", "INR"], ["rupees", "INR"],
  ["dollar", "USD"], ["dollars", "USD"],
  ["euro", "EUR"], ["euros", "EUR"],
  ["pound", "GBP"], ["pounds", "GBP"],
  ["yen", "JPY"]
]);

function generated(
  original: Token,
  type: Token["type"],
  value: string
): Token {
  return { ...original, type, value };
}

export function normalizeMeasurements(tokens: Token[]): Token[] {
  const result: Token[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const current = tokens[i];
    const source = tokens[i + 1];
    const connector = tokens[i + 2];
    const target = tokens[i + 3];

    if (
      current.type === "NUMBER" &&
      source?.type === "IDENTIFIER" &&
      connector?.value === "in" &&
      connector.type === "KEYWORD" &&
      target?.type === "IDENTIFIER" &&
      units.has(source.value) &&
      units.has(target.value)
    ) {
      result.push(
        generated(current, "IDENTIFIER", "convert"),
        generated(current, "PUNCTUATION", "("),
        current,
        generated(current, "PUNCTUATION", ","),
        generated(current, "STRING", units.get(source.value)!),
        generated(current, "PUNCTUATION", ","),
        generated(current, "STRING", units.get(target.value)!),
        generated(current, "PUNCTUATION", ")")
      );

      i += 3;
      continue;
    }

    if (
      current.type === "NUMBER" &&
      source?.type === "IDENTIFIER" &&
      currencies.has(source.value)
    ) {
      const currency = currencies.get(source.value)!;

      result.push(
        generated(current, "IDENTIFIER", "money"),
        generated(current, "PUNCTUATION", "("),
        current
      );

      if (
        connector?.value === "after" &&
        connector.type === "OPERATOR" &&
        target?.type === "NUMBER"
      ) {
        result.push(connector, target);
        i += 2;
      }

      result.push(
        generated(current, "PUNCTUATION", ","),
        generated(current, "STRING", currency),
        generated(current, "PUNCTUATION", ")")
      );

      i++;
      continue;
    }

    result.push(current);
  }

  return result;
}
