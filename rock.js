let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("computer-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "It's a draw!";
  msg.style.backgroundColor = "#ffc107";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win! ${userChoice.toUpperCase()} beats ${compChoice.toUpperCase()}`;
    msg.style.backgroundColor = "#4caf50";
  } else {
    computerScore++;
    compScorePara.innerText = computerScore;
    msg.innerText = `You lose! ${compChoice.toUpperCase()} beats ${userChoice.toUpperCase()}`;
    msg.style.backgroundColor = "#f44336";
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = false;

    if (
      (userChoice === "rock" && compChoice === "scissor") ||
      (userChoice === "paper" && compChoice === "rock") ||
      (userChoice === "scissor" && compChoice === "paper")
    ) {
      userWin = true;
    }

    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

