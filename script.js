const PASSAGES = [
  "The quick brown fox jumps over the lazy dog while practicing clean and steady typing rhythm. Focus on accuracy first, because building reliable muscle memory always leads to faster speed over time without adding unnecessary tension to your hands. When you rush past mistakes, your brain learns inconsistent patterns that slow you down later. Keep your shoulders relaxed, rest your wrists lightly, and let your eyes move slightly ahead of your fingers. Reading whole words instead of isolated letters allows transitions across spaces and common pairs to feel natural, smooth, and almost effortless even under a ticking clock.",
  "Good software is rarely written in a single pass. Engineers break complex problems into small, testable pieces, verify each assumption early, and keep their code readable so future changes stay simple and predictable for everyone on the team. Clear naming often removes the need for lengthy comments, because a function called calculateResults immediately tells the next reader what it does. Version control protects your progress by letting you isolate each feature on its own branch, review diffs carefully before committing, and roll back cleanly whenever an experiment does not turn out as planned.",
  "Consistent daily practice beats occasional marathons when learning any technical skill. Even ten focused minutes at the keyboard can sharpen your timing, reduce careless mistakes on punctuation, and help you stay calm when the timer begins counting down. Track your progress honestly across multiple sessions rather than judging yourself on one lucky run or one frustrating typo. Over a few weeks, steady effort compounds in ways that surprise almost everyone. The keys that once forced you to glance down slowly become automatic, freeing your attention for the actual ideas you want to write.",
  "Data structures and algorithms shape how efficiently a program uses both time and memory. Choosing the right container, such as a hash map instead of a linear scan, can turn a sluggish solution into something that responds almost instantaneously. Reading constraints carefully reveals whether a simple loop will time out or whether sorting, binary search, or dynamic programming is needed to stay within the limit. Drawing a quick example on paper exposes edge cases like empty inputs, duplicate values, or off-by-one boundaries that are easy to miss while typing rapidly in a contest or interview.",
  "Modern web browsers are remarkably capable platforms that combine layout, styling, and interactivity without requiring a backend server for simple tools. HTML defines the structure of a page like a tree of nodes, CSS controls how those nodes look and adapt across different screen sizes, and JavaScript brings everything to life by responding to user events and updating the document dynamically. Understanding how these three layers interact from scratch gives you a strong mental model before you ever reach for heavier frameworks, build pipelines, or external libraries in larger projects.",
  "Clear communication matters just as much as writing working code when collaborating with other developers. Writing concise commit messages, explaining why a change is needed rather than just what changed, and asking focused questions when blocked all save hours of confusion across a team. During debugging, resist the urge to change three things at once and hope the error disappears. Instead, read the full error message, isolate the exact line where state diverges from your expectations, test the smallest possible fix, and verify the behavior on realistic edge cases before moving forward."
];

const STORAGE_KEY = "typing_speed_test_history";
const clearHistoryBtn = document.getElementById("clear-history-btn");

const passageEl = document.getElementById("passage");
const typingArea = document.querySelector(".typing-area");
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

const mistypedKeysEl = document.getElementById("mistyped-keys");
const historyListEl = document.getElementById("history-list");
const bestWpmEl = document.getElementById("best-wpm");
const avgWpmEl = document.getElementById("avg-wpm");
const avgAccuracyEl = document.getElementById("avg-accuracy");

let words = [];
let wordEls = [];
let wordInputs = [];
let currentWordIndex = 0;

let selectedDuration = 30;
let timeLeft = selectedDuration;
let timerId = null;
let isTestRunning = false;
let isPaused = false;
let isTestFinished = false;

let startTime = null;
let accumulatedElapsedMs = 0;
let previousTypedLength = 0;
let totalKeystrokes = 0;
let correctKeystrokes = 0;
let lastPassageIndex = -1;
let currentPassage = "";
let mistypedKeys = {};
let testHistory = [];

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

