import { useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight, ArrowDown, Play,
  Code2, Globe2, Sparkles, Network
} from "lucide-react";
import { useGlyph } from "../components/useGlyph";

const GlyphSculpture = lazy(
  () => import("../components/GlyphSculpture")
);

const examples = [
  {
    label: "English",
    code: 'name = "Human"\nrepeat 3 times\n    say "Hello, " + name\nend'
  },
  {
    label: "Bengali",
    code: 'নাম = "কলকাতা"\nবলো নাম'
  },
  {
    label: "Hindi",
    code: 'नाम = "भारत"\nबोलो नाम'
  }
];

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [code, setCode] = useState(examples[0].code);
  const { result, error, running, run } = useGlyph();
  const reducedMotion = useReducedMotion();

  return (
    <main>
      <section className="hero">
        <div className="hero-top">
          <span>INDEPENDENT LANGUAGE PROJECT</span>
          <span>VOL. 01 / GLYPH</span>
        </div>

        <div className="hero-main">
          <div className="hero-type">
            {["THINK.", "WRITE.", "CREATE."].map((word, i) => (
              <motion.h1
                key={word}
                initial={reducedMotion ? false : { y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: i * 0.13 }}
              >
                {word}
              </motion.h1>
            ))}
          </div>

          <div className="sculpture">
            <Suspense fallback={<div className="art-placeholder">✳</div>}>
              {reducedMotion
                ? <div className="art-placeholder">✳</div>
                : <GlyphSculpture />}
            </Suspense>
            <span className="sculpture-label">FIG. 01 — LANGUAGE IN MOTION</span>
          </div>
        </div>

        <div className="hero-bottom">
          <div>
            <p className="hero-description">
              Complex ideas.<br />Simple words.
            </p>
            <p className="muted">
              A programming language designed around humans.
            </p>
          </div>

          <Link className="circle-button" to="/studio"
            aria-label="Open GLYPH Studio">
            <ArrowUpRight size={48} />
          </Link>
        </div>

        <div className="scroll-label">
          <ArrowDown size={16} /> EXPLORE A NEW WAY TO CODE
        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {[0, 1, 2, 3].map(i => (
            <span key={i}>LESS SYNTAX. MORE IMAGINATION. ✳ </span>
          ))}
        </div>
      </div>

      <section className="manifesto">
        <div className="section-label">01 / THE PHILOSOPHY</div>
        <h2>YOU ALREADY<br />KNOW HOW<br />TO <em>THINK.</em></h2>
        <div className="manifesto-bottom">
          <p>
            Programming should be about expressing ideas,
            not memorising complicated syntax.
            GLYPH makes your first line of code feel natural.
          </p>
          <span className="big-symbol">✳</span>
        </div>
      </section>

      <section className="live-section">
        <div className="section-label">02 / REAL LANGUAGE. REAL EXECUTION.</div>
        <h2>DON'T JUST<br />READ IT.<br />RUN IT.</h2>

        <div className="live-editor">
          <div className="editor-toolbar">
            <div className="language-tabs">
              {examples.map((item, i) => (
                <button
                  key={item.label}
                  className={selected === i ? "active" : ""}
                  onClick={() => {
                    setSelected(i);
                    setCode(item.code);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              className="run-button"
              disabled={running}
              onClick={() => run(code)}
            >
              <Play size={16} /> {running ? "RUNNING" : "RUN CODE"}
            </button>
          </div>

          <div className="live-editor-body">
            <textarea
              aria-label="GLYPH source code"
              spellCheck={false}
              value={code}
              onChange={e => setCode(e.target.value)}
            />

            <div className="live-output">
              <span>OUTPUT / GLYPH ENGINE</span>
              {error && <pre className="error-text">{error}</pre>}
              {result && <pre>{result.output.join("\n") || "No output."}</pre>}
              {!result && !error && (
                <p>Run your code to see what happens.</p>
              )}
            </div>
          </div>
        </div>

        <Link to="/studio" className="text-link">
          Open the complete GLYPH Studio <ArrowUpRight />
        </Link>
      </section>

      <section className="features-section">
        <div className="section-label">03 / BUILT DIFFERENTLY</div>
        <h2>CODE WITHOUT<br />THE COMPLICATION.</h2>

        <div className="feature-list">
          {[
            [Code2, "01", "Natural syntax", "Write instructions that feel like everyday language."],
            [Globe2, "02", "Your language", "Explore English, Bengali and Hindi syntax."],
            [Sparkles, "03", "Helpful errors", "Understand your mistakes with human-friendly explanations."],
            [Network, "04", "Visible logic", "Explore real execution traces and changing variables in Studio."]
          ].map(([Icon, number, title, description]) => {
            const FeatureIcon = Icon as typeof Code2;
            return (
              <div className="feature-row" key={String(number)}>
                <span>{String(number)}</span>
                <FeatureIcon size={32} />
                <h3>{String(title)}</h3>
                <p>{String(description)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="final-cta">
        <span>YOUR IDEAS. YOUR LANGUAGE.</span>
        <h2>MAKE<br />SOMETHING.</h2>
        <Link to="/studio" className="dark-button">
          START CODING <ArrowUpRight />
        </Link>
      </section>
    </main>
  );
}
