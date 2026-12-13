const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const choiceButtons = document.querySelectorAll(".choice");
const userChoiceEl = document.getElementById("user-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const winnerEl = document.getElementById("winner");
const playAgainBtn = document.getElementById("play-again");

let playerScore = 0;
let computerScore = 0;
const WINNING_SCORE = 5;
let gameOver = false;

const choiceDisplay = {
    rock: "✊ Rock",
    paper: "✋ Paper",
    scissors: "✌️ Scissors"
};

const winSound = new Audio("sounds/win.wav");
const loseSound = new Audio("sounds/lose.wav");
const drawSound = new Audio("sounds/draw.wav");

winSound.preload = "auto";
loseSound.preload = "auto";
drawSound.preload = "auto";

function playSound(sound) {
    sound.pause();
    sound.currentTime = 0;
    sound.play().catch(function() {});
}

function getComputerChoice(){
    const choices = ["rock", "paper","scissors"];
    const randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}

function getWinner(playerChoice, computerChoice){
    if(playerChoice === computerChoice){
        return "draw";
    }
    if(
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ){
        return "player";
    }
    return "computer";
}

choiceButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        playRound(button.dataset.choice);
    });
});

function playRound(playerChoice){
    if (gameOver) {
        return;
    }
    const computerChoice = getComputerChoice();
    const result = getWinner(playerChoice, computerChoice);

    userChoiceEl.textContent = "Your choice: " + choiceDisplay[playerChoice];
    computerChoiceEl.textContent = "Computer's choice: " + choiceDisplay[computerChoice];

    if(result === "player"){
        playerScore++;
        playerScoreEl.textContent = playerScore;
        winnerEl.textContent = "You win! 🎉";
        winnerEl.className = "win";
        playSound(winSound);
    } else if(result === "computer"){
        computerScore++;
        computerScoreEl.textContent = computerScore;
        winnerEl.textContent = "Computer wins! 😢";
        winnerEl.className = "lose";
        playSound(loseSound);
    }
    else {
        winnerEl.textContent = "It's a draw! 😐";
        winnerEl.className = "draw";
        playSound(drawSound);
    }

    if (playerScore === WINNING_SCORE) {
        winnerEl.textContent = "🏆 You won the game!";
        winnerEl.className = "win";
        gameOver = true;
    } else if (computerScore === WINNING_SCORE) {
        winnerEl.textContent = "🤖 Computer won the game!";
        winnerEl.className = "lose";
        gameOver = true;
    }

    if (gameOver) {
        choiceButtons.forEach(function(button) {
            button.disabled = true;
        });
    }

}

playAgainBtn.addEventListener("click", function() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore ;
    computerScoreEl.textContent = computerScore;
    userChoiceEl.textContent = "Your choice";
    computerChoiceEl.textContent = "Computer's choice";
    winnerEl.textContent = "Choose your move!";
    winnerEl.className = "draw";
    gameOver = false;

    choiceButtons.forEach(function(button) {
        button.disabled = false;
    });
});
