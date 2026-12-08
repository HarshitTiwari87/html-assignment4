# JavaScript Console Quiz Game - Web Dev I Lab Assignment 4

**Student:** Harshit Tiwari  **Roll No:** 2601060188

## Description
A quiz game that runs in the browser console. It stores 8 questions in the `quizQuestions` array,
loops through them with a `for` loop, takes answers using `prompt()`, compares them using
`toLowerCase()` and `trim()`, shows feedback with `alert()`, tracks the `score`, and shows the final score.

## Features
- Array of question objects (`question`, `answer`, `hint`) and `runQuiz()` function
- Case-insensitive, space-insensitive answer checking
- Immediate feedback with a hint for wrong answers
- Score-based final message, high score saved in local storage
- Restart option after the quiz ends; Cancel stops the quiz

## How to run
1. Open any browser (Chrome/Edge/Firefox) and press `F12` to open Developer Tools.
2. Go to the **Console** tab.
3. Copy everything from `quiz.js`, paste it into the console and press **Enter**.
4. Answer each prompt; the final score appears at the end.

(If the console blocks pasting, type `allow pasting` first and press Enter.)
