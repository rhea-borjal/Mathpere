// Stats Explorer - Full Page Adventure Game

const QUESTS = [
    {
        scene: 'bridge',
        sceneEmoji: '🌉🌊',
        prompt: 'Max needs to cross the Bridge of Probability! Which path shows P(A) when all outcomes are equally likely?',
        dialogue: 'Hmm, I need to count the favorable outcomes to cross safely...',
        mood: 'thinking',
        choices: [
            { text: 'P(A) = n(A) / n(S)', visual: '🌉', correct: true },
            { text: 'P(A) = n(S) / n(A)', visual: '🌊', correct: false },
            { text: 'P(A) = n(A) × n(S)', visual: '🔥', correct: false },
            { text: 'P(A) = n(A) - n(S)', visual: '💨', correct: false }
        ],
        correctIndex: 0,
        explain: 'Correct! P(A) = favorable outcomes / total outcomes. The bridge is safe to cross!',
        reward: 'gem'
    },
    {
        scene: 'treasure',
        sceneEmoji: '📦💎✨',
        prompt: 'Max found a treasure chest! It contains data about students. Which is a DISCRETE random variable?',
        dialogue: 'Ooh, treasure! Let me see what statistical secrets are inside...',
        mood: 'excited',
        choices: [
            { text: 'Height of students', visual: '📏', correct: false },
            { text: 'Number of siblings', visual: '👨‍👩‍👧‍👦', correct: true },
            { text: 'Weight in kg', visual: '⚖️', correct: false },
            { text: 'Time to finish exam', visual: '⏱️', correct: false }
        ],
        correctIndex: 1,
        explain: 'Number of siblings is countable (0, 1, 2, 3...). That\'s discrete! Treasure unlocked!',
        reward: 'gem'
    },
    {
        scene: 'battle',
        sceneEmoji: '👾⚔️🔥',
        prompt: 'A wild Statistics Monster appeared! To defeat it, identify the MEAN of this distribution: X = {1, 2, 3} with P = {0.2, 0.5, 0.3}',
        dialogue: 'Time to battle! Remember: μ = Σ(x · P(x)). Let\'s calculate!',
        mood: 'battle',
        choices: [
            { text: 'μ = 1.8', visual: '⚔️', correct: false },
            { text: 'μ = 2.1', visual: '🛡️', correct: true },
            { text: 'μ = 2.0', visual: '🗡️', correct: false },
            { text: 'μ = 1.5', visual: '🏹', correct: false }
        ],
        correctIndex: 1,
        explain: 'μ = (1×0.2) + (2×0.5) + (3×0.3) = 0.2 + 1.0 + 0.9 = 2.1. Monster defeated!',
        reward: 'gem'
    },
    {
        scene: 'mountain',
        sceneEmoji: '🏔️❄️⛰️',
        prompt: 'Max reached the Normal Distribution Mountain! What percentage of data falls within 1 standard deviation of the mean?',
        dialogue: 'The 68-95-99.7 rule will help me climb to the summit!',
        mood: 'climbing',
        choices: [
            { text: '50%', visual: '🏔️', correct: false },
            { text: '68%', visual: '⛰️', correct: true },
            { text: '95%', visual: '🗻', correct: false },
            { text: '99.7%', visual: '🌋', correct: false }
        ],
        correctIndex: 1,
        explain: 'The Empirical Rule: 68% within 1σ, 95% within 2σ, 99.7% within 3σ. Summit reached!',
        reward: 'gem'
    },
    {
        scene: 'victory',
        sceneEmoji: '🏆👑🎉',
        prompt: 'Final Challenge! Max must choose the correct sampling method. For a school survey, every 5th student on the list is selected. What method is this?',
        dialogue: 'This is it! One more correct answer and we complete our quest!',
        mood: 'victory',
        choices: [
            { text: 'Simple Random Sampling', visual: '🎲', correct: false },
            { text: 'Systematic Sampling', visual: '📋', correct: true },
            { text: 'Stratified Sampling', visual: '📊', correct: false },
            { text: 'Cluster Sampling', visual: '🏘️', correct: false }
        ],
        correctIndex: 1,
        explain: 'Selecting every kth element is Systematic Sampling! Adventure complete! 🏆',
        reward: 'trophy'
    }
];

