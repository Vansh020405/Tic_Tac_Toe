const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const aiToggle = document.getElementById('aiToggle');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');

let gameActive = true;
let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let playerScore = 0;
let aiScore = 0;
let isAiMode = false;

// Winning combinations
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
];

// Handle cell click
function handleCellClick(clickedCellEvent) {
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    if (gameState[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
}

// Update cell and game state
function handleCellPlayed(clickedCell, clickedCellIndex) {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
}

// Check for win or draw
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2000);
}

function resetGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    statusText.textContent = `Player ${currentPlayer}'s turn`;
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'win');
        cell.style.pointerEvents = 'auto';
    });
}

function handleResultValidation() {
    let roundWon = false;
    let winningCells = [];

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }

        if (a === b && b === c) {
            roundWon = true;
            winningCells = winCondition;
            break;
        }
    }

    if (roundWon) {
        // Highlight winning cells
        winningCells.forEach(cellIndex => {
            cells[cellIndex].classList.add('win');
        });

        // Show toast notification
        showToast(`🎉 Player ${currentPlayer} Wins!`, 'success');
        
        if (currentPlayer === 'X') {
            playerScore++;
            scoreX.textContent = playerScore;
        } else {
            aiScore++;
            scoreO.textContent = aiScore;
        }
        
        gameActive = false;
        
        // Restart game after 2 seconds
        setTimeout(resetGame, 2000);
        return;
    }

    const roundDraw = !gameState.includes('');
    if (roundDraw) {
        showToast(`🤝 Game ended in a draw!`, 'fail');
        gameActive = false;
        
        // Restart game after 2 seconds
        setTimeout(resetGame, 2000);
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    
    // Smooth transition for turn change
    statusText.textContent = `Player ${currentPlayer}'s turn`;
    statusText.style.animation = 'winAnimation 0.3s ease-out';

    if (isAiMode && currentPlayer === 'O') {
        // Add delay before AI move for better UX
        setTimeout(aiMove, 800);
    }
}

// AI move (simple random selection)
function aiMove() {
    const emptyCells = [];
    gameState.forEach((cell, index) => {
        if (cell === '') {
            emptyCells.push(index);
        }
    });

    if (emptyCells.length > 0) {
        const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const aiCell = cells[randomIndex];
        handleCellPlayed(aiCell, randomIndex);
        handleResultValidation();
    }
}

// Reset game
function handleReset() {
    gameActive = true;
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    statusText.textContent = `Player ${currentPlayer}'s turn`;
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o');
    });
}

// Toggle AI mode
function toggleAiMode() {
    isAiMode = !isAiMode;
    aiToggle.textContent = isAiMode ? 'Play with Friend' : 'Play with AI';
    if (isAiMode) {
        statusText.textContent = `Player X's turn`;
    }
}

// Event listeners
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', handleReset);
aiToggle.addEventListener('click', toggleAiMode);
