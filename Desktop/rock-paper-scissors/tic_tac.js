console.log("JavaScript file is connected!");

const getComputerChoice = () => {
  const choices = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

getComputerChoice()

const getHumanChoice = () => {
    const choice = prompt("Rock, Paper, or Scissors")
    return choice
}
getHumanChoice()




const playGame = () => {
    let humanScore = 0;
    let computerScore = 0;

    const playRound = (humanChoice, computerChoice) => {
        console.log(`You chose: ${humanChoice}`);
        console.log(`Computer chose: ${computerChoice}`);
        if (computerChoice === "rock" && humanChoice === "scissors") {
            computerScore += 1
            return "Rock beats scissors"
        }
        else if (computerChoice === "paper" && humanChoice === "rock") {
            computerScore += 1
            return "Paper beat rock"
        }
        else if (computerChoice === "scissors" && humanChoice === "paper") {
            computerScore += 1
            return "Scissors beat paper"
        }
        
        else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore += 1
            return "Rock beats scissors"
        }
        else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore += 1
            return "Paper beat rock"
        }
        else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore += 1
            return "Scissors beat paper"
        }
        else {
            return "It is a draw"
        }


    }
    for (let round = 1; round <= 5; round++) {
    console.log(`--- Round ${round} ---`);

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log(playRound(humanSelection, computerSelection));
    console.log(`Score: You ${humanScore} - ${computerScore} Computer`);
}

console.log("--- Final Score ---");
console.log(`You: ${humanScore}`);
console.log(`Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        return "You win!"
    }
    else if (computerScore > humanScore) {
        return "Computer wins!"
    }
    else {
        return "It is a draw"
    }
}

console.log(playGame())