import { useEffect, useState } from "react";
import { Check, Play, ArrowRight } from "lucide-react";
import { lessons } from "../data/lessons";
import { useGlyph } from "../components/useGlyph";

export default function Academy() {
  const [selected, setSelected] = useState(0);
  const [code, setCode] = useState(lessons[0].code);

  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem("glyph-academy") || "[]"
      );

      return Array.isArray(data)
        ? data.filter(item => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  });

  const [attempt, setAttempt] = useState<string | null>(null);

  const { result, error, running, run, stop } = useGlyph();

  const lesson = lessons[selected];

  const passed = Boolean(
    attempt === lesson.id &&
    result &&
    JSON.stringify(result.output) === JSON.stringify(lesson.expected)
  );

  useEffect(() => {
    if (!passed) return;

    setCompleted(previous =>
      previous.includes(lesson.id)
        ? previous
        : [...previous, lesson.id]
    );
  }, [passed, lesson.id]);

  useEffect(() => {
    localStorage.setItem("glyph-academy", JSON.stringify(completed));
  }, [completed]);

  function select(index: number) {
    stop();
    setSelected(index);
    setCode(lessons[index].code);
    setAttempt(null);
  }

  const progress = lessons.filter(
    item => completed.includes(item.id)
  ).length;

  return (
    <main className="glyph-module academy-page">
      <header className="module-heading">
        <span>GLYPH / LEARN BY DOING</span>
        <h1>Everyone<br />can code.</h1>
        <p>No experience required. Start with a single word.</p>
      </header>

      <div className="academy-progress">
        <strong>{progress} / {lessons.length} LESSONS COMPLETE</strong>
        <progress value={progress} max={lessons.length} />
      </div>

      <div className="academy-layout">
        <aside className="academy-sidebar">
          {lessons.map((item, index) => (
            <button
              key={item.id}
              className={selected === index ? "selected" : ""}
              onClick={() => select(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.title}
              {completed.includes(item.id) && <Check size={16} />}
            </button>
          ))}
        </aside>

        <section className="academy-lesson">
          <span className="module-label">{lesson.concept}</span>
          <h2>{lesson.title}</h2>
          <p>{lesson.description}</p>

          <textarea
            value={code}
            spellCheck={false}
            aria-label="Lesson source code"
            onChange={e => {
              stop();
              setCode(e.target.value);
              setAttempt(null);
            }}
          />

          <button className="module-run"
            disabled={running}
            onClick={() => {
              setAttempt(lesson.id);
              run(code);
            }}>
            <Play size={16} /> CHECK MY CODE
          </button>

          {attempt === lesson.id && error && (
            <p className="module-error">{error}</p>
          )}

          {attempt === lesson.id && result && (
            <div className="lesson-result">
              <pre>{result.output.join("\n")}</pre>

              <strong>
                {passed
                  ? "Correct! You completed this challenge."
                  : "Not quite. Check the challenge and try again."}
              </strong>

              {passed && selected < lessons.length - 1 && (
                <button className="module-run"
                  onClick={() => select(selected + 1)}>
                  NEXT LESSON <ArrowRight size={16} />
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
