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
const finishBtn = document.getElementById("finish-btn");
const nextTipBtn = document.getElementById("next-tip-btn");
const tipText = document.getElementById("tip-text");

const customBox = document.getElementById("custom-box");
const customInput = document.getElementById("custom-input");
const applyCustomBtn = document.getElementById("apply-custom-btn");

const modeTabs = document.querySelectorAll(".mode-tab");
const timeOptions = document.getElementById("time-options");
const timeTabs = document.querySelectorAll(".time-tab");
const timerEl = document.getElementById("timer");
const timerLabel = document.getElementById("timer-label");
const liveWpmEl = document.getElementById("live-wpm");
const liveAccEl = document.getElementById("live-acc");
const liveStreakEl = document.getElementById("live-streak");

const raceHud = document.getElementById("race-hud");
const turnNameEl = document.getElementById("turn-name");
const p1StatusEl = document.getElementById("p1-status");
const p2StatusEl = document.getElementById("p2-status");

const finalWpmEl = document.getElementById("wpm");
const finalAccEl = document.getElementById("accuracy");
const bestEl = document.getElementById("best-wpm");
const weakKeysBox = document.getElementById("missed-keys");
const chartCanvas = document.getElementById("history-chart");

const historyBody = document.getElementById("history-body");
const clearHistoryBtn = document.getElementById("clear-history-btn");

let mode = "timed"; // timed, practice, race
let selectedTime = 15;
let selectedLang = "english";
let customPassage = "";
let tipIdx = 0;

let chars = [];
let idx = 0;
let ok = 0;
let err = 0;
let streak = 0;
let maxStreak = 0;
let errMap = {};
let lastWeakKeys = [];

let timerId = null;
let ghostTimerId = null;
let ghostIdx = 0;
let startTime = 0;
let started = false;
let finished = false;
let tabPressed = false;

let lastSec = 0;
let secLabels = [];
let wpmHistory = [];
let speedChart = null;

// 2P Duel state
let raceTurn = 1;
let raceText = "";
let p1Wpm = 0;
let p2Wpm = 0;
let p1Acc = 0;
let p2Acc = 0;

let personalBest = Number(localStorage.getItem("keyforge_best")) || 0;
bestEl.textContent = personalBest + " WPM";

let sessionHistory = JSON.parse(localStorage.getItem("keyforge_history")) || [];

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

function updateStreakUI() {
  if (!liveStreakEl) return;
  liveStreakEl.textContent = streak;
  if (streak >= 20) {
    liveStreakEl.classList.add("streak-hot");
  } else {
    liveStreakEl.classList.remove("streak-hot");
  }
}

function renderHistory() {
  if (!historyBody) return;
  if (sessionHistory.length === 0) {
    historyBody.innerHTML = '<tr><td colspan="4" class="empty-history">No tests yet</td></tr>';
    return;
  }

  historyBody.innerHTML = "";
  for (let i = 0; i < sessionHistory.length; i++) {
    let row = document.createElement("tr");
    let item = sessionHistory[i];
    row.innerHTML =
      "<td>" + item.mode + "</td>" +
      "<td>" + item.wpm + "</td>" +
      "<td>" + item.acc + "%</td>" +
      "<td>" + item.maxStreak + "</td>";
    historyBody.appendChild(row);
  }
}

function saveToHistory(wpm, acc) {
  let modeName = "Timed";
  if (mode === "practice") modeName = "Drill";
  if (mode === "race") modeName = "Duel";

  let entry = {
    mode: modeName,
    wpm: wpm,
    acc: acc,
    maxStreak: maxStreak
  };

  sessionHistory.unshift(entry);
  if (sessionHistory.length > 5) {
    sessionHistory.pop();
  }

  localStorage.setItem("keyforge_history", JSON.stringify(sessionHistory));
  renderHistory();
}

function stopGhost() {
  if (ghostTimerId !== null) {
    clearInterval(ghostTimerId);
    ghostTimerId = null;
  }
  for (let i = 0; i < chars.length; i++) {
    chars[i].classList.remove("ghost");
  }
  ghostIdx = 0;
}

