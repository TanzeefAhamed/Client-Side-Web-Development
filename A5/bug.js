let canvas = document.getElementById('gameCanvas');
let ctx = canvas.getContext('2d');
let scoreDisplay = document.getElementById('scoreDisplay');
let resetScoreBtn = document.getElementById('resetScore');
let resetSpeedBtn = document.getElementById('resetSpeed');

let INITIAL_SPEED = 1000;
let SPEED_DECREMENT = 50;
let MIN_SPEED = 200;
let BUG_SIZE = 63;

let score = 0;
let currentSpeed = INITIAL_SPEED;
let bugs = [];
let gameInterval;
let singleBugRound = true;

let bugImage = new Image();
bugImage.src = 'images/bug.png';

bugImage.onload = function() {
    startNewRound();
};

function startNewRound() {
    if (gameInterval) {
        clearInterval(gameInterval);
    }
    
    bugs = [];
    
    if (singleBugRound) {
        addBug();
    } else {
        addBug();
        addBug();
    }
    
    singleBugRound = !singleBugRound;
    gameInterval = setInterval(moveBugs, currentSpeed);
    drawGame();
}

function addBug() {
    let newBug = {
        x: Math.random() * (canvas.width - BUG_SIZE),
        y: Math.random() * (canvas.height - BUG_SIZE),
        caught: false
    };
    bugs.push(newBug);
}

function moveBugs() {
    for (let i = 0; i < bugs.length; i++) {
        if (!bugs[i].caught) {
            bugs[i].x = Math.random() * (canvas.width - BUG_SIZE);
            bugs[i].y = Math.random() * (canvas.height - BUG_SIZE);
        }
    }
    drawGame();
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < bugs.length; i++) {
        if (!bugs[i].caught && bugImage.complete) {
            ctx.drawImage(bugImage, bugs[i].x, bugs[i].y, BUG_SIZE, BUG_SIZE);
        }
    }
}

function handleClick(x, y) {
    let hitBug = false;
    
    for (let i = 0; i < bugs.length; i++) {
        let bug = bugs[i];
        if (!bug.caught && 
            x >= bug.x && x <= bug.x + BUG_SIZE &&
            y >= bug.y && y <= bug.y + BUG_SIZE) {
            bug.caught = true;
            hitBug = true;
        }
    }
    
    if (hitBug) {
        score++;
        scoreDisplay.textContent = "Score: " + score;
        currentSpeed = Math.max(MIN_SPEED, currentSpeed - SPEED_DECREMENT);
        clearInterval(gameInterval);
        gameInterval = setInterval(moveBugs, currentSpeed);
        
        let allCaught = true;
        for (let i = 0; i < bugs.length; i++) {
            if (!bugs[i].caught) {
                allCaught = false;
                break;
            }
        }
        
        if (allCaught) {
            setTimeout(startNewRound, 500);
        }
    }
}

canvas.addEventListener('click', function(e) {
    let rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    handleClick(x, y);
});

resetScoreBtn.addEventListener('click', function() {
    score = 0;
    scoreDisplay.textContent = "Score: " + score;
    currentSpeed = INITIAL_SPEED;
    startNewRound();
});

resetSpeedBtn.addEventListener('click', function() {
    currentSpeed = INITIAL_SPEED;
    clearInterval(gameInterval);
    gameInterval = setInterval(moveBugs, currentSpeed);
});