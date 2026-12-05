import { readFileSync } from "node:fs";
import { runGlyph } from "../engine/index.js";

const file = process.argv[2];

if (!file) {
  console.log("Usage: npm run glyph -- program.glyph");
  process.exit(1);
}

try {
  const source = readFileSync(file, "utf8");
  const result = runGlyph(source);

  console.log("\nGLYPH ENGINE v0.2.0");
  console.log("--------------------------\n");

  for (const line of result.output) {
    console.log(line);
  }

  console.log("\n--------------------------");
  console.log("Execution successful");
  console.log(`Operations: ${result.steps}`);

  if (process.argv.includes("--trace")) {
    console.log(JSON.stringify(result.traces, null, 2));
  }
} catch (error) {
  console.error(
    "\nGLYPH needs your attention:\n",
    error instanceof Error ? error.message : error
  );

  process.exitCode = 1;
}
