const player = document.getElementById('player');
const dragon = document.getElementById('dragon');
const message = document.getElementById('message');
const questionContainer = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const gameOverScreen = document.getElementById('game-over');

let playerPosition = { x: 0, y: 0 };
let dragonPosition = { x: 100, y: 0 };
let questions = [
    {
        question: "Determine o volume de um cone com raio da base de 6 cm e altura de 5 cm. (Use π = 3)",
        options: ["180 cm³", "170 cm³", "210 cm³", "442 cm³"],
        correct: 0,
        answered: false
    },
    {
        question: "Uma embalagem possui o formato de um cone. Sabendo que o raio da base desse cone é de 12 cm e sua altura é de 16 cm, então a área total dessa embalagem é: (Use π = 3)",
        options: ["1152 cm²", "1232 cm²", "1315 cm²", "1408 cm²", "1500 cm²"],
        correct: 0,
        answered: false
    }
];

let gameActive = true;

document.addEventListener('keydown', (event) => {
    if (!gameActive) return;

    switch (event.key) {
        case 'w':
            playerPosition.y += 10;
            break;
        case 's':
            playerPosition.y -= 10;
            break;
        case 'a':
            playerPosition.x -= 10;
            break;
        case 'd':
            playerPosition.x += 10;
            break;
    }
    updatePlayerPosition();
    checkForQuestions();
    moveDragon();
    checkCollision();
});

function updatePlayerPosition() {
    player.style.left = playerPosition.x + 'px';
    player.style.bottom = playerPosition.y + 'px';
}

function moveDragon() {
    if (gameActive) {
        if (dragonPosition.x < playerPosition.x) {
            dragonPosition.x += 1;
        } else if (dragonPosition.x > playerPosition.x) {
            dragonPosition.x -= 1;
        }
        if (dragonPosition.y < playerPosition.y) {
            dragonPosition.y += 1;
        } else if (dragonPosition.y > playerPosition.y) {
            dragonPosition.y -= 1;
        }
        dragon.style.left = dragonPosition.x + 'px';
        dragon.style.bottom = dragonPosition.y + 'px';
    }
}

function checkForQuestions() {
    // Simulação de encontrar perguntas em locais específicos
    if (playerPosition.x === 100 && playerPosition.y === 100 && !questions[0].answered) {
        showQuestion(0);
    } else if (playerPosition.x === 300 && playerPosition.y === 300 && !questions[1].answered) {
        showQuestion(1);
    }
}

function showQuestion(index) {
    questionContainer.classList.remove('hidden');
    const question = questions[index];
    questionElement.textContent = question.question;
    optionsElement.innerHTML = '';
    question.options.forEach((option, i) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.onclick = () => checkAnswer(index, i);
        optionsElement.appendChild(button);
    });
}

function checkAnswer(questionIndex, selectedIndex) {
    const question = questions[questionIndex];
    if (selectedIndex === question.correct) {
        message.textContent = "Parabéns, você acertou!";
        question.answered = true;
    } else {
        message.textContent = "Incorreta!";
    }
    questionContainer.classList.add('hidden');
    checkAllAnswered();
}

function checkAllAnswered() {
    if (questions.every(q => q.answered)) {
        message.textContent = "Parabéns, você manja de geometria espacial!";
        gameActive = false; // Desativa o jogo
    }
}

function checkCollision() {
    if (Math.abs(playerPosition.x - dragonPosition.x) < 30 && Math.abs(playerPosition.y - dragonPosition.y) < 30) {
        gameOver();
    }
}

function gameOver() {
    gameActive = false;
    message.textContent = "";
    questionContainer.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
}

function restartGame() {
    playerPosition = { x: 0, y: 0 };
    dragonPosition = { x: 100, y: 0 };
    questions.forEach(q => q.answered = false);
    gameActive = true;
    message.textContent = "";
    questionContainer.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    updatePlayerPosition();
    moveDragon();
}