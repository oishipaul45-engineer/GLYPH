<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/glyph-logo-dark-mode.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/glyph-logo-light-mode.png">
    <img src="assets/glyph-logo-light-mode.png" alt="GLYPH" width="380">
  </picture>
  <br><br>
  <a href="https://glyph-studio-ten.vercel.app/"><img src="assets/glyph-showcase.png" alt="GLYPH — Human first. Computer second. Illustrated Studio editor and output" width="100%"></a>
  <br><br>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-149ECA?style=flat&logo=react&logoColor=white" alt="React"></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite"></a>
  <img src="https://img.shields.io/badge/runtime-custom_interpreter-FF542E?style=flat" alt="Custom interpreter">
  <img src="https://img.shields.io/badge/languages-EN%20%7C%20BN%20%7C%20HI-7950A8?style=flat" alt="English Bengali Hindi">
  <img src="https://img.shields.io/badge/editor-VS_Code-007ACC?style=flat" alt="VS Code">
  <a href="https://glyph-studio-ten.vercel.app/"><img src="https://img.shields.io/badge/website-Vercel-111111?style=flat&logo=vercel" alt="Vercel website"></a>
  <img src="https://img.shields.io/badge/status-experimental-B5D92D?style=flat" alt="Experimental">
  <br><br>
  <b><a href="https://glyph-studio-ten.vercel.app/studio">Try Studio</a> · <a href="#01--why-glyph-exists">What it does</a> · <a href="#02--the-language">Language</a> · <a href="#03--the-ecosystem">Ecosystem</a> · <a href="#04--under-the-hood">Architecture</a> · <a href="#05--run-locally">Install</a> · <a href="https://glyph-studio-ten.vercel.app/docs">Documentation</a></b>
</div>

---

<div align="center"><img src="assets/glyph-extra-pillars.png" alt="Readable syntax, local interpreter, visual learning" width="100%"></div>

<div align="center">
<a href="https://glyph-studio-ten.vercel.app/studio"><img alt="Open Studio" src="https://img.shields.io/badge/OPEN-STUDIO-D5FF40?style=for-the-badge&labelColor=111111"></a>
<a href="https://glyph-studio-ten.vercel.app/creative"><img alt="Explore Creative Lab" src="https://img.shields.io/badge/CREATE-ART-FF542E?style=for-the-badge&labelColor=111111"></a>
<a href="https://glyph-studio-ten.vercel.app/academy"><img alt="Start learning" src="https://img.shields.io/badge/START-LEARNING-C4B5FD?style=for-the-badge&labelColor=111111"></a>
</div>

## 01 / Why GLYPH exists

<div align="center"><img src="assets/glyph-philosophy.png" alt="01 / Why GLYPH exists — GLYPH visual overview" width="100%"></div>

Learning programming should begin with thinking, not memorising punctuation. GLYPH is an experimental language and development ecosystem that explores how readable syntax, multilingual access, visual feedback and creative expression can make programming more approachable.

It is not a prompt wrapper. GLYPH has its own lexer, parser, abstract syntax tree, interpreter and runtime environment. Programs execute through language rules rather than an external AI service.

> Less syntax. More imagination.

## 02 / The language

<div align="center"><img src="assets/glyph-language.png" alt="02 / The language — GLYPH visual overview" width="100%"></div>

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

<div align="center"><img src="assets/glyph-extra-art.png" alt="Illustrative artwork: eight circles generated through a loop" width="100%"></div>

<details><summary><b>More language experiments</b></summary>

```text
say range(1, 5)
say unique([1, 1, 2])
say factorial(5)
```

</details>

## 03 / The ecosystem

<div align="center"><img src="assets/glyph-ecosystem.png" alt="03 / The ecosystem — GLYPH visual overview" width="100%"></div>

