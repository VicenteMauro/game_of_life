const canvas = document.getElementById('life');
const ctx = canvas.getContext('2d');
//Cambiar el tamaño de la célula
//const CELL_SIZE = 8;
const CELL_SIZE = 12;
const COLS = Math.floor(canvas.width / CELL_SIZE);
const ROWS = Math.floor(canvas.height / CELL_SIZE);
let generations = 0;
let running = true;
let delay = 100;
let lastPattern = "random"; //Inicia en modo aleatorio

function createGrid(rows, cols, fill = false) {
    const g = new Array(rows);
    for (let r = 0; r < rows; r++) {
        g[r] = new Array(cols).fill(fill ? 1 : 0);
    }
    return g;
}

let grid = createGrid(ROWS, COLS, false);

//Inicializa el juego en modo aleatorio
randomize(0.2);
draw();

function draw(showGrid = true) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (grid[r][c]) {
                ctx.fillStyle = "limegreen";    //Cambio de color de la célula
                ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            }
        }
    }
    if (showGrid) {
        ctx.beginPath();
        for (let x = 0; x <= COLS; x++) {
            ctx.moveTo(x * CELL_SIZE, 0);
            ctx.lineTo(x * CELL_SIZE, ROWS * CELL_SIZE);
        }
        for (let y = 0; y <= ROWS; y++) {
            ctx.moveTo(0, y * CELL_SIZE);
            ctx.lineTo(COLS * CELL_SIZE, y * CELL_SIZE);
        }
        ctx.strokeStyle = "lightgrey";  //Cambio de color de la rejilla
        ctx.stroke();
    }
}

function neighbors(r, c) {
    let n = 0;
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const rr = (r + dr + ROWS) % ROWS;
            const cc = (c + dc + COLS) % COLS;
            n += grid[rr][cc];
        }
    }
    return n;
}

//Actualización de generaciones
function updateGeneration() {
    document.getElementById("info").textContent = `Generación: ${generations}`;
}

function step() {
    const next = createGrid(ROWS, COLS, false);
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const alive = grid[r][c] === 1;
            const n = neighbors(r, c);
            next[r][c] = (alive && (n === 2 || n === 3)) || (!alive && n === 3) ? 1 : 0;
        }
    }
    grid = next;
    generations++;  //Contador de generaciones
    updateGeneration();
    draw();
}
//step()
function loop() {
    if (running) {
        step();
    }
    setTimeout(loop, delay);
}
loop();

//Barra espaciadora - Pausar/Reanudar y mensaje por la consola
document.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
        running = !running;
        console.log(running ? "Simulación en ejecución" : "Simulación pausada");
        e.preventDefault();
    }
});

//Adaptación del botón Reiniciar para todos los patrones
document.getElementById("resetBtn").onclick = () => {
    generations = 0;
    clearAll();
    switch (lastPattern) {
        case "blinker":
            setBlinker(10, 10);
            break;
        case "toad":
            setToad(30, 20);
            break;
        case "beacon":
            setBeacon(30, 30);
            break;
        case "glider":
            setGlider(40, 40);
            break;
        case "random":
            randomize(0.2);
            break;
        case "all":
            setBlinker(10, 10);
            setToad(20, 20);
            setBeacon(30, 30);
            setGlider(35, 35);
            break;
        default:
            break;
    }
    updateGeneration();
    draw();
};

//Función Limpiar
function clearAll() {
    grid = createGrid(ROWS, COLS, false);
    draw();
}

// Patrones
function randomize(p = 0.20) {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            grid[r][c] = Math.random() < p ? 1 : 0;
        }
    }
}

function setBlinker(r, c) {
    grid[r][c - 1] = 1;
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
}

function setToad(r, c) {
    grid[r][c - 1] = 1;
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
    grid[r - 1][c] = 1;
    grid[r - 1][c + 1] = 1;
    grid[r - 1][c + 2] = 1;
}

function setBeacon(r, c) {
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
    grid[r - 1][c] = 1;
    grid[r - 1][c + 1] = 1;
    grid[r - 2][c - 2] = 1;
    grid[r - 2][c - 3] = 1;
    grid[r - 3][c - 2] = 1;
    grid[r - 3][c - 3] = 1;
}

function setGlider(r, c) {
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
    grid[r][c + 2] = 1;
    grid[r - 1][c + 2] = 1;
    grid[r - 2][c + 1] = 1;
}

// Funciones para botones de patrones
function resetBlinker() {
    clearAll();
    generations = 0;
    lastPattern = "blinker";
    setBlinker(10, 10);
    updateGeneration();
    draw();
}

function resetToad() {
    clearAll();
    generations = 0;
    lastPattern = "toad";
    setToad(10, 10);
    updateGeneration();
    draw();
}

function resetBeacon() {
    clearAll();
    generations = 0;
    lastPattern = "beacon";
    setBeacon(10, 10);
    updateGeneration();
    draw();
}

function resetGlider() {
    clearAll();
    generations = 0;
    lastPattern = "glider";
    setGlider(10, 10);
    updateGeneration();
    draw();
}

function resetAll() {
    clearAll();
    generations = 0;
    lastPattern = "all";
    setBlinker(10, 10);
    setToad(20, 20);
    setBeacon(30, 30);
    setGlider(35, 35);
    updateGeneration();
    draw();
}

function resetRandom() {
    clearAll();
    generations = 0;
    lastPattern = "random";
    randomize(0.2);
    updateGeneration();
    draw();
}

