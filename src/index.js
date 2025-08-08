import { showQuestion } from './dom/dom.js';

showQuestion();

document.addEventListener('keydown', (e) => {
  const key = e.key;

  // Trigger answer buttons for keys 1–5
  if (key >= '1' && key <= '5') {
    const index = parseInt(key) - 1;
    const buttons = document.querySelectorAll('#choices button');
    if (buttons[index]) {
      buttons[index].click();
    }
  }

  // Trigger retry on result screen
  if (key.toLowerCase() === 'r') {
    const retryButton = document.querySelector('#retry');
    if (retryButton) retryButton.click();
  }
});
2;
