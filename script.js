let randomChoice;
let randomNumber;
let userChoice;

//Generate random number 1, 2 or 3 and give assign it to randomChoice
const computerChoice = function(){
    randomNumber = Math.floor(Math.random()*3) + 1;
    if(randomNumber == 1){
        return "stone";
    } else if(randomNumber == 2){
        return "paper";
    } else{
        return "scissor"
    }

}

//Take uses input for stone, paper or scissor
userChoice = prompt("Enter Stone, Paper or Scissors");

//Compare the userChoice and computerChoice
