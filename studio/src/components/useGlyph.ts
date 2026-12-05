import { useEffect, useRef, useState } from "react";

export interface GlyphResult {
  output: string[];
  memory: Record<string, unknown>;
  steps: number;
  tokens: unknown[];
  ast: unknown;
  traces: {
    step: number;
    line: number;
    operation: string;
    memory: Record<string, unknown>;
    output: string[];
  }[];
}

export function useGlyph() {
  const worker = useRef<Worker | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const [result, setResult] = useState<GlyphResult | null>(null);
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  function cleanup() {
    worker.current?.terminate();
    worker.current = null;
    window.clearTimeout(timer.current);
  }

  function stop() {
    cleanup();
    setRunning(false);
  }

  function run(source: string, inputs: string[] = []) {
    execute(source, inputs, 0);
  }

  function execute(source: string, inputs: string[], attempts: number) {
    if (attempts >= 50) {
      setError("This program requires too many inputs.");
      stop();
      return;
    }
    cleanup();
    setError("");
    setResult(null);
    setRunning(true);

    const instance = new Worker(
      new URL("../workers/glyph.worker.ts", import.meta.url),
      { type: "module" }
    );

    worker.current = instance;

    instance.onmessage = (event) => {
      if (event.data.success) {
        setResult(event.data.result);
      } else {
        const message = String(event.data.error);
        const request = /Input needed: ([\s\S]+)/.exec(message);

        if (request) {
          stop();

          const answer = window.prompt(request[1]);

          if (answer === null) {
            setError("Program input cancelled.");
            return;
          }

          execute(source, [...inputs, answer], attempts + 1);
          return;
        }

        setError(message);
      }

      stop();
    };

    instance.onerror = (event) => {
      setError(event.message || "The language engine could not start.");
      stop();
    };

    timer.current = window.setTimeout(() => {
      setError("Execution stopped: your program exceeded the time limit.");
      stop();
    }, 5000);

    instance.postMessage({ source, inputs });
  }

  useEffect(() => {
    return () => {
      worker.current?.terminate();
      window.clearTimeout(timer.current);
    };
  }, []);

  return { result, error, running, run, stop };
}


