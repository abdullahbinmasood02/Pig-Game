'use strict';

//  Selecting  elements
const score0El = document.querySelector("#score--0");
const score1El = document.querySelector("#score--1");
const diceEl = document.querySelector("#dice");
const buttonNew = document.querySelector("#button-new");
const buttonHold = document.querySelector("#button-hold");
const buttonRoll = document.querySelector("#button-roll");
const player0El = document.querySelector("#player--0");
const player1El = document.querySelector("#player--1");



const switchPlayer = () => {

    currentScore = 0;
    activePlayer = activePlayer === 0 ? 1 : 0
    player0El.classList.toggle("active-player");
    player1El.classList.toggle("active-player");
}
/*** DEFAULTS ***/

let scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;

// default active player at start of game  => player 0
player0El.classList.add("active-player");

//default playing is true
let isPlaying = true

//reset game functionality

const resetGame = () => {


    //scores reset
    score0El.textContent = 0;
    score1El.textContent = 0;

    document.getElementById(`current--${activePlayer}`).textContent = currentScore;

    
    diceEl.classList.add("hidden");

    scores = [0, 0];
    currentScore = 0;
    activePlayer = 0;

    

    player0El.classList.remove("winner-player");
    player1El.classList.remove("winner-player");
    player0El.classList.add("active-player");
    player1El.classList.remove("active-player");

    //default playing is true
    isPlaying = true




}

resetGame();

// rolling dice functionality

buttonRoll.addEventListener("click", () => {

    if (isPlaying) {
        // generate a random dice roll
        const dice = Math.trunc(Math.random() * 6) + 1;
        // display dice
        diceEl.classList.remove("hidden");
        diceEl.src = `images/dice-${dice}.png`;
        // check for rolled; if true, switch to next player
        if (dice !== 1) {

            //add dice number to current score
            currentScore += dice;
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;

        }

        else {

            //switch to next player incase dice number === 1
            document.getElementById(`current--${activePlayer}`).textContent = 0;
            scores[activePlayer] = 0;
            activePlayer === 0 ? score0El.textContent = scores[0] : score1El.textContent = scores[1];
            switchPlayer();


        }

    }
})

buttonHold.addEventListener("click", () => {

    if (isPlaying) {
        document.getElementById(`current--${activePlayer}`).textContent = 0;
        scores[activePlayer] += currentScore;
        activePlayer === 0 ? score0El.textContent = scores[0] : score1El.textContent = scores[1];

        if (scores[activePlayer] < 10)
            switchPlayer();

        else {

            document.getElementById(`player--${activePlayer}`).classList.add("winner-player");
            isPlaying = false;
            diceEl.classList.add("hidden");
        }

    }

})

buttonNew.addEventListener("click", resetGame);




