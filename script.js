const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const choiceButtons = document.querySelectorAll(".choice");
const userChoiceEl = document.getElementById("user-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const winnerEl = document.getElementById("winner");
const playAgainBtn = document.getElementById("play-again");

let playerScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const choices = ["rock", "paper","scissors"];
    const randomIndex = Math.floor(Math.random()*3)
}