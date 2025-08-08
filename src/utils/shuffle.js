import { questions } from '../data/question.js';
export function shuffle() {
  return questions.sort(() => Math.random() - 0.5);
}
