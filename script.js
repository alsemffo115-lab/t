const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');
const comboContainer = document.getElementById('combo-container');
const comboEl = document.getElementById('combo');
const finalScoreEl = document.getElementById('final-score');
const gameOverMessage = document.getElementById('game-over-message');

let score = 0;
let combo = 0;
let currentAnswer = 0;
let questionCount = 0;
const MAX_QUESTIONS = 10;

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

function startGame() {
    score = 0;
    combo = 0;
    questionCount = 0;
    updateScore();
    comboContainer.classList.add('hidden');
    
    startScreen.classList.remove('active');
    gameOverScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    nextQuestion();
}

function nextQuestion() {
    if (questionCount >= MAX_QUESTIONS) {
        endGame();
        return;
    }
    
    questionCount++;
    
    // Generate random question (2~9)
    const num1 = Math.floor(Math.random() * 8) + 2;
    const num2 = Math.floor(Math.random() * 8) + 2;
    currentAnswer = num1 * num2;
    
    // Display question with fun animation
    questionEl.textContent = `${num1} x ${num2} = ?`;
    questionEl.style.animation = 'none';
    setTimeout(() => {
        questionEl.style.animation = 'popUp 0.5s';
    }, 10);
    
    // Generate options
    const answers = [currentAnswer];
    while(answers.length < 4) {
        const wrongNum1 = Math.floor(Math.random() * 8) + 2;
        const wrongNum2 = Math.floor(Math.random() * 8) + 2;
        const wrongAnswer = wrongNum1 * wrongNum2;
        
        const offsetAnswer = currentAnswer + (Math.floor(Math.random() * 5) - 2) * num1;
        
        const candidate = Math.random() > 0.5 ? wrongAnswer : offsetAnswer;
        
        if (candidate > 0 && candidate !== currentAnswer && !answers.includes(candidate)) {
            answers.push(candidate);
        }
    }
    
    // Shuffle options
    answers.sort(() => Math.random() - 0.5);
    
    // Render options
    optionsContainer.innerHTML = '';
    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#fdcb6e'];
    colors.sort(() => Math.random() - 0.5);
    
    answers.forEach((ans, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = ans;
        btn.style.backgroundColor = colors[index];
        btn.style.boxShadow = `0 8px 0 ${darkenColor(colors[index])}`;
        
        btn.onclick = () => checkAnswer(ans, btn);
        optionsContainer.appendChild(btn);
    });
    
    // Hide feedback
    feedbackEl.className = 'feedback-text hidden';
}

function checkAnswer(selectedAnswer, btn) {
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);
    
    if (selectedAnswer === currentAnswer) {
        // Correct!
        score += 10 + (combo * 5); // Bonus for combo
        combo++;
        updateScore();
        
        feedbackEl.textContent = '와~ 정답! 🎉';
        feedbackEl.className = 'feedback-text correct';
        createParticles(btn);
        
        if (combo > 1) {
            comboContainer.classList.remove('hidden');
            comboEl.textContent = combo;
            comboContainer.style.animation = 'none';
            setTimeout(() => comboContainer.style.animation = 'popUp 0.3s', 10);
        }
        
    } else {
        // Wrong!
        combo = 0;
        comboContainer.classList.add('hidden');
        
        feedbackEl.textContent = '아까비! 다시 해봐요! 💦';
        feedbackEl.className = 'feedback-text wrong';
        
        btn.style.animation = 'shake 0.5s';
        
        allBtns.forEach(b => {
            if (parseInt(b.textContent) === currentAnswer) {
                b.style.transform = 'scale(1.1)';
                b.style.border = '4px solid #fff';
            }
        });
    }
    
    setTimeout(nextQuestion, 1500);
}

function updateScore() {
    scoreEl.textContent = score;
    scoreEl.parentElement.style.animation = 'none';
    setTimeout(() => scoreEl.parentElement.style.animation = 'popUp 0.3s', 10);
}

function endGame() {
    gameScreen.classList.remove('active');
    gameOverScreen.classList.add('active');
    
    finalScoreEl.textContent = score;
    
    if (score >= 100) {
        gameOverMessage.textContent = '퍼펙트! 구구단 마스터네요! 👑';
    } else if (score >= 70) {
        gameOverMessage.textContent = '아주 잘했어요! 최고최고! 🌟';
    } else if (score >= 40) {
        gameOverMessage.textContent = '참 잘했어요! 조금만 더 연습해볼까요? 💪';
    } else {
        gameOverMessage.textContent = '괜찮아요! 다음에 다시 도전해봐요! 😊';
    }
}

// Utility: Confetti/Particles
function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    const emojis = ['⭐', '🌟', '🎉', '🍎', '🌈', '💖'];
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 150 + 50;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity - 100;
        const rot = Math.random() * 720 - 360;
        
        particle.style.setProperty('--dx', `${dx}px`);
        particle.style.setProperty('--dy', `${dy}px`);
        particle.style.setProperty('--rot', `${rot}deg`);
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

function darkenColor(color) {
    const colorMap = {
        '#ff7675': '#d63031',
        '#74b9ff': '#0984e3',
        '#55efc4': '#00b894',
        '#fdcb6e': '#e1b12c'
    };
    return colorMap[color] || '#333';
}
