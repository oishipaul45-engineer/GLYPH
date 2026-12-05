import type { Value } from "../runtime/environment.js";

function number(value: Value): number {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    Math.abs(value) > 100000
  ) {
    throw new Error("Please provide a valid drawing number.");
  }

  return value;
}

function color(value: Value): string {
  if (
    typeof value !== "string" ||
    !/^(#[0-9a-f]{3}|#[0-9a-f]{6}|[a-z]+)$/i.test(value)
  ) {
    throw new Error("Please provide a color name or hex color.");
  }

  return value;
}

export function callDrawing(
  name: string,
  args: Value[]
): Value | undefined {

  if (name === "artboard") {
    if (args.length !== 3) {
      throw new Error('Use artboard(width, height, "color").');
    }

    return `canvas ${number(args[0])} by ${number(args[1])}
background ${color(args[2])}`;
  }

  if (["circle", "square", "triangle"].includes(name)) {
    if (args.length !== 4) {
      throw new Error(`Use ${name}(size, color, x, y).`);
    }

    return `draw ${name}
size ${number(args[0])}
color ${color(args[1])}
position ${number(args[2])} ${number(args[3])}
end`;
  }

  if (name === "rectangle") {
    if (args.length !== 5) {
      throw new Error("Use rectangle(width, height, color, x, y).");
    }

    return `draw rectangle
width ${number(args[0])}
height ${number(args[1])}
color ${color(args[2])}
position ${number(args[3])} ${number(args[4])}
end`;
  }

  if (name === "rotation") {
    if (
      args.length !== 3 ||
      typeof args[0] !== "string" ||
      !["circle", "square", "rectangle", "triangle"].includes(args[0])
    ) {
      throw new Error("Use rotation(shape, degrees, seconds).");
    }

    return `animate ${args[0]}
rotate ${number(args[1])}
duration ${number(args[2])}
end`;
  }

  return undefined;
}
