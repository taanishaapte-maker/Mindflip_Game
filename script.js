
const emojis = [
    "🍎", "🍕", "🚀", "🎸",
    "🐼", "🌻", "⚽", "🎮",
    "🦋", "🍩", "🌈", "🐱"
];

const board = document.getElementById("game-board");
const timerDisplay = document.getElementById("timer");
const movesDisplay = document.getElementById("moves");
const matchedDisplay = document.getElementById("matched");
const difficulty = document.getElementById("difficulty");
const message = document.getElementById("message");
const winScreen = document.getElementById("win-screen");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let seconds = 0;
let timer = null;
let started = false;
let totalPairs = 8;

// Shuffle cards randomly
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Start a new game
function startGame() {
    clearInterval(timer);

    firstCard = null;
    secondCard = null;
    lockBoard = false;
    moves = 0;
    matches = 0;
    seconds = 0;
    started = false;

    totalPairs = Number(difficulty.value);

    timerDisplay.textContent = "00:00";
    movesDisplay.textContent = "0";
    matchedDisplay.textContent = `0 / ${totalPairs}`;

    winScreen.classList.add("hidden");
    message.textContent = "Find all matching pairs to win!";

    board.innerHTML = "";

    let selectedEmojis = emojis.slice(0, totalPairs);
    let cards = shuffle([...selectedEmojis, ...selectedEmojis]);

    cards.forEach(emoji => {
        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.emoji = emoji;

        card.innerHTML = `
            <span class="question">?</span>
            <span class="emoji">${emoji}</span>
        `;

        card.addEventListener("click", () => flipCard(card));

        board.appendChild(card);
    });
}

// Timer
function startTimer() {
    if (!started) {
        started = true;

        timer = setInterval(() => {
            seconds++;

            let min = Math.floor(seconds / 60);
            let sec = seconds % 60;

            timerDisplay.textContent =
                String(min).padStart(2, "0") + ":" +
                String(sec).padStart(2, "0");

        }, 1000);
    }
}

// Flip cards
function flipCard(card) {
    if (
        lockBoard ||
        card === firstCard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.classList.add("flipped");
    card.querySelector(".question").style.display = "none";

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
}

// Check matching pairs
function checkMatch() {
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        matchedDisplay.textContent = `${matches} / ${totalPairs}`;

        resetCards();

        if (matches === totalPairs) {
            endGame();
        }

    } else {
        lockBoard = true;

        message.textContent = "Not a match! Try again.";

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.querySelector(".question").style.display = "block";
            secondCard.querySelector(".question").style.display = "block";

            resetCards();

            message.textContent = "Keep finding the pairs!";
        }, 800);
    }
}

// Reset selected cards
function resetCards() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

// End game
function endGame() {
    clearInterval(timer);

    document.getElementById("result").textContent =
        `You matched all ${totalPairs} pairs in ${moves} moves and ${timerDisplay.textContent}!`;

    winScreen.classList.remove("hidden");
    message.textContent = "Congratulations! You completed the game.";
}

// Buttons
document.getElementById("restart").addEventListener("click", startGame);

document.getElementById("play-again").addEventListener("click", startGame);

difficulty.addEventListener("change", startGame);

// Load game
startGame();