| Space | Experience |
| :--- | :--- |
| [**Home ↗**](https://glyph-studio-ten.vercel.app/) | Discover the language and its philosophy. |
| [**Studio ↗**](https://glyph-studio-ten.vercel.app/studio) | Write code, run programs, inspect output, memory and traces. |
| [**Creative Lab ↗**](https://glyph-studio-ten.vercel.app/creative) | Explore shapes, colors, animation and SVG artwork. |
| [**Execution Universe ↗**](https://glyph-studio-ten.vercel.app/universe) | Explore tokens, syntax trees and recorded execution. |
| [**Academy ↗**](https://glyph-studio-ten.vercel.app/academy) | Learn through interactive lessons and exercises. |
| [**Codex ↗**](https://glyph-studio-ten.vercel.app/docs) | Discover language syntax and built-in actions. |
| [**Playground ↗**](https://glyph-studio-ten.vercel.app/playground) | Experiment with practical, editable examples. |

<div align="center"><img src="assets/glyph-extra-quickstart.png" alt="Choose Studio, Creative Lab or Execution Universe" width="100%"></div>

| [Write code →](https://glyph-studio-ten.vercel.app/studio) | [Make art →](https://glyph-studio-ten.vercel.app/creative) | [Explore execution →](https://glyph-studio-ten.vercel.app/universe) |
| :---: | :---: | :---: |

### A workspace built for understanding

- **Studio:** Monaco-based editing, programming templates, execution feedback and code explanations.
- **Universe:** inspect the structure behind a program rather than treating the interpreter as a black box.
- **Creative Lab:** turn executable logic into visual compositions.
- **VS Code:** local `.glyph` language support, syntax highlighting and snippets. The extension is available for local installation from the project; Marketplace publication is not yet confirmed.

## 04 / Under the hood

<div align="center"><img src="assets/glyph-architecture.png" alt="04 / Under the hood — GLYPH visual overview" width="100%"></div>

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

### A closer look at execution

<div align="center"><img src="assets/glyph-extra-trace.png" alt="Illustrative execution: assign score 85, check score against 40, output Passed" width="100%"></div>

```text
score = 85
if score >= 40
    say "Passed"
end
```

<details><summary><b>How this program is evaluated</b></summary>

The assignment stores a number, the comparison evaluates to true, and the output statement displays `Passed`. Universe lets learners inspect recorded execution rather than only seeing the final answer.

</details>

## 05 / Run locally

<div align="center"><img src="assets/glyph-tooling.png" alt="05 / Run locally — GLYPH visual overview" width="100%"></div>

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

### VS Code extension (local)

Open the `vscode-glyph` folder and package the extension with `npx @vscode/vsce package --allow-missing-repository`. Install the resulting `.vsix` using `code --install-extension <file.vsix>`. For a bundled runtime build, follow the extension source and build the engine first.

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

<div align="center"><img src="assets/glyph-roadmap.png" alt="06 / Where GLYPH is going — GLYPH visual overview" width="100%"></div>

GLYPH is an experimental project, not a production-certified language. Its current direction includes richer multilingual support, a more unified graphics runtime, stronger diagnostics, expanded testing and public editor extension distribution.

Current limitations include selected multilingual keywords, limited multiline expressions, interactive input through execution replay, and graphics generated through a bridge rather than a single unified graphics AST. Execution playback is not a full debugger.

Feedback, reproducible bug reports and ideas for beginner-friendly language design are welcome through [GitHub Issues](https://github.com/oishipaul45-engineer/GLYPH/issues).

---

<div align="center">
  <a href="https://glyph-studio-ten.vercel.app/"><img src="assets/glyph-footer.png" alt="Think. Write. Create." width="100%"></a>
  <p>Built by <a href="https://github.com/oishipaul45-engineer">Oishi Paul</a>.</p>
  <p><a href="https://glyph-studio-ten.vercel.app/">Explore GLYPH</a> · <a href="https://github.com/oishipaul45-engineer/GLYPH">View source</a></p>
  <sub>Human first. Computer second.</sub>
</div>
