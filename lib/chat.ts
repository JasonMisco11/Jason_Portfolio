import { entries, fallback, type Answer } from "@/content/answers";

/**
 * The chat UI only depends on this type. To use a real model later, write
 * another Responder that calls an API and pass it to <Chat />.
 */
export type Responder = (question: string) => Promise<Answer>;

const normalise = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}.+#]+/gu, " ")
    .replace(/\.(?=\s|$)/g, "")
    .trim()} `;

export function findAnswer(question: string): Answer {
  const text = normalise(question);
  let best: Answer = fallback;
  let bestScore = 0;

  for (const entry of entries) {
    let score = 0;
    for (const phrase of entry.match) {
      const needle = normalise(phrase);
      // Whole words only. A longer phrase is a more specific match.
      if (text.includes(needle)) score += needle.trim().split(" ").length ** 2;
    }
    // A greeting should never beat an actual question in the same message.
    if (entry.id === "hello" || entry.id === "thanks") score *= 0.5;
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}

export const scriptedResponder: Responder = async (question) => {
  await new Promise((resolve) => setTimeout(resolve, 550));
  return findAnswer(question);
};