function startGhost() {
  stopGhost();
  if (mode !== "timed" || personalBest <= 0) return;

  // WPM = (chars / 5) / min => chars/sec = (personalBest * 5) / 60
  let msPerChar = 12000 / personalBest;

  ghostTimerId = setInterval(function () {
    if (finished || ghostIdx >= chars.length) {
      stopGhost();
      return;
    }

    if (ghostIdx > 0) {
      chars[ghostIdx - 1].classList.remove("ghost");
    }
    chars[ghostIdx].classList.add("ghost");
    ghostIdx++;
  }, msPerChar);
}

function makePassage(count) {
  if (selectedLang === "custom" && customPassage.length > 0) {
    return customPassage;
  }

  let pool = wordPools[selectedLang] || wordPools.english;
  let words = [];

  if (mode === "practice" && lastWeakKeys.length > 0) {
    let drillPool = [];
    for (let i = 0; i < pool.length; i++) {
      let word = pool[i];
      for (let j = 0; j < lastWeakKeys.length; j++) {
        if (word.indexOf(lastWeakKeys[j]) !== -1) {
          drillPool.push(word);
          break;
        }
      }
    }
    if (drillPool.length > 0) {
      pool = drillPool;
    }
  }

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

  lastWeakKeys = [];
  weakKeysBox.innerHTML = "";
  let limit = Math.min(keys.length, 5);

  for (let i = 0; i < limit; i++) {
    if (keys[i] !== " ") {
      lastWeakKeys.push(keys[i]);
    }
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
  stopGhost();

  let wpm = getWpm();
  let acc = getAcc();

  started = false;
  finished = true;

  liveWpmEl.textContent = wpm;
  liveAccEl.textContent = acc + "%";
  finalWpmEl.textContent = wpm + " WPM";
  finalAccEl.textContent = acc + "%";

  if (mode === "race") {
    if (raceTurn === 1) {
      p1Wpm = wpm;
      p1Acc = acc;
      p1StatusEl.textContent = "P1: " + p1Wpm + " WPM (" + p1Acc + "%)";
      raceTurn = 2;
      turnNameEl.textContent = "Active: Player 2";
      p2StatusEl.textContent = "P2: typing...";
      finished = false;
      streak = 0;
      maxStreak = 0;
      updateStreakUI();
      renderPassage(raceText);
      return;
    } else {
      p2Wpm = wpm;
      p2Acc = acc;
      p2StatusEl.textContent = "P2: " + p2Wpm + " WPM (" + p2Acc + "%)";

      let p1Score = p1Wpm * (p1Acc / 100);
      let p2Score = p2Wpm * (p2Acc / 100);

      if (p1Score > p2Score) {
        turnNameEl.textContent = "Winner: Player 1!";
      } else if (p2Score > p1Score) {
        turnNameEl.textContent = "Winner: Player 2!";
      } else {
        turnNameEl.textContent = "Match Draw!";
      }
    }
  }

  if (wpm > personalBest) {
    personalBest = wpm;
    localStorage.setItem("keyforge_best", personalBest);
    bestEl.textContent = personalBest + " WPM";
  }

  saveToHistory(wpm, acc);
  renderWeakKeys();
  drawChart();
}

function startTimer() {
  started = true;
  startTime = Date.now();
  lastSec = 0;
  secLabels = [];
  wpmHistory = [];

  startGhost();

  timerId = setInterval(function () {
    let passed = Math.floor((Date.now() - startTime) / 1000);

    if (passed > lastSec) {
      lastSec = passed;
      secLabels.push(passed + "s");
      wpmHistory.push(getWpm());
    }

    if (mode === "timed") {
      let left = selectedTime - passed;
      if (left <= 0) {
        timerEl.textContent = 0;
        finishTest();
      } else {
        timerEl.textContent = left;
        updateStats();
      }
    } else {
      timerEl.textContent = passed;
      updateStats();
    }
  }, 200);
}

function renderPassage(fixedText) {
  let text = fixedText ? fixedText : makePassage(mode === "race" ? 15 : 25);
  if (mode === "race" && !fixedText) {
    raceText = text;
  }

  textDisplay.innerHTML = "";
  chars = [];
  idx = 0;
  ok = 0;
  err = 0;

  if (mode !== "race" || raceTurn === 1) {
    errMap = {};
  }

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
  stopGhost();

  started = false;
  finished = false;
  startTime = 0;
  lastSec = 0;
  secLabels = [];
  wpmHistory = [];
  streak = 0;
  maxStreak = 0;
  updateStreakUI();

  liveWpmEl.textContent = "0";
  liveAccEl.textContent = "100%";
  focusNote.classList.remove("hidden");

  if (mode === "timed") {
    timerEl.textContent = selectedTime;
    timerLabel.textContent = "sec";
    timeOptions.classList.remove("hidden");
    finishBtn.classList.add("hidden");
    raceHud.classList.add("hidden");
  } else if (mode === "practice") {
    timerEl.textContent = "0";
    timerLabel.textContent = "elapsed";
    timeOptions.classList.add("hidden");
    finishBtn.classList.remove("hidden");
    raceHud.classList.add("hidden");
  } else {
    timerEl.textContent = "0";
    timerLabel.textContent = "elapsed";
    timeOptions.classList.add("hidden");
    finishBtn.classList.add("hidden");
    raceHud.classList.remove("hidden");
    raceTurn = 1;
    p1Wpm = 0;
    p2Wpm = 0;
    p1Acc = 0;
    p2Acc = 0;
    turnNameEl.textContent = "Active: Player 1";
    p1StatusEl.textContent = "P1: typing...";
    p2StatusEl.textContent = "P2: waiting";
  }

  renderPassage();
}

function handleKey(e) {
  if (e.key === "Tab") {
    e.preventDefault();
    tabPressed = true;
    return;
  }
  if (e.key === "Enter" && tabPressed) {
    e.preventDefault();
    tabPressed = false;
    resetTest();
    return;
  }
  tabPressed = false;

  if (finished) return;

  if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "CapsLock") {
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
        if (streak > 0) {
          streak--;
        }
      }
      if (chars[idx].classList.contains("wrong")) {
        err--;
      }
      chars[idx].classList.remove("correct", "wrong");
      chars[idx].classList.add("current");
      updateBar();
      updateStats();
      updateStreakUI();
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
    streak++;
    if (streak > maxStreak) {
      maxStreak = streak;
    }
  } else {
    chars[idx].classList.add("wrong");
    err++;
    streak = 0;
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
  updateStreakUI();
}

