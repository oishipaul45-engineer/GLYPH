import { describe, it, expect } from "vitest";
import { tokenize } from "../engine/index.js";

describe("GLYPH Lexer", () => {
  it("recognizes keywords", () => {
    expect(tokenize("say")[0].type).toBe("KEYWORD");
  });

  it("recognizes numbers", () => {
    expect(tokenize("100")[0].value).toBe("100");
  });

  it("recognizes decimal numbers", () => {
    expect(tokenize("3.14")[0].value).toBe("3.14");
  });

  it("recognizes strings", () => {
    expect(tokenize('say "Hello"')[1].value).toBe("Hello");
  });

  it("recognizes variables", () => {
    expect(tokenize("energy = 100")[0].type)
      .toBe("IDENTIFIER");
  });

  it("recognizes comparison operators", () => {
    expect(tokenize("age >= 18")[1].value).toBe(">=");
  });

  it("ignores comments", () => {
    expect(tokenize("# comment")[0].type).toBe("EOF");
  });

  it("handles Windows line endings", () => {
    expect(tokenize("say\r\n100")[2].line).toBe(2);
  });

  it("reports unfinished strings", () => {
    expect(() => tokenize('say "Hello')).toThrow();
  });

  it("reports unsupported characters", () => {
    expect(() => tokenize("@")).toThrow();
  });
});
