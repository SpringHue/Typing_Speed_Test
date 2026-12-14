
// ========================================
// TYPING SPEED TEST - TYPING ENGINE
// ========================================

// DOM elements
const modeButtons = document.querySelectorAll(".mode-btn");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const restartButton = document.getElementById("restart-btn");
const passageElement = document.getElementById("passage");
const typingInput = document.getElementById("typing-input");
const statusElement = document.getElementById("typing-status");

// Test passage
const passageText =
    "The quick brown fox jumps over the lazy dog. Practice makes progress. Every word you type brings you closer to becoming a faster and more accurate typist.";

// Test variables
let selectedTime = 15;
let timeLeft = selectedTime;
let timerInterval = null;
let testStarted = false;
let testFinished = false;

// ========================================
// DISPLAY PASSAGE
// ========================================

function renderPassage() {
    passageElement.innerHTML = "";

    passageText.split("").forEach((character, index) => {
        const span = document.createElement("span");

        span.classList.add("char");
        span.textContent = character;
        span.dataset.index = index;

        passageElement.appendChild(span);
    });

    updateCursor();
}

// ========================================
// UPDATE CHARACTER FEEDBACK
// ========================================

function updateCharacterFeedback() {
    const typedText = typingInput.value;
    const characters = passageElement.querySelectorAll(".char");

    characters.forEach((character, index) => {
        character.classList.remove(
            "correct",
            "incorrect",
            "current"
        );

        if (index < typedText.length) {
            if (typedText[index] === passageText[index]) {
                character.classList.add("correct");
            } else {
                character.classList.add("incorrect");
            }
        }
    });

    updateCursor();
    updateAccuracy();
}

// ========================================
// MOVING CURSOR
// ========================================

function updateCursor() {
    const characters = passageElement.querySelectorAll(".char");
    const typedLength = typingInput.value.length;

    characters.forEach((character) => {
        character.classList.remove("current");
    });

    if (typedLength < characters.length) {
        characters[typedLength].classList.add("current");
    }
}

// ========================================
// ACCURACY CALCULATION
// ========================================

function updateAccuracy() {
    const typedText = typingInput.value;

    if (typedText.length === 0) {
        accuracyDisplay.textContent = "100%";
        return;
    }

    let correctCharacters = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === passageText[i]) {
            correctCharacters++;
        }
    }

    const accuracy =
        (correctCharacters / typedText.length) * 100;

    accuracyDisplay.textContent =
        accuracy.toFixed(1) + "%";
}

// ========================================
// START TIMER
// ========================================

function startTimer() {
    if (testStarted || testFinished) return;

    testStarted = true;

    statusElement.textContent = "Test in progress...";

    timerInterval = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

// ========================================
// FINISH TEST
// ========================================

function finishTest() {
    clearInterval(timerInterval);

    timerInterval = null;
    testFinished = true;

    typingInput.disabled = true;

    statusElement.textContent =
        "Test completed! Great effort.";
}

// ========================================
// HANDLE USER INPUT
// ========================================

typingInput.addEventListener("input", () => {
    if (testFinished) return;

    if (typingInput.value.length > 0) {
        startTimer();
    }

    updateCharacterFeedback();

    if (typingInput.value.length === passageText.length) {
        finishTest();
    }
});

// Prevent pasting text into the test
typingInput.addEventListener("paste", (event) => {
    event.preventDefault();
});

// ========================================
// RESET TEST
// ========================================

function resetTest() {
    clearInterval(timerInterval);

    timerInterval = null;

    timeLeft = selectedTime;
    testStarted = false;
    testFinished = false;

    typingInput.value = "";
    typingInput.disabled = false;

    timerDisplay.textContent = selectedTime;
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";

    statusElement.textContent =
        "Start typing to begin the test.";

    renderPassage();
}

// ========================================
// TEST MODE SELECTION
// ========================================

modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        modeButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedTime = Number(button.dataset.time);

        resetTest();
    });
});

// ========================================
// RESTART BUTTON
// ========================================

restartButton.addEventListener("click", resetTest);

// ========================================
// INITIALIZE APPLICATION
// ========================================

resetTest();