// Game State
let gameState = {
    currentQuest: 0,
    gems: 0,
    totalQuests: QUESTS.length,
    correctAnswers: 0,
    locked: false,
    shuffledChoices: [],
    shuffledCorrectIndex: 0
};

// Shuffle array
function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// DOM Elements
const startScreen = document.getElementById('start-screen');
const questScreen = document.getElementById('quest-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const playAgainBtn = document.getElementById('play-again-btn');

// Header elements
const gemsCountEl = document.getElementById('gems-count');
const currentQuestEl = document.getElementById('current-quest');
const totalQuestsEl = document.getElementById('total-quests');

// Quest elements
const sceneBg = document.getElementById('scene-bg');
const sceneElements = document.getElementById('scene-elements');
const characterSprite = document.getElementById('character-sprite');
const dialogueText = document.getElementById('dialogue-text');
const questPrompt = document.getElementById('quest-prompt');
const choicesArea = document.getElementById('choices-area');
const feedbackPanel = document.getElementById('feedback-panel');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');

// Result elements
const resultAvatar = document.getElementById('result-avatar');
const resultTitle = document.getElementById('result-title');
const finalGems = document.getElementById('final-gems');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');

// Initialize
function init() {
    totalQuestsEl.textContent = gameState.totalQuests;
    startBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', nextQuest);
    playAgainBtn.addEventListener('click', resetGame);
    const backBtn = document.querySelector('.back-btn');
    const backGamesBtn = document.querySelector('.back-games-btn');
    if (backBtn) backBtn.addEventListener('click', function () {});
    if (backGamesBtn) backGamesBtn.addEventListener('click', function () {});
}

function startGame() {
    gameState.currentQuest = 0;
    gameState.gems = 0;
    gameState.correctAnswers = 0;
    gameState.locked = false;
    
    updateHeader();
    
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    questScreen.classList.remove('hidden');
    
    renderQuest();
}

function updateHeader() {
    gemsCountEl.textContent = gameState.gems;
    currentQuestEl.textContent = gameState.currentQuest + 1;
}

function renderQuest() {
    const quest = QUESTS[gameState.currentQuest];
    if (!quest) {
        showResults();
        return;
    }
    
    gameState.locked = false;
    feedbackPanel.classList.add('hidden');
    
    // Update scene
    sceneBg.dataset.scene = quest.scene;
    sceneElements.textContent = quest.sceneEmoji;
    
    // Update character
    characterSprite.dataset.mood = quest.mood;
    const moodEmojis = {
        thinking: '🧙‍♂️🤔',
        excited: '🧙‍♂️✨',
        battle: '🧙‍♂️⚔️',
        climbing: '🧙‍♂️🏔️',
        victory: '🧙‍♂️🏆'
    };
    characterSprite.querySelector('.sprite-emoji').textContent = moodEmojis[quest.mood] || '🧙‍♂️';
    dialogueText.textContent = quest.dialogue;
    
    // Update quest prompt
    questPrompt.innerHTML = `<p>${quest.prompt}</p>`;
    
    // Shuffle choices and track correct answer
    const correctChoice = quest.choices.find(c => c.correct);
    gameState.shuffledChoices = shuffle(quest.choices);
    gameState.shuffledCorrectIndex = gameState.shuffledChoices.indexOf(correctChoice);
    
    // Render choices
    choicesArea.innerHTML = '';
    gameState.shuffledChoices.forEach((choice, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.innerHTML = `
            <span class="choice-visual">${choice.visual}</span>
            <span class="choice-text">${choice.text}</span>
        `;
        btn.addEventListener('click', () => handleChoice(idx));
        choicesArea.appendChild(btn);
    });
    
    updateHeader();
}

function handleChoice(selectedIndex) {
    if (gameState.locked) return;
    gameState.locked = true;
    
    const quest = QUESTS[gameState.currentQuest];
    const isCorrect = selectedIndex === gameState.shuffledCorrectIndex;
    const buttons = choicesArea.querySelectorAll('.choice-btn');
    
    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);
    
    // Mark selected button
    buttons[selectedIndex].classList.add(isCorrect ? 'correct' : 'wrong');
    
    // Highlight correct answer if wrong
    if (!isCorrect) {
        buttons[gameState.shuffledCorrectIndex].classList.add('correct');
    }
    
    // Update character
    if (isCorrect) {
        gameState.correctAnswers++;
        gameState.gems++;
        characterSprite.dataset.mood = 'happy';
        characterSprite.querySelector('.sprite-emoji').textContent = '🧙‍♂️🎉';
        dialogueText.textContent = 'Excellent! That\'s correct!';
        
        // Animate gem
        animateGemCollect();
    } else {
        characterSprite.dataset.mood = 'sad';
        characterSprite.querySelector('.sprite-emoji').textContent = '🧙‍♂️😔';
        dialogueText.textContent = 'Oops! Not quite right...';
    }
    
    updateHeader();
    
    // Show feedback
    feedbackPanel.classList.remove('hidden');
    feedbackPanel.classList.toggle('wrong', !isCorrect);
    feedbackIcon.textContent = isCorrect ? '✓' : '✗';
    feedbackText.textContent = quest.explain;
    
    // Update next button text
    if (gameState.currentQuest >= QUESTS.length - 1) {
        nextBtn.textContent = 'See Results →';
    } else {
        nextBtn.textContent = 'Continue Quest →';
    }
}

