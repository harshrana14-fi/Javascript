let userScore = 0;
let botScore = 0;
const userScoreP = document.querySelector("#user-score")
const botScoreP = document.querySelector("#bot-score")

let msg = document.querySelector("#msg")

const genBotChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx =  Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () =>{
    msg.innerText = "Game was Draw";
    msg.style.backgroundColor = "#081b31"
}

const showWinner =(userWin) => {
    if(userWin){
        msg.innerText = "You Won";
        msg.style.backgroundColor = "green"
        userScore++;
        userScoreP.innerText = userScore
    }else {
        msg.innerText = "You Lose";
        msg.style.backgroundColor = "red"
        botScore++;
        botScoreP.innerText = botScore
    }
}

const playGame = (userChoice) => {
    console.log ("user choice: ", userChoice)
    const botChoice = genBotChoice();
    console.log("Bot choice: ", botChoice)

    if(userChoice === botChoice){
        drawGame();
    }
    else {
        let userWin = true;
        if(userChoice === "rock"){
            // paper, scissor
            userWin = botChoice === "paper" ? false : true
        } else if(userChoice === "paper"){
            // rock, scissor
            userWin = botChoice === "scissor" ? false : true;
        }else{ // rock, paper
            userWin = botChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
}


const choices = document.querySelectorAll(".choice")
choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        // console.log("this choice was clicked ", userChoice);
        playGame(userChoice);
    } )
})