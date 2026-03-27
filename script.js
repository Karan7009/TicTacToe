const board = document.getElementById('board');
const statusText = document.getElementById('status');

let cells = [];
let gameActive = true;

const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function createBoard() {
  board.innerHTML = '';
  cells = [];
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.addEventListener('click', () => handleClick(i));
    board.appendChild(cell);
    cells.push(cell);
  }
}

function handleClick(index) {
  if (cells[index].textContent !== '' || !gameActive) return;

  makeMove(index, 'X');

  if (gameActive) {
    setTimeout(aiMove, 500);
  }
}

function makeMove(index, player) {
  cells[index].textContent = player;

  if (checkWinner(player)) {
    statusText.textContent = player === 'X' ? '🎉 You Win!' : '😢 AI Wins!';
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell.textContent !== '')) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }
}

function aiMove() {
  let emptyCells = cells
    .map((cell, index) => cell.textContent === '' ? index : null)
    .filter(index => index !== null);

  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, 'O');
}

function checkWinner(player) {
  return winningCombinations.some(combination => {
    return combination.every(index => {
      return cells[index].textContent === player;
    });
  });
}

function restartGame() {
  gameActive = true;
  statusText.textContent = "Your Turn (X)";
  createBoard();
}

createBoard();