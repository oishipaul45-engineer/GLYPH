import { describe, it, expect } from "vitest";
import { runGlyph } from "../engine/index.js";

describe("GLYPH Human Language", () => {
  const cases = [
    ['say 20% of 500', '100'],
    ['say 1000 after 20%', '800'],
    ['say 50 plus 25', '75'],
    ['say 100 minus 30', '70'],
    ['say 12 multiplied by 5', '60'],
    ['say 100 divided by 4', '25'],
    ['say 20 % 3', '2'],
    ['show "Hello"', 'Hello'],
    ['বলো "নমস্কার"', 'নমস্কার'],
    ['बोलो "नमस्ते"', 'नमस्ते'],
    ['say ৫০', '50'],
    ['say ५०', '50'],
    ['নাম = "কলকাতা"\nবলো নাম', 'কলকাতা'],
    ['नाम = "भारत"\nबोलो नाम', 'भारत'],
    ['say "plus minus বলো"', 'plus minus বলো'],
    ['price = 1000\ndiscount = 20%\nsay price after discount', '800']
  ];

  it.each(cases)("executes %s", (source, expected) => {
    expect(runGlyph(source).output).toEqual([expected]);
  });

  it("suggests corrections for misspelled variables", () => {
    expect(() =>
      runGlyph('name = "Glyph"\nsay nmae')
    ).toThrow("Did you mean 'name'");
  });

  it("supports Bengali loops", () => {
    expect(
      runGlyph('পুনরাবৃত্তি ৩ বার\nবলো "Hi"\nশেষ').output
    ).toEqual(["Hi", "Hi", "Hi"]);
  });

  it("supports Hindi loops", () => {
    expect(
      runGlyph('दोहराओ ३ बार\nबोलो "Hi"\nसमाप्त').output
    ).toEqual(["Hi", "Hi", "Hi"]);
  });
});
