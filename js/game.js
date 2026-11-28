
"use strict";

/* ========================================
   CAMPO MINADO 95
   Lógica principal do jogo
======================================== */

// CONFIGURAÇÕES

// CONFIGURAÇÕES DOS NÍVEIS

const LEVELS = [
    {
        name: "Nível 1 — Super Mario Bros.",
        rows: 9,
        cols: 9,
        mines: 10,
        theme: "theme-mario"
    },

    {
        name: "Nível 2 — Cinderela",
        rows: 10,
        cols: 10,
        mines: 18,
        theme: "theme-cinderella"
    },

    {
        name: "Nível 3 — Five Nights at Freddy's",
        rows: 12,
        cols: 12,
        mines: 30,
        theme: "theme-fnaf"
    }
];

// NÍVEL ATUAL

let levelIndex = 0;

function getConfig() {
    return LEVELS[levelIndex];
}

// ELEMENTOS HTML

const boardElement = document.getElementById("game-board");
const mineCounterElement = document.getElementById("mine-counter");
const timerElement = document.getElementById("timer");
const restartButton = document.getElementById("restart-button");
const levelNameElement = document.getElementById("level-name");

// ESTADO DO JOGO

let board = [];
let flags = 0;
let revealedCells = 0;
let seconds = 0;
let timerInterval = null;

let gameStarted = false;
let gameOver = false;

// DIREÇÕES DOS VIZINHOS

const DIRECTIONS = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
];

/* ========================================
   INICIALIZAÇÃO
======================================== */

function initGame() {

    stopTimer();

    board = [];
    flags = 0;
    revealedCells = 0;
    seconds = 0;

    gameStarted = false;
    gameOver = false;

    restartButton.textContent = "#";
    // ATUALIZA TEMA E NÍVEL

const currentLevel = getConfig();

levelNameElement.textContent = currentLevel.name;

document.body.className = currentLevel.theme;

// ATUALIZA QUANTIDADE DE COLUNAS

boardElement.style.gridTemplateColumns =
    `repeat(${currentLevel.cols}, minmax(0, 1fr))`;

    updateCounter();
    updateTimer();

    boardElement.innerHTML = "";

    // CRIA TABULEIRO VAZIO

    for (let row = 0; row < getConfig().rows; row++) {

        const currentRow = [];

        for (let col = 0; col < getConfig().cols; col++) {

            currentRow.push({
                mine: false,
                revealed: false,
                flagged: false,
                adjacentMines: 0
            });

        }

        board.push(currentRow);
    }

    renderBoard();
}

/* ========================================
   GERAÇÃO DAS MINAS
======================================== */

function generateMines(safeRow, safeCol) {

    const availablePositions = [];

    for (let row = 0; row < getConfig().rows; row++) {

        for (let col = 0; col < getConfig().cols; col++) {

            // PROTEGE O PRIMEIRO CLIQUE
            // E SEUS OITO VIZINHOS.

            const isSafeArea =
                Math.abs(row - safeRow) <= 1 &&
                Math.abs(col - safeCol) <= 1;

            if (!isSafeArea) {
                availablePositions.push({ row, col });
            }

        }
    }

    // EMBARALHAMENTO FISHER-YATES

    for (let i = availablePositions.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(
            Math.random() * (i + 1)
        );

        [
            availablePositions[i],
            availablePositions[randomIndex]
        ] = [
            availablePositions[randomIndex],
            availablePositions[i]
        ];
    }

    // POSICIONA AS MINAS

    for (let i = 0; i < getConfig().mines; i++) {

        const position = availablePositions[i];

        board[position.row][position.col].mine = true;
    }

    calculateNumbers();
}

/* ========================================
   CALCULA MINAS VIZINHAS
======================================== */

function calculateNumbers() {

    for (let row = 0; row < getConfig().rows; row++) {

        for (let col = 0; col < getConfig().cols; col++) {

            const cell = board[row][col];

            if (cell.mine) continue;

            let total = 0;

            for (const [rowOffset, colOffset] of DIRECTIONS) {

                const newRow = row + rowOffset;
                const newCol = col + colOffset;

                if (isInsideBoard(newRow, newCol)) {

                    if (board[newRow][newCol].mine) {
                        total++;
                    }

                }
            }

            cell.adjacentMines = total;
        }
    }
}

/* ========================================
   VERIFICA LIMITES DO TABULEIRO
======================================== */

function isInsideBoard(row, col) {

    return (
        row >= 0 &&
        row < getConfig().rows &&
        col >= 0 &&
        col < 	getConfig().cols
    );
}

/* ========================================
   DESENHA O TABULEIRO
======================================== */

function renderBoard() {

    const fragment = document.createDocumentFragment();

    for (let row = 0; row < getConfig().rows; row++) {

        for (let col = 0; col < 	getConfig().cols; col++) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "cell";

            button.dataset.row = row;
            button.dataset.col = col;

            button.setAttribute("role", "gridcell");

            button.setAttribute(
                "aria-label",
                `Linha ${row + 1}, coluna ${col + 1}`
            );

            fragment.appendChild(button);
        }
    }

    boardElement.replaceChildren(fragment);

    updateBoard();
}

/* ========================================
   ATUALIZA VISUAL DAS CASAS
======================================== */

function updateBoard() {

    const cells = boardElement.querySelectorAll(".cell");

    cells.forEach(button => {

        const row = Number(button.dataset.row);
        const col = Number(button.dataset.col);

        const cell = board[row][col];

        button.className = "cell";
        button.textContent = "";
        button.removeAttribute("data-number");

        if (cell.revealed) {

            button.classList.add("revealed");

            if (cell.mine) {

                button.classList.add("mine");
                button.textContent = "💣";

            } else if (cell.adjacentMines > 0) {

                button.textContent = cell.adjacentMines;

                button.dataset.number = cell.adjacentMines;

            }

        } else if (cell.flagged) {

            button.classList.add("flagged");
            button.textContent = "🚩";

        }

        button.setAttribute(
            "aria-label",
            getCellDescription(cell, row, col)
        );

    });
}