function animateGemCollect() {
    const gem = document.createElement('div');
    gem.className = 'gem-collect';
    gem.textContent = '💎';
    
    // Position near the choices
    const choicesRect = choicesArea.getBoundingClientRect();
    gem.style.left = (choicesRect.left + choicesRect.width / 2) + 'px';
    gem.style.top = (choicesRect.top + 100) + 'px';
    
    document.body.appendChild(gem);
    
    setTimeout(() => gem.remove(), 1000);
}

function nextQuest() {
    gameState.currentQuest++;
    
    if (gameState.currentQuest >= QUESTS.length) {
        showResults();
    } else {
        renderQuest();
    }
}

function showResults() {
    questScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const accuracy = Math.round((gameState.correctAnswers / gameState.totalQuests) * 100);
    
    finalGems.textContent = gameState.gems;
    finalScore.textContent = accuracy + '%';
    
    // Set result message based on performance
    if (accuracy === 100) {
        resultAvatar.textContent = '🧙‍♂️👑';
        resultTitle.textContent = 'Perfect Adventure!';
        resultMessage.textContent = 'Incredible! You\'ve mastered every challenge. You\'re a true Statistics Champion!';
    } else if (accuracy >= 80) {
        resultAvatar.textContent = '🧙‍♂️🏆';
        resultTitle.textContent = 'Great Adventure!';
        resultMessage.textContent = 'Well done! You\'ve proven yourself a skilled Statistics Explorer!';
    } else if (accuracy >= 60) {
        resultAvatar.textContent = '🧙‍♂️⭐';
        resultTitle.textContent = 'Good Effort!';
        resultMessage.textContent = 'Nice work! Keep practicing and you\'ll become a statistics master!';
    } else {
        resultAvatar.textContent = '🧙‍♂️💪';
        resultTitle.textContent = 'Keep Learning!';
        resultMessage.textContent = 'Every adventure is a learning experience. Try again to improve!';
    }
}

function resetGame() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    
    gameState = {
        currentQuest: 0,
        gems: 0,
        totalQuests: QUESTS.length,
        correctAnswers: 0,
        locked: false
    };
    
    gemsCountEl.textContent = '0';
    currentQuestEl.textContent = '1';
}

// Start
init();
