// import { current, getScore, reset, submit } from '../state/quiz.js';

// let quizCard = document.createElement('div');
// quizCard.id = 'quiz-card';

// document.body.append(quizCard);

// export function showQuestion() {
//   let q = current();
//   quizCard.innerHTML = `
//   <h2>${q.text}</h2>
//   <div id="choices"></div>
//   <p id="progress"></p>

//   `;
//   let choiceBox = quizCard.querySelector('#choices');
//   q.choices.forEach((el, i) => {
//     let choice = document.createElement('button');
//     choice.innerText = el;
//     choice.onclick = () => {
//       let more = submit(i);
//       more ? showQuestion() : showResult();
//     };
//     choiceBox.append(choice);
//   });
//   getProgress();
// }

// export function getProgress() {
//   const { score, total } = getScore();
//   quizCard.querySelector(
//     '#progress'
//   ).textContent = `Score: ${score}/Total:${total}`;
// }

// export function showResult() {
//   const { score, total } = getScore();
//   quizCard.innerHTML = `
//   <h2>Quiz is Finished</h2>
//   <p>Your Score: ${score}/${total}</p>
//   <button id="retry">Try Again</button>

//   `;

//   quizCard.querySelector('#retry').onclick = () => {
//     reset();
//     showQuestion();
//   };
// }

import { current, getScore, reset, submit } from '../state/quiz.js';
import { startTimer, stopTimer } from '../state/timer.js';
import { getBestScore, setBestScore } from '../state/highScore.js';

let quizCard = document.createElement('div');
quizCard.id = 'quiz-card';

document.body.append(quizCard);

export function showQuestion() {
  let q = current();
  quizCard.innerHTML = `
    <h2>${q.text} <span id="timer"></span></h2>
    <div id="choices"></div>
    <p id="progress"></p>
  `;

  const choiceBox = quizCard.querySelector('#choices');

  const handleAnswer = (choiceIndex) => {
    stopTimer(); // stop current timer
    const more = submit(choiceIndex);
    more ? showQuestion() : showResult();
  };

  // Create choice buttons
  q.choices.forEach((el, i) => {
    let choice = document.createElement('button');
    choice.innerText = el;
    choice.dataset.index = i;
    choice.onclick = () => handleAnswer(i);
    choiceBox.append(choice);
  });

  // Start the timer
  startTimer('timer', () => handleAnswer(-1)); // auto-submit wrong
  getProgress();
}

export function getProgress() {
  const { score, total } = getScore();
  quizCard.querySelector(
    '#progress'
  ).textContent = `Score: ${score}/Total: ${total}`;
}

export function showResult() {
  const { score, total } = getScore();
  stopTimer();

  const best = getBestScore();
  const isNewHigh = score > best;
  if (isNewHigh) {
    setBestScore(score, total);
  }

  quizCard.innerHTML = `
    <h2>Quiz is Finished</h2>
    <p>Your Score: ${score}/${total}</p>
    <p>Best: ${Math.max(score, best)} / ${total} ${
    isNewHigh ? '🏆 New High Score!' : ''
  }</p>
    <button id="retry">Try Again</button>
  `;

  quizCard.querySelector('#retry').onclick = () => {
    reset();
    showQuestion();
  };
}
