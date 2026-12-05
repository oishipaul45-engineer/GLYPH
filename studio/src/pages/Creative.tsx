
import { useEffect, useRef, useState } from "react";
import { Play, Download, RotateCcw } from "lucide-react";
import { runGraphics } from "../../../engine/graphics/index";
import type { Shape } from "../../../engine/graphics/index";

const examples = {
  "Bauhaus": `canvas 800 by 600
background #F4F1E8

draw circle
    size 280
    color #FF542E
    position 270 230
end

draw square
    size 220
    color #3448FF
    position 470 350
    rotate 15
end

draw triangle
    size 200
    color #111111
    position 230 430
end

draw circle
    size 95
    color #D5FF40
    position 620 150
end`,
  "Orbit": `canvas 800 by 600
background #111111

draw circle
    size 350
    color #D5FF40
    position center
end

draw circle
    size 300
    color #111111
    position center
end

draw square
    size 150
    color #FF542E
    position center
end

animate square
    rotate 360 degrees
    duration 4 seconds
end`,
  "Composition": `canvas 800 by 600
background #C4B5FD

draw rectangle
    width 500
    height 180
    color #111111
    position 400 200
end

draw circle
    size 250
    color #FF542E
    position 400 320
end

draw triangle
    size 180
    color #D5FF40
    position 580 400
end`
};

function Geometry({ shape }: { shape: Shape }) {
  const s = shape.size;
  const animated = shape.duration > 0;

  return (
    <g
      transform={`translate(${shape.x} ${shape.y})`}
      opacity={shape.opacity}
    >
      <g transform={animated ? undefined : `rotate(${shape.rotation})`}>
        {animated && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to={String(shape.rotation)}
            dur={`${shape.duration}s`}
            repeatCount="indefinite"
          />
        )}

        {shape.type === "circle" && (
          <circle r={s / 2} fill={shape.color} />
        )}

        {shape.type === "square" && (
          <rect x={-s / 2} y={-s / 2}
            width={s} height={s} fill={shape.color} />
        )}

        {shape.type === "rectangle" && (
          <rect
            x={-shape.width / 2}
            y={-shape.height / 2}
            width={shape.width}
            height={shape.height}
            fill={shape.color}
          />
        )}

        {shape.type === "triangle" && (
          <polygon
            points={`0,${-s / 2} ${s / 2},${s / 2} ${-s / 2},${s / 2}`}
            fill={shape.color}
          />
        )}
      </g>
    </g>
  );
}

