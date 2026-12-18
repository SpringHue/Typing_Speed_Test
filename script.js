const wordPools = {
  english: [
    "the", "quick", "brown", "fox", "jumps", "over", "lazy", "dog",
    "code", "focus", "speed", "learn", "build", "track", "clean",
    "logic", "skill", "daily", "timer", "brain", "words", "write",
    "error", "smart", "index", "value", "array", "space", "press"
  ],
  hinglish: [
    "mera", "naam", "nahi", "kuch", "bhi", "bhai", "chalo", "kaam",
    "karte", "hain", "aaj", "subah", "bahut", "badhiya", "samay",
    "dimag", "lagao", "tez", "likho", "galti", "sudhar", "padhai",
    "project", "raat", "sapna", "yaar", "dost", "milte", "kal"
  ],
  code: [
    "int", "main", "return", "vector", "string", "cout", "cin",
    "const", "let", "function", "for", "while", "if", "else",
    "true", "false", "null", "void", "class", "struct", "break",
    "continue", "switch", "auto", "push_back", "length", "include"
  ]
};

const tips = [
  "Keep your index fingers anchored on F and J; avoid looking down at the keyboard.",
  "Accuracy builds speed. Slow down slightly until you stay above 95% accuracy.",
  "Try reading one or two words ahead of your cursor so your fingers never wait.",
  "Use your thumbs only for the Spacebar and keep wrists slightly elevated.",
  "Relax your shoulders and hands—tension slows down finger transitions.",
  "Practice weak keys in short 2-minute bursts instead of forcing long sprints.",
  "Press Backspace only when needed; rhythm matters more than chasing perfection.",
  "Switch to Code mode regularly to get comfortable with symbols and keywords."
];

const textDisplay = document.getElementById("text-display");
const typingArea = document.getElementById("typing-area");
const focusNote = document.getElementById("focus-note");
const progressFill = document.getElementById("progress-fill");
const themeBtn = document.getElementById("theme-btn");
const langSelect = document.getElementById("lang-select");
const restartBtn = document.getElementById("restart-btn");
const nextTipBtn = document.getElementById("next-tip-btn");
const tipText = document.getElementById("tip-text");
const timeTabs = document.querySelectorAll(".time-tab");
const timerEl = document.getElementById("timer");

let selectedTime = 15;
let selectedLang = "english";
let tipIndex = 0;

let chars = [];
let currentIndex = 0;
let totalErrors = 0;

function toggleTheme() {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "Dark Mode";
  } else {
    themeBtn.textContent = "Light Mode";
  }
}

function showNextTip() {
  tipIndex = (tipIndex + 1) % tips.length;
  tipText.textContent = tips[tipIndex];
}

function generatePassage(wordCount = 25) {
  const pool = wordPools[selectedLang];
  let words = [];

  for (let i = 0; i < wordCount; i++) {
    const randIndex = Math.floor(Math.random() * pool.length);
    words.push(pool[randIndex]);
  }

  return words.join(" ");
}

function updateProgress() {
  if (chars.length === 0) return;
  const percent = (currentIndex / chars.length) * 100;
  progressFill.style.width = percent + "%";
}

function renderPassage() {
  const passage = generatePassage(25);
  textDisplay.innerHTML = "";
  chars = [];
  currentIndex = 0;
  totalErrors = 0;

  for (let i = 0; i < passage.length; i++) {
    const span = document.createElement("span");
    span.classList.add("char");
    span.textContent = passage[i];

    if (i === 0) {
      span.classList.add("current");
    }

    textDisplay.appendChild(span);
    chars.push(span);
  }

  updateProgress();
}

function handleKeyDown(e) {
  if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "CapsLock" || e.key === "Tab") {
    return;
  }

  if (e.key === " ") {
    e.preventDefault();
  }

  focusNote.classList.add("hidden");

  if (e.key === "Backspace") {
    if (currentIndex > 0) {
      chars[currentIndex].classList.remove("current");
      currentIndex--;
      chars[currentIndex].classList.remove("correct", "wrong");
      chars[currentIndex].classList.add("current");
      updateProgress();
    }
    return;
  }

  if (currentIndex >= chars.length) {
    return;
  }

  const expectedChar = chars[currentIndex].textContent;
  const typedChar = e.key;

  chars[currentIndex].classList.remove("current");

  if (typedChar === expectedChar) {
    chars[currentIndex].classList.add("correct");
  } else {
    chars[currentIndex].classList.add("wrong");
    totalErrors++;
  }

  currentIndex++;

  if (currentIndex < chars.length) {
    chars[currentIndex].classList.add("current");
  }

  updateProgress();
}

themeBtn.addEventListener("click", toggleTheme);
nextTipBtn.addEventListener("click", showNextTip);
restartBtn.addEventListener("click", function () {
  renderPassage();
  focusNote.classList.remove("hidden");
  typingArea.focus();
});

typingArea.addEventListener("keydown", handleKeyDown);

langSelect.addEventListener("change", function () {
  selectedLang = langSelect.value;
  renderPassage();
  typingArea.focus();
});

timeTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    timeTabs.forEach(function (btn) {
      btn.classList.remove("active");
    });
    tab.classList.add("active");
    selectedTime = Number(tab.dataset.time);
    timerEl.textContent = selectedTime;
  });
});

renderPassage();