function getCellDescription(cell, row, col) {

    const position = `Linha ${row + 1}, coluna ${col + 1}`;

    if (cell.flagged) return `${position}, bandeira`;

    if (!cell.revealed) return `${position}, não revelada`;

    if (cell.mine) return `${position}, mina`;

    return cell.adjacentMines > 0
        ? `${position}, ${cell.adjacentMines} minas próximas`
        : `${position}, vazia`;
}

/* ========================================
   CLIQUE NAS CASAS
======================================== */

function handleCellClick(row, col) {

    if (gameOver) return;

    const cell = board[row][col];

    if (cell.revealed || cell.flagged) return;

    // PRIMEIRO CLIQUE

    if (!gameStarted) {

        gameStarted = true;

        generateMines(row, col);

        startTimer();
    }

    // EXPLOSÃO

    if (cell.mine) {

        cell.revealed = true;

        loseGame();

        return;
    }

    // REVELAÇÃO NORMAL

    revealCell(row, col);

    updateBoard();

    checkVictory();
}

/* ========================================
   REVELA UMA CASA
======================================== */

function revealCell(row, col) {

    if (!isInsideBoard(row, col)) return;

    const cell = board[row][col];

    if (
        cell.revealed ||
        cell.flagged ||
        cell.mine
    ) {
        return;
    }

    cell.revealed = true;

    revealedCells++;

    // REVELAÇÃO AUTOMÁTICA DE ÁREAS VAZIAS

    if (cell.adjacentMines === 0) {

        for (const [rowOffset, colOffset] of DIRECTIONS) {

            revealCell(
                row + rowOffset,
                col + colOffset
            );

        }
    }
}

/* ========================================
   BANDEIRAS
======================================== */

function toggleFlag(row, col) {

    if (gameOver) return;

    const cell = board[row][col];

    if (cell.revealed) return;

    if (!cell.flagged && flags >= 	getConfig().mines) return;

    cell.flagged = !cell.flagged;

    flags += cell.flagged ? 1 : -1;

    updateCounter();
    updateBoard();
}

/* ========================================
   VITÓRIA
======================================== */

/* ========================================
   VITÓRIA E PROGRESSÃO DE NÍVEIS
======================================== */

function checkVictory() {

    const totalSafeCells =
        getConfig().rows * getConfig().cols -
        getConfig().mines;

    if (revealedCells === totalSafeCells) {

        gameOver = true;

        stopTimer();

        restartButton.textContent = "😎";

        // MARCA AUTOMATICAMENTE AS MINAS

        for (let row = 0; row < getConfig().rows; row++) {

            for (let col = 0; col < getConfig().cols; col++) {

                if (board[row][col].mine) {
                    board[row][col].flagged = true;
                }

            }
        }

        flags = getConfig().mines;

        updateCounter();
        updateBoard();

        setTimeout(() => {

            if (levelIndex < LEVELS.length - 1) {

                alert(
                    `Parabéns! Você venceu ${getConfig().name}! ` +
                    "Prepare-se para o próximo nível!"
                );

                // AVANÇA PARA A PRÓXIMA FASE

                levelIndex++;

                initGame();

            } else {

                alert(
                    "🏆 PARABÉNS! VOCÊ COMPLETOU OS TRÊS NÍVEIS!"
                );

            }

        }, 100);
    }
}
        

        flags = 	getConfig().mines;

        updateCounter();
        updateBoard();

        setTimeout(() => {
            alert("🏆 Parabéns! Você venceu!");
        }, 100);
    

/* ========================================
   DERROTA
======================================== */

function loseGame() {

    gameOver = true;

    stopTimer();

    restartButton.textContent = "😵";

    // MOSTRA TODAS AS MINAS

    for (let row = 0; row < getConfig().rows; row++) {

        for (let col = 0; col < 	getConfig().cols; col++) {

            if (board[row][col].mine) {
                board[row][col].revealed = true;
            }

        }
    }

    updateBoard();

    setTimeout(() => {
        alert("💥 Você perdeu! Tente novamente.");
    }, 100);
}


/* ========================================
   CONTADOR DE MINAS
======================================== */

function updateCounter() {

    const remaining = Math.max(
        0,
        getConfig().mines - flags
    );

    mineCounterElement.textContent = String(
        remaining
    ).padStart(3, "0");
}

/* ========================================
   CRONÔMETRO
======================================== */

function startTimer() {

    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {

        if (seconds < 999) {
            seconds++;
            updateTimer();
        }

    }, 1000);
}

function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;
    }
}

function updateTimer() {

    timerElement.textContent = String(
        seconds
    ).padStart(3, "0");
}

/* ========================================
   EVENTOS DO TABULEIRO
======================================== */

// CLIQUE ESQUERDO

boardElement.addEventListener("click", event => {

    const button = event.target.closest(".cell");

    if (!button || !boardElement.contains(button)) return;

    const row = Number(button.dataset.row);
    const col = Number(button.dataset.col);

    handleCellClick(row, col);
});

// CLIQUE DIREITO

boardElement.addEventListener("contextmenu", event => {

    const button = event.target.closest(".cell");

    if (!button || !boardElement.contains(button)) return;

    event.preventDefault();

    const row = Number(button.dataset.row);
    const col = Number(button.dataset.col);

    toggleFlag(row, col);
});

// REINICIAR

restartButton.addEventListener("click", initGame);

// INICIA O JOGO

initGame();
