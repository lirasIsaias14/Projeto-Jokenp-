const result = document.getElementById("result");
const user = document.getElementById("user");
const computer = document.getElementById("computer");

rock.addEventListener("click", function () { play("rock") });
paper.addEventListener("click", function () { play("paper") });
scissors.addEventListener("click", function () { play("scissors") });

let userScore = 0;
let computerScore = 0;

function play(userChoice) {
    console.log("Você escolheu: " + userChoice);
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    console.log("Computer chose: " + computerChoice);

    if (userChoice === computerChoice) {
        result.textContent = "Está empatado!";
        console.log("Está empatado!");
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")) {
        userScore++;
        user.textContent = userScore;
        result.textContent = "Você ganhou!";
        console.log("Você ganhou!");
    } else {

        computerScore++;
        computer.textContent = computerScore;
        result.textContent = "Você perdeu!";
        console.log("Você perdeu!");
    }
}

