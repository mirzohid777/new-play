const cells = document.querySelectorAll(".cell");
const gameInfo = document.getElementById("gameInfo");
const resetBtn = document.getElementById("resetBtn");
const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");

let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleCellClick(e) {
  const clickedCell = e.target;
  const clickedIndex = parseInt(clickedCell.getAttribute("data-index"));

  if (gameBoard[clickedIndex] !== "" || !gameActive) {
    return;
  }

  gameBoard[clickedIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;
  clickedCell.classList.add("taken", currentPlayer.toLowerCase());

  checkResult();
}

function checkResult() {
  let roundWon = false;
  let winningCombination = null;

  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (gameBoard[a] === "" || gameBoard[b] === "" || gameBoard[c] === "") {
      continue;
    }
    if (gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      roundWon = true;
      winningCombination = [a, b, c];
      break;
    }
  }

  if (roundWon) {
    gameInfo.textContent = `O'yinchi ${currentPlayer} yutdi!`;
    gameActive = false;

    winningCombination.forEach((index) => {
      cells[index].classList.add("winner");
    });

    if (currentPlayer === "X") {
      scoreX++;
      scoreXElement.textContent = scoreX;
    } else {
      scoreO++;
      scoreOElement.textContent = scoreO;
    }
    return;
  }

  const roundDraw = !gameBoard.includes("");
  if (roundDraw) {
    gameInfo.textContent = "Durrang!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  gameInfo.textContent = `O'yinchi ${currentPlayer} navbati`;
}

function resetGame() {
  gameActive = true;
  currentPlayer = "X";
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  gameInfo.textContent = `O'yinchi ${currentPlayer} boshlaydi`;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("taken", "x", "o", "winner");
  });
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
