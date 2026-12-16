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

let charSpans = [];
let selectedDuration = 30;
let timeLeft = selectedDuration;
let timerId = null;
let isTestRunning = false;
let isTestFinished = false;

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
  timerId = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

function finishTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  isTestRunning = false;
  isTestFinished = true;
  typingInput.disabled = true;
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
  timeLeft = selectedDuration;
  timerEl.textContent = `${timeLeft}s`;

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