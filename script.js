// Questions Array
const quizData = [{
        question: "What is the capital of West Bengal?",
        a: "Kolkata",
        b: "chennai",
        c: "jaipur",
        d: "imphal",
        correct: "a"
    },
    {
        question: "Which language runs in a web browser?",
        a: "Java",
        b: "C",
        c: "Python",
        d: "JavaScript",
        correct: "d"
    },
    {
        question: "What does CSS stand for?",
        a: "Central Style Sheets",
        b: "Cascading Style Sheets",
        c: "Computer Style Sheets",
        d: "Creative Style System",
        correct: "b"
    },
    {
        question: "Which year was JavaScript launched?",
        a: "1996",
        b: "1995",
        c: "1994",
        d: "None of the above",
        correct: "b"
    }
];

const questionEl = document.getElementById('question');
const answerBtns = document.querySelectorAll('.answer-btn');
const nextBtn = document.getElementById('nextBtn');

let currentQuiz = 0;
let score = 0;
let selectedAnswer = null;

// Load first question
loadQuiz();

function loadQuiz() {
    resetState();
    const currentData = quizData[currentQuiz];
    questionEl.textContent = currentData.question;
    document.getElementById('a').textContent = currentData.a;
    document.getElementById('b').textContent = currentData.b;
    document.getElementById('c').textContent = currentData.c;
    document.getElementById('d').textContent = currentData.d;
}

// Clear selected states
function resetState() {
    selectedAnswer = null;
    answerBtns.forEach(btn => {
        btn.style.background = '#eee';
        btn.disabled = false;
    });
}

// When  answer is clicked
answerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        selectedAnswer = btn.id;
        answerBtns.forEach(b => b.style.background = '#eee');
        btn.style.background = '#cce5ff';
    });
});

nextBtn.addEventListener('click', () => {
    if (!selectedAnswer) return; // must select an answer

    if (selectedAnswer === quizData[currentQuiz].correct) {
        score++;
    }

    currentQuiz++;

    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        showScore();
    }
});

// Show final score
function showScore() {
    document.getElementById('quiz').innerHTML = `
    <h1>Quiz Finished </h1>
    <p>Your Score: ${score} / ${quizData.length}</p>
    <button onclick="location.reload()">Play Again</button>
  `;
}