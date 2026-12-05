<div align="center">
  <img src="assets/glyph-readme-banner.png" alt="GLYPH — official logo" width="100%" />
  <h1>Human first. Computer second.</h1>
  <p><strong>A human-first programming language. A creative playground. A new way to learn code.</strong></p>
  <p>Think in ideas. Write in words. Watch your logic come alive.</p>
  <a href="https://glyph-studio-ten.vercel.app/studio"><img alt="Launch Studio" src="https://img.shields.io/badge/LAUNCH-STUDIO-D5FF40?style=for-the-badge&labelColor=111111" /></a>
  <a href="https://glyph-studio-ten.vercel.app/creative"><img alt="Creative Lab" src="https://img.shields.io/badge/CREATIVE-LAB-FF542E?style=for-the-badge&labelColor=111111" /></a>
  <a href="https://glyph-studio-ten.vercel.app/docs"><img alt="Documentation" src="https://img.shields.io/badge/READ-THE_DOCS-3448FF?style=for-the-badge&labelColor=111111" /></a>
  <br/><br/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-111111?style=flat-square&logo=react" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="Runtime" src="https://img.shields.io/badge/runtime-custom_interpreter-FF542E?style=flat-square" />
  <img alt="Status" src="https://img.shields.io/badge/status-experimental-D5FF40?style=flat-square&labelColor=111111" />
  <br/><br/>
  <a href="https://glyph-studio-ten.vercel.app/">Website</a> · <a href="#the-language">Language</a> · <a href="#the-ecosystem">Ecosystem</a> · <a href="#under-the-hood">Architecture</a> · <a href="#run-locally">Local setup</a>
</div>

---

## 01 / Why GLYPH exists

Learning programming should begin with thinking, not memorising punctuation. GLYPH is an experimental language and development ecosystem that explores how readable syntax, multilingual access, visual feedback and creative expression can make programming more approachable.

It is not a prompt wrapper. GLYPH has its own lexer, parser, abstract syntax tree, interpreter and runtime environment. Programs execute through language rules rather than an external AI service.

> Less syntax. More imagination.

## 02 / The language

**Your first program:**

```text
say "Hello, World!"
```

<table>
<tr><th>Express logic</th><th>Repeat an idea</th></tr>
<tr><td><pre>marks = 85<br>if marks >= 40<br>    say "Passed"<br>else<br>    say "Try again"<br>end</pre></td><td><pre>repeat 5 times<br>    say "Think. Write. Create."<br>end</pre></td></tr>
<tr><th>Reusable actions</th><th>Everyday mathematics</th></tr>
<tr><td><pre>action square(x)<br>    return x * x<br>end<br><br>say square(10)</pre></td><td><pre>say 20% of 500<br>say 5 km in meters<br>say 1000 rupees after 20%</pre></td></tr>
</table>

### Programming beyond English

GLYPH supports selected Bengali and Hindi keywords, Unicode identifiers and localized digits. It is a step toward reducing language barriers in computing, not an unrestricted natural-language interpreter.

<table><tr><th>English</th><th>বাংলা</th><th>हिन्दी</th></tr><tr><td><pre>say "Hello"</pre></td><td><pre>বলো "নমস্কার"</pre></td><td><pre>बोलो "नमस्ते"</pre></td></tr></table>

### Collections and structured information

```text
marks = [85, 92, 78, 99, 65]
say sort(marks)
say average(marks)

student = record("name", "Alex", "marks", 95)
say get(student, "name")
student = put(student, "marks", 100)
```

### Code that becomes art

In Creative Lab's programming mode, the language can generate drawing instructions using variables and loops:

```text
say artboard(800, 600, "#111111")
size = 30
x = 100
repeat 8 times
    say circle(size, "#FF542E", x, 300)
    size = size + 20
    x = x + 80
end
```

## 03 / The ecosystem

