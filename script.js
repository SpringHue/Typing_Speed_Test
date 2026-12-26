const WORD_BANK = [
  "able", "about", "above", "accept", "across", "action", "active", "actual", "added", "adjust",
  "admit", "adult", "advice", "afford", "afraid", "after", "again", "against", "agency", "agree",
  "ahead", "allow", "almost", "alone", "along", "already", "also", "always", "among", "amount",
  "ancient", "anger", "angle", "animal", "annual", "answer", "anyone", "apart", "appear", "apple",
  "apply", "area", "argue", "arise", "around", "arrive", "artist", "aside", "aspect", "assist",
  "assume", "attack", "attend", "author", "autumn", "avoid", "awake", "award", "aware", "away",
  "back", "badge", "bake", "balance", "ball", "band", "bank", "base", "basic", "basket",
  "bath", "beach", "bean", "bear", "beat", "beauty", "became", "become", "before", "began",
  "begin", "behave", "behind", "belief", "bell", "belong", "below", "belt", "bench", "bend",
  "beside", "best", "better", "beyond", "bike", "bill", "bird", "birth", "bitter", "black",
  "blame", "blank", "blend", "bless", "blind", "block", "blow", "blue", "board", "boat",
  "body", "bold", "bone", "book", "border", "borrow", "boss", "both", "bottle", "bottom",
  "bound", "bowl", "brain", "branch", "brand", "brave", "bread", "break", "breath", "brick",
  "bridge", "brief", "bright", "bring", "broad", "broken", "brook", "brown", "brush", "bubble",
  "bucket", "budget", "build", "bunch", "burn", "burst", "busy", "butter", "button", "buyer",
  "cabin", "cable", "cake", "call", "calm", "camera", "camp", "canal", "candle", "candy",
  "card", "care", "carpet", "carry", "cart", "case", "cash", "cast", "castle", "catch",
  "cause", "cell", "center", "chain", "chair", "chalk", "chance", "change", "charge", "charm",
  "chart", "chase", "cheap", "check", "cheek", "cheese", "chest", "chief", "child", "choice",
  "choose", "circle", "city", "claim", "class", "clean", "clear", "clerk", "clever", "click",
  "client", "cliff", "climb", "clock", "close", "cloth", "cloud", "club", "clue", "coach",
  "coal", "coast", "coat", "coffee", "coin", "cold", "collar", "color", "column", "come",
  "common", "cook", "cool", "copper", "copy", "cord", "core", "corn", "corner", "cost",
  "cotton", "couch", "could", "count", "couple", "course", "court", "cover", "crack", "craft",
  "crane", "crash", "cream", "create", "credit", "creek", "crew", "crop", "cross", "crowd",
  "crown", "curve", "custom", "cycle", "daily", "damage", "dance", "danger", "dark", "data",
  "date", "dawn", "deal", "dear", "debate", "decade", "decide", "deep", "deer", "defend",
  "define", "degree", "delay", "demand", "depend", "depth", "desert", "design", "desk", "detail",
  "device", "dial", "dinner", "direct", "dirt", "dish", "divide", "doctor", "dollar", "domain",
  "done", "door", "double", "doubt", "down", "dozen", "draft", "drag", "drain", "drama",
  "draw", "dream", "dress", "drift", "drill", "drink", "drive", "drop", "drum", "dust",
  "duty", "each", "eager", "early", "earn", "earth", "ease", "east", "easy", "edge",
  "edit", "effect", "effort", "eight", "either", "elder", "elect", "empty", "enable", "end",
  "energy", "engine", "enjoy", "enough", "ensure", "enter", "entire", "entry", "equal", "error",
  "escape", "estate", "even", "event", "ever", "every", "exact", "exam", "exist", "expand",
  "expect", "expert", "export", "extend", "extra", "fabric", "face", "fact", "factor", "fade",
  "fail", "fair", "fall", "false", "fame", "family", "famous", "farm", "fast", "fault",
  "favor", "fear", "feast", "feed", "feel", "fence", "ferry", "fever", "fiber", "field",
  "fifth", "fifty", "fight", "figure", "file", "fill", "film", "filter", "final", "find",
  "fine", "finger", "finish", "fire", "firm", "first", "fish", "five", "fixed", "flag",
  "flame", "flash", "flat", "flavor", "fleet", "flight", "float", "flood", "floor", "flour",
  "flow", "flower", "fluid", "focus", "fold", "follow", "fond", "food", "foot", "force",
  "forest", "forget", "fork", "form", "formal", "former", "fort", "found", "four", "frame",
  "free", "freeze", "fresh", "friend", "front", "frost", "fruit", "fuel", "full", "fund",
  "funny", "future", "gain", "game", "garage", "garden", "gate", "gather", "gave", "gear",
  "gentle", "gift", "give", "glad", "glass", "globe", "glory", "glove", "glow", "goal",
  "gold", "golden", "good", "goose", "grace", "grade", "grain", "grand", "grant", "grape",
  "graph", "grasp", "grass", "gray", "great", "green", "greet", "grid", "grief", "grill",
  "grip", "ground", "group", "grow", "growth", "guard", "guess", "guest", "guide", "habit",
  "hair", "half", "hall", "hand", "handle", "hang", "happen", "happy", "harbor", "hard",
  "harm", "harvest", "haste", "have", "head", "health", "hear", "heart", "heat", "heavy",
  "heel", "height", "held", "hello", "help", "hence", "herb", "here", "hero", "hidden",
  "high", "hill", "hint", "hire", "hold", "hole", "hollow", "home", "honest", "honey",
  "honor", "hook", "hope", "horn", "horse", "host", "hotel", "hour", "house", "huge",
  "human", "humble", "humor", "hunger", "hunt", "hurry", "hurt", "icon", "idea", "ideal",
  "idle", "image", "impact", "import", "inch", "income", "index", "indoor", "infant", "inform",
  "ink", "inner", "input", "insect", "inside", "invite", "iron", "island", "issue", "item",
  "jacket", "jar", "jaw", "jazz", "jeans", "jelly", "jewel", "join", "joint", "joke",
  "journey", "joy", "judge", "juice", "jump", "june", "junior", "just", "keep", "kernel",
  "kettle", "key", "kick", "kind", "king", "kite", "knee", "knew", "knife", "knock",
  "knot", "know", "label", "labor", "lace", "lack", "ladder", "lady", "lake", "lamb",
  "lamp", "land", "lane", "large", "last", "late", "laugh", "launch", "lawn", "layer",
  "lazy", "lead", "leaf", "lean", "learn", "least", "leave", "ledge", "left", "lemon",
  "lend", "length", "less", "lesson", "letter", "level", "lever", "life", "lift", "light",
  "like", "likely", "limb", "limit", "line", "linen", "link", "lion", "list", "listen",
  "little", "live", "load", "loan", "local", "lock", "lodge", "logic", "long", "look",
  "loop", "loose", "lord", "loss", "lost", "loud", "love", "lower", "loyal", "luck",
  "lunch", "lung", "machine", "made", "magic", "magnet", "mail", "main", "major", "make",
  "maker", "manage", "manner", "manual", "many", "maple", "marble", "march", "margin", "mark",
  "market", "mask", "mass", "master", "match", "mate", "matter", "maybe", "meal", "mean",
  "meat", "medal", "media", "meet", "melody", "melt", "member", "memory", "mend", "mental",
  "menu", "mercy", "merge", "merit", "mesh", "metal", "meter", "method", "middle", "might",
  "mild", "mile", "milk", "mill", "mind", "mine", "minor", "mint", "minute", "mirror",
  "miss", "mist", "mixed", "mode", "model", "modern", "modest", "moment", "money", "month",
  "mood", "moon", "moral", "more", "morning", "most", "mother", "motion", "motor", "mount",
  "mouse", "mouth", "move", "movie", "much", "mud", "music", "must", "nail", "name",
  "narrow", "nation", "native", "nature", "near", "neat", "neck", "need", "needle", "nest",
  "never", "newly", "next", "nice", "night", "nine", "noble", "node", "noise", "none",
  "noon", "normal", "north", "nose", "note", "notice", "novel", "number", "nurse", "oak",
  "oasis", "object", "ocean", "offer", "office", "often", "olive", "once", "onion", "only",
  "open", "opera", "option", "orange", "orbit", "order", "organ", "origin", "other", "outer",
  "output", "oven", "over", "owner", "pace", "pack", "page", "paid", "pain", "paint",
  "pair", "palace", "pale", "palm", "panel", "paper", "parcel", "parent", "park", "part",
  "party", "pass", "past", "patch", "path", "pause", "peace", "peach", "peak", "pearl",
  "pedal", "pencil", "people", "pepper", "permit", "person", "petal", "phase", "phone", "photo",
  "piano", "pick", "piece", "pilot", "pine", "pink", "pipe", "pitch", "place", "plain",
  "plan", "plane", "planet", "plant", "plate", "play", "player", "please", "plenty", "plot",
  "plug", "pocket", "poem", "poet", "point", "polar", "policy", "polish", "pond", "pool",
  "poor", "porch", "port", "post", "postal", "potato", "pound", "pour", "powder", "power",
  "praise", "prefer", "press", "pretty", "price", "pride", "prime", "print", "prior", "prize",
  "proof", "proper", "proud", "prove", "public", "pull", "pulse", "pump", "punch", "pupil",
  "pure", "purple", "purse", "push", "puzzle", "queen", "quest", "quick", "quiet", "quilt",
  "quite", "quote", "rabbit", "race", "radio", "raft", "rail", "rain", "raise", "rally",
  "ranch", "range", "rank", "rapid", "rare", "rate", "rather", "ratio", "reach", "react",
  "read", "ready", "real", "reason", "recall", "recent", "record", "reduce", "reed", "refer",
  "refine", "reform", "refuse", "region", "regret", "relate", "relax", "relay", "relief", "rely",
  "remain", "remark", "remind", "remote", "remove", "render", "rent", "repair", "repeat", "reply",
  "report", "rescue", "reset", "resist", "resort", "rest", "result", "retail", "retain", "retire",
  "return", "reveal", "review", "reward", "rhythm", "ribbon", "rice", "rich", "ride", "ridge",
  "right", "rigid", "ring", "rinse", "rise", "risk", "river", "road", "roast", "robot",
  "rock", "rocket", "role", "roll", "roof", "room", "root", "rope", "rose", "rough",
  "round", "route", "row", "royal", "rug", "rule", "ruler", "run", "runner", "rural",
  "rush", "rust", "safe", "safety", "sail", "saint", "salad", "salary", "sale", "salt",
  "same", "sample", "sand", "sandy", "sauce", "save", "scale", "scare", "scarf", "scene",
  "scent", "school", "scope", "score", "scout", "scrap", "screen", "script", "scroll", "sea",
  "seal", "search", "season", "seat", "second", "secret", "sector", "secure", "seed", "seek",
  "seem", "seen", "select", "self", "sell", "send", "senior", "sense", "series", "serve",
  "server", "settle", "seven", "shade", "shadow", "shaft", "shake", "shall", "shape", "share",
  "sharp", "shave", "sheep", "sheet", "shelf", "shell", "shield", "shift", "shine", "ship",
  "shirt", "shock", "shoe", "shoot", "shop", "shore", "short", "shot", "should", "shout",
  "show", "shower", "shut", "side", "sigh", "sight", "sign", "signal", "silent", "silk",
  "silver", "simple", "since", "sing", "single", "sink", "site", "size", "skill", "skin",
  "skip", "skirt", "sky", "sleep", "sleeve", "slice", "slide", "slight", "slip", "slope",
  "slow", "small", "smart", "smell", "smile", "smoke", "smooth", "snack", "snake", "snap",
  "snow", "soap", "social", "socket", "soft", "soil", "solar", "solid", "solve", "some",
  "song", "soon", "sort", "soul", "sound", "soup", "source", "south", "space", "spare",
  "spark", "speak", "spear", "speed", "spell", "spend", "sphere", "spice", "spider", "spike",
  "spin", "spirit", "split", "spoke", "spoon", "sport", "spot", "spray", "spread", "spring",
  "square", "stable", "stack", "staff", "stage", "stain", "stair", "stake", "stamp", "stand",
  "star", "stare", "start", "state", "static", "status", "stay", "steady", "steam", "steel",
  "steep", "steer", "stem", "step", "stick", "stiff", "still", "stock", "stone", "stool",
  "stop", "store", "storm", "story", "stove", "strain", "strand", "strap", "straw", "stream",
  "street", "stress", "strict", "stride", "strike", "string", "strip", "stroke", "strong", "struck",
  "studio", "study", "stuff", "style", "submit", "subtle", "subway", "such", "sudden", "sugar",
  "suit", "summer", "summit", "sun", "sunny", "sunset", "super", "supply", "sure", "surf",
  "surge", "survey", "swamp", "swap", "sweep", "sweet", "swift", "swim", "swing", "switch",
  "sword", "symbol", "system", "table", "tablet", "tackle", "tail", "take", "tale", "talent",
  "talk", "tall", "tank", "tape", "target", "task", "taste", "tax", "taxi", "team",
  "tear", "tell", "temple", "tenant", "tend", "tender", "tennis", "tent", "term", "test",
  "text", "than", "thank", "that", "their", "them", "theme", "then", "theory", "there",
  "these", "thick", "thin", "thing", "think", "third", "this", "thorn", "those", "though",
  "thread", "three", "throat", "throne", "throw", "thumb", "tick", "ticket", "tide", "tidy",
  "tight", "tile", "tilt", "timber", "time", "tiny", "tire", "title", "toast", "today",
  "token", "told", "toll", "tomato", "tone", "tongue", "tool", "tooth", "topic", "torch",
  "total", "touch", "tough", "tour", "tower", "town", "trace", "track", "trade", "trail",
  "train", "trait", "trap", "travel", "tray", "treat", "tree", "trend", "trial", "tribe",
  "trick", "trim", "trip", "trophy", "truck", "true", "truly", "trunk", "trust", "truth",
  "tube", "tulip", "tune", "tunnel", "turn", "turtle", "twelve", "twice", "twin", "twist",
  "type", "unable", "uncle", "under", "unfair", "union", "unique", "unit", "unite", "unity",
  "unless", "unlike", "unlock", "until", "update", "upper", "upset", "urban", "urge", "usage",
  "useful", "usual", "valley", "value", "valve", "van", "varied", "vast", "vault", "vector",
  "velvet", "vendor", "venue", "verb", "verify", "verse", "vessel", "vest", "view", "villa",
  "violet", "violin", "virtue", "vision", "visit", "visual", "vital", "vivid", "vocal", "voice",
  "volume", "vote", "voyage", "wage", "wagon", "waist", "wait", "wake", "walk", "wall",
  "wallet", "wander", "want", "ward", "warm", "warmth", "warn", "wash", "waste", "watch",
  "water", "wave", "wealth", "wear", "weary", "weave", "web", "wedge", "week", "weekly",
  "weight", "well", "went", "were", "west", "whale", "wheat", "wheel", "when", "where",
  "which", "while", "whip", "white", "whole", "whom", "whose", "wide", "widow", "width",
  "wild", "will", "win", "wind", "window", "wine", "wing", "winner", "winter", "wire",
  "wisdom", "wise", "wish", "with", "within", "wolf", "woman", "wonder", "wood", "wooden",
  "wool", "word", "work", "worker", "world", "worry", "worse", "worst", "worth", "would",
  "wrap", "wrist", "write", "writer", "wrong", "yard", "yarn", "year", "yellow", "yield",
  "young", "youth", "zero", "zone"
];

