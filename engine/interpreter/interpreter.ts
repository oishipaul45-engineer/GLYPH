import type { Expression, Statement, Program } from "../ast/nodes.js";
import { Environment } from "../runtime/environment.js";
import type { Value } from "../runtime/environment.js";

export interface Trace {
  step: number;
  line: number;
  operation: string;
  memory: Record<string, Value>;
  output: string[];
}

function display(value: Value): string {
  if (value === null) return "nothing";
  if (Array.isArray(value)) {
    return "[" + value.map(display).join(", ") + "]";
  }
  return String(value);
}

export class Interpreter {
  private environment = new Environment();
  private output: string[] = [];
  private traces: Trace[] = [];
  private steps = 0;
  private maxSteps = 10000;
  private maxOutput = 100000;
  private outputSize = 0;

  run(program: Program) {
    this.environment = new Environment();
    this.output = [];
    this.traces = [];
    this.steps = 0;
    this.outputSize = 0;

    this.executeBlock(program.body);

    return {
      output: this.output,
      memory: this.environment.snapshot(),
      traces: this.traces,
      steps: this.steps
    };
  }

  private tick(): void {
    this.steps++;

    if (this.steps > this.maxSteps) {
      throw new Error(
        "Your program reached its execution limit. Check for a loop that never ends."
      );
    }
  }

  private trace(statement: Statement): void {
    if (this.traces.length >= 500) return;

    this.traces.push({
      step: this.steps,
      line: statement.line,
      operation: statement.kind,
      memory: this.environment.snapshot(),
      output: [...this.output]
    });
  }

  private executeBlock(body: Statement[]): void {
    for (const statement of body) this.execute(statement);
  }

  private execute(statement: Statement): void {
    this.tick();

    try {
      switch (statement.kind) {
        case "Assign":
          this.environment.set(
            statement.name,
            this.evaluate(statement.value)
          );
          break;

        case "Say": {
          const text = display(this.evaluate(statement.value));
          this.outputSize += text.length;

          if (this.outputSize > this.maxOutput) {
            throw new Error("Your program produced too much output.");
          }

          this.output.push(text);
          break;
        }

        case "If":
          this.executeBlock(
            this.truth(this.evaluate(statement.condition))
              ? statement.body
              : statement.otherwise
          );
          break;

        case "Repeat": {
          const count = this.number(this.evaluate(statement.count));

          if (!Number.isInteger(count) || count < 0) {
            throw new Error("Repeat needs a positive whole number or zero.");
          }

          for (let i = 0; i < count; i++) {
            this.tick();
            this.executeBlock(statement.body);
          }
          break;
        }

        case "While":
          while (this.truth(this.evaluate(statement.condition))) {
            this.tick();
            this.executeBlock(statement.body);
          }
          break;

        case "For": {
          const items = this.evaluate(statement.iterable);

          if (!Array.isArray(items)) {
            throw new Error("A for loop needs a list of items.");
          }

          for (const item of items) {
            this.tick();
            this.environment.set(statement.name, item);
            this.executeBlock(statement.body);
          }
          break;
        }

        case "Expression":
          this.evaluate(statement.value);
          break;
      }

      this.trace(statement);
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : String(error);

      if (message.startsWith("Line ")) throw error;

      throw new Error(`Line ${statement.line}: ${message}`);
    }
  }

  private truth(value: Value): boolean {
    if (Array.isArray(value)) return value.length > 0;
    return Boolean(value);
  }

  private number(value: Value): number {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("I expected a number. Try number(value).");
    }
    return value;
  }

  private evaluate(expression: Expression): Value {
    switch (expression.kind) {
      case "Literal":
        return expression.value;

      case "Variable":
        return this.environment.get(expression.name);

      case "List":
        return expression.items.map(item => this.evaluate(item));

      case "Unary": {
        const value = this.evaluate(expression.operand);

        if (expression.operator === "not") return !this.truth(value);
        if (expression.operator === "-") return -this.number(value);

        throw new Error("Unknown operation.");
      }

      case "Binary": {
        const left = this.evaluate(expression.left);

        if (expression.operator === "and") {
          return this.truth(left) &&
            this.truth(this.evaluate(expression.right));
        }

        if (expression.operator === "or") {
          return this.truth(left) ||
            this.truth(this.evaluate(expression.right));
        }

        const right = this.evaluate(expression.right);

        switch (expression.operator) {
          case "+":
            if (typeof left === "string" && typeof right === "string") {
              if (left.length + right.length > this.maxOutput) {
                throw new Error("This text is too long.");
              }
              return left + right;
            }

            if (typeof left === "string" || typeof right === "string") {
              throw new Error(
                "You tried to add text and another type. Use text(value) or number(value) first."
              );
            }

            return this.number(left) + this.number(right);

          case "after": return this.number(left) * (1 - this.number(right));
          case "-": return this.number(left) - this.number(right);
          case "*": return this.number(left) * this.number(right);

          case "/": {
            const divisor = this.number(right);
            if (divisor === 0) throw new Error("You cannot divide by zero.");
            return this.number(left) / divisor;
          }

          case "%": {
            const divisor = this.number(right);
            if (divisor === 0) throw new Error("You cannot divide by zero.");
            return this.number(left) % divisor;
          }

          case "==": return left === right;
          case "!=": return left !== right;
          case ">": return this.number(left) > this.number(right);
          case "<": return this.number(left) < this.number(right);
          case ">=": return this.number(left) >= this.number(right);
          case "<=": return this.number(left) <= this.number(right);
        }

        throw new Error("Unknown operator.");
      }

      case "Call": {
        const args = expression.args.map(arg => this.evaluate(arg));
        return this.call(expression.name, args);
      }
    }
  }

  private call(name: string, args: Value[]): Value {
    const value = args[0] ?? null;

    if (args.length !== 1) {
      throw new Error(`${name} needs exactly one value.`);
    }

    switch (name) {
      case "text":
        return display(value);

      case "number": {
        if (typeof value !== "number" && typeof value !== "string") {
          throw new Error("This value cannot become a number.");
        }

        if (typeof value === "string" && value.trim() === "") {
          throw new Error("Empty text cannot become a number.");
        }

        const result = Number(value);

        if (!Number.isFinite(result)) {
          throw new Error("This value cannot become a number.");
        }

        return result;
      }

      case "length":
        if (typeof value === "string" || Array.isArray(value)) {
          return value.length;
        }
        throw new Error("length works with text and lists.");

      case "upper":
        if (typeof value !== "string") throw new Error("upper needs text.");
        return value.toUpperCase();

      case "lower":
        if (typeof value !== "string") throw new Error("lower needs text.");
        return value.toLowerCase();

      case "round": return Math.round(this.number(value));
      case "abs": return Math.abs(this.number(value));

      case "sqrt": {
        const n = this.number(value);
        if (n < 0) throw new Error("sqrt needs a non-negative number.");
        return Math.sqrt(n);
      }

      default:
        throw new Error(`I don't know an action called '${name}'.`);
    }
  }
}

