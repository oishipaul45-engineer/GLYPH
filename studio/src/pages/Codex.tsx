import { useState } from "react";
import { Search, Copy, Check } from "lucide-react";

const sections = [
  {
    title: "Output",
    description: "Use say to display text, numbers and variable values.",
    code: 'say "Hello, World!"'
  },
  {
    title: "Variables",
    description: "Store information without declaring its data type.",
    code: 'name = "GLYPH"\nage = 20\nsay name\nsay age'
  },
  {
    title: "Arithmetic",
    description: "Use mathematical operators or readable English expressions.",
    code: 'say 10 + 20\nsay 10 plus 20\nsay 50 minus 10'
  },
  {
    title: "Percentages",
    description: "Write percentage literals directly. Use after for a discount.",
    code: "say 20% of 500\nsay 1000 after 20%"
  },
  {
    title: "Conditions",
    description: "Make decisions using if, else and end.",
    code: 'age = 20\nif age >= 18\n    say "Adult"\nelse\n    say "Minor"\nend'
  },
  {
    title: "Repeat loops",
    description: "Repeat instructions a specified number of times.",
    code: 'repeat 3 times\n    say "Hello"\nend'
  },
  {
    title: "While loops",
    description: "Repeat instructions while a condition remains true.",
    code: "count = 3\nwhile count > 0\n    say count\n    count = count - 1\nend"
  },
  {
    title: "Lists",
    description: "Store multiple values and process them with a for loop.",
    code: 'fruits = ["Apple", "Mango"]\nfor fruit in fruits\n    say fruit\nend'
  },
  {
    title: "Actions",
    description: "Create reusable functions with action and return.",
    code: "action add(a, b)\n    return a + b\nend\nsay add(10, 20)"
  },
  {
    title: "Program input",
    description: "Use ask and supply one answer per line in the Studio input panel.",
    code: 'name = ask "Your name?"\nsay "Hello, " + name'
  },
  {
    title: "Unit conversion",
    description: "Convert between compatible measurement units.",
    code: 'say convert(5, "km", "m")\nsay convert(2, "hours", "minutes")'
  },
  {
    title: "Currency formatting",
    description: "Format an amount as currency. This does not perform exchange-rate conversion.",
    code: 'say money(2500, "INR")'
  },
  {
    title: "Bengali programming",
    description: "Use supported Bengali keywords and variable names.",
    code: 'নাম = "কলকাতা"\nবলো নাম'
  },
  {
    title: "Hindi programming",
    description: "Use supported Hindi keywords and variable names.",
    code: 'नाम = "भारत"\nबोलो नाम'
  },
  {
    title: "Graphics",
    description: "Run drawing instructions in Creative Lab, which currently uses a separate graphics parser.",
    code: "draw circle\n    size 100\n    color orange\nend"
  }
];

export default function Codex() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");
  const [message, setMessage] = useState("");

  const filtered = sections.filter(item =>
    `${item.title} ${item.description} ${item.code}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  async function copyCode(title: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(title);
      setMessage("Code copied.");
    } catch {
      setMessage("Copy failed. Select and copy the code manually.");
    }
  }

  return (
    <main className="glyph-module codex-page">
      <header className="module-heading">
        <span>GLYPH / LANGUAGE REFERENCE</span>
        <h1>Less syntax.<br />More meaning.</h1>
        <p>The complete guide to the currently supported language.</p>
      </header>

      <div className="codex-search">
        <Search size={24} />
        <input
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search the language..."
          aria-label="Search documentation"
        />
      </div>

      <p role="status">{message}</p>

      <div className="codex-results">
        {filtered.map((item, index) => (
          <article className="codex-entry" key={item.title}>
            <div>
              <small>{String(index + 1).padStart(2, "0")} / REFERENCE</small>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>

            <div className="codex-code">
              <button onClick={() => copyCode(item.title, item.code)}>
                {copied === item.title
                  ? <Check size={15} />
                  : <Copy size={15} />}
                {copied === item.title ? "COPIED" : "COPY"}
              </button>
              <pre>{item.code}</pre>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <p>No matching language features found.</p>
        )}
      </div>
    </main>
  );
}