const STORAGE_KEY = "typing_speed_test_history";
const ACTIVE_VIEW_KEY = "typing_speed_test_active_view";
const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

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
const THEME_KEY = "typing_speed_test_theme";
const themeToggleBtn = document.getElementById("theme-toggle-btn");

const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const correctCharsEl = document.getElementById("correct-chars");
const incorrectCharsEl = document.getElementById("incorrect-chars");
const mistypedKeysEl = document.getElementById("mistyped-keys");
const historyListEl = document.getElementById("history-list");
const bestWpmEl = document.getElementById("best-wpm");
const avgWpmEl = document.getElementById("avg-wpm");
const avgAccuracyEl = document.getElementById("avg-accuracy");
const clearHistoryBtn = document.getElementById("clear-history-btn");
const chartCanvas = document.getElementById("progress-chart");
const chartWrapper = document.querySelector(".chart-wrapper");
const chartEmptyEl = document.getElementById("chart-empty");
const HEATMAP_KEY = "typing_speed_test_heatmap";
const HEATMAP_ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
  ["Space"]
];
const heatmapEl = document.getElementById("keyboard-heatmap");

let progressChart = null;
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
let mistypedKeys = {};
let testHistory = [];
let currentPassage = "";
let allTimeMistypedKeys = {};

function loadActiveView() {
  try {
    const saved = localStorage.getItem(ACTIVE_VIEW_KEY);
    return saved === "results" ? "results" : "test";
  } catch {
    return "test";
  }
}