| Space | Experience |
| :--- | :--- |
| [**Home ↗**](https://glyph-studio-ten.vercel.app/) | Discover the language and its philosophy. |
| [**Studio ↗**](https://glyph-studio-ten.vercel.app/studio) | Write code, run programs, inspect output, memory and traces. |
| [**Creative Lab ↗**](https://glyph-studio-ten.vercel.app/creative) | Explore shapes, colors, animation and SVG artwork. |
| [**Execution Universe ↗**](https://glyph-studio-ten.vercel.app/universe) | Explore tokens, syntax trees and recorded execution. |
| [**Academy ↗**](https://glyph-studio-ten.vercel.app/academy) | Learn through interactive lessons and exercises. |
| [**Codex ↗**](https://glyph-studio-ten.vercel.app/docs) | Discover language syntax and built-in actions. |
| [**Playground ↗**](https://glyph-studio-ten.vercel.app/playground) | Experiment with practical, editable examples. |

### A workspace built for understanding

- **Studio:** Monaco-based editing, programming templates, execution feedback and code explanations.
- **Universe:** inspect the structure behind a program rather than treating the interpreter as a black box.
- **Creative Lab:** turn executable logic into visual compositions.
- **VS Code:** local `.glyph` language support, syntax highlighting and snippets. Marketplace publication is planned.

## 04 / Under the hood

```mermaid
flowchart TD
    A[Source code] --> B[Multilingual normalization]
    B --> C[Lexer]
    C --> D[Human math and measurement transforms]
    D --> E[Parser]
    E --> F[Abstract syntax tree]
    F --> G[Interpreter]
    F --> H[Code explanations]
    G --> I[Runtime environment]
    G --> J[Standard library]
    G --> K[Output and execution traces]
    K --> L[Studio and Universe]
    K --> M[Graphics instruction bridge]
    M --> N[Creative Lab]
    classDef accent fill:#FF542E,color:#111111,stroke:#111111
    classDef lime fill:#D5FF40,color:#111111,stroke:#111111
    class A,F,G accent
    class L,N,H lime
```

The runtime and interface are separate concerns. The language engine implements execution; the browser interface provides editing, learning and visualization. Worker-based execution and runtime limits help protect responsiveness. These safeguards are not a complete security audit.

| Layer | Technology |
| --- | --- |
| Language | TypeScript, custom lexer, parser, AST and interpreter |
| Interface | React, Vite, TypeScript |
| Editor | Monaco Editor |
| Visualization | React Flow, SVG |
| Execution isolation | Web Workers |
| Tests | Vitest |
| Deployment | Vercel |

## 05 / Run locally

Requirements: Node.js, npm and Git.

```bash
git clone https://github.com/oishipaul45-engineer/GLYPH.git
cd GLYPH
npm ci
npm ci --prefix studio
npm run dev --prefix studio
```

Open the local URL printed by Vite. For the CLI:

```bash
npm run build
node dist/cli/index.js --help
```

### Verify the project

```bash
npm run build
npm test
npm run build --prefix studio
```

### Project structure

```text
GLYPH/
├── engine/          Language implementation
├── cli/             Command-line runtime
├── studio/          Browser development environment
├── examples/        Sample GLYPH programs
├── tests/           Automated language tests
├── vscode-glyph/    VS Code language extension
└── vercel.json      Deployment configuration
```

## 06 / Where GLYPH is going

GLYPH is an experimental project, not a production-certified language. Its current direction includes richer multilingual support, a more unified graphics runtime, stronger diagnostics, expanded testing and public editor extension distribution.

Current limitations include selected multilingual keywords, limited multiline expressions, interactive input through execution replay, and graphics generated through a bridge rather than a single unified graphics AST. Execution playback is not a full debugger.

Feedback, reproducible bug reports and ideas for beginner-friendly language design are welcome through [GitHub Issues](https://github.com/oishipaul45-engineer/GLYPH/issues).

---

<div align="center">
  <h2>THINK. WRITE. CREATE.</h2>
  <p>Built by <a href="https://github.com/oishipaul45-engineer">Oishi Paul</a>.</p>
  <p><a href="https://glyph-studio-ten.vercel.app/">Explore GLYPH</a> · <a href="https://github.com/oishipaul45-engineer/GLYPH">View source</a></p>
  <sub>Human first. Computer second.</sub>
</div>
