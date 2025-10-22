// script.js - Quiz Logic with Dark Mode & Tracking
let currentIndex = 0;
let filteredQuestions = [...questions];
let userAnswers = [];

// DOM Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const explanationEl = document.getElementById("explanation");
const progressTextEl = document.getElementById("progress-text");
const progressFillEl = document.getElementById("progress-fill");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sectionSelect = document.getElementById("sectionSelect");
const themeToggle = document.getElementById("themeToggle");

// Initialize theme
function initTheme() {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️ Light Mode';
  }
}

// Toggle dark mode
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Load question
function loadQuestion(index) {
  const q = filteredQuestions[index];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  explanationEl.style.display = "none";
  
  // Update progress
  const total = filteredQuestions.length;
  progressTextEl.textContent = `Question ${index + 1} / ${total}`;
  progressFillEl.style.width = `${((index + 1) / total) * 100}%`;
  
  // Update buttons
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;
  
  // Create options with letters A, B, C, D
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.dataset.letter = letters[i];
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i, q);
    optionsEl.appendChild(btn);
  });
}

// Check answer
function checkAnswer(selected, q) {
  // Save answer
  userAnswers[currentIndex] = {
    selected: selected,
    correct: selected === q.answer
  };
  
  const optionBtns = document.querySelectorAll(".option");
  optionBtns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) {
      btn.classList.add("correct");
    }
    if (i === selected && selected !== q.answer) {
      btn.classList.add("incorrect");
    }
  });
  
  explanationEl.textContent = q.explanation;
  explanationEl.style.display = "block";
  nextBtn.disabled = false;
}

// Navigation
prevBtn.onclick = () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion(currentIndex);
  }
};

nextBtn.onclick = () => {
  if (currentIndex < filteredQuestions.length - 1) {
    currentIndex++;
    loadQuestion(currentIndex);
  }
};

// Section filter
sectionSelect.onchange = () => {
  const selectedSection = sectionSelect.value;
  if (selectedSection === "all") {
    filteredQuestions = [...questions];
  } else {
    filteredQuestions = questions.filter(q => q.section === selectedSection);
  }
  currentIndex = 0;
  userAnswers = [];
  loadQuestion(currentIndex);
};

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadQuestion(currentIndex);
});