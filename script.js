const SAMPLE_PASSAGE =
  "The quick brown fox jumps over the lazy dog while practicing clean and steady typing rhythm.";

const passageEl = document.getElementById("passage");
const typingInput = document.getElementById("typing-input");
const restartBtn = document.getElementById("restart-btn");

let charSpans = [];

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

function updateTypingFeedback() {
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
}

function resetPassage() {
  typingInput.value = "";
  renderPassage(SAMPLE_PASSAGE);
  typingInput.focus();
}

// Block pasting into the typing input
typingInput.addEventListener("paste", (event) => {
  event.preventDefault();
});

// Sync visual feedback whenever the input changes
typingInput.addEventListener("input", updateTypingFeedback);

// Reset passage on Restart button click
restartBtn.addEventListener("click", resetPassage);

// Initialize on page load
renderPassage(SAMPLE_PASSAGE);