let humanScore = 0;
let computerScore = 0;

let rock = 0;
let scissor = 1;
let paper = 2;

function getComputerChoice() {
	return Math.floor(Math.random() * 3);
}

function gertHumanChoice() {
	let choice = prompt(
		"Choice a number 0 for Rock, 1 for Scissor, and 2 for Paper: ",
	);
	return Number(choice);
}

function playRound() {
	for (let i = 1; i <= 5; i++) {
		console.log(`Round ${i}`);

		let hunmanChoice = gertHumanChoice();
		let computerChoice = getComputerChoice();

		console.log("Human Choice: ", hunmanChoice);
		console.log("Computer Choice: ", computerChoice);

		if (hunmanChoice === computerChoice) {
			console.log("It's a draw.");
		} else if (hunmanChoice === 0 && computerChoice === 1) {
			humanScore++;
			console.log("Rock Wins scissor, Human score 1");
		} else if (hunmanChoice === 0 && computerChoice === 2) {
			computerScore++;
			console.log("Paper Wins rock, computer score 1");
		} else if (hunmanChoice === 1 && computerChoice === 0) {
			computerScore++;
			console.log("Rock Wins scissor, computer score 1");
		} else if (hunmanChoice === 1 && computerChoice === 2) {
			humanScore++;
			console.log("scissor Wins paper, Human score 1");
		} else if (hunmanChoice === 2 && computerChoice === 0) {
			humanScore++;
			console.log("paper Wins rock, Human score 1");
		} else if (hunmanChoice === 2 && computerChoice === 1) {
			computerScore++;
			console.log("Rock Wins scissor, computer score 1");
		}

		console.log("Human score:", humanScore);
		console.log("Computer score:", computerScore);
		console.log("--------------------");
	}
}

playRound()