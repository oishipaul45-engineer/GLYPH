export type TokenType =
  | "NUMBER"
  | "STRING"
  | "IDENTIFIER"
  | "KEYWORD"
  | "OPERATOR"
  | "PUNCTUATION"
  | "NEWLINE"
  | "EOF";

export interface Token {
  type: TokenType;
  value: string;
  line: number;
  column: number;
}

export const KEYWORDS = new Set([
  "say", "ask", "if", "else", "end",
  "repeat", "times", "for", "in",
  "while", "action", "return",
  "true", "false", "nothing",
  "and", "or", "not",
  "break", "continue"
]);
