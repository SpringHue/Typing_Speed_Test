const SAMPLE_PASSAGE =
  "The quick brown fox jumps over the lazy dog while practicing clean and steady typing rhythm.";

const passageEl = document.getElementById("passage");
const typingInput = document.getElementById("typing-input");
const restartBtn = document.getElementById("restart-btn");
const timerEl = document.getElementById("timer");
const modeButtons = document.querySelectorAll(".mode-btn");

const testView = document.getElementById("test-view");
const resultsView = document.getElementById("results-view");
const navTestBtn = document.getElementById("nav-test-btn");
const navResultsBtn = document.getElementById("nav-results-btn");
const newTestBtn = document.getElementById("new-test-btn");

const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const correctCharsEl = document.getElementById("correct-chars");
const incorrectCharsEl = document.getElementById("incorrect-chars");

let charSpans = [];
let selectedDuration = 30;
let timeLeft = selectedDuration;
let timerId = null;
let isTestRunning = false;
let isTestFinished = false;

let startTime = null;
let previousTypedLength = 0;
let totalKeystrokes = 0;
let correctKeystrokes = 0;

function showView(viewName) {
  const isTest = viewName === "test";

  testView.classList.toggle("hidden", !isTest);
  resultsView.classList.toggle("hidden", isTest);
  navTestBtn.classList.toggle("active", isTest);
  navResultsBtn.classList.toggle("active", !isTest);

  if (isTest && !isTestFinished) {
    typingInput.focus();
  }
}

function renderPassage(text) {
  passageEl.innerHTML = "";
  charSpans = [];

  for (const char of text) {
    const span = document.createElement("span");
    span.classList.add("char");
    span.textContent = char;
    passageEl.appendChild(span);
    charSpans.push(span);
  }

  if (charSpans.length > 0) {
    charSpans[0].classList.add("current");
  }
}

function startTimer() {
  if (timerId !== null) return;

  isTestRunning = true;
  startTime = Date.now();

  timerId = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

function calculateResults() {
  let correctChars = 0;
  let incorrectChars = 0;

  for (const span of charSpans) {
    if (span.classList.contains("correct")) {
      correctChars += 1;
    } else if (span.classList.contains("incorrect")) {
      incorrectChars += 1;
    }
  }

  const elapsedMinutes =
    timeLeft <= 0
      ? selectedDuration / 60
      : Math.max((Date.now() - startTime) / 60000, 1 / 60);

  const wpm = Math.round(correctChars / 5 / elapsedMinutes);
  const accuracy =
    totalKeystrokes > 0
      ? Math.round((correctKeystrokes / totalKeystrokes) * 100)
      : 0;

  wpmEl.textContent = wpm;
  accuracyEl.textContent = `${accuracy}%`;
  correctCharsEl.textContent = correctChars;
  incorrectCharsEl.textContent = incorrectChars;
}

function finishTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  isTestRunning = false;
  isTestFinished = true;
  typingInput.disabled = true;

  calculateResults();
  showView("results");
}

function updateTypingFeedback() {
  if (isTestFinished) return;

  if (!isTestRunning && typingInput.value.length > 0) {
    startTimer();
  }

  if (typingInput.value.length > charSpans.length) {
    typingInput.value = typingInput.value.slice(0, charSpans.length);
  }

  const typed = typingInput.value;

  if (typed.length > previousTypedLength) {
    for (let i = previousTypedLength; i < typed.length; i++) {
      totalKeystrokes += 1;
      if (typed[i] === charSpans[i].textContent) {
        correctKeystrokes += 1;
      }
    }
  }
  previousTypedLength = typed.length;

  for (let i = 0; i < charSpans.length; i++) {
    const span = charSpans[i];
    span.classList.remove("correct", "incorrect", "current");

    if (i < typed.length) {
      if (typed[i] === span.textContent) {
        span.classList.add("correct");
      } else {
        span.classList.add("incorrect");
      }
    } else if (i === typed.length) {
      span.classList.add("current");
    }
  }

  if (typed.length === charSpans.length) {
    finishTest();
  }
}

function resetTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  isTestRunning = false;
  isTestFinished = false;
  startTime = null;
  previousTypedLength = 0;
  totalKeystrokes = 0;
  correctKeystrokes = 0;

  timeLeft = selectedDuration;
  timerEl.textContent = `${timeLeft}s`;

  wpmEl.textContent = "0";
  accuracyEl.textContent = "0%";
  correctCharsEl.textContent = "0";
  incorrectCharsEl.textContent = "0";

  typingInput.disabled = false;
  typingInput.value = "";
  renderPassage(SAMPLE_PASSAGE);
  typingInput.focus();
}

function selectMode(clickedBtn) {
  modeButtons.forEach((btn) => btn.classList.remove("active"));
  clickedBtn.classList.add("active");

  selectedDuration = Number(clickedBtn.dataset.time);
  resetTest();
}

// Block pasting into the typing input
typingInput.addEventListener("paste", (event) => {
  event.preventDefault();
});

// Sync visual feedback and start timer on first input
typingInput.addEventListener("input", updateTypingFeedback);

// Mode selection (15s, 30s, 60s)
modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectMode(btn));
});

// Restart and view switching
restartBtn.addEventListener("click", resetTest);
navTestBtn.addEventListener("click", () => showView("test"));
navResultsBtn.addEventListener("click", () => showView("results"));
newTestBtn.addEventListener("click", () => {
  resetTest();
  showView("test");
});

// Initialize on page load
renderPassage(SAMPLE_PASSAGE);