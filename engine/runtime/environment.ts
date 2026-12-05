import { suggest } from "../diagnostics/suggestions.js";

export type Value =
  | string
  | number
  | boolean
  | null
  | Value[];

export class Environment {
  private variables = new Map<string, Value>();

  set(name: string, value: Value): void {
    this.variables.set(name, value);
  }

  get(name: string): Value {
    if (!this.variables.has(name)) {
      const correction = suggest(
        name,
        [...this.variables.keys()]
      );

      if (correction) {
        throw new Error(
          `I cannot find '${name}'. Did you mean '${correction}'? Try: say ${correction}`
        );
      }

      throw new Error(
        `I cannot find '${name}'. Create this variable before using it.`
      );
    }

    return this.variables.get(name)!;
  }

  snapshot(): Record<string, Value> {
    return Object.fromEntries(this.variables);
  }
}
