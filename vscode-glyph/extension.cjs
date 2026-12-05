const vscode = require("vscode");
const path = require("node:path");
const { spawn } = require("node:child_process");

function activate(context) {
    const output = vscode.window.createOutputChannel("GLYPH");
    const diagnostics =
        vscode.languages.createDiagnosticCollection("glyph");

    let running = false;
    let activeProcess;

    context.subscriptions.push(output, diagnostics);

    const documentation = {
        say: "Display a value in the output panel.",
        ask: "Request input from the user.",
        repeat: "Repeat instructions a specified number of times.",
        while: "Repeat while a condition is true.",
        for: "Visit each value in a collection.",
        if: "Execute instructions when a condition is true.",
        else: "Execute alternative instructions.",
        end: "Close an instruction block.",
        action: "Define a reusable function.",
        return: "Return a value from an action.",
        record: "Create structured information using key-value pairs.",
        get: "Read a value from a record.",
        put: "Create an updated record.",
        range: "Generate a sequence of whole numbers.",
        sort: "Sort a collection.",
        sum: "Calculate the total of a collection.",
        average: "Calculate the average.",
        convert: "Convert between supported measurement units.",
        money: "Format a monetary value.",
        circle: "Generate a circle drawing instruction.",
        rectangle: "Generate a rectangle drawing instruction."
    };

    function execute(source, inputs) {
        return new Promise((resolve, reject) => {
            const child = spawn(
                "node",
                [path.join(context.extensionPath, "runner.mjs")],
                {
                    windowsHide: true,
                    shell: false
                }
            );

            activeProcess = child;

            let stdout = "";
            let stderr = "";

            const timer = setTimeout(() => {
                child.kill();
                reject(new Error("Execution exceeded five seconds."));
            }, 5000);

            child.stdout.on("data", chunk => {
                stdout += chunk.toString();

                if (stdout.length > 2000000) {
                    child.kill();
                    reject(new Error("Program output is too large."));
                }
            });

            child.stderr.on("data", chunk => {
                if (stderr.length < 100000) {
                    stderr += chunk.toString();
                }
            });

            child.stdin.on("error", () => {});

            child.on("error", error => {
                clearTimeout(timer);
                activeProcess = undefined;
                reject(error);
            });

            child.on("close", code => {
                clearTimeout(timer);
                activeProcess = undefined;

                if (code !== 0) {
                    reject(new Error(
                        stderr || "GLYPH runtime stopped."
                    ));
                    return;
                }

                try {
                    resolve(JSON.parse(stdout.trim()));
                } catch {
                    reject(new Error("Invalid runtime response."));
                }
            });

            child.stdin.end(JSON.stringify({ source, inputs }));
        });
    }

    context.subscriptions.push(
        vscode.commands.registerCommand("glyph.run", async () => {
            const editor = vscode.window.activeTextEditor;

            if (!editor || editor.document.languageId !== "glyph") {
                vscode.window.showWarningMessage(
                    "Open a GLYPH file first."
                );
                return;
            }

            if (running) {
                vscode.window.showWarningMessage(
                    "A GLYPH program is already running."
                );
                return;
            }

            running = true;

            const document = editor.document;

            try {
                if (document.isDirty && !(await document.save())) {
                    return;
                }

                const source = document.getText();
                const version = document.version;
                const inputs = [];

                diagnostics.delete(document.uri);

                output.clear();
                output.show(true);
                output.appendLine("GLYPH RUNTIME");
                output.appendLine("Human first. Computer second.");
                output.appendLine("--------------------------------");

                let result;

                for (let attempt = 0; attempt < 50; attempt++) {
                    result = await execute(source, inputs);

                    if (result.success) break;

                    const request =
                        /Input needed: ([\s\S]+)/.exec(result.error);

                    if (!request) break;

                    const answer = await vscode.window.showInputBox({
                        prompt: request[1],
                        ignoreFocusOut: true
                    });

                    if (answer === undefined) {
                        output.appendLine("Input cancelled.");
                        return;
                    }

                    inputs.push(answer);
                }

                if (result.success) {
                    for (const line of result.output) {
                        output.appendLine(String(line));
                    }

                    output.appendLine("--------------------------------");
                    output.appendLine("Execution completed successfully.");
                    output.appendLine(`Steps: ${result.steps ?? "N/A"}`);

                    vscode.window.setStatusBarMessage(
                        "GLYPH: Execution successful", 3000
                    );

                } else {
                    output.appendLine(result.error);

                    const location =
                        /Line (\d+)/i.exec(result.error);

                    if (location && document.version === version) {
                        const line = Number(location[1]) - 1;

                        if (line >= 0 && line < document.lineCount) {
                            diagnostics.set(document.uri, [
                                new vscode.Diagnostic(
                                    document.lineAt(line).range,
                                    result.error,
                                    vscode.DiagnosticSeverity.Error
                                )
                            ]);
                        }
                    }

                    vscode.window.showErrorMessage(
                        "GLYPH execution failed. See Output."
                    );
                }

            } catch (error) {
                output.appendLine(String(error.message));

                vscode.window.showErrorMessage(
                    "GLYPH: " + error.message
                );

            } finally {
                running = false;
            }
        })
    );

    context.subscriptions.push(
        vscode.languages.registerHoverProvider("glyph", {
            provideHover(document, position) {
                const range = document.getWordRangeAtPosition(position);

                if (!range) return;

                const word = document.getText(range);

                if (!documentation[word]) return;

                return new vscode.Hover(
                    new vscode.MarkdownString(
                        "**GLYPH — " + word + "**\n\n" +
                        documentation[word]
                    )
                );
            }
        })
    );

    context.subscriptions.push(
        vscode.languages.registerCompletionItemProvider("glyph", {
            provideCompletionItems() {
                return Object.entries(documentation).map(
                    ([word, description]) => {
                        const item = new vscode.CompletionItem(
                            word,
                            vscode.CompletionItemKind.Keyword
                        );

                        item.detail = "GLYPH";
                        item.documentation = description;

                        return item;
                    }
                );
            }
        })
    );

    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(event => {
            if (event.document.languageId === "glyph") {
                diagnostics.delete(event.document.uri);
            }
        })
    );

    context.subscriptions.push({
        dispose() {
            activeProcess?.kill();
        }
    });
}

function deactivate() {}

module.exports = { activate, deactivate };
