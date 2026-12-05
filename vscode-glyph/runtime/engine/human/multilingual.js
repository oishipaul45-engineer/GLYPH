const aliases = new Map([
    ["বলো", "say"],
    ["যদি", "if"],
    ["নাহলে", "else"],
    ["শেষ", "end"],
    ["বার", "times"],
    ["পুনরাবৃত্তি", "repeat"],
    ["সত্য", "true"],
    ["মিথ্যা", "false"],
    ["এবং", "and"],
    ["অথবা", "or"],
    ["না", "not"],
    ["যতক্ষণ", "while"],
    ["बोलो", "say"],
    ["अगर", "if"],
    ["वरना", "else"],
    ["समाप्त", "end"],
    ["दोहराओ", "repeat"],
    ["बार", "times"],
    ["सच", "true"],
    ["झूठ", "false"],
    ["और", "and"],
    ["या", "or"],
    ["नहीं", "not"],
    ["जबतक", "while"],
    ["print", "say"],
    ["show", "say"],
    ["otherwise", "else"]
]);
const digits = "০১২৩৪৫৬৭৮৯०१२३४५६७८९";
export function normalizeLanguage(source) {
    return source.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\r\n]*|#[^\r\n]*|[\p{L}_][\p{L}\p{M}\p{N}_]*|[০-৯०-९]+/gu, (word) => {
        if (word.startsWith('"') ||
            word.startsWith("'") ||
            word.startsWith("#") ||
            word.startsWith("//"))
            return word;
        if (/^[০-৯०-९]+$/.test(word)) {
            return [...word].map(d => digits.indexOf(d) % 10).join("");
        }
        return aliases.get(word) ?? word;
    });
}
