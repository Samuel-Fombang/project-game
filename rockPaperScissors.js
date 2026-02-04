const playerChoice = process.argv[2];

const choices = ["rock", "paper", "scissors"];
const computerChoice = choices[Math.floor(Math.random() * 3)];

if (!choices.includes(playerChoice)) {
  console.log("Please choose rock, paper, or scissors");
  process.exit();
}

console.log(`You chose ${playerChoice}`);
console.log(`Computer chose ${computerChoice}`);

if (playerChoice === computerChoice) {
  console.log("It's a draw!");
} else if (
  (playerChoice === "rock" && computerChoice === "scissors") ||
  (playerChoice === "paper" && computerChoice === "rock") ||
  (playerChoice === "scissors" && computerChoice === "paper")
) {
  console.log("You win!");
} else {
  console.log("You lose!");
}
