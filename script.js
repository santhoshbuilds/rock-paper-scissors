console.log("Game started!")

function getHumanChoice()
{
    return prompt("Enter rock, paper, or scissors to play the game!")
}

function getComputerChoice()
{
    return Math.floor(Math.random() * 3)
}

function playRound(humanChoice, computerChoice)
{
    if (humanChoice === "rock" && computerChoice === 0)
    {
        alert("Round " + round + ": It's a tie!")
        null
    }
    else if (humanChoice === "rock" && computerChoice === 1)
    {
        alert("Round " + round + ": You lose! Paper beats rock.")
        computerScore++
    }
    else if (humanChoice === "rock" && computerChoice === 2)
    {
        alert("Round " + round + ": You win! Rock beats scissors.")
        humanScore++
    }
    else if (humanChoice === "paper" && computerChoice === 0)
    {
        alert("Round " + round + ": You win! Paper beats rock.")
        humanScore++
    }
    else if (humanChoice === "paper" && computerChoice === 1)
    {
        alert("Round " + round + ": It's a tie!")
    }
    else if (humanChoice === "paper" && computerChoice === 2)
    {
        alert("Round " + round + ": You lose! Scissors beats paper.")
        computerScore++
    }
    else if (humanChoice === "scissors" && computerChoice === 0)
    {
        alert("Round " + round + ": You lose! Rock beats scissors.")
        computerScore++
    }
    else if (humanChoice === "scissors" && computerChoice === 1)
    {    
        alert("Round " + round + ": You win! Scissors beats paper.")
        humanScore++
    }
    else if (humanChoice === "scissors" && computerChoice === 2)
    {
        alert("Round " + round + ": It's a tie!")
    }

    round++
}

function playGame()
{
    for (let i = 0; i < 5; i++)
    {   
        let humanChoice = getHumanChoice().toLowerCase()
        let computerChoice = getComputerChoice()

        playRound(humanChoice, computerChoice)
    }

    if (humanScore > computerScore)
    {
        alert("You win the game! Final score: " + humanScore + " - " + computerScore)
    }
    else if (humanScore < computerScore)
    {
        alert("You lose the game! Final score: " + humanScore + " - " + computerScore)
    }
    else
    {
        alert("The game is a tie! Final score: " + humanScore + " - " + computerScore)
    }   
}


let humanScore = 0
let computerScore = 0
let round=1

playGame()