let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userPara= document.querySelector("#user-score");
const compPara= document.querySelector("#comp-score");



const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIndx = Math.floor(Math.random() * 3);
    return options[randIndx];
}


const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userPara.innerText= userScore;
        msg.innerText = `You Win your ${userChoice} beats ${compChoice}`;
        console.log("win");
        msg.style.backgroundColor = "green";
    }
    else {
       compScore++;
        compPara.innerText= compScore;
        console.log("loss");
        msg.innerText = `You Loss ${userChoice} beats your ${compChoice}`;
        msg.style.backgroundColor = "red";

    }
}

let drawGame = () => {
    msg.innerText = "Game Was Draw";
    msg.style.backgroundColor = "black";

    console.log("draw");
}

const playGame = (userChoice) => {
    console.log("user choice= ", userChoice);
    const compChoice = genCompChoice();
    console.log("comp choice= ", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};




choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        // console.log("choices was click", choiceId);

        playGame(userChoice);
    });
});