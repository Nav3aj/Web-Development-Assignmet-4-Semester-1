// index.js
// Console Quiz Master - Runs entirely in the browser console
// Author: Navraj Amgai

// Array of questions & answers
const quizData = [
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is the largest ocean on Earth?", answer: "pacific ocean" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "What year was JavaScript created?", answer: "1995" },
  { question: "Who is known as the father of computers?", answer: "charles babbage" }
];

// Normalize user input
function cleanInput(str) {
  if (str === null) return ""; // Cancel pressed
  return str.toLowerCase().trim();
}

// Main quiz function
function startQuiz() {
  let score = 0;
  const total = quizData.length;

  alert("Welcome to Console Quiz Master! 🎮\nType 'quit' anytime to exit.");

  for (let i = 0; i < total; i++) {
    const q = quizData[i];

    const rawInput = prompt(`Question ${i + 1} of ${total}:\n${q.question}`);

    // Handle cancel
    if (rawInput === null) {
      const quitConfirm = confirm("Cancel detected. Do you want to quit?");
      if (quitConfirm) {
        alert(`Quiz ended early.\nYour score: ${score} / ${total}`);
        return;
      } else {
        i--; 
        continue;
      }
    }

    const userAns = cleanInput(rawInput);

    if (userAns === "quit") {
      alert(`You exited the quiz.\nFinal score: ${score} / ${total}`);
      return;
    }

    if (userAns === q.answer) {
      score++;
      alert(`Correct! 🎉\nScore: ${score} / ${total}`);
    } else if (userAns === "") {
      alert(`No answer entered.\nCorrect answer: "${q.answer}"`);
    } else {
      alert(`Incorrect ❌\nCorrect answer: "${q.answer}"`);
    }
  }

  alert(`Quiz Completed! 🏁\nYour final score: ${score} / ${total}`);

  if (confirm("Play again?")) {
    startQuiz();
  } else {
    alert("Thanks for playing Console Quiz Master!");
  }
}

// Auto-start
startQuiz();
