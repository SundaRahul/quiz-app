const STORAGE_KEY = 'bestScore';

/**
 * Get the best score from localStorage
 */
export function getBestScore() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? parseInt(data) : 0;
}

/**
 * Save new best score
 */
export function setBestScore(score, total) {
  localStorage.setItem(STORAGE_KEY, score);
}
