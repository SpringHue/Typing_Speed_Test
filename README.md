# TYPING SPEED TEST ⌨️

A Tinkering Labs Winter Project — a **Monkeytype-style typing speed tester** built with vanilla **HTML, CSS, and JavaScript**.

## Live Demo
[Launch Typing Speed Test](https://manthank06.github.io/Typing_Speed_Test/)

## Features
- **Monkeytype-Style Word Engine:** 3-line auto-scrolling passage generated from a ~750-word generic English bank so tests stay varied and never end before the timer.
- **Live Visual Feedback:**
  - White text for correctly typed characters
  - Grey active character with a cyan underline
  - Trailing cyan space cursor when `Space` is expected
  - Red text for wrong characters and translucent red for extra characters
  - Aligned red underline for wrong or skipped words
  - `Backspace` returns to the previous word only when it has a red underline
- **Timer Modes & Controls:** `15s`, `30s`, and `60s` countdown modes that start on your first keystroke, auto-pause when you click away, keep focus locked before typing starts, and support `Tab` / `Esc` quick restart.
- **Separated Views:** Single-page switching between **Test** and **Results** views with inverted cyan active tabs and equal-width navigation buttons.
- **Performance Statistics:**
  - Net **WPM** (`(correctChars / 5) / elapsedMinutes`, excluding paused time)
  - Keystroke-based **Accuracy** (`(correctKeystrokes / totalKeystrokes) * 100`)
  - Correct and incorrect character counts
  - **Most mistyped keys** shown as keycap chips with miss-count badges
- **Local History Persistence:** Saves past results, **Best WPM**, **Avg WPM**, **Avg Accuracy**, and the active view in `localStorage`, with safe recovery from empty/corrupted data and a **Clear History** button.
- **Responsive Design:** Adapts cleanly across desktop and mobile screens using Flexbox and CSS variables.

## Project Structure
```text
Typing_Speed_Test/
├── index.html   # Semantic structure for Test and Results views
├── style.css    # Dark slate & cyan theme, Flexbox layout, responsive rules
├── script.js    # Word engine, timer, stats, shortcuts, and localStorage
└── README.md    # Project overview and documentation
```

## Run Locally
No backend, build step, or dependencies required.

1. Clone the repository:
   ```bash
   git clone [https://github.com/manthank06/Typing_Speed_Test.git](https://github.com/manthank06/Typing_Speed_Test.git)
   ```
2. Open `index.html` in any modern web browser.

## Roadmap Status
- [x] **Week 1 — Static Layout & Styling**
- [x] **Week 2 — Live Typing Feedback & Timer Modes**
- [x] **Week 3 — WPM, Accuracy, Random Word Bank & History Storage**
- [x] **Week 4 — UI Polish, Testing & Deployment**

## Workflow Guidelines
1. Work in feature branches only — never edit `main` directly.
2. Use clear, conventional commit messages in stages.
3. Open a pull request to merge completed features into `main`.
