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



//Main logic to play the game
function playRound(humanChoice, computerChoice){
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
    const score = document.querySelector(".scoreDiv");
    score.textContent = "Your score "+ humanScore + " Computer score "+ computerScore;
    
    const choice = document.querySelector(".choiceDiv");
    choice.textContent = "You " + humanChoice + " Computer " + computerChoice;

    const result = document.querySelector(".resultDiv");
    if(computerScore === 5){
        result.textContent = "Computer Win.Game Finished"
        computerScore = 0;
        humanScore =0;
    } else if(humanScore === 5){
        result.textContent = "You Win.Game Finished"
        computerScore = 0;
        humanScore =0;
    }
}
    



//get humanSelection and play round

const rock = document.querySelector(".rock").addEventListener("click", function (){
    playRound("stone", getComputerChoice());
});
const paper = document.querySelector(".paper").addEventListener("click", function (){
    playRound("paper", getComputerChoice());
});
const scissor = document.querySelector(".scissor").addEventListener("click", function (){
    playRound("scissor", getComputerChoice());
});


// let humanSelection = getHumanChoice();
// let computerSelection = getComputerChoice();

//Take user input for stone, paper or scissor
// function getHumanChoice(){
//     let result = prompt("Enter Stone, Paper or Scissor");
//     return result.toLowerCase();
// }

//To play 5 rounds per game
// function playGame(){
    //     humanSelection = getHumanChoice();
    //     computerSelection = getComputerChoice();
    //     playRound(humanSelection, computerSelection);
    //     humanSelection = getHumanChoice();
    //     computerSelection = getComputerChoice();
    //     playRound(humanSelection, computerSelection);
    //     humanSelection = getHumanChoice();
    //     computerSelection = getComputerChoice();
    //     playRound(humanSelection, computerSelection);
    //     humanSelection = getHumanChoice();
    //     computerSelection = getComputerChoice();
    //     playRound(humanSelection, computerSelection);
    //     humanSelection = getHumanChoice();
    //     computerSelection = getComputerChoice();
    //     playRound(humanSelection, computerSelection);
// }

// const restartBtn = document.querySelector(".restart");qq
// restartBtn.addEventListener("click", () => {
//   playGame();
// });
