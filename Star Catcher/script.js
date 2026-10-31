"use strict";

const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const gameArea = document.getElementById("game-area");
const gameMessage = document.getElementById("game-message");
const messageTitle = document.getElementById("message-title");
const messageDescription = document.getElementById("message-description");
const startButton = document.getElementById("start-button");

let score = 0;
let timeLeft = 30;
let stars = [];
let isPlaying = false;
let timerInterval;
let starInterval;

const gameStats = {
  highScore: 0,
  totalGamesPlayed: 0,
};
function startGame() {
  resetGame();

  isPlaying = true;

  gameMessage.classList.add("hidden");
  gameMessage.style.display = "none";

  timerInterval = setInterval(function () {
    timeLeft--;
    timerElement.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  starInterval = setInterval(function () {
    spawnStar();
  }, 800);
}

function spawnStar() {
  if (!isPlaying) return;

  const randomChance = Math.random();
  let starPoints = 10;
  let starEmoji = "⭐️";
  let starSize = "text-2xl";

  if (randomChance > 0.8) {
    starPoints = 30;
    starEmoji = "🌟";
    starSize = "text-3xl";
  }

  const randomX = Math.floor(Math.random() * 85);
  const randomY = Math.floor(Math.random() * 85);

  const starButtonElement = document.createElement("button");
  starButtonElement.type = "button";
  starButtonElement.className = ` star ${starSize} absolute transition duration-200 z-20`;
  starButtonElement.style.left = `${randomX}%`;
  starButtonElement.style.top = ` ${randomY}%`;
  starButtonElement.innerHTML = starEmoji;

  const starObject = {
    id: Date.now() + Math.random(),
    points: starPoints,
    element: starButtonElement,
  };

  stars.push(starObject);

  starButtonElement.addEventListener("click", function () {
    if (!isPlaying) return;

    score += starObject.points;
    scoreElement.textContent = score;

    removeStar(starObject);
  });

  gameArea.appendChild(starButtonElement);

  setTimeout(function () {
    removeStar(starObject);
  }, 1500);
}

function removeStar(targetStar) {
  const index = stars.indexOf(targetStar);
  if (index !== -1) {
    if (targetStar.element && targetStar.element.parentNode) {
      targetStar.element.remove();
    }
    stars.splice(index, 1);
  }
}

function endGame() {
  isPlaying = false;

  clearInterval(timerInterval);
  clearInterval(starInterval);

  for (let i = 0; i < stars.length; i++) {
    if (stars[i].element && stars[i].element.parentNode) {
      stars[i].element.remove();
    }
  }
  stars = [];

  gameStats.totalGamesPlayed++;
  if (score > gameStats.highScore) {
    gameStats.highScore = score;
  }

  messageTitle.textContent = "GAME OVER!";
  messageDescription.innerHTML = `YOUR SCORE: ${score}<br />HIGH SCORE: ${gameStats.highScore}`;
  startButton.textContent = "PLAY AGAIN";

  gameMessage.classList.remove("hidden");
  gameMessage.style.display = "flex";
}

function resetGame() {
  score = 0;
  timeLeft = 30;
  scoreElement.textContent = score;
  timerElement.textContent = timeLeft;
  stars = [];
}

startButton.addEventListener("click", function () {
  startGame();
});
