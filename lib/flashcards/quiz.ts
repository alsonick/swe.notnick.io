import { StudyCard } from "../../types/flashcard";

// Multiple choice shows a card's answer alongside its own hand-written wrong
// answers, so every option is a plausible answer to that question.

export interface Choices {
  options: string[];
  /** Index of the right answer in `options`. */
  correct: number;
}

/** A small seeded PRNG, so a card's options stay put between visits. */
const seeded = (key: string) => {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  }
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const choicesFor = (card: StudyCard): Choices => {
  const random = seeded(card.id);
  const options = [card.back, ...card.wrong];

  // Fisher–Yates, so neither the right answer nor the order the wrong ones
  // were written in gives anything away.
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { options, correct: options.indexOf(card.back) };
};