function saveActiveView(viewName) {
  try {
    localStorage.setItem(ACTIVE_VIEW_KEY, viewName);
  } catch {
    // Ignore storage errors
  }
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.textContent = isLight ? "Dark" : "Light";

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
  renderProgressChart();
}

function showView(viewName) {
  const isTest = viewName === "test";

  saveActiveView(isTest ? "test" : "results");
  testView.classList.toggle("hidden", !isTest);
  resultsView.classList.toggle("hidden", isTest);
  navTestBtn.classList.toggle("active", isTest);
  navResultsBtn.classList.toggle("active", !isTest);

  if (isTest && !isTestFinished && !isTouchDevice) {
    typingInput.focus();
  }
}

function getRandomPassage(wordCount = 180) {
  const result = [];
  let prevIndex = -1;

  for (let i = 0; i < wordCount; i++) {
    let index;
    do {
      index = Math.floor(Math.random() * WORD_BANK.length);
    } while (index === prevIndex);

    prevIndex = index;
    result.push(WORD_BANK[index]);
  }

  return result.join(" ");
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

  for (let i = target.length; i < typed.length; i++) {
    const span = document.createElement("span");
    span.classList.add("char", "extra");
    span.textContent = typed[i];
    wordEl.appendChild(span);
  }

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
  const key = expectedChar === " " ? "Space" : expectedChar.toLowerCase();
  mistypedKeys[key] = (mistypedKeys[key] || 0) + 1;
  allTimeMistypedKeys[key] = (allTimeMistypedKeys[key] || 0) + 1;
}

