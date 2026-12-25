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
const liveWpmEl = document.getElementById("live-wpm");
const liveAccEl = document.getElementById("live-acc");
const finalWpmEl = document.getElementById("wpm");
const finalAccEl = document.getElementById("accuracy");
const bestEl = document.getElementById("best-wpm");
const weakKeysBox = document.getElementById("missed-keys");
const chartCanvas = document.getElementById("history-chart");

let selectedTime = 15;
let selectedLang = "english";
let tipIdx = 0;

let chars = [];
let idx = 0;
let ok = 0;
let err = 0;
let errMap = {};

let timerId = null;
let startTime = 0;
let started = false;
let finished = false;

let lastSec = 0;
let secLabels = [];
let wpmHistory = [];
let speedChart = null;

let personalBest = Number(localStorage.getItem("keyforge_best")) || 0;
bestEl.textContent = personalBest + " WPM";

function toggleTheme() {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "Dark Mode";
  } else {
    themeBtn.textContent = "Light Mode";
  }
}

function showNextTip() {
  tipIdx = (tipIdx + 1) % tips.length;
  tipText.textContent = tips[tipIdx];
}

function makePassage(count) {
  let pool = wordPools[selectedLang];
  let words = [];

  for (let i = 0; i < count; i++) {
    let r = Math.floor(Math.random() * pool.length);
    words.push(pool[r]);
  }

  return words.join(" ");
}

function updateBar() {
  if (chars.length === 0) return;
  let pct = (idx / chars.length) * 100;
  progressFill.style.width = pct + "%";
}

function getWpm() {
  if (!started) return 0;
  let mins = (Date.now() - startTime) / 60000;
  if (mins <= 0) return 0;
  return Math.round((ok / 5) / mins);
}

function getAcc() {
  let total = ok + err;
  if (total === 0) return 100;
  return Math.round((ok / total) * 100);
}

function updateStats() {
  liveWpmEl.textContent = getWpm();
  liveAccEl.textContent = getAcc() + "%";
}

function renderWeakKeys() {
  let keys = Object.keys(errMap);
  if (keys.length === 0) {
    weakKeysBox.innerHTML = '<span style="color: var(--muted); font-size: 13px;">No errors</span>';
    return;
  }

  keys.sort(function (a, b) {
    return errMap[b] - errMap[a];
  });

  weakKeysBox.innerHTML = "";
  let limit = Math.min(keys.length, 5);

  for (let i = 0; i < limit; i++) {
    let span = document.createElement("span");
    span.classList.add("keycap");
    span.textContent = keys[i] === " " ? "Space" : keys[i];
    weakKeysBox.appendChild(span);
  }
}

function drawChart() {
  if (!chartCanvas || typeof Chart === "undefined") return;

  if (speedChart !== null) {
    speedChart.destroy();
  }

  speedChart = new Chart(chartCanvas, {
    type: "line",
    data: {
      labels: secLabels,
      datasets: [{
        label: "WPM",
        data: wpmHistory,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56, 189, 248, 0.15)",
        borderWidth: 2,
        tension: 0.3,
        fill: true,
        pointRadius: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { color: "#888" },
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          ticks: { color: "#888" },
          grid: { color: "rgba(255,255,255,0.06)" }
        }
      }
    }
  });
}

function finishTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  let wpm = getWpm();
  let acc = getAcc();

  started = false;
  finished = true;

  liveWpmEl.textContent = wpm;
  liveAccEl.textContent = acc + "%";
  finalWpmEl.textContent = wpm + " WPM";
  finalAccEl.textContent = acc + "%";

  if (wpm > personalBest) {
    personalBest = wpm;
    localStorage.setItem("keyforge_best", personalBest);
    bestEl.textContent = personalBest + " WPM";
  }

  renderWeakKeys();
  drawChart();
}

function startTimer() {
  started = true;
  startTime = Date.now();
  lastSec = 0;
  secLabels = [];
  wpmHistory = [];

  timerId = setInterval(function () {
    let passed = Math.floor((Date.now() - startTime) / 1000);
    let left = selectedTime - passed;

    if (passed > lastSec) {
      lastSec = passed;
      secLabels.push(passed + "s");
      wpmHistory.push(getWpm());
    }

    if (left <= 0) {
      timerEl.textContent = 0;
      finishTest();
    } else {
      timerEl.textContent = left;
      updateStats();
    }
  }, 200);
}

function renderPassage() {
  let text = makePassage(25);
  textDisplay.innerHTML = "";
  chars = [];
  idx = 0;
  ok = 0;
  err = 0;
  errMap = {};

  for (let i = 0; i < text.length; i++) {
    let span = document.createElement("span");
    span.classList.add("char");
    span.textContent = text[i];

    if (i === 0) {
      span.classList.add("current");
    }

    textDisplay.appendChild(span);
    chars.push(span);
  }

  updateBar();
}

function resetTest() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  started = false;
  finished = false;
  startTime = 0;
  lastSec = 0;
  secLabels = [];
  wpmHistory = [];

  timerEl.textContent = selectedTime;
  liveWpmEl.textContent = "0";
  liveAccEl.textContent = "100%";
  focusNote.classList.remove("hidden");

  renderPassage();
}

function handleKey(e) {
  if (finished) return;

  if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "CapsLock" || e.key === "Tab") {
    return;
  }

  if (e.key === " ") {
    e.preventDefault();
  }

  focusNote.classList.add("hidden");

  if (!started && e.key !== "Backspace") {
    startTimer();
  }

  if (e.key === "Backspace") {
    if (idx > 0) {
      if (idx < chars.length) {
        chars[idx].classList.remove("current");
      }
      idx--;
      if (chars[idx].classList.contains("correct")) {
        ok--;
      }
      if (chars[idx].classList.contains("wrong")) {
        err--;
      }
      chars[idx].classList.remove("correct", "wrong");
      chars[idx].classList.add("current");
      updateBar();
      updateStats();
    }
    return;
  }

  if (idx >= chars.length) {
    return;
  }

  let expected = chars[idx].textContent;
  chars[idx].classList.remove("current");

  if (e.key === expected) {
    chars[idx].classList.add("correct");
    ok++;
  } else {
    chars[idx].classList.add("wrong");
    err++;
    if (errMap[expected]) {
      errMap[expected]++;
    } else {
      errMap[expected] = 1;
    }
  }

  idx++;

  if (idx < chars.length) {
    chars[idx].classList.add("current");
  } else {
    finishTest();
  }

  updateBar();
  updateStats();
}

themeBtn.addEventListener("click", toggleTheme);
nextTipBtn.addEventListener("click", showNextTip);
restartBtn.addEventListener("click", function () {
  resetTest();
  typingArea.focus();
});

typingArea.addEventListener("keydown", handleKey);

langSelect.addEventListener("change", function () {
  selectedLang = langSelect.value;
  resetTest();
  typingArea.focus();
});

for (let i = 0; i < timeTabs.length; i++) {
  timeTabs[i].addEventListener("click", function () {
    for (let j = 0; j < timeTabs.length; j++) {
      timeTabs[j].classList.remove("active");
    }
    this.classList.add("active");
    selectedTime = Number(this.dataset.time);
    resetTest();
    typingArea.focus();
  });
}

renderPassage();