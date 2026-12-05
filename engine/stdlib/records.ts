import type { Value } from "../runtime/environment.js";

type GlyphRecord = Record<string, Value>;

function isRecord(value: Value): value is GlyphRecord {
  return value !== null &&
    typeof value === "object" &&
    !Array.isArray(value);
}

function recordValue(value: Value): GlyphRecord {
  if (!isRecord(value)) {
    throw new Error("I expected a record.");
  }

  return value;
}

function keyValue(value: Value): string {
  if (typeof value !== "string") {
    throw new Error("A record key must be text.");
  }

  return value;
}

function arity(args: Value[], count: number) {
  if (args.length !== count) {
    throw new Error(`This action needs ${count} values.`);
  }
}

export function callRecord(
  name: string,
  args: Value[]
): Value | undefined {

  switch (name) {
    case "record": {
      if (args.length % 2 !== 0) {
        throw new Error("Records need matching keys and values.");
      }

      if (args.length > 2000) {
        throw new Error("This record is too large.");
      }

      const result: GlyphRecord = Object.create(null);

      for (let i = 0; i < args.length; i += 2) {
        result[keyValue(args[i])] = args[i + 1];
      }

      return result;
    }

    case "get": {
      arity(args, 2);
      const item = recordValue(args[0]);
      const key = keyValue(args[1]);

      if (!Object.hasOwn(item, key)) {
        throw new Error(`This record has no key called '${key}'.`);
      }

      return item[key];
    }

    case "put": {
      arity(args, 3);

      const result: GlyphRecord = Object.assign(
        Object.create(null),
        recordValue(args[0])
      );

      result[keyValue(args[1])] = args[2];

      if (Object.keys(result).length > 1000) {
        throw new Error("This record is too large.");
      }

      return result;
    }

    case "keys":
      arity(args, 1);
      return Object.keys(recordValue(args[0]));

    case "values":
      arity(args, 1);
      return Object.values(recordValue(args[0]));

    case "has":
      arity(args, 2);
      return Object.hasOwn(
        recordValue(args[0]),
        keyValue(args[1])
      );

    case "deleteKey": {
      arity(args, 2);

      const result: GlyphRecord = Object.assign(
        Object.create(null),
        recordValue(args[0])
      );

      delete result[keyValue(args[1])];
      return result;
    }

    default:
      return undefined;
  }
}