function getTopMistypedKeys(limit = 5) {
  return Object.entries(mistypedKeys)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

function renderMistypedKeys(entries) {
  mistypedKeysEl.innerHTML = "";

  if (entries.length === 0) {
    mistypedKeysEl.innerHTML = '<span class="mistyped-empty">None — clean run!</span>';
    return;
  }

  for (const [key, count] of entries) {
    const chip = document.createElement("span");
    chip.classList.add("mistyped-chip");

    const keyEl = document.createElement("span");
    keyEl.classList.add("mistyped-key");
    keyEl.textContent = key;

    const countEl = document.createElement("span");
    countEl.classList.add("mistyped-count");
    countEl.textContent = `×${count}`;

    chip.appendChild(keyEl);
    chip.appendChild(countEl);
    mistypedKeysEl.appendChild(chip);
  }
}

function loadHeatmap() {
  try {
    const raw = localStorage.getItem(HEATMAP_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveHeatmap() {
  try {
    localStorage.setItem(HEATMAP_KEY, JSON.stringify(allTimeMistypedKeys));
  } catch {
    // Ignore storage errors
  }
}

function renderHeatmap() {
  if (!heatmapEl) return;

  const counts = Object.values(allTimeMistypedKeys);
  const maxCount = counts.length > 0 ? Math.max(...counts) : 0;

  heatmapEl.innerHTML = "";

  for (const row of HEATMAP_ROWS) {
    const rowEl = document.createElement("div");
    rowEl.classList.add("heatmap-row");

    for (const key of row) {
      const count = allTimeMistypedKeys[key] || 0;
      const keyEl = document.createElement("div");
      keyEl.classList.add("heatmap-key");
      if (key === "Space") keyEl.classList.add("space-key");

      keyEl.title = `${key === "Space" ? "Space" : key.toUpperCase()}: ${count} miss${count === 1 ? "" : "es"}`;

      if (count > 0 && maxCount > 0) {
        const intensity = count / maxCount;
        const alpha = 0.18 + intensity * 0.67;
        keyEl.style.backgroundColor = `rgba(248, 113, 113, ${alpha.toFixed(2)})`;
        keyEl.style.borderColor = "rgba(248, 113, 113, 0.9)";
        if (intensity >= 0.45) {
          keyEl.classList.add("hot");
          keyEl.style.color = "#ffffff";
        }
      }

      const labelEl = document.createElement("span");
      labelEl.textContent = key === "Space" ? "Space" : key.toUpperCase();
      keyEl.appendChild(labelEl);

      if (count > 0) {
        const countEl = document.createElement("span");
        countEl.classList.add("key-count");
        countEl.textContent = count;
        keyEl.appendChild(countEl);
      }

      rowEl.appendChild(keyEl);
    }

    heatmapEl.appendChild(rowEl);
  }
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
    // Ignore storage errors
  }
}

function clearHistory() {
  testHistory = [];
  allTimeMistypedKeys = {};
  try {
    localStorage.removeItem(HEATMAP_KEY);
  } catch {
    // Ignore storage errors
  }
  renderHeatmap();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  renderHistory();
}

function renderProgressChart() {
  if (typeof Chart === "undefined" || !chartCanvas) return;

  if (testHistory.length === 0) {
    chartEmptyEl.style.display = "block";
    chartWrapper.classList.add("hidden");
    if (progressChart) {
      progressChart.destroy();
      progressChart = null;
    }
    return;
  }

  chartEmptyEl.style.display = "none";
  chartWrapper.classList.remove("hidden");

  const styles = getComputedStyle(document.documentElement);
  const accentColor = styles.getPropertyValue("--accent").trim();
  const textColor = styles.getPropertyValue("--text-muted").trim();
  const gridColor = styles.getPropertyValue("--border-color").trim();
  const accuracyColor = "#4ade80";

  // Plot oldest -> newest (left -> right)
  const ordered = [...testHistory].reverse();
  const labels = ordered.map((item, idx) => `#${idx + 1} (${item.mode}s)`);
  const wpmData = ordered.map((item) => item.wpm);
  const accuracyData = ordered.map((item) => item.accuracy);

  if (progressChart) {
    progressChart.destroy();
  }

  progressChart = new Chart(chartCanvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "WPM",
          data: wpmData,
          borderColor: accentColor,
          backgroundColor: accentColor,
          tension: 0.3,
          yAxisID: "yWpm",
          pointRadius: 4
        },
        {
          label: "Accuracy (%)",
          data: accuracyData,
          borderColor: accuracyColor,
          backgroundColor: accuracyColor,
          borderDash: [5, 5],
          tension: 0.3,
          yAxisID: "yAcc",
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          labels: { color: textColor }
        }
      },
      scales: {
        x: {
          ticks: { color: textColor },
          grid: { color: gridColor }
        },
        yWpm: {
          type: "linear",
          position: "left",
          beginAtZero: true,
          title: { display: true, text: "WPM", color: accentColor },
          ticks: { color: textColor },
          grid: { color: gridColor }
        },
        yAcc: {
          type: "linear",
          position: "right",
          min: 0,
          max: 100,
          title: { display: true, text: "Accuracy %", color: accuracyColor },
          ticks: { color: textColor },
          grid: { drawOnChartArea: false }
        }
      }
    }
  });
}