themeBtn.addEventListener("click", toggleTheme);
nextTipBtn.addEventListener("click", showNextTip);
restartBtn.addEventListener("click", function () {
  resetTest();
  typingArea.focus();
});

finishBtn.addEventListener("click", function () {
  if (!finished && started) {
    finishTest();
  }
});

clearHistoryBtn.addEventListener("click", function () {
  sessionHistory = [];
  localStorage.removeItem("keyforge_history");
  renderHistory();
});

typingArea.addEventListener("keydown", handleKey);

langSelect.addEventListener("change", function () {
  selectedLang = langSelect.value;
  if (selectedLang === "custom") {
    customBox.classList.remove("hidden");
    customInput.focus();
  } else {
    customBox.classList.add("hidden");
    resetTest();
    typingArea.focus();
  }
});

applyCustomBtn.addEventListener("click", function () {
  let clean = customInput.value.trim().replace(/\s+/g, " ");
  if (clean.length === 0) {
    return;
  }
  customPassage = clean;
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

for (let i = 0; i < modeTabs.length; i++) {
  modeTabs[i].addEventListener("click", function () {
    for (let j = 0; j < modeTabs.length; j++) {
      modeTabs[j].classList.remove("active");
    }
    this.classList.add("active");
    mode = this.dataset.mode;
    resetTest();
    typingArea.focus();
  });
}

renderHistory();
resetTest();