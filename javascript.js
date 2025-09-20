let options = ["rock", "paper", "scissor"];

function main() {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
}

function playRound(humanChoice, computerChoice) {
    let result = null
    if (humanChoice == computerChoice) result = "Draw";
    else {
        result = (humanChoice == "rock" && computerChoice == "scissor") ||
                 (humanChoice == "scissor" && computerChoice == "paper") ||
                 (humanChoice == "paper" && computerChoice == "rock") ? "You Win" : "You Lose";
    }
    console.log(`You chose: ${humanChoice}`);
    console.log(`The computer chose: ${computerChoice}`);
    console.log(result);
}

const getHumanChoice = () => prompt(`What is your choice? "rock", "paper", and "scissor"`)

const getComputerChoice = () => options[getRandomInt(0, 2)]


function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

main()