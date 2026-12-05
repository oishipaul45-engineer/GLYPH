#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { runGlyph } from "../engine/index.js";

const args = process.argv.slice(2);
const file = args[0];

if (file === "--version" || file === "-v") {
  console.log("GLYPH v0.4.0");
  process.exit(0);
}

if (!file || file === "--help" || file === "-h") {
  console.log(`
GLYPH — Human first. Computer second.

Usage:
  glyph program.glyph
  glyph program.glyph --trace
  glyph program.glyph --input "Alex"
  glyph --version
  glyph --help
  `);

  process.exit(0);
}

try {
  const source = readFileSync(file, "utf8");
  const inputs: string[] = [];

  for (let i = 1; i < args.length; i++) {
    if (args[i] === "--input") {
      if (i + 1 >= args.length) {
        throw new Error("Please provide a value after --input.");
      }

      inputs.push(args[++i]);
    }
  }

  const result = runGlyph(source, inputs);

  for (const line of result.output) {
    console.log(line);
  }

  if (args.includes("--trace")) {
    console.log(JSON.stringify(result.traces, null, 2));
  }
} catch (error) {
  console.error(
    "GLYPH: " +
    (error instanceof Error ? error.message : String(error))
  );

  process.exitCode = 1;
}
