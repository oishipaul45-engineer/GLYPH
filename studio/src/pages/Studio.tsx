import { useRef } from "react";
import type { editor } from "monaco-editor";
import type { Monaco } from "@monaco-editor/react";
import { registerGlyphCompletion } from "../components/glyphCompletion";
import { explainProgram } from "../../../engine/explain/index";
import type { Program } from "../../../engine/ast/nodes";
import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import {
  Play, Square, Download, Upload, Terminal,
  Braces, ChevronLeft, ChevronRight
} from "lucide-react";
import { useGlyph } from "../components/useGlyph";

const defaultCode = `# Welcome to GLYPH Studio

name = "GLYPH"

say "Hello, " + name

repeat 3 times
    say "Think. Write. Create."
end

energy = 100

if energy > 50
    say "System alive"
end`;

export default function Studio() {
  const glyphEditorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const glyphMonacoRef = useRef<Monaco | null>(null);
  const executedSourceRef = useRef("");
  const [code, setCode] = useState(
    () => localStorage.getItem("glyph-source") ?? defaultCode
  );
  const [tab, setTab] = useState("output");
  const [programInput, setProgramInput] = useState("");
  const [step, setStep] = useState(0);

  const { result, error, running, run, stop } = useGlyph();

  useEffect(() => {
    localStorage.setItem("glyph-source", code);
  }, [code]);

  const trace = result?.traces[step];

  useEffect(() => {
    const instance = glyphEditorRef.current;
    const monaco = glyphMonacoRef.current;
    const model = instance?.getModel();

    if (!monaco || !model) return;

    monaco.editor.setModelMarkers(model, "glyph", []);

    if (!error || executedSourceRef.current !== code) return;

    const match = /Line (\d+)/i.exec(error);
    if (!match) return;

    const line = Number(match[1]);

    if (line < 1 || line > model.getLineCount()) return;

    monaco.editor.setModelMarkers(model, "glyph", [
      {
        startLineNumber: line,
        startColumn: 1,
        endLineNumber: line,
        endColumn: model.getLineMaxColumn(line),
        message: error,
        severity: monaco.MarkerSeverity.Error
      }
    ]);
  }, [error, code]);

  function execute() {
    executedSourceRef.current = code;
    setStep(0);
    run(code, programInput === "" ? [] : programInput.split("\n"));
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([code], { type: "text/plain;charset=utf-8" })
    );

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "program.glyph";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="studio">
      <div className="studio-heading">
        <div>
          <span>WORKSPACE / 01</span>
          <h1>STUDIO<span className="acid"></span></h1>
        </div>
        <p>Think freely. Write simply.</p>
      </div>

      <div className="studio-toolbar">
        <div className="file-title">
          <Braces size={18} /> program.glyph
        </div>

        <div className="studio-actions">
          <label className="tool-button">
            <Upload size={17} /> Open
            <input
              type="file"
              accept=".glyph,.txt"
              hidden
              onChange={async e => {
                const file = e.target.files?.[0];
                if (file) setCode(await file.text());
              }}
            />
          </label>

          <button className="tool-button" onClick={download}>
            <Download size={17} /> Save
          </button>

          <button className="tool-button" onClick={stop} disabled={!running}>
            <Square size={16} /> Stop
          </button>

          
        </div>
      </div>

      <div className="glyph-input-panel">
  <div>
    <strong>PROGRAM INPUT</strong>
    <p>For ask statements, enter one answer per line.</p>
  </div>
  <textarea
    value={programInput}
    onChange={e => setProgramInput(e.target.value)}
    placeholder="Enter program inputs here..."
    aria-label="Program inputs"
  />
</div>

<div className="workspace">
        <div className="monaco-panel">
  <div className="editor-run-bar">
    <span>program.glyph</span>
    <button
      className="editor-run-button"
      onClick={execute}
      disabled={running}
    >
      <Play size={20} />
      {running ? "RUNNING..." : "RUN CODE"}
    </button>
  </div>
          <Editor
            height="100%"
            theme="glyph-dark"
            defaultLanguage="glyph"
            value={code}
            onChange={value => setCode(value ?? "")}
            beforeMount={monaco => {
              monaco.languages.register({ id: "glyph" }); registerGlyphCompletion(monaco);

              monaco.languages.setMonarchTokensProvider("glyph", {
                tokenizer: {
                  root: [
                    [/#.*$/, "comment"],
                    [/\/\/.*$/, "comment"],
                    [/"(?:\\.|[^"\\])*"/, "string"],
                    [/'(?:\\.|[^'\\])*'/, "string"],
                    [/\b(say|if|else|end|repeat|times|while|for|in|and|or|not|true|false|nothing|plus|minus|of|after)\b/, "keyword"],
                    [/(বলো|যদি|শেষ|নাহলে|পুনরাবৃত্তি|বার|बोलो|अगर|समाप्त|वरना|दोहराओ)/, "keyword"],
                    [/[0-9]+(\.[0-9]+)?/, "number"],
                    [/[+\-*\/%=<>!]+/, "operator"]
                  ]
                }
              });

              monaco.editor.defineTheme("glyph-dark", {
                base: "vs-dark",
                inherit: true,
                rules: [
                  { token: "keyword", foreground: "D5FF40", fontStyle: "bold" },
                  { token: "string", foreground: "C4B5FD" },
                  { token: "number", foreground: "FF7954" },
                  { token: "comment", foreground: "777777" },
                  { token: "operator", foreground: "FFFFFF" }
                ],
                colors: {
                  "editor.background": "#151515",
                  "editor.lineHighlightBackground": "#252525",
                  "editorCursor.foreground": "#D5FF40"
                }
              });
            }}
            onMount={(editor, monaco) => {
              glyphEditorRef.current = editor;
              glyphMonacoRef.current = monaco;
              editor.addCommand(
                monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
                () => {
                  const source = editor.getValue(); executedSourceRef.current = source;
                  setStep(0);
                  run(source);
                }
              );
            }}
            options={{
              fontSize: 16,
quickSuggestions: {
    other: true,
    comments: false,
    strings: false
},
quickSuggestionsDelay: 100,
suggestOnTriggerCharacters: true,
wordBasedSuggestions: "off",
snippetSuggestions: "top",
tabCompletion: "on",
acceptSuggestionOnEnter: "on",
              fontFamily: "JetBrains Mono, monospace",
              minimap: { enabled: false },
              padding: { top: 24 },
              smoothScrolling: true,
              cursorBlinking: "smooth",
              automaticLayout: true,
              scrollBeyondLastLine: false
            }}
          />
        </div>

        <aside className="inspector">
          <div className="inspector-tabs">
            {["output", "memory", "trace", "explain"].map(item => (
              <button
                key={item}
                className={tab === item ? "active" : ""}
                onClick={() => setTab(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="inspector-content">
            {error && (
  <div className="error-box">
    <p>{error}</p>

    {(() => {
      const missing = /(?:find|called) '([^']+)'/.exec(error);
      const correction = /Did you mean '([^']+)'/.exec(error);
      const lineMatch = /Line (\d+):/.exec(error);

      if (!missing || !correction || !lineMatch) return null;

      return (
        <button className="glyph-fix"
          onClick={() => {
            const lines = code.split("\n");
            const index = Number(lineMatch[1]) - 1;

            if (index < 0 || index >= lines.length) return;

            const escaped = missing[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const pattern = new RegExp(
              "(^|[^\\p{L}\\p{M}\\p{N}_])" + escaped +
              "(?=$|[^\\p{L}\\p{M}\\p{N}_])", "u"
            );

            lines[index] = lines[index].replace(
              pattern,
              (_, prefix: string) => prefix + correction[1]
            );

            setCode(lines.join("\n"));
          }}>
          APPLY FIX: {correction[1]}
        </button>
      );
    })()}
  </div>
)}

            {!result && !error && (
              <div className="empty-state">
                <Terminal size={42} />
                <h3>Ready when you are.</h3>
                <p>Run your program to inspect the results.</p>
              </div>
            )}

            {result && tab === "output" && (
              <>
                <span className="success-text">EXECUTION SUCCESSFUL</span>
                <pre>{result.output.join("\n") || "No output."}</pre>
              </>
            )}

            {result && tab === "explain" && (
  <div className="glyph-explanation">
    <small>UNDERSTAND YOUR PROGRAM</small>

    {explainProgram(result.ast as Program).map((item, index) => (
      <article key={index}
        style={{ paddingLeft: item.depth * 14 }}>
        <span>LINE {item.line}</span>
        <p>{item.description}</p>
      </article>
    ))}
  </div>
)}

{result && tab === "memory" && (
              Object.entries(result.memory).map(([key, value]) => (
                <div className="memory-item" key={key}>
                  <span>{key}</span>
                  <strong>{JSON.stringify(value)}</strong>
                </div>
              ))
            )}

            {result && tab === "trace" && trace && (
              <>
                <div className="trace-navigation">
                  <button
                    disabled={step === 0}
                    onClick={() => setStep(s => s - 1)}
                  ><ChevronLeft /></button>

                  <span>{step + 1} / {result.traces.length}</span>

                  <button
                    disabled={step >= result.traces.length - 1}
                    onClick={() => setStep(s => s + 1)}
                  ><ChevronRight /></button>
                </div>

                <div className="trace-operation">
                  <span>LINE {trace.line}</span>
                  <h2>{trace.operation}</h2>
                </div>

                {Object.entries(trace.memory).map(([key, value]) => (
                  <div className="memory-item" key={key}>
                    <span>{key}</span>
                    <strong>{JSON.stringify(value)}</strong>
                  </div>
                ))}

                <p className="muted">Recorded execution snapshots, limited by the engine.</p>
              </>
            )}
          </div>
        </aside>
      </div>

      <div className="status-bar">
        <span>GLYPH ENGINE / v0.2</span>
        <span>{result ? `${result.steps} operations` : "READY"}</span>
        <span>GLYPH STUDIO</span>
      </div>
    </main>
  );
}









