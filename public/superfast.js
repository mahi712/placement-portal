// Fetch ALL questions from API and display

const DEMO_QUIZZES = [
  {question: '2+2?', options: ['3','4','5'], answer: '4'},
  {question: 'Array starts from?', options: ['1','0'], answer: '0'},
  {question: 'Largest planet?', options: ['Jupiter','Earth'], answer: 'Jupiter'}
];

const DEMO_INTERVIEWS = [
  'Tell me about yourself',
  'Strengths?',
  'Why our company?'
];

const DEMO_CODING = [
  {title: 'Reverse string', description: '"hello" → "olleh"'},
  {title: 'Find max', description: '[1,3,2] → 3'}
];

const DEMO_RESUME = [
  '1 page max',
  'Action verbs: Led, Created',
  'Quantify: "40% faster"'
];

// Fetch from API with fallback
async function fetchData(url, fallback) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    if (data && data.length > 0) return data;
    return fallback;
  } catch (err) {
    console.log('Using fallback data');
    return fallback;
  }
}

// Auto detect page & load ALL questions
document.addEventListener('DOMContentLoaded', async () => {
  const path = window.location.pathname;
  
  if (path.includes('quiz.html')) {
    const data = await fetchData('/api/quizzes', DEMO_QUIZZES);
    window.questions = data;
    currentQuestion = 0;
    score = 0;
    displayQuestion();
  } else if (path.includes('interviews.html')) {
    const data = await fetchData('/api/interviews', DEMO_INTERVIEWS);
    const list = document.querySelector('ul') || document.querySelector('.card ul');
    if (list) list.innerHTML = data.map(q => `<li>❓ ${q.question || q}</li>`).join('');
  } else if (path.includes('coding.html')) {
    const data = await fetchData('/api/coding', DEMO_CODING);
    const list = document.querySelector('ul') || document.querySelector('.card ul');
    if (list) list.innerHTML = data.map(c => `<li><strong>${c.title || c}</strong>${c.description ? ': ' + c.description : ''}</li>`).join('');
  } else if (path.includes('resume.html')) {
    const data = await fetchData('/api/resume', DEMO_RESUME);
    const list = document.querySelector('ul') || document.querySelector('.card ul');
    if (list) list.innerHTML = data.map(t => `<li>✅ ${t.question || t}</li>`).join('');
  }
});

// Quiz functions
let currentQuestion = 0;
let score = 0;

function displayQuestion() {
  if (!window.questions || currentQuestion >= window.questions.length) {
    document.querySelector('.quiz-container').innerHTML = `
      <div class="result">
        <h2>🎉 Complete!</h2>
        <h3>Score: ${score}/${window.questions ? window.questions.length : 0}</h3>
        <button onclick="location.reload()">Again</button>
      </div>`;
    return;
  }
  
  document.getElementById('question').textContent = window.questions[currentQuestion].question;
  const optionsEl = document.getElementById('options');
  optionsEl.innerHTML = '';
  window.questions[currentQuestion].options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = opt;
    div.onclick = () => selectOption(i, opt);
    optionsEl.appendChild(div);
  });

  // Reset next button state for new question
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.disabled = true;
    nextBtn.onclick = null;
  }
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
  if (selectedOption === window.questions[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  displayQuestion();
}
