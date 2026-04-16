# Pig Game

A two-player browser-based dice game built with vanilla JavaScript and Tailwind CSS v4. Fully responsive — works on mobile, tablet, and desktop.

## How to Play

- Two players take turns rolling a dice.
- On each turn, a player can roll as many times as they want. Each roll adds to their **current score**.
- If a player rolls a 1, their current score is lost and the turn passes to the other player.
- A player can choose to **Hold**, which adds their current score to their **total score** and ends their turn.
- The first player to reach a total score of 10 or more wins.

## Controls

| Button | Action |
|--------|--------|
| Roll Dice | Roll the dice and accumulate current score |
| Hold | Bank current score and switch player |
| New Game | Reset the game to its initial state |

## Tech Stack

- HTML5
- JavaScript (ES6+)
- Tailwind CSS v4

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start Tailwind in watch mode:
   ```bash
   npx tailwindcss -i input.css -o output.css --watch
   ```

3. Open `index.html` in a browser.

## Project Structure

```
starter/
├── index.html       # Game markup
├── script.js        # Game logic
├── input.css        # Tailwind source
├── output.css       # Compiled CSS
└── images/          # Dice face images
```
