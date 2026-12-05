import type { editor, Position } from "monaco-editor";
import type { Monaco } from "@monaco-editor/react";

let registered = false;

export function registerGlyphCompletion(monaco: Monaco) {
  if (registered) return;
  registered = true;

  monaco.languages.registerCompletionItemProvider("glyph", {
    provideCompletionItems(model: editor.ITextModel, position: Position) {
      const word = model.getWordUntilPosition(position);

      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn
      };

      const templates = [
        ["say", 'say "${1:Hello}"', "Display a value"],
        ["ask", 'ask "${1:Your name?}"', "Request user input"],
        ["if", "if ${1:condition}\n    ${2}\nend", "Make a decision"],
        ["repeat", "repeat ${1:5} times\n    ${2}\nend", "Repeat instructions"],
        ["while", "while ${1:condition}\n    ${2}\nend", "Conditional loop"],
        ["for", "for ${1:item} in ${2:items}\n    say ${1:item}\nend", "Read every list item"],
        ["action", "action ${1:name}(${2:x})\n    return ${3:x}\nend", "Create a function"],
        ["return", "return ${1:value}", "Return a result"],
        ["convert", 'convert(${1:5}, "${2:km}", "${3:m}")', "Convert measurements"],
        ["money", 'money(${1:1000}, "${2:INR}")', "Format currency"],
        ["maximum", "maximum(${1:10}, ${2:20})", "Find highest value"],
        ["minimum", "minimum(${1:10}, ${2:20})", "Find lowest value"],
        ["average", "average(${1:items})", "Calculate average"],
        ["sum", "sum(${1:items})", "Calculate total"],
        ["factorial", "factorial(${1:5})", "Calculate factorial"],
        ["বলো", 'বলো "${1:নমস্কার}"', "Bengali output"],
        ["बोलो", 'बोलो "${1:नमस्ते}"', "Hindi output"]
      ];

      return {
        suggestions: templates.map(([label, insertText, detail]) => ({
          label,
          insertText,
          detail,
          range,
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
        }))
      };
    }
  });
}

