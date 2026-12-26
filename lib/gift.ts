/** Characters with a meaning in GIFT have to be escaped inside text. */
const escape = (text: string) => text.trim().replace(/[~=#{}:\\]/g, "\\$&");

export function toGift(question: string, correct: string, wrong: string[]): string {
  const answers = [`=${escape(correct)}`, ...wrong.filter((w) => w.trim()).map((w) => `~${escape(w)}`)];
  return `::${escape(question)}::\n${escape(question)} {\n  ${answers.join("\n  ")}\n}`;
}
