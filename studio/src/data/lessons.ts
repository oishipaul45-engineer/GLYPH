export interface Lesson {
  id: string;
  title: string;
  description: string;
  concept: string;
  code: string;
  expected: string[];
}

export const lessons: Lesson[] = [
  {
    id: "hello",
    title: "Your first program",
    description: "Meet say, the simplest GLYPH instruction.",
    concept: "Text and output",
    code: 'say "Hello, World!"',
    expected: ["Hello, World!"]
  },
  {
    id: "variables",
    title: "Remember something",
    description: "Variables store information. Change the value to 25.",
    concept: "Variables",
    code: "age = 20\nsay age",
    expected: ["25"]
  },
  {
    id: "math",
    title: "Think in numbers",
    description: "Change the calculation to produce 100.",
    concept: "Arithmetic",
    code: "say 10 plus 20",
    expected: ["100"]
  },
  {
    id: "conditions",
    title: "Make a decision",
    description: "Change marks so the program prints Passed.",
    concept: "Conditions",
    code: 'marks = 30\nif marks >= 40\n    say "Passed"\nelse\n    say "Failed"\nend',
    expected: ["Passed"]
  },
  {
    id: "loops",
    title: "Do it again",
    description: "Change the loop so it prints GLYPH three times.",
    concept: "Loops",
    code: 'repeat 2 times\n    say "GLYPH"\nend',
    expected: ["GLYPH", "GLYPH", "GLYPH"]
  },
  {
    id: "lists",
    title: "Collect your ideas",
    description: "Add another fruit to make a list of three fruits.",
    concept: "Lists",
    code: 'fruits = ["Apple", "Mango"]\nsay length(fruits)',
    expected: ["3"]
  },
  {
    id: "percentage",
    title: "Everyday mathematics",
    description: "Calculate a 25 percent discount on 1000.",
    concept: "Percentages",
    code: "price = 1000\ndiscount = 20%\nsay price after discount",
    expected: ["750"]
  },
  {
    id: "functions",
    title: "Create an action",
    description: "Call square with a value that produces 100.",
    concept: "Functions",
    code: "action square(x)\n    return x * x\nend\nsay square(5)",
    expected: ["100"]
  },
  {
    id: "bengali",
    title: "বাংলায় প্রোগ্রামিং",
    description: "Change the greeting to নমস্কার.",
    concept: "Bengali programming",
    code: 'বলো "স্বাগতম"',
    expected: ["নমস্কার"]
  },
  {
    id: "hindi",
    title: "हिंदी में प्रोग्रामिंग",
    description: "Change the greeting to नमस्ते.",
    concept: "Hindi programming",
    code: 'बोलो "स्वागत"',
    expected: ["नमस्ते"]
  }
];
