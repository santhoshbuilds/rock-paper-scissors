let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(playerSelection) {

    const computerSelection = getComputerChoice();

    const roundResult = document.querySelector("#round-result");
    const score = document.querySelector("#score");
    const winner = document.querySelector("#winner");

    let result = "";

    if (playerSelection === computerSelection) {
        result = "It's a tie!";
    }
    else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        humanScore++;
        result = `You Win! ${playerSelection} beats ${computerSelection}.`;
    }
    else {
        computerScore++;
        result = `You Lose! ${computerSelection} beats ${playerSelection}.`;
    }

    // Display round result
    roundResult.textContent = result;

    // Display running score
    score.textContent = `Player: ${humanScore} | Computer: ${computerScore}`;

    // Check game winner
    if (humanScore === 5) {
        winner.textContent = "Congratulations! You won the game!";
        disableButtons();
    }
    else if (computerScore === 5) {
        winner.textContent = "Computer won the game!";
        disableButtons();
    }
}

// Select buttons
const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

const restartButton = document.querySelector("#restart");

// Add event listeners
rockButton.addEventListener("click", () => {
    playRound("rock");
});

paperButton.addEventListener("click", () => {
    playRound("paper");
});

scissorsButton.addEventListener("click", () => {
    playRound("scissors");
});

restartButton.addEventListener("click", restartGame);

function restartGame() {
    // Reset scores
    humanScore = 0;
    computerScore = 0;

    // Reset displayed results
    document.querySelector("#round-result").textContent = "Make your selection!";
    document.querySelector("#score").textContent = "Player: 0 | Computer: 0";
    document.querySelector("#winner").textContent = "";

    // Enable selection buttons
    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorsButton.disabled = false;
}

// Disable buttons after someone wins
function disableButtons() {
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}