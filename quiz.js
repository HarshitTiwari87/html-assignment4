/*
  Project : JavaScript Console Quiz Game
  Author  : Harshit Tiwari (Roll No. 2601060188)
  Course  : Web Dev I - Lab Assignment 4 (BCA AIDS, Sec B)
  Run     : Open the browser console, paste this whole file, press Enter.
*/

// 1. Quiz questions array (each item: question, answer, hint)
const quizQuestions = [
  { question: "Which language adds interactivity to web pages?", answer: "javascript", hint: "It starts with the letter J." },
  { question: "What does HTML stand for? (Hyper Text ___ Language)", answer: "markup", hint: "It is not 'programming'." },
  { question: "Which keyword declares a variable that cannot be reassigned?", answer: "const", hint: "Short for 'constant'." },
  { question: "Which loop is used when the number of repetitions is known? (for / while)", answer: "for", hint: "This quiz uses it to ask questions." },
  { question: "Which method converts a string to lowercase?", answer: "tolowercase()", hint: "Write it with brackets, e.g. name()." },
  { question: "Which symbol is used for single-line comments in JavaScript?", answer: "//", hint: "Two slashes." },
  { question: "Which built-in function shows a popup message to the user?", answer: "alert()", hint: "Write it with brackets." },
  { question: "What is the result of 5 + 3 * 2 ?", answer: "11", hint: "Multiplication comes first." }
];

// Helper: normalise text so "  JavaScript " and "javascript" match
function normalize(text) {
  return text.toLowerCase().trim();
}

// Helper: message based on the final score
function getScoreMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) {
    return "Perfect score! Excellent work!";
  } else if (percent >= 60) {
    return "Good job! Keep practising.";
  } else {
    return "Keep learning, you will get better!";
  }
}

// Helper: save and read the best score using local storage
function updateHighScore(score) {
  const best = Number(localStorage.getItem("quizHighScore")) || 0;
  if (score > best) {
    localStorage.setItem("quizHighScore", score);
    return score;
  }
  return best;
}

// 2. Function to run the quiz
function runQuiz() {
  // 3. Score initialisation
  let score = 0;

  // 4. Loop through all questions
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Ask the question
    const userInput = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + quizQuestions[i].question);

    // User pressed Cancel: stop the quiz early
    if (userInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalise the input and the answer
    const userAnswer = normalize(userInput);
    const correctAnswer = normalize(quizQuestions[i].answer);

    // 7 & 8. Check the answer and give feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Your score: " + score);
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer + "\nHint: " + quizQuestions[i].hint);
    }
  }

  // 9. Display the final score
  const best = updateHighScore(score);
  alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length + "\n" + getScoreMessage(score, quizQuestions.length) + "\nHigh score: " + best);
  console.log("Final score: " + score + "/" + quizQuestions.length);

  // Restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// Start the quiz
runQuiz();
