import { useEffect, useMemo, useState } from "react";
import { ReactFlow, Background, Controls } from "@xyflow/react";
import type { Node, Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import { useGlyph } from "../components/useGlyph";

function buildGraph(ast: unknown) {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  let id = 0;
  let column = 0;

  function visit(value: unknown, depth: number, parent?: string) {
    if (!value || typeof value !== "object" || nodes.length >= 200) return;

    if (Array.isArray(value)) {
      value.forEach(item => visit(item, depth, parent));
      return;
    }

    const object = value as Record<string, unknown>;
    const current = String(id++);
    const label = [
      object.kind ?? "Node",
      object.name ?? object.operator ?? object.value ?? ""
    ].map(String).join(" ");

    nodes.push({
      id: current,
      position: { x: column++ * 185, y: depth * 110 },
      data: { label },
      style: {
        background: depth === 0 ? "#111111" : "#D5FF40",
        color: depth === 0 ? "white" : "#111111",
        border: "1px solid #111111",
        borderRadius: 0,
        fontFamily: "JetBrains Mono",
        fontSize: 12,
        width: 160
      }
    });

    if (parent) {
      edges.push({
        id: parent + "-" + current,
        source: parent,
        target: current
      });
    }

    Object.values(object).forEach(child => {
      if (child && typeof child === "object") {
        visit(child, depth + 1, current);
      }
    });
  }

  visit(ast, 0);

  return { nodes, edges };
}

export default function Universe() {
  const [code, setCode] = useState(
    'energy = 10\nrepeat 3 times\n    energy = energy + 5\n    say energy\nend'
  );

  const [tab, setTab] = useState("execution");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  const { result, error, running, run, stop } = useGlyph();

  const traces = result?.traces;
  const trace = traces?.[step];

  const graph = useMemo(
    () => buildGraph(result?.ast),
    [result]
  );

  useEffect(() => {
    if (!playing || !traces?.length) return;

    const timer = window.setInterval(() => {
      setStep(previous =>
        Math.min(previous + 1, traces.length - 1)
      );
    }, speed);

    return () => window.clearInterval(timer);
  }, [playing, traces, speed]);

  useEffect(() => {
    if (traces?.length && step >= traces.length - 1) {
      setPlaying(false);
    }
  }, [step, traces]);

  function execute() {
    setPlaying(false);
    setStep(0);
    run(code);
  }

  return (
    <main className="glyph-module universe-page">
      <header className="module-heading">
        <span>GLYPH / RUNTIME LABORATORY</span>
        <h1>Execution<br />Universe.</h1>
        <p>See what happens between your code and its output.</p>
      </header>

      <div className="module-toolbar">
        <div className="module-tabs">
          {["execution", "tokens", "syntax tree"].map(item => (
            <button key={item}
              className={tab === item ? "selected" : ""}
              onClick={() => setTab(item)}>
              {item}
            </button>
          ))}
        </div>

        <button className="module-run"
          onClick={running ? stop : execute}>
          <Play size={16} />
          {running ? "STOP" : "RUN CODE"}
        </button>
      </div>

      <div className="module-workspace">
        <section className="module-editor">
          <div className="module-label">01 / SOURCE CODE</div>
          <textarea value={code}
            spellCheck={false}
            aria-label="GLYPH source code"
            onChange={event => {
              setCode(event.target.value);
              setPlaying(false);
            }}
          />
        </section>

        <section className="module-inspector">
          <div className="module-label">02 / {tab.toUpperCase()}</div>

          {error && <p className="module-error">{error}</p>}

          {!result && !error && (
            <p className="module-empty">
              Run your program to reveal its internal structure.
            </p>
          )}

          {result && tab === "execution" && (
            <div className="execution-panel">
              <div className="execution-controls">
                <button disabled={step === 0}
                  onClick={() => setStep(s => s - 1)}>
                  <ChevronLeft />
                </button>

                <button disabled={!traces?.length}
                  onClick={() => {
                    if (!playing && step === (traces?.length ?? 0) - 1) {
                      setStep(0);
                    }
                    setPlaying(!playing);
                  }}>
                  {playing ? <Pause /> : <Play />}
                </button>

                <button disabled={step >= (traces?.length ?? 0) - 1}
                  onClick={() => setStep(s => s + 1)}>
                  <ChevronRight />
                </button>

                <span>{traces?.length ? step + 1 : 0} / {traces?.length ?? 0}</span>
              </div>

              <label>Playback speed
                <select value={speed}
                  onChange={e => setSpeed(Number(e.target.value))}>
                  <option value={1400}>Slow</option>
                  <option value={700}>Normal</option>
                  <option value={250}>Fast</option>
                </select>
              </label>

              {trace && (
                <>
                  <div className="execution-event">
                    <small>LINE {trace.line}</small>
                    <h2>{trace.operation}</h2>
                    <p>Recorded operation {trace.step}</p>
                  </div>

                  <h3>Runtime memory</h3>

                  <div className="universe-memory">
                    {Object.entries(trace.memory).map(([name, value]) => (
                      <div key={name}>
                        <small>{name}</small>
                        <strong>{JSON.stringify(value)}</strong>
                      </div>
                    ))}
                  </div>

                  <h3>Output at this step</h3>
                  <pre>{trace.output.join("\n") || "No output yet."}</pre>
                </>
              )}

              <small>
                Playback uses recorded interpreter snapshots.
                Editing the source requires another run.
              </small>
            </div>
          )}

          {result && tab === "tokens" && (
            <div className="token-list">
              {(result.tokens as {type: string; value: string; line: number}[])
                .slice(0, 1000)
                .map((token, index) => (
                  <div key={index}>
                    <small>{token.type} / L{token.line}</small>
                    <strong>{token.value === "\n" ? "NEWLINE" : token.value || "EOF"}</strong>
                  </div>
                ))}
            </div>
          )}

          {result && tab === "syntax tree" && (
            <div className="universe-graph">
              <ReactFlow
                key={graph.nodes.length + "-" + graph.edges.length}
                nodes={graph.nodes}
                edges={graph.edges}
                nodesDraggable={false}
                fitView
                minZoom={0.05}
              >
                <Background />
                <Controls />
              </ReactFlow>
            </div>
          )}
        </section>
      </div>
      <div className="module-footnote">
        Real interpreter data / Graph limited to 200 nodes /
        Trace length determined by engine
      </div>
    </main>
  );
}
