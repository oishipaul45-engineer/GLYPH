import { useState } from "react";
import { Play } from "lucide-react";
import { useGlyph } from "../components/useGlyph";

const programs = [
  {
    title: "Shopping calculator",
    description: "Calculate discounts and final prices.",
    code: 'price = 2500\ndiscount = 20%\ntotal = price after discount\nsay money(total, "INR")'
  },
  {
    title: "Monthly savings",
    description: "Calculate monthly and annual savings.",
    code: 'salary = 25000\nsavings = 20% of salary\nsay money(savings, "INR")\nsay money(savings * 12, "INR")'
  },
  {
    title: "Multiplication table",
    description: "Learn how loops automate repetitive calculations.",
    code: "number = 5\ni = 1\nrepeat 10 times\n    say number * i\n    i = i + 1\nend"
  },
  {
    title: "Temperature converter",
    description: "Convert Celsius to Fahrenheit.",
    code: 'celsius = 30\nfahrenheit = celsius * 9 / 5 + 32\nsay fahrenheit'
  },
  {
    title: "Distance calculator",
    description: "Convert kilometres into metres.",
    code: 'say convert(5, "km", "m")'
  },
  {
    title: "Factorial calculator",
    description: "Explore repeated multiplication using a while loop.",
    code: "n = 5\nresult = 1\nwhile n > 0\n    result = result * n\n    n = n - 1\nend\nsay result"
  },
  {
    title: "Bengali mathematics",
    description: "Write a calculation using Bengali variable names.",
    code: "সংখ্যা = ৫০\nবলো সংখ্যা + ২০"
  },
  {
    title: "Hindi mathematics",
    description: "Perform calculations using Hindi variable names.",
    code: "संख्या = ५०\nबोलो संख्या + २०"
  }
];

export default function Playground() {
  const [selected, setSelected] = useState(0);
  const [code, setCode] = useState(programs[0].code);
  const [executed, setExecuted] = useState(false);

  const { result, error, run, running, stop } = useGlyph();

  return (
    <main className="glyph-module playground-page">
      <header className="module-heading">
        <span>GLYPH / EXPERIMENT FREELY</span>
        <h1>What if?</h1>
        <p>Real problems. Simple programs. Unlimited curiosity.</p>
      </header>

      <div className="playground-programs">
        {programs.map((program, index) => (
          <button key={program.title}
            className={index === selected ? "selected" : ""}
            onClick={() => {
              stop();
              setSelected(index);
              setCode(program.code);
              setExecuted(false);
            }}>
            <small>0{index + 1}</small>
            <strong>{program.title}</strong>
            <span>{program.description}</span>
          </button>
        ))}
      </div>

      <div className="module-toolbar">
        <strong>{programs[selected].title}</strong>
        <button className="module-run"
          onClick={() => {
            if (running) {
              stop();
            } else {
              setExecuted(true);
              run(code);
            }
          }}>
          <Play size={16} />
          {running ? "STOP" : "RUN CODE"}
        </button>
      </div>

      <div className="module-workspace">
        <section className="module-editor">
          <div className="module-label">SOURCE</div>
          <textarea
            value={code}
            spellCheck={false}
            aria-label="Playground source code"
            onChange={event => {
              stop();
              setCode(event.target.value);
              setExecuted(false);
            }}
          />
        </section>

        <section className="module-inspector">
          <div className="module-label">RESULT</div>
          {executed && error && <p className="module-error">{error}</p>}
          {executed && result && (
            <div className="execution-panel">
              <pre>{result.output.join("\n")}</pre>
              <small>{result.steps} operations executed</small>
            </div>
          )}
          {!executed && <p className="module-empty">Try running your program.</p>}
        </section>
      </div>
    </main>
  );
}
