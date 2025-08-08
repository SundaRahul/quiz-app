// src/state/timer.js
let timer = null;
let timeLeft = 10;

/**
 * Starts a 10-second countdown timer.
 * @param {string} displayElementId - DOM element ID to display countdown
 * @param {function} onTimeout - Function to run when time hits 0
 */
export function startTimer(displayElementId, onTimeout) {
  stopTimer(); // Clear any existing timer

  const display = document.getElementById(displayElementId);
  if (!display) {
    console.error(`Element with ID "${displayElementId}" not found.`);
    return;
  }

  timeLeft = 10;
  display.textContent = `${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    display.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      stopTimer();
      display.textContent = `0s`;
      onTimeout();
    }
  }, 1000);
}

/**
 * Stops the timer.
 */
export function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
