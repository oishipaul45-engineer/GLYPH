import { callDrawing } from "../stdlib/drawing.js";
import { callRecord } from "../stdlib/records.js";
import { callCollection } from "../stdlib/collections.js";
import { suggest } from "../diagnostics/suggestions.js";
import { callBuiltin } from "../stdlib/builtins.js";
import { convert, formatMoney } from "../stdlib/measurements.js";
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
  if (typeof value === "object" && value !== null) {
    return JSON.stringify(value);
  }

  return String(value);
}

class ReturnSignal {
  value: Value;

  constructor(value: Value) {
    this.value = value;
  }
}

interface GlyphAction {
  params: string[];
  body: Statement[];
  environment: Environment;
}

export class Interpreter {
  private environment = new Environment();
  private actions = new Map<string, GlyphAction>();
  private callDepth = 0;
  private inputs: string[] = [];

  constructor(inputs: string[] = []) {
    this.inputs = [...inputs];
  }
  private output: string[] = [];
  private traces: Trace[] = [];
  private steps = 0;
  private maxSteps = 10000;
  private evaluationDepth = 0;
  private maxOutput = 100000;
  private outputSize = 0;

  run(program: Program) {
    this.environment = new Environment();
    this.actions.clear();
    this.callDepth = 0;
    this.output = [];
    this.traces = [];
    this.steps = 0;
    this.evaluationDepth = 0;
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
        case "Action":
          this.actions.set(statement.name, {
            params: statement.params,
            body: statement.body,
            environment: this.environment
          });
          break;

        case "Return":
          if (this.callDepth === 0) {
            throw new Error("Return must be inside an action.");
          }

          throw new ReturnSignal(
            this.evaluate(statement.value)
          );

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
      if (error instanceof ReturnSignal) throw error;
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
    this.tick();

    if (this.evaluationDepth >= 128) {
      throw new Error("This expression is too deeply nested.");
    }

    this.evaluationDepth++;

    try {
      return this.evaluateExpression(expression);
    } finally {
      this.evaluationDepth--;
    }
  }

  private evaluateExpression(expression: Expression): Value {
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
    const action = this.actions.get(name);

    if (action) {
      if (args.length !== action.params.length) {
        throw new Error(
          `${name} expects ${action.params.length} values.`
        );
      }

      if (this.callDepth >= 64) {
        throw new Error("Too many nested action calls.");
      }

      const previous = this.environment;
      this.environment = new Environment(action.environment);
      this.callDepth++;

      try {
        action.params.forEach((param, i) => {
          this.environment.set(param, args[i]);
        });

        this.executeBlock(action.body);

        return null;
      } catch (error) {
        if (error instanceof ReturnSignal) {
          return error.value;
        }

        throw error;
      } finally {
        this.environment = previous;
        this.callDepth--;
      }
    }

    if (name === "ask") {
      if (args.length !== 1 || typeof args[0] !== "string") {
        throw new Error("Ask needs one question written as text.");
      }

      if (this.inputs.length === 0) {
        throw new Error(`Input needed: ${args[0]}`);
      }

      return this.inputs.shift()!;
    }

    if (name === "convert") {
      if (
        args.length !== 3 ||
        typeof args[1] !== "string" ||
        typeof args[2] !== "string"
      ) {
        throw new Error('Use convert(amount, "from", "to").');
      }

      return convert(this.number(args[0]), args[1], args[2]);
    }

    if (name === "money") {
      if (args.length !== 2 || typeof args[1] !== "string") {
        throw new Error('Use money(amount, "INR").');
      }

      return formatMoney(this.number(args[0]), args[1]);
    }

    const drawing = callDrawing(name, args);
    if (drawing !== undefined) return drawing;

    const recordResult = callRecord(name, args);
    if (recordResult !== undefined) return recordResult;

    const collection = callCollection(name, args);
    if (collection !== undefined) return collection;

    const builtin = callBuiltin(name, args);
    if (builtin !== undefined) return builtin;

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
        {
  const correction = suggest(name, [
    ...this.actions.keys(),
    "ask", "text", "number", "length",
    "upper", "lower", "round", "abs",
    "sqrt", "convert", "money",
    "maximum", "minimum", "average",
    "sum", "power", "factorial",
    "reverse", "contains", "join",
    "trim", "floor", "ceil"
  ]);

  throw new Error(
    `I don't know an action called '${name}'.` +
    (correction ? ` Did you mean '${correction}'?` : "")
  );
}
    }
  }
}









