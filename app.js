const squares = document.getElementsByClassName('square');
const status = document.getElementById('status');
const restartButton = document.getElementById('restartButton');

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let currentPlayer = 'X';
let gameOver = false;

function updateTurnBackground() {
  document.body.classList.toggle('x-turn', currentPlayer === 'X');
  document.body.classList.toggle('o-turn', currentPlayer === 'O');
}

function checkWin(player) {
  return winningCombinations.some(([a, b, c]) =>
    squares[a].textContent === player &&
    squares[b].textContent === player &&
    squares[c].textContent === player
  );
}

function checkTie() {
  return Array.from(squares).every(square => square.textContent !== '');
}

for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener('click', function () {
    if (gameOver || squares[i].textContent !== '') {
      return;
    }

    squares[i].textContent = currentPlayer;
    squares[i].classList.add(currentPlayer === 'X' ? 'x' : 'o');

    if (checkWin(currentPlayer)) {
      gameOver = true;
      status.textContent = `Game over! ${currentPlayer} wins!`;
      return;
    }

    if (checkTie()) {
      gameOver = true;
      status.textContent = "It's a tie!";
      return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `${currentPlayer}'s turn!`;
    updateTurnBackground();
  });
}

restartButton.addEventListener('click', function () {
  gameOver = false;
  currentPlayer = 'X';
  status.textContent = "X's turn!";

  for (let i = 0; i < squares.length; i++) {
    squares[i].textContent = '';
    squares[i].classList.remove('x', 'o');
  }

  updateTurnBackground();
});

updateTurnBackground();