function getRandomPassage() {
  if (PASSAGES.length === 1) {
    lastPassageIndex = 0;
    return PASSAGES[0];
  }

  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * PASSAGES.length);
  } while (randomIndex === lastPassageIndex);

  lastPassageIndex = randomIndex;
  return PASSAGES[randomIndex];
}

function renderPassage(text) {
  passageEl.innerHTML = "";
  words = text.split(" ");
  wordEls = [];
  wordInputs = new Array(words.length).fill("");
  currentWordIndex = 0;

  for (let i = 0; i < words.length; i++) {
    const wordEl = document.createElement("span");
    wordEl.classList.add("word");
    passageEl.appendChild(wordEl);
    wordEls.push(wordEl);
    renderWord(i);
  }
}

function renderWord(index) {
  const wordEl = wordEls[index];
  const target = words[index];
  const typed = wordInputs[index] || "";
  const isActive = index === currentWordIndex && !isTestFinished;

  wordEl.innerHTML = "";

  for (let i = 0; i < target.length; i++) {
    const span = document.createElement("span");
    span.classList.add("char");
    span.textContent = target[i];

    if (i < typed.length) {
      if (typed[i] === target[i]) {
        span.classList.add("correct");
      } else {
        span.classList.add("incorrect");
      }
    } else if (isActive && i === typed.length) {
      span.classList.add("current");
    }

    wordEl.appendChild(span);
  }

  // Extra letters typed beyond the target word length
  for (let i = target.length; i < typed.length; i++) {
    const span = document.createElement("span");
    span.classList.add("char", "extra");
    span.textContent = typed[i];
    wordEl.appendChild(span);
  }

  // Show cyan underline in the space gap once word length is reached
  if (isActive && typed.length >= target.length) {
    const spaceCursor = document.createElement("span");
    spaceCursor.classList.add("char", "space-cursor");
    wordEl.appendChild(spaceCursor);
  }
}

function scrollToCurrentWord() {
  const currentWordEl = wordEls[currentWordIndex];
  if (!currentWordEl) return;

  const lineHeight = parseFloat(getComputedStyle(passageEl).lineHeight);
  const targetTop = currentWordEl.offsetTop;

  if (targetTop > lineHeight * 1.5) {
    passageEl.scrollTop = targetTop - lineHeight;
  } else {
    passageEl.scrollTop = 0;
  }
}

function startTimer() {
  if (timerId !== null || isTestFinished) return;

  isTestRunning = true;
  isPaused = false;
  startTime = Date.now();
  typingArea.classList.remove("paused");

  timerId = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

function pauseTimer() {
  if (!isTestRunning || isPaused || isTestFinished) return;

  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  accumulatedElapsedMs += Date.now() - startTime;
  startTime = null;
  isPaused = true;
  typingArea.classList.add("paused");
}

function recordMistypedKey(expectedChar) {
  const key = expectedChar === " " ? "Space" : expectedChar;
  mistypedKeys[key] = (mistypedKeys[key] || 0) + 1;
}

function getTopMistypedKeys(limit = 5) {
  return Object.entries(mistypedKeys)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

function formatMistypedKeys(entries) {
  if (entries.length === 0) return "None";
  return entries.map(([key, count]) => `${key} (${count})`).join(", ");
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        item &&
        typeof item.wpm === "number" &&
        typeof item.accuracy === "number" &&
        typeof item.mode === "number" &&
        typeof item.date === "string"
    );
  } catch {
    return [];
  }
}

function saveHistory() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testHistory));
  } catch {
    // Ignore storage quota or privacy-mode errors so the app keeps working
  }
}

function clearHistory() {
  testHistory = [];
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  renderHistory();
}

