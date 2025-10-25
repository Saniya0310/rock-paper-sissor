// Get all elements
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const resultsMsg = document.getElementById('results-msg');
const winnerMsg = document.getElementById('winner-msg');
const resetGameBtn = document.getElementById('reset-game-btn');
const optionsContainer = document.querySelector('.options-container');

// Initialize scores
let playerScore = 0;
let computerScore = 0;

// Function to play a round
function playRound(playerChoice) {
  const choices = ['Rock', 'Paper', 'Scissors'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let roundResult = '';

  if (playerChoice === computerChoice) {
    roundResult = `Both chose ${playerChoice}. It's a tie!`;
  } else if (
    (playerChoice === 'Rock' && computerChoice === 'Scissors') ||
    (playerChoice === 'Paper' && computerChoice === 'Rock') ||
    (playerChoice === 'Scissors' && computerChoice === 'Paper')
  ) {
    playerScore++;
    roundResult = `You win this round! ${playerChoice} beats ${computerChoice}.`;
  } else {
    computerScore++;
    roundResult = `Computer wins this round! ${computerChoice} beats ${playerChoice}.`;
  }

  // Update scores and messages
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  resultsMsg.textContent = roundResult;

  // Check if someone won the game
  if (playerScore === 3 || computerScore === 3) {
    winnerMsg.textContent = playerScore === 3 ? '🎉 You won the game!' : '💻 Computer won the game!';
    optionsContainer.style.display = 'none'; // hide options
    showResetButton(); // show Play Again button
  }
}

// Function to show the reset button
function showResetButton() {
  resetGameBtn.classList.add('show'); // adds the CSS class to make it visible
}

// Function to reset the game
function resetGame() {
  // Reset scores
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = '0';
  computerScoreEl.textContent = '0';

  // Clear messages
  resultsMsg.textContent = '';
  winnerMsg.textContent = '';

  // Show options again
  optionsContainer.style.display = 'flex';

  // Hide reset button
  resetGameBtn.classList.remove('show');
}

// Add event listeners for player choices
document.getElementById('rock-btn').addEventListener('click', () => playRound('Rock'));
document.getElementById('paper-btn').addEventListener('click', () => playRound('Paper'));
document.getElementById('scissors-btn').addEventListener('click', () => playRound('Scissors'));

// Add event listener for reset button
resetGameBtn.addEventListener('click', resetGame);
