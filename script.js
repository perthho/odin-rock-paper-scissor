let computerScore = 0;
let humanScore = 0;

//Generate random number 1, 2 or 3 and give assign it to randomChoice
function getComputerChoice(){
    randomNumber = Math.floor(Math.random()*3) + 1;
    if(randomNumber == 1){
        return "stone";
    } else if(randomNumber == 2){
        return "paper";
    } else{
        return "scissor"
    }

}

//Take user input for stone, paper or scissor
function getHumanChoice(){
    let result = prompt("Enter Stone, Paper or Scissors");
    return result.toLowerCase();
}



//Main logic to play the game
function playRound(humanChoice, computerChoice){
    console.log("You " + humanChoice + " Computer " + computerChoice)
    if(humanChoice == computerChoice){
        console.log("Tie");
    } else if (humanChoice == "stone" && computerChoice == "paper"){
        console.log("You lose");
        computerScore += 1;
    } else if ( humanChoice == "stone" && computerChoice == "scissor"){
        console.log("You win");
        humanScore += 1;
    } else if( humanChoice == "paper" && computerChoice == "stone"){
        console.log("You win");
        humanScore += 1;
    } else if( humanChoice == "paper" && computerChoice == "scissor"){
        console.log("You lose");
        computerScore +=1;
    } else if( humanChoice == "scissor" && computerChoice == "stone"){
        console.log("You lose");
        computerScore += 1;
    } else {
        console.log("You win");
        humanScore += 1;
    }
    console.log("Your score "+ humanScore + " Computer score "+ computerScore);
}

let humanSelection = getHumanChoice();
let computerSelection = getComputerChoice();



//To play 5 rounds per game
function playGame(){
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

}


const restartBtn = document.querySelector(".restart");
restartBtn.addEventListener("click", () => {
  playGame();
});