function renderHistory() {
  if (testHistory.length === 0) {
    bestWpmEl.textContent = "0";
    avgWpmEl.textContent = "0";
    avgAccuracyEl.textContent = "0%";
    historyListEl.innerHTML = '<li class="history-empty">No tests completed yet.</li>';
    return;
  }

  const bestWpm = Math.max(...testHistory.map((item) => item.wpm));
  const avgWpm = Math.round(
    testHistory.reduce((sum, item) => sum + item.wpm, 0) / testHistory.length
  );
  const avgAccuracy = Math.round(
    testHistory.reduce((sum, item) => sum + item.accuracy, 0) / testHistory.length
  );

  bestWpmEl.textContent = bestWpm;
  avgWpmEl.textContent = avgWpm;
  avgAccuracyEl.textContent = `${avgAccuracy}%`;

  historyListEl.innerHTML = "";
  for (const item of testHistory) {
    const li = document.createElement("li");
    li.classList.add("history-item");
    li.innerHTML = `
      <span>
        <span class="history-wpm">${item.wpm} WPM</span> · ${item.accuracy}% acc · ${item.mode}s
      </span>
      <span class="history-meta">${item.date}</span>
    `;
    historyListEl.appendChild(li);
  }
}

function calculateResults() {
  let correctChars = 0;
  let incorrectChars = 0;

  for (let i = 0; i <= currentWordIndex && i < words.length; i++) {
    const target = words[i];
    const typed = wordInputs[i] || "";

    for (let j = 0; j < typed.length; j++) {
      if (j < target.length && typed[j] === target[j]) {
        correctChars += 1;
      } else {
        incorrectChars += 1;
      }
    }

    // Count the space after each correctly completed word
    if (i < currentWordIndex && typed === target) {
      correctChars += 1;
    }
  }

  let totalElapsedMs = accumulatedElapsedMs;
  if (startTime !== null) {
    totalElapsedMs += Date.now() - startTime;
  }

  const elapsedMinutes =
    timeLeft <= 0
      ? selectedDuration / 60
      : Math.max(totalElapsedMs / 60000, 1 / 60);

  const wpm = Math.round(correctChars / 5 / elapsedMinutes);
  const accuracy =
    totalKeystrokes > 0
      ? Math.round((correctKeystrokes / totalKeystrokes) * 100)
      : 0;

  wpmEl.textContent = wpm;
  accuracyEl.textContent = `${accuracy}%`;
  correctCharsEl.textContent = correctChars;
  incorrectCharsEl.textContent = incorrectChars;

  const topMistyped = getTopMistypedKeys(5);
  mistypedKeysEl.textContent = formatMistypedKeys(topMistyped);

  const entry = {
    wpm,
    accuracy,
    correctChars,
    incorrectChars,
    mode: selectedDuration,
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  testHistory.unshift(entry); // newest test at the top
  saveHistory();
  renderHistory();
}

function finishTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  if (startTime !== null) {
    accumulatedElapsedMs += Date.now() - startTime;
    startTime = null;
  }

  isTestRunning = false;
  isPaused = false;
  isTestFinished = true;
  typingInput.disabled = true;
  typingArea.classList.remove("paused");

  renderWord(currentWordIndex);
  calculateResults();
  showView("results");
}

function handleKeyDown(event) {
  if (isTestFinished) return;

  const target = words[currentWordIndex];
  const typed = typingInput.value;

  // Space moves to the next word (ignored if current word is empty)
  if (event.key === " ") {
    event.preventDefault();
    if (typed.length === 0) return;

    totalKeystrokes += 1;
    if (typed === target) {
      correctKeystrokes += 1;
      wordEls[currentWordIndex].classList.remove("wrong");
    } else {
      wordEls[currentWordIndex].classList.add("wrong");
      if (typed.length < target.length) {
        recordMistypedKey(target[typed.length]); // skipped letter early
      }
    }

    const finishedIndex = currentWordIndex;
    currentWordIndex += 1;
    previousTypedLength = 0;
    typingInput.value = "";
    renderWord(finishedIndex);

    if (currentWordIndex >= words.length) {
      finishTest();
      return;
    }

    renderWord(currentWordIndex);
    scrollToCurrentWord();
    return;
  }

  // Backspace returns to the previous word only if it has a red underline (.wrong)
  if (event.key === "Backspace" && typed.length === 0 && currentWordIndex > 0) {
    const prevIndex = currentWordIndex - 1;
    if (wordEls[prevIndex].classList.contains("wrong")) {
      event.preventDefault();
      const leftIndex = currentWordIndex;
      currentWordIndex = prevIndex;
      wordEls[currentWordIndex].classList.remove("wrong");
      typingInput.value = wordInputs[currentWordIndex];
      previousTypedLength = typingInput.value.length;
      renderWord(leftIndex);
      renderWord(currentWordIndex);
      scrollToCurrentWord();
    }
    return;
  }

  // Prevent extra letters from overflowing past the right edge of the line
  const isPrintableChar =
    event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

  if (isPrintableChar && typed.length >= target.length) {
    const wordRight = wordEls[currentWordIndex].getBoundingClientRect().right;
    const passageRight = passageEl.getBoundingClientRect().right;
    if (wordRight >= passageRight - 16) {
      event.preventDefault();
    }
  }
}

