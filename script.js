const questions = [
    {
        category: "logic",
        question: "If all cats are animals and all animals have four legs, do all cats have four legs?",
        answers: [
            {text: "Yes", correct: true},
            {text: "No", correct: false}
        ],
        explanation: "All cats are animals, and all animals have four legs, so yes."
    },
    {
        category: "psychology",
        question: "Which part of the brain controls memory?",
        answers: [
            {text: "Cerebellum", correct: false},
            {text: "Hippocampus", correct: true},
            {text: "Frontal lobe", correct: false},
            {text: "Amygdala", correct: false}
        ],
        explanation: "The hippocampus is responsible for forming and storing memories."
    },
    {
        category: "geography",
        question: "Which is the largest desert in the world?",
        answers: [
            {text: "Sahara", correct: false},
            {text: "Antarctica", correct: true},
            {text: "Gobi", correct: false},
            {text: "Kalahari", correct: false}
        ],
        explanation: "Antarctica is the largest desert by area."
    },
    
    {
        category: "physics",
        question: "What is the speed of light in vacuum?",
        answers: [
            {text: "3 x 10^8 m/s", correct: true},
            {text: "3 x 10^6 m/s", correct: false},
            {text: "3 x 10^5 m/s", correct: false},
            {text: "3 x 10^9 m/s", correct: false}
        ],
        explanation: "The speed of light in vacuum is approximately 3 x 10^8 meters per second."
    },
    {
        category: "maths",
        question: "What is the derivative of x^2?",
        answers: [
            {text: "x", correct: false},
            {text: "2x", correct: true},
            {text: "x^2", correct: false},
            {text: "2", correct: false}
        ],
        explanation: "The derivative of x^2 is 2x."
    }
];

let filteredQuestions = [];
let selectedCategory = "logic"; // default category

// DOM elements
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const explanationEl = document.getElementById("explanation");
const progressBar = document.getElementById("progress-bar");
const timeEl = document.getElementById("time");
const categoryButtons = document.querySelectorAll(".category-btn");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

// ----------------- Shuffle -----------------
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// ----------------- Start Quiz -----------------
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;

    // Filter questions by selected category
    filteredQuestions = questions.filter(q => q.category === selectedCategory);
    if(filteredQuestions.length === 0){
        questionElement.textContent = "No questions available for this category!";
        answerButtons.innerHTML = "";
        progressBar.style.width = "0%";
        nextButton.style.display = "none";
        return;
    }

    shuffle(filteredQuestions);
    showQuestion();
}

// ----------------- Timer -----------------
function startTimer(){
    clearInterval(timer);
    timeLeft = 15;
    timeEl.textContent = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if(timeLeft <= 0){
            clearInterval(timer);
            lockAnswers();
            nextButton.style.display = "block";
        }
    }, 1000);
}

// ----------------- Show Question -----------------
function showQuestion(){
    resetState();
    startTimer();

    const currentQuestion = filteredQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    // Shuffle answers
    shuffle(currentQuestion.answers);

    currentQuestion.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.innerHTML = answer.text;
        btn.classList.add("btn");
        if(answer.correct) btn.dataset.correct = true;
        btn.addEventListener("click", selectAnswer);
        answerButtons.appendChild(btn);
    });

    updateProgress();
}

// ----------------- Reset -----------------
function resetState(){
    clearInterval(timer);
    nextButton.style.display = "none";
    explanationEl.classList.add("hidden");
    answerButtons.innerHTML = "";
}

// ----------------- Select Answer -----------------
function selectAnswer(e){
    const selected = e.target;
    const correct = selected.dataset.correct === "true";

    if(correct){
        selected.classList.add("correct");
        score++;
        document.getElementById("correct-sound").play();
    } else {
        selected.classList.add("incorrect");
        document.getElementById("wrong-sound").play();
    }

    lockAnswers();
    showExplanation();
    nextButton.style.display = "block";
}

// ----------------- Lock Answers -----------------
function lockAnswers(){
    Array.from(answerButtons.children).forEach(btn => {
        if(btn.dataset.correct) btn.classList.add("correct");
        btn.disabled = true;
    });
}

// ----------------- Show Explanation -----------------
function showExplanation(){
    explanationEl.textContent = filteredQuestions[currentQuestionIndex].explanation;
    explanationEl.classList.remove("hidden");
}

// ----------------- Next Button -----------------
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < filteredQuestions.length){
        showQuestion();
    } else {
        showScore();
    }
}

// ----------------- Update Progress -----------------
function updateProgress(){
    if(filteredQuestions.length === 0){
        progressBar.style.width = "0%";
        return;
    }
    const progress = ((currentQuestionIndex + 1) / filteredQuestions.length) * 100;
    progressBar.style.width = progress + "%";
}

// ----------------- Show Score -----------------
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored <b>${score}</b> out of <b>${filteredQuestions.length}</b>`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
    localStorage.setItem("lastScore", score);
}

// ----------------- Category Buttons -----------------
categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        selectedCategory = btn.dataset.category;

        // Highlight selected category
        categoryButtons.forEach(b => b.style.background = "#001e4d");
        btn.style.background = "#222";

        startQuiz();
    });
});

// ----------------- Next Button Click -----------------
nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < filteredQuestions.length){
        handleNextButton();
    } else {
        shuffle(filteredQuestions);
        startQuiz();
    }
});

// ----------------- Default highlight & start -----------------
document.querySelector('.category-btn[data-category="logic"]').style.background = "#222";
startQuiz();
