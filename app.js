
function getComputerChoice() {
let randomNumber = Math.random()

        //Use the random number from the randomNumber variable to determine wheter "Rock" "Paper" or "Scissors" is returned

    if (randomNumber <= 0.33){
        return "Rock"
    }
    else if (randomNumber > 0.33 && randomNumber <= 0.66){
        return "Paper"
    }
    else if (randomNumber > 0.66){
        return "Scissors"
    }
    else {
        return "invalid number"
    }
}

        //Function that asks the user to input an option

function getHumanChoice(){
    let user = prompt("Rock, Paper or Scissors?")

    switch (user.toLowerCase()){

        case "rock":
            return "Rock"
        
        case "paper":
            return "Paper"
        
        case "scissors":
            return "Scissors"
        
        default:
            return null
    }
}


function playGame(){

    let humanScore = 0;
    let computerScore = 0;

        //Loop to execute playRound 5 times

    for (let i = 0; i < 5; i++){

        //Store the value returned from the functions

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection)

        console.log(`Current score is as follows:\n You: ${humanScore} Computer: ${computerScore}`)
    }

    function playRound(humanChoice, computerChoice){

        //Evaluating the values to return a result based on rock, paper, scissors rules

        if (humanChoice == "Scissors" && computerChoice == "Paper"){
            console.log("You won! Scissors beat Paper")
            return humanScore++
        }
        else if (humanChoice == "Paper" && computerChoice == "Rock"){
            humanScore++
            console.log("You won! Paper beats Rock!")
            return humanScore++
        }
        else if (humanChoice == "Rock" && computerChoice == "Scissors"){
            
            console.log("You won! Rock beats Scissors")
            return humanScore++
        }
        else if (humanChoice == "Scissors" && computerChoice == "Rock"){
            
            console.log("You lost! Rock beats Scissors")
            return computerScore++
        }
        else if (humanChoice == "Paper" && computerChoice == "Scissors"){

            console.log("You lost! Scissors beat Paper")
            return computerScore++
        }
        else if (humanChoice == "Rock" && computerChoice == "Paper"){

            console.log("You lost! Paper beats Rock")
            return computerScore++
        }
        else{
            return console.log("Draw")
        }
    }

        //Evaluating the last results considering final score

    if (humanScore > computerScore){
        console.log("Congrats you won!!")
    }
    else if (computerScore > humanScore){
        console.log("You lost, try again!")
    }
    else{
        console.log("We got a Draw")
    }
}

playGame()







