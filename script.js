let r, turn, matrix;
const turnSpan = document.querySelector('.turn');
const btn = Array.from(document.getElementsByClassName('btn'));

const rst = document.querySelector('.reset')
rst.addEventListener('click', () => initGame());

function showTurnMessage() {
  turnSpan.textContent = `Turn of '${turn}'`; 
}
function showWinMessage(winner) {
 turnSpan.textContent = `${winner} WINS !!!`; 
}

function syncUI() {
  btn.forEach(b => {
    const id = b.id;
    const row = id[5];
    const col = id[6];

    b.textContent = matrix[row][col];
    b.disabled = matrix[row][col] !== '';
  });
}

// Highlight winning cells
function highlightCells(cells) {
  cells.forEach(([row, col]) => {
    const btnId = `cell-${row}${col}`;
    const cellBtn = document.getElementById(btnId);
    cellBtn.style.backgroundColor = "#90ee90";
  });
}
// Reset UI colors
function resetHighlights() {
  btn.forEach(b => b.style.backgroundColor = "rgba(0, 0, 0, 0.4)");
}


function initGame() {
  matrix = [['', '', ''], ['', '', ''], ['', '', '']]; // initially empty  cell
  resetHighlights();
  syncUI();
  
  r = Math.floor(Math.random() * 2);   // 0 or 1
  turn = (r == 0) ? 'O' : 'X';
  showTurnMessage();
}

function checkWinner() {

  // rows
  for (let i = 0; i < 3; i++) {
    if (
      matrix[i][0] &&
      matrix[i][0] === matrix[i][1] &&
      matrix[i][1] === matrix[i][2]
    )
    {
      return [ [i,0], [i,1], [i,2] ];
    }
  }

  // columns
  for (let i = 0; i < 3; i++) {
    if (
      matrix[0][i] &&
      matrix[0][i] === matrix[1][i] &&
      matrix[1][i] === matrix[2][i]
    )
    {
      return [[0,i],[1,i],[2,i]];
    }
  }

  // diagonals
  if (
    matrix[0][0] &&
    matrix[0][0] === matrix[1][1] &&
    matrix[1][1] === matrix[2][2]
  )
  {
    return [[0,0],[1,1],[2,2]];
  }

  if (
    matrix[0][2] &&
    matrix[0][2] === matrix[1][1] &&
    matrix[1][1] === matrix[2][0]
  )
  {
    return [[0,2],[1,1],[2,0]];
  }

  return null;
}

function isDraw() {
  return matrix.flat().every(cell => cell !== '');
}


function handleClick(e) {
  const id = e.target.id;
  const row = id[5];
  const col = id[6];
  
  // if that cell already filled then return without any changes { Even though buttons are disabled, this is logic-level safety. }
  if (matrix[row][col] !== '') return;
  
  matrix[row][col] = turn;
  syncUI();

  // now check is any one wins
  const winnerCells = checkWinner();
  if (winnerCells) {
    showWinMessage(turn);
    highlightCells(winnerCells);
    btn.forEach(b => b.disabled = true);
    return;
  }
  if (isDraw()) {
    turnSpan.textContent = "It's a DRAW !!!";
    return;
  }

  turn = (turn == 'O') ? 'X' : 'O';
  showTurnMessage();
}

btn.forEach(b => {
  b.addEventListener("click", handleClick);
});





initGame();