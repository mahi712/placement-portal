// Global variables
let currentQuestion = 0;
let score = 0;
let questions = [];

// Initialize app - Auto load data for all pages
document.addEventListener('DOMContentLoaded', async function() {
    const path = window.location.pathname;
    
    if (path.includes('quiz.html')) {
        await loadQuizzes();
    } else if (path.includes('interviews.html')) {
        await loadInterviews();
    } else if (path.includes('coding.html')) {
        await loadCoding();
    } else if (path.includes('resume.html')) {
        await loadResumeTips();
    }
});

// Load quizzes
async function loadQuizzes() {
    try {
        const response = await fetch('/api/quizzes');
        questions = await response.json();
        displayQuestion();
    } catch (error) {
        console.error('Error loading quizzes:', error);
    }
}

// Display current question
function displayQuestion() {
    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    
    questionEl.textContent = questions[currentQuestion].question;
    
    optionsEl.innerHTML = '';
    questions[currentQuestion].options.forEach((option, index) => {
        const div = document.createElement('div');
        div.className = 'option';
        div.textContent = option;
        div.onclick = () => selectOption(index, option);
        optionsEl.appendChild(div);
    });
}

// Select option
function selectOption(index, selectedOption) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    
    options[index].classList.add('selected');
    
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.disabled = false;
    nextBtn.onclick = () => nextQuestion(selectedOption);
}

// Next question
function nextQuestion(selectedOption) {
    if (selectedOption === questions[currentQuestion].answer) {
        score++;
    }
    
    currentQuestion++;
    displayQuestion();
}

// Show result
function showResult() {
    const quizContainer = document.querySelector('.quiz-container');
    quizContainer.innerHTML = `
        <div class="result">
            <h2>🎉 Quiz Complete!</h2>
            <h3>Your Score: ${score}/${questions.length}</h3>
            <p>Percentage: ${Math.round((score/questions.length)*100)}%</p>
            <button onclick="location.reload()">Take Quiz Again</button>
        </div>
    `;
}

// Load other sections
async function loadInterviews() {
    try {
        const response = await fetch('/api/interviews');
        const questions = await response.json();
        const container = document.getElementById('interviews-list') || document.querySelector('ul');
        container.innerHTML = questions.slice(0,10).map(q => `<li>❓ ${q}</li>`).join('');
    } catch (error) {
        document.querySelector('ul') || document.querySelector('.card ul').innerHTML = '<li>Loading...</li>';
    }
}

async function loadCoding() {
    try {
        const response = await fetch('/api/coding');
        const challenges = await response.json();
        const container = document.getElementById('coding-list');
        container.innerHTML = challenges.map(c => 
            `<li><strong>${c.title}</strong><br>${c.description}</li>`
        ).join('');
    } catch (error) {
        console.error('Error:', error);
    }
}

async function loadResumeTips() {
    try {
        const response = await fetch('/api/resume');
        const tips = await response.json();
        const container = document.getElementById('resume-list');
        container.innerHTML = tips.map(tip => `<li>✅ ${tip}</li>`).join('');
    } catch (error) {
        console.error('Error:', error);
    }
}
