# Rock-paper-scissors

A simple, interactive Rock Paper Scissors game built with JavaScript. The project allows a human player to compete against a computer opponent over five rounds, with randomly generated computer choices and score tracking.

## Overview

This project is a beginner-friendly JavaScript application developed to practice fundamental programming concepts, including functions, loops, conditional statements, user input, random number generation, and variable management.

The player selects Rock, Scissors, or Paper, while the computer generates a random choice. Each round compares both choices to determine the winner and update the scores.

## Features

- **Human Player Input:** Players select their choices through browser prompts.
- **Random Computer Selection:** The computer randomly selects Rock, Scissors, or Paper.
- **Five-Round Gameplay:** The game runs for five consecutive rounds.
- **Score Tracking:** Human and computer scores are updated after each round.
- **Draw Detection:** Identifies rounds in which both players select the same option.
- **Round Results:** Displays the choices, round outcomes, and updated scores in the browser console.
- **Final Score:** Determines the overall winner based on the accumulated scores.

## Game Rules

The game follows three basic rules:

| Player Choice | Defeats |
|---|---|
| Rock | Scissors |
| Scissors | Paper |
| Paper | Rock |

- If both players select the same option, the round ends in a draw.
- The winner of each round receives one point.
- The player with the highest score after five rounds wins the game.

## Technologies Used

- **JavaScript (ES6+):** Game logic, functions, loops, conditions, and score management.
- **HTML:** Provides the browser environment for executing the JavaScript.
- **Browser Developer Console:** Displays round results and scores.
- **Browser Prompt API:** Collects player input.

## Project Structure

```text
rock-paper-scissors/
│
├── index.html
├── script.js
└── README.md
```

## Getting Started

### Prerequisites

You need a modern web browser such as Google Chrome, Firefox, Safari, or Microsoft Edge.

No additional packages or dependencies are required.

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd rock-paper-scissors
   ```

3. Open `index.html` in your browser.

### How to Play

1. Start the game by opening the HTML file.
2. A browser prompt will ask you to select a number corresponding to your choice:
   - `0` – Rock
   - `1` – Scissors
   - `2` – Paper
3. The computer automatically generates its choice.
4. Open the browser Developer Tools and navigate to the Console tab to view the results.
5. Repeat until all five rounds are completed.
6. Compare the final scores to determine the winner.

## Learning Objectives

This project provides practical experience with the following JavaScript concepts:

- Variable declaration using `let`.
- Functions and function parameters.
- Returning values from functions.
- User input using `prompt()`.
- Type conversion using `Number()`.
- Random number generation using `Math.random()` and `Math.floor()`.
- Iteration using `for` loops.
- Decision-making using `if`, `else if`, and `else`.
- Comparison operators (`===`).
- Increment operators (`++`).
- Function execution and program flow.

## Future Improvements

Potential enhancements for future versions include:

- Replace numeric choices with interactive buttons.
- Develop a graphical user interface.
- Add input validation and error handling.
- Display the winner and scores directly on the webpage.
- Add animations and visual indicators for round results.
- Allow players to choose the number of rounds.
- Introduce a first-to-five scoring mode.

## License

This project is open-source and available for educational and personal learning purposes.