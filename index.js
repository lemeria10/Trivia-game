// Questions (constant array)
const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Paris", "London", "Berlin", "Rome"],
    correct: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: "Mars"
  },
  {
    question: "Who wrote 'Hamlet'?",
    answers: ["Shakespeare", "Hemingway", "Tolkien", "Orwell"],
    correct: "Shakespeare"
  }
];

// Variables to track game state
let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let questionTimer;

// Get elements
const startBtn = document.querySelector("#start-btn");
const gameDiv = document.querySelector("#game");
const questionDiv = document.querySelector("#question");
const answersDiv = document.querySelector("#answers");
const feedbackDiv = document.querySelector("#feedback");
const timerDiv = document.querySelector("#timer");
const scoreDiv = document.querySelector("#score");

// Start button
startBtn.addEventListener("click", startGame);

function startGame() {
  startBtn.style.display = "none";
  gameDiv.style.display = "block";
  currentQuestion = 0;
  score = 0;
  scoreDiv.textContent = "Score: " + score;
  showQuestion();
}

// Show question
function showQuestion() {
  feedbackDiv.textContent = "";
  timeLeft = 10;
  timerDiv.textContent = "Time left: " + timeLeft;

  const q = questions[currentQuestion];
  questionDiv.textContent = q.question;

  answersDiv.innerHTML = "";
  for (let i = 0; i < q.answers.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = q.answers[i];
    btn.classList.add("answer-btn");
    answersDiv.appendChild(btn);

    // Add click event
    btn.addEventListener("click", function() {
      checkAnswer(this.textContent);
    });
  }

  // Start timer
  questionTimer = setInterval(function() {
    timeLeft--;
    timerDiv.textContent = "Time left: " + timeLeft;
    if (timeLeft <= 0) {
      clearInterval(questionTimer);
      feedbackDiv.textContent = "Time's up! The correct answer was: " + q.correct;
      nextQuestion();
    }
  }, 1000);
}

// Check answer
function checkAnswer(answer) {
  clearInterval(questionTimer);
  const correct = questions[currentQuestion].correct;
  if (answer === correct) {
    feedbackDiv.textContent = "Correct!";
    score++;
  } else {
    feedbackDiv.textContent = "Incorrect! The correct answer was: " + correct;
  }
  scoreDiv.textContent = "Score: " + score;
  nextQuestion();
}

// Move to next question
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    setTimeout(showQuestion, 1500); // wait 1.5 sec before next question
  } else {
    endGame();
  }
}

// End game
function endGame() {
  questionDiv.textContent = "Game Over!";
  answersDiv.innerHTML = "";
  feedbackDiv.textContent = "Your final score is: " + score + " / " + questions.length;
  timerDiv.textContent = "";
  startBtn.style.display = "block";
  startBtn.textContent = "Play Again";
}