function renderHistory() {
  if (testHistory.length === 0) {
    bestWpmEl.textContent = "0";
    avgWpmEl.textContent = "0";
    avgAccuracyEl.textContent = "0%";
    historyListEl.innerHTML = '<li class="history-empty">No tests completed yet.</li>';
    renderProgressChart();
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
  renderProgressChart();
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
  renderMistypedKeys(topMistyped);

  const entry = {
    wpm,
    accuracy,
    correctChars,
    incorrectChars,
    mode: selectedDuration,
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  testHistory.unshift(entry);
  saveHistory();
  saveHeatmap();
  renderHeatmap();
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

function advanceWord(typed) {
  if (typed.length === 0) return;

  const target = words[currentWordIndex];
  totalKeystrokes += 1;

  if (typed === target) {
    correctKeystrokes += 1;
    wordEls[currentWordIndex].classList.remove("wrong");
  } else {
    wordEls[currentWordIndex].classList.add("wrong");
    if (typed.length < target.length) {
      recordMistypedKey(target[typed.length]);
    }
  }

  wordInputs[currentWordIndex] = typed;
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
}

function handleKeyDown(event) {
  if (isTestFinished) return;

  const target = words[currentWordIndex];
  const typed = typingInput.value;

  if (event.key === " ") {
    event.preventDefault();
    advanceWord(typed);
    return;
  }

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

  const isPrintableChar =
    event.key !== "Unidentified" &&
    event.key.length === 1 &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey;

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

  const raw = typingInput.value;

  // Handle spaces inserted directly by mobile virtual keyboards (e.g., Android Gboard)
  if (raw.includes(" ")) {
    const cleanWord = raw.replace(/\s+/g, "");
    if (!isTestRunning && cleanWord.length > 0) {
      startTimer();
    }
    if (cleanWord.length === 0) {
      typingInput.value = "";
      return;
    }
    advanceWord(cleanWord);
    return;
  }

  if (!isTestRunning && raw.length > 0) {
    startTimer();
  }

  const target = words[currentWordIndex];
  if (raw.length > previousTypedLength) {
    for (let i = previousTypedLength; i < raw.length; i++) {
      totalKeystrokes += 1;
      if (i < target.length && raw[i] === target[i]) {
        correctKeystrokes += 1;
      } else if (i < target.length) {
        recordMistypedKey(target[i]);
      } else {
        recordMistypedKey(" ");
      }
    }
  }

  previousTypedLength = raw.length;
  wordInputs[currentWordIndex] = raw;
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

  timeLeft = selectedDuration;
  timerEl.textContent = `${timeLeft}s`;

  wpmEl.textContent = "0";
  accuracyEl.textContent = "0%";
  correctCharsEl.textContent = "0";
  incorrectCharsEl.textContent = "0";
  mistypedKeysEl.innerHTML = '<span class="mistyped-empty">—</span>';

  typingArea.classList.remove("paused");
  typingInput.disabled = false;
  typingInput.value = "";
  currentPassage = getRandomPassage();
  renderPassage(currentPassage);
  passageEl.scrollTop = 0;

  if (!isTouchDevice) {
    typingInput.focus();
  }
}

function selectMode(clickedBtn) {
  modeButtons.forEach((btn) => btn.classList.remove("active"));
  clickedBtn.classList.add("active");

  selectedDuration = Number(clickedBtn.dataset.time);
  resetTest();
}

typingInput.addEventListener("paste", (event) => {
  event.preventDefault();
});

typingInput.addEventListener("keydown", handleKeyDown);
typingInput.addEventListener("input", handleInput);

typingInput.addEventListener("blur", () => {
  if (isTestRunning && !isTestFinished) {
    pauseTimer();
    return;
  }

  if (!isTouchDevice && !isTestFinished && !testView.classList.contains("hidden")) {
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

typingArea.addEventListener("click", () => {
  if (!isTestFinished) {
    typingInput.focus();
  }
});

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectMode(btn));
});

restartBtn.addEventListener("click", resetTest);
clearHistoryBtn.addEventListener("click", clearHistory);
navTestBtn.addEventListener("click", () => showView("test"));
navResultsBtn.addEventListener("click", () => showView("results"));
newTestBtn.addEventListener("click", () => {
  showView("test");
  resetTest();
});
themeToggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(currentTheme === "light" ? "dark" : "light");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Tab" || event.key === "Escape") {
    event.preventDefault();
    showView("test");
    resetTest();
  }
});

// Initialize on page load
testHistory = loadHistory();
renderHistory();
allTimeMistypedKeys = loadHeatmap();
renderHeatmap();

currentPassage = getRandomPassage();
renderPassage(currentPassage);

showView(loadActiveView());
applyTheme(loadTheme());