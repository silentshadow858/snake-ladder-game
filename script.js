// Game Configuration
const BOARD_SIZE = 100;
const CELLS_PER_ROW = 10;

const SNAKES = {
    17: 4, 54: 31, 62: 18, 87: 24,
    93: 73, 95: 75, 98: 79
};

const LADDERS = {
    1: 38, 4: 14, 9: 31, 21: 42,
    28: 84, 51: 67, 72: 91, 80: 99
};

// Game State
let game = {
    players: [],
    currentPlayerIdx: 0,
    gameOver: false,
    turnCount: 0
};

// Setup Screen Functions
function updatePlayerInputs() {
    const count = parseInt(document.getElementById('playerCount').value);
    const container = document.getElementById('playerInputs');
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const div = document.createElement('div');
        div.className = 'player-input';
        div.innerHTML = `<input type="text" id="player${i}" placeholder="Player ${i + 1} Name" maxlength="15">`;
        container.appendChild(div);
    }
}

document.getElementById('playerCount').addEventListener('change', updatePlayerInputs);

function startGame() {
    const count = parseInt(document.getElementById('playerCount').value);
    game.players = [];
    
    for (let i = 0; i < count; i++) {
        const name = document.getElementById(`player${i}`).value.trim();
        if (name) {
            game.players.push({
                name: name,
                position: 0,
                color: `player${i + 1}`
            });
        }
    }
    
    if (game.players.length < 2) {
        alert('Please enter at least 2 player names!');
        return;
    }
    
    game.currentPlayerIdx = 0;
    game.gameOver = false;
    game.turnCount = 0;
    
    document.getElementById('setupScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    
    renderBoard();
    updateUI();
}

// Board Functions
function renderBoard() {
    const board = document.getElementById('gameBoard');
    board.innerHTML = '';
    
    for (let i = 1; i <= BOARD_SIZE; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.id = `cell-${i}`;
        cell.innerHTML = `<span class="cell-number">${i}</span>`;
        board.appendChild(cell);
    }
    
    // Position cells in snake/ladder order
    positionCells();
    renderPlayers();
}

function positionCells() {
    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 10; col++) {
            let cellNum;
            if (row % 2 === 0) {
                cellNum = row * 10 + col + 1;
            } else {
                cellNum = row * 10 + (10 - col);
            }
            
            const cell = document.getElementById(`cell-${cellNum}`);
            const index = (9 - row) * 10 + col;
            const boardElement = document.getElementById('gameBoard');
            
            if (row % 2 === 1) {
                boardElement.insertBefore(cell, boardElement.children[index]);
            }
        }
    }
}

function renderPlayers() {
    // Clear existing tokens
    document.querySelectorAll('.player-token').forEach(el => el.remove());
    
    // Place player tokens
    game.players.forEach((player, idx) => {
        if (player.position > 0 && player.position <= BOARD_SIZE) {
            const cell = document.getElementById(`cell-${player.position}`);
            if (cell) {
                const token = document.createElement('div');
                token.className = `player-token ${player.color}`;
                token.textContent = idx + 1;
                cell.appendChild(token);
            }
        }
    });
}

// Game Logic
function rollDice() {
    if (game.gameOver) return;
    
    const dice = Math.floor(Math.random() * 6) + 1;
    document.getElementById('rollButton').disabled = true;
    document.getElementById('diceResult').textContent = `🎲 Rolled: ${dice}`;
    
    movePlayer(dice);
}

function movePlayer(diceValue) {
    const player = game.players[game.currentPlayerIdx];
    const oldPosition = player.position;
    let newPosition = oldPosition + diceValue;
    
    // Check if exceeds board
    if (newPosition > BOARD_SIZE) {
        document.getElementById('moveMessage').textContent = 
            `${player.name} rolled too high! Stays at ${oldPosition}`;
        nextTurn();
        return;
    }
    
    player.position = newPosition;
    
    // Check for snake
    if (newPosition in SNAKES) {
        const tailPosition = SNAKES[newPosition];
        document.getElementById('moveMessage').textContent = 
            `🐍 ${player.name} landed on a snake at ${newPosition}! Slid down to ${tailPosition}`;
        player.position = tailPosition;
    }
    // Check for ladder
    else if (newPosition in LADDERS) {
        const topPosition = LADDERS[newPosition];
        document.getElementById('moveMessage').textContent = 
            `🪜 ${player.name} found a ladder at ${newPosition}! Climbed to ${topPosition}`;
        player.position = topPosition;
    }
    else {
        document.getElementById('moveMessage').textContent = 
            `${player.name} moved to ${newPosition}`;
    }
    
    renderPlayers();
    
    // Check for winner
    if (player.position === BOARD_SIZE) {
        endGame(player);
        return;
    }
    
    setTimeout(nextTurn, 1500);
}

function nextTurn() {
    game.currentPlayerIdx = (game.currentPlayerIdx + 1) % game.players.length;
    game.turnCount++;
    
    document.getElementById('rollButton').disabled = false;
    document.getElementById('diceResult').textContent = '';
    document.getElementById('moveMessage').textContent = '';
    
    updateUI();
}

function updateUI() {
    const current = game.players[game.currentPlayerIdx];
    document.getElementById('currentPlayer').textContent = `${current.name}'s Turn`;
    
    const statsHtml = game.players.map((p, idx) => `
        <div class="player-stat">
            <div class="name">${idx + 1}. ${p.name}</div>
            <div class="position">Position: ${p.position}/${BOARD_SIZE}</div>
        </div>
    `).join('');
    
    document.getElementById('playerStats').innerHTML = statsHtml;
}

function endGame(winner) {
    game.gameOver = true;
    document.getElementById('gameScreen').classList.add('hidden');
    document.getElementById('endScreen').classList.remove('hidden');
    document.getElementById('winnerMessage').textContent = 
        `🎉 ${winner.name} WON! 🎉\nGame completed in ${game.turnCount} turns!`;
}

// Initialize
updatePlayerInputs();