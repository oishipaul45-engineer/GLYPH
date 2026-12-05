import { suggest } from "../diagnostics/suggestions.js";

export type Value =
  | string
  | number
  | boolean
  | null
  | Value[] | { [key: string]: Value };

export class Environment {
  private variables = new Map<string, Value>();
  private parent?: Environment;

  constructor(parent?: Environment) {
    this.parent = parent;
  }

  set(name: string, value: Value): void {
    this.variables.set(name, value);
  }

  has(name: string): boolean {
    return this.variables.has(name) ||
      Boolean(this.parent?.has(name));
  }

  get(name: string): Value {
    if (this.variables.has(name)) {
      return this.variables.get(name)!;
    }

    if (this.parent?.has(name)) {
      return this.parent.get(name);
    }

    const correction = suggest(
      name,
      Object.keys(this.snapshot())
    );

    if (correction) {
      throw new Error(
        `I cannot find '${name}'. Did you mean '${correction}'?`
      );
    }

    throw new Error(
      `I cannot find '${name}'. Create it before using it.`
    );
  }

  snapshot(): Record<string, Value> {
    return {
      ...this.parent?.snapshot(),
      ...Object.fromEntries(this.variables)
    };
  }
}

