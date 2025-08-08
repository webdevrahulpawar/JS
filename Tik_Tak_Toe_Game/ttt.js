const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal
    [2, 4, 6]  // diagonal
];
function handleCellClick(e) {
    // console.log(e.target)

    const clickedCell = e.target; // which cell was clicked
    const index = clickedCell.getAttribute("data-index"); // cell position (0-8)
    // console.log(index)
    if (gameState[index] !== "" || !gameActive) return;

    gameState[index] = currentPlayer; // update the array
    clickedCell.textContent = currentPlayer; // show X or O on screen

    checkWinner(); // see if someone won
}

function checkWinner() {
    let roundWon = false;
    let winningCells = [];
    for (let condition of winningConditions) {
        // console.log(condition)
        const [a, b, c] = condition; // three positions to check
        // console.log(a,b,c)
        // console.log(gameState[a])
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            winningCells = [a, b, c]
            break;
        }
    }

    if (roundWon) {
        winningCells.forEach((i) => [
            cells[i].style.backgroundColor = "Lightgreen"
        ])
        statusText.innerHTML = `Player <span style="color:${currentPlayer === "X" ? "blue" : "red"}">${currentPlayer}</span> Wins! 🎉`;
        gameActive = false; // stop game
        return;
    }

    if (!gameState.includes("")) {
        statusText.textContent = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function resetGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    cells.forEach((cell) => 
    {
        cell.textContent = "";
        cell.style.backgroundColor = "white";
    })
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