function handleInput() {
  if (isTestFinished) return;

  const typed = typingInput.value;

  if (!isTestRunning && typed.length > 0) {
    startTimer();
  }

  const target = words[currentWordIndex];
  if (typed.length > previousTypedLength) {
    for (let i = previousTypedLength; i < typed.length; i++) {
      totalKeystrokes += 1;
      if (i < target.length && typed[i] === target[i]) {
        correctKeystrokes += 1;
      } else if (i < target.length) {
        recordMistypedKey(target[i]);
      } else {
        recordMistypedKey(" "); // expected Space, typed extra letter
      }
    }
  }

  previousTypedLength = typed.length;
  wordInputs[currentWordIndex] = typed;
  renderWord(currentWordIndex);
  scrollToCurrentWord();
}

function resetTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  isTestRunning = false;
  isPaused = false;
  isTestFinished = false;
  startTime = null;
  accumulatedElapsedMs = 0;
  previousTypedLength = 0;
  totalKeystrokes = 0;
  correctKeystrokes = 0;
  mistypedKeys = {};
  mistypedKeysEl.textContent = "—";

  timeLeft = selectedDuration;
  timerEl.textContent = `${timeLeft}s`;

  wpmEl.textContent = "0";
  accuracyEl.textContent = "0%";
  correctCharsEl.textContent = "0";
  incorrectCharsEl.textContent = "0";

  typingArea.classList.remove("paused");
  typingInput.disabled = false;
  typingInput.value = "";
  currentPassage = getRandomPassage();
  renderPassage(currentPassage);
  passageEl.scrollTop = 0;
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

typingInput.addEventListener("keydown", handleKeyDown);
typingInput.addEventListener("input", handleInput);

// Pause when clicking away from the typing input; resume on refocus
typingInput.addEventListener("blur", () => {
  if (isTestRunning && !isTestFinished) {
    pauseTimer();
    return;
  }

  // Before typing starts, keep the hidden input ready on the Test view
  if (!isTestFinished && !testView.classList.contains("hidden")) {
    setTimeout(() => {
      if (!isTestRunning && !isTestFinished && !testView.classList.contains("hidden")) {
        typingInput.focus();
      }
    }, 0);
  }
});
typingInput.addEventListener("focus", () => {
  if (isTestRunning && isPaused && !isTestFinished) {
    startTimer();
  }
});

// Clicking anywhere inside the typing area focuses the hidden input
typingArea.addEventListener("click", () => {
  if (!isTestFinished) {
    typingInput.focus();
  }
});

// Mode selection (15s, 30s, 60s)
modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectMode(btn));
});

// Restart and view switching
restartBtn.addEventListener("click", resetTest);
navTestBtn.addEventListener("click", () => showView("test"));
navResultsBtn.addEventListener("click", () => showView("results"));
newTestBtn.addEventListener("click", () => {
  showView("test");
  resetTest();
});
clearHistoryBtn.addEventListener("click", clearHistory);

// Initialize on page load
currentPassage = getRandomPassage();
renderPassage(currentPassage);
testHistory = loadHistory();
renderHistory();
typingInput.focus();