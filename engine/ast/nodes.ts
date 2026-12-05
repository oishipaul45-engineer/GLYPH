export type Expression =
  | { kind: "Literal"; value: string | number | boolean | null }
  | { kind: "Variable"; name: string }
  | { kind: "Binary"; left: Expression; operator: string; right: Expression }
  | { kind: "Unary"; operator: string; operand: Expression }
  | { kind: "List"; items: Expression[] }
  | { kind: "Call"; name: string; args: Expression[] };

export type Statement =
  | { kind: "Assign"; name: string; value: Expression; line: number }
  | { kind: "Say"; value: Expression; line: number }
  | { kind: "If"; condition: Expression; body: Statement[]; otherwise: Statement[]; line: number }
  | { kind: "Repeat"; count: Expression; body: Statement[]; line: number }
  | { kind: "While"; condition: Expression; body: Statement[]; line: number }
  | { kind: "For"; name: string; iterable: Expression; body: Statement[]; line: number }
  | { kind: "Action"; name: string; params: string[]; body: Statement[]; line: number }
  | { kind: "Return"; value: Expression; line: number }
  | { kind: "Expression"; value: Expression; line: number };

export interface Program {
  kind: "Program";
  body: Statement[];
}