export default function Creative() {
  const [code, setCode] = useState(examples.Bauhaus);
  const [scene, setScene] = useState(() => runGraphics(examples.Bauhaus));
  const [error, setError] = useState("");
  const [selected, setSelected] = useState("Bauhaus");
  const [paused, setPaused] = useState(false);
  const [programMode, setProgramMode] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);

  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function execute(source = code, useProgram = programMode) {
    workerRef.current?.terminate();
    window.clearTimeout(timeoutRef.current);

    setRendering(true);
    setError("");

    const worker = new Worker(
      new URL("../workers/creative.worker.ts", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    function finish() {
      worker.terminate();
      window.clearTimeout(timeoutRef.current);
      workerRef.current = null;
      setRendering(false);
    }

    worker.onmessage = event => {
      if (event.data.success) {
        setScene(event.data.scene);
      } else {
        setError(event.data.error);
      }

      finish();
    };

    worker.onerror = event => {
      setError(event.message || "Graphics engine could not start.");
      finish();
    };

    timeoutRef.current = window.setTimeout(() => {
      setError("Your artwork exceeded the execution time limit.");
      finish();
    }, 5000);

    worker.postMessage({
      source,
      programming: useProgram
    });
  }


  function download(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function svgSource() {
    if (!svg.current) return "";
    return new XMLSerializer().serializeToString(svg.current);
  }

  function exportSVG() {
    download(
      new Blob([svgSource()], { type: "image/svg+xml;charset=utf-8" }),
      "glyph-artwork.svg"
    );
  }

  function exportPNG() {
    const url = URL.createObjectURL(
      new Blob([svgSource()], { type: "image/svg+xml;charset=utf-8" })
    );

    const image = new Image();

    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = scene.width;
        canvas.height = scene.height;
        const context = canvas.getContext("2d");

        if (!context) throw new Error("Canvas is unavailable.");

        context.drawImage(image, 0, 0);

        canvas.toBlob(blob => {
          if (blob) download(blob, "glyph-artwork.png");
          else setError("Could not export the artwork.");
        });
      } catch (err) {
        setError(String(err));
      } finally {
        URL.revokeObjectURL(url);
      }
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not export the artwork.");
    };

    image.src = url;
  }

  return (
    <main className="creative-page">
      <div className="creative-heading">
        <div>
          <span>GLYPH / VISUAL LANGUAGE / 003</span>
          <h1>Creative<br />Lab.</h1>
        </div>
        <p>Write an idea.<br />Watch it take shape.</p>
      </div>

      <div className="creative-mode">
  <button
    className={!programMode ? "selected" : ""}
    onClick={() => {
      setProgramMode(false);
      setCode(examples.Bauhaus);
      execute(examples.Bauhaus, false);
    }}>
    DRAWING MODE
  </button>

  <button
    className={programMode ? "selected" : ""}
    onClick={() => {
      setProgramMode(true);

      const source = `say artboard(800, 600, "#F4F1E8")

size = 30
x = 100

repeat 8 times
    say circle(size, "#FF542E", x, 300)
    size = size + 20
    x = x + 80
end`;

      setCode(source);
      execute(source, true);
    }}>
    PROGRAMMING MODE
  </button>
</div>

<div className="creative-toolbar">
        <div className="creative-presets">
          {Object.entries(examples).map(([name, source]) => (
            <button
              key={name}
              className={selected === name ? "selected" : ""}
              onClick={() => {
                setSelected(name);
                setCode(source);
                setProgramMode(false); execute(source, false);
              }}
            >
              {name}
            </button>
          ))}
        </div>

        <button className="creative-run" disabled={rendering} onClick={() => execute()}>
          <Play size={18} /> {rendering ? "RENDERING..." : "RUN CODE"}
        </button>
      </div>

      <div className="creative-workspace">
        <section className="creative-source">
          <div className="creative-label">01 / ARTWORK.GLYPH</div>
          <textarea
            aria-label="GLYPH graphics source"
            spellCheck={false}
            value={code}
            onChange={event => setCode(event.target.value)}
          />
          {error && <div className="creative-error" role="alert">{error}</div>}
        </section>

        <section className="creative-preview">
          <div className="creative-label">
            <span>02 / LIVE CANVAS</span>
            <span>{scene.width} x {scene.height}</span>
          </div>

          <div className="creative-artboard">
            <svg
              ref={svg}
              xmlns="http://www.w3.org/2000/svg"
              width={scene.width}
              height={scene.height}
              viewBox={`0 0 ${scene.width} ${scene.height}`}
              role="img"
              aria-label="Generated GLYPH artwork"
            >
              <rect width="100%" height="100%" fill={scene.background} />
              {scene.shapes.map((shape, i) => (
                <Geometry key={i} shape={shape} />
              ))}
            </svg>
          </div>

          <div className="creative-export">
            <button onClick={() => {
              if (paused) svg.current?.unpauseAnimations();
              else svg.current?.pauseAnimations();
              setPaused(!paused);
            }}>
              {paused ? "Resume" : "Pause"} motion
            </button>

            <button onClick={exportSVG}>
              <Download size={15} /> SVG
            </button>

            <button onClick={exportPNG}>
              <Download size={15} /> PNG
            </button>

            <button aria-label="Reset artwork" onClick={() => {
              setSelected("Bauhaus");
              setCode(examples.Bauhaus);
              setProgramMode(false); execute(examples.Bauhaus, false);
            }}>
              <RotateCcw size={15} />
            </button>
          </div>
        </section>
      </div>

      <div className="creative-status">
        <span>GLYPH GRAPHICS ENGINE</span>
        <span>{scene.shapes.length} SHAPES</span>
        <span>{error ? "CHECK YOUR CODE" : "SCENE READY"}</span>
      </div>
    </main>
  );
}


