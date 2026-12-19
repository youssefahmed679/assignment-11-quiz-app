/* =========================================================
   QuizMaster - game logic
   ========================================================= */

/* ---------- question bank ---------- */
// q(category, difficulty, question, correctAnswer, wrong1, wrong2, wrong3)
const q = (c, d, text, a, w1, w2, w3) => ({ c, d, text, answers: [a, w1, w2, w3], correct: a });

const QUESTIONS = [
  // ===== Geography =====
  q('Geography', 'easy', 'Which US state is also known as the "Lone Star State"?', 'Texas', 'Tennessee', 'Alabama', 'Kentucky'),
  q('Geography', 'easy', 'What is the capital of France?', 'Paris', 'Lyon', 'Marseille', 'Nice'),
  q('Geography', 'easy', 'Which is the largest ocean on Earth?', 'Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'),
  q('Geography', 'easy', 'Which is the longest river in Africa?', 'Nile', 'Congo', 'Niger', 'Zambezi'),
  q('Geography', 'easy', 'On which continent is Egypt mostly located?', 'Africa', 'Asia', 'Europe', 'South America'),
  q('Geography', 'medium', 'What is the capital of Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Perth'),
  q('Geography', 'medium', 'Which is the smallest country in the world?', 'Vatican City', 'Monaco', 'San Marino', 'Malta'),
  q('Geography', 'medium', 'In which country is Mount Kilimanjaro?', 'Tanzania', 'Kenya', 'Uganda', 'Ethiopia'),
  q('Geography', 'medium', 'Which is the largest hot desert in the world?', 'Sahara', 'Gobi', 'Kalahari', 'Arabian'),
  q('Geography', 'medium', 'What is the capital of Canada?', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal'),
  q('Geography', 'hard', 'What is the capital of Kazakhstan?', 'Astana', 'Almaty', 'Tashkent', 'Bishkek'),
  q('Geography', 'hard', 'Which river flows through Baghdad?', 'Tigris', 'Euphrates', 'Jordan', 'Nile'),
  q('Geography', 'hard', 'Which is the deepest lake in the world?', 'Lake Baikal', 'Lake Tanganyika', 'Lake Superior', 'Lake Victoria'),
  q('Geography', 'hard', 'Which country has the most time zones, counting its overseas territories?', 'France', 'Russia', 'United States', 'China'),
  q('Geography', 'hard', 'Which strait separates Asia from North America?', 'Bering Strait', 'Strait of Malacca', 'Strait of Gibraltar', 'Strait of Hormuz'),

  // ===== Science =====
  q('Science', 'easy', 'Which planet is closest to the Sun?', 'Mercury', 'Venus', 'Mars', 'Earth'),
  q('Science', 'easy', 'What is the chemical formula of water?', 'H2O', 'CO2', 'O2', 'NaCl'),
  q('Science', 'easy', 'Which gas do plants absorb from the air?', 'Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'),
  q('Science', 'easy', 'How many bones does an adult human body have?', '206', '186', '212', '300'),
  q('Science', 'easy', 'Which planet is known as the Red Planet?', 'Mars', 'Jupiter', 'Saturn', 'Venus'),
  q('Science', 'medium', 'What is the chemical symbol for gold?', 'Au', 'Ag', 'Gd', 'Go'),
  q('Science', 'medium', 'What is the approximate speed of light?', '300,000 km/s', '150,000 km/s', '30,000 km/s', '3,000,000 km/s'),
  q('Science', 'medium', 'Which organelle is the powerhouse of the cell?', 'Mitochondria', 'Nucleus', 'Ribosome', 'Golgi apparatus'),
  q('Science', 'medium', 'What is the hardest natural substance?', 'Diamond', 'Quartz', 'Topaz', 'Graphite'),
  q('Science', 'medium', 'Who developed the theory of relativity?', 'Albert Einstein', 'Isaac Newton', 'Niels Bohr', 'Galileo Galilei'),
  q('Science', 'hard', 'What is the atomic number of carbon?', '6', '12', '8', '14'),
  q('Science', 'hard', 'Which particle carries the strong force between quarks?', 'Gluon', 'Photon', 'W boson', 'Graviton'),
  q('Science', 'hard', 'What is the SI unit of electrical resistance?', 'Ohm', 'Volt', 'Farad', 'Henry'),
  q('Science', 'hard', 'Which element has the chemical symbol W?', 'Tungsten', 'Tin', 'Titanium', 'Tantalum'),
  q('Science', 'hard', 'What is the pH of pure water at 25 °C?', '7', '0', '14', '1'),

  // ===== History =====
  q('History', 'easy', 'Who was the first President of the United States?', 'George Washington', 'Abraham Lincoln', 'Thomas Jefferson', 'John Adams'),
  q('History', 'easy', 'Which ancient civilization built the Pyramids of Giza?', 'Egyptians', 'Romans', 'Greeks', 'Persians'),
  q('History', 'easy', 'In which year did World War II end?', '1945', '1939', '1918', '1950'),
  q('History', 'easy', 'Who is credited with reaching the Americas in 1492?', 'Christopher Columbus', 'Marco Polo', 'Vasco da Gama', 'Ferdinand Magellan'),
  q('History', 'easy', 'Which of the Seven Wonders of the Ancient World stood in Alexandria?', 'The Lighthouse', 'Hanging Gardens', 'Colossus', 'Mausoleum'),
  q('History', 'medium', 'In which year did the Berlin Wall fall?', '1989', '1991', '1985', '1979'),
  q('History', 'medium', 'Which female pharaoh built the temple at Deir el-Bahari?', 'Hatshepsut', 'Cleopatra', 'Nefertiti', 'Tiye'),
  q('History', 'medium', 'In which year did the French Revolution begin?', '1789', '1776', '1804', '1815'),
  q('History', 'medium', 'In which year did Saladin recapture Jerusalem?', '1187', '1099', '1250', '1291'),
  q('History', 'medium', 'Julius Caesar ruled which empire?', 'Roman', 'Ottoman', 'Mongol', 'Persian'),
  q('History', 'hard', 'Which treaty formally ended World War I with Germany?', 'Treaty of Versailles', 'Treaty of Paris', 'Peace of Westphalia', 'Treaty of Vienna'),
  q('History', 'hard', 'Who won the Battle of Ain Jalut in 1260?', 'The Mamluks', 'The Crusaders', 'The Ottomans', 'The Byzantines'),
  q('History', 'hard', 'In which year was the Magna Carta sealed?', '1215', '1066', '1315', '1415'),
  q('History', 'hard', 'Who deciphered Egyptian hieroglyphs using the Rosetta Stone?', 'Jean-François Champollion', 'Howard Carter', 'Heinrich Schliemann', 'Flinders Petrie'),
  q('History', 'hard', 'Who founded the Mughal Empire?', 'Babur', 'Akbar', 'Humayun', 'Aurangzeb'),

  // ===== Technology =====
  q('Technology', 'easy', 'What does HTML stand for?', 'HyperText Markup Language', 'HyperTool Multi Language', 'High Text Machine Language', 'Home Tool Markup Language'),
  q('Technology', 'easy', 'Who founded Microsoft?', 'Bill Gates', 'Steve Jobs', 'Elon Musk', 'Mark Zuckerberg'),
  q('Technology', 'easy', 'What does CPU stand for?', 'Central Processing Unit', 'Central Program Utility', 'Computer Personal Unit', 'Core Processing Utility'),
  q('Technology', 'easy', 'Which company makes the iPhone?', 'Apple', 'Samsung', 'Google', 'Nokia'),
  q('Technology', 'easy', 'Which of these is a web browser?', 'Firefox', 'Photoshop', 'Excel', 'Linux'),
  q('Technology', 'medium', 'What is CSS used for?', 'Styling web pages', 'Storing data', 'Running servers', 'Compiling code'),
  q('Technology', 'medium', 'Which programming language was created by Guido van Rossum?', 'Python', 'Java', 'Ruby', 'C#'),
  q('Technology', 'medium', 'How many bits are in one byte?', '8', '4', '16', '10'),
  q('Technology', 'medium', 'What does HTTP stand for?', 'Hypertext Transfer Protocol', 'HyperText Transmission Process', 'High Transfer Text Protocol', 'Host Transfer Technical Protocol'),
  q('Technology', 'medium', 'Which of these is a relational database?', 'MySQL', 'MongoDB', 'Redis', 'Cassandra'),
  q('Technology', 'hard', 'What is the time complexity of binary search?', 'O(log n)', 'O(n)', 'O(n log n)', 'O(1)'),
  q('Technology', 'hard', 'What is the default port for HTTPS?', '443', '80', '8080', '21'),
  q('Technology', 'hard', 'Who created the Linux kernel?', 'Linus Torvalds', 'Richard Stallman', 'Dennis Ritchie', 'Ken Thompson'),
  q('Technology', 'hard', 'Which protocol translates domain names into IP addresses?', 'DNS', 'DHCP', 'FTP', 'SMTP'),
  q('Technology', 'hard', 'Which Git command combines another branch into the current one?', 'git merge', 'git fetch', 'git clone', 'git stash'),

  // ===== General Knowledge =====
  q('General Knowledge', 'easy', 'How many colors are there in a rainbow?', '7', '5', '6', '8'),
  q('General Knowledge', 'easy', 'Which is the largest mammal in the world?', 'Blue whale', 'African elephant', 'Giraffe', 'Hippopotamus'),
  q('General Knowledge', 'easy', 'How many days are there in a leap year?', '366', '365', '364', '367'),
  q('General Knowledge', 'easy', 'Which is the fastest land animal?', 'Cheetah', 'Lion', 'Horse', 'Leopard'),
  q('General Knowledge', 'easy', 'Which animal is called the "King of the Jungle"?', 'Lion', 'Tiger', 'Elephant', 'Gorilla'),
  q('General Knowledge', 'medium', 'Who painted the Mona Lisa?', 'Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Pablo Picasso'),
  q('General Knowledge', 'medium', 'What is the currency of Japan?', 'Yen', 'Won', 'Yuan', 'Ringgit'),
  q('General Knowledge', 'medium', 'Which is the longest bone in the human body?', 'Femur', 'Tibia', 'Humerus', 'Fibula'),
  q('General Knowledge', 'medium', 'How many players per team are on the pitch in football (soccer)?', '11', '9', '10', '12'),
  q('General Knowledge', 'medium', 'Which language has the most native speakers?', 'Mandarin Chinese', 'English', 'Spanish', 'Hindi'),
  q('General Knowledge', 'hard', 'Who wrote "One Hundred Years of Solitude"?', 'Gabriel García Márquez', 'Mario Vargas Llosa', 'Jorge Luis Borges', 'Pablo Neruda'),
  q('General Knowledge', 'hard', 'Which country gifted the Statue of Liberty to the United States?', 'France', 'England', 'Spain', 'Italy'),
  q('General Knowledge', 'hard', 'Naguib Mahfouz, Nobel Prize in Literature 1988, was of which nationality?', 'Egyptian', 'Lebanese', 'Moroccan', 'Syrian'),
  q('General Knowledge', 'hard', 'The Fields Medal is awarded for achievements in which field?', 'Mathematics', 'Physics', 'Chemistry', 'Economics'),
  q('General Knowledge', 'hard', 'Which is the tallest building in the world?', 'Burj Khalifa', 'Shanghai Tower', 'Taipei 101', 'Abraj Al-Bait'),
];

const DIFFICULTY = {
  easy:   { label: 'Easy',   time: 15, points: 10, icon: 'fa-face-smile' },
  medium: { label: 'Medium', time: 12, points: 20, icon: 'fa-face-meh' },
  hard:   { label: 'Hard',   time: 10, points: 30, icon: 'fa-face-angry' },
};

const STORAGE_KEY = 'quizmaster_scores_v1';
const NEXT_DELAY = 1700;

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const show = (screen) => {
  ['setupScreen', 'gameScreen', 'resultScreen'].forEach((id) => $(id).classList.add('d-none'));
  $(screen).classList.remove('d-none');
  $(screen).classList.remove('screen-in');
  void $(screen).offsetWidth; // restart animation
  $(screen).classList.add('screen-in');
};

function loadScores() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { return []; }
}
function saveScores(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* storage may be unavailable */ }
}

/* ---------- state ---------- */
let state = null;       // current game
let timerId = null;
let nextId = null;
let lastSettings = null;
let memoryScores = [];  // fallback when storage is unavailable

function poolFor(category, difficulty) {
  return QUESTIONS.filter((x) => x.d === difficulty && (category === 'random' || x.c === category));
}

/* ---------- setup screen ---------- */
function updateRoundsHint() {
  const available = poolFor($('category').value, $('difficulty').value).length;
  const input = $('rounds');
  input.max = available;
  const hint = $('roundsHint');
  const wanted = parseInt(input.value, 10);
  if (wanted > available) {
    hint.textContent = `Only ${available} questions available here - you'll play ${available} rounds.`;
    hint.classList.add('warn');
  } else {
    hint.textContent = `More rounds = More XP potential! (up to ${available})`;
    hint.classList.remove('warn');
  }
}

$('category').addEventListener('change', updateRoundsHint);
$('difficulty').addEventListener('change', updateRoundsHint);
$('rounds').addEventListener('input', updateRoundsHint);

$('setupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const roundsInput = $('rounds');
  const rounds = parseInt(roundsInput.value, 10);
  if (!rounds || rounds < 1) {
    roundsInput.classList.add('is-invalid');
    setTimeout(() => roundsInput.classList.remove('is-invalid'), 600);
    roundsInput.focus();
    return;
  }
  lastSettings = {
    name: $('playerName').value.trim() || 'Player',
    category: $('category').value,
    difficulty: $('difficulty').value,
    rounds,
  };
  startGame(lastSettings);
});

/* ---------- game ---------- */
function startGame(s) {
  clearTimeout(nextId);
  clearInterval(timerId);
  const pool = shuffle(poolFor(s.category, s.difficulty)).slice(0, s.rounds);
  state = {
    ...s,
    questions: pool,
    index: 0,
    score: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    answered: false,
    deadline: 0,
  };
  $('scoreValue').textContent = '0';
  $('streakText').textContent = '';
  show('gameScreen');
  renderQuestion();
}

function renderQuestion() {
  const total = state.questions.length;
  const cur = state.questions[state.index];
  const diff = DIFFICULTY[state.difficulty];
  state.answered = false;

  $('roundLabel').textContent = `Round ${state.index + 1}/${total}`;
  $('chipRound').textContent = `${state.index + 1}/${total}`;
  $('progressBar').style.width = `${((state.index + 1) / total) * 100}%`;
  $('chipCat').textContent = cur.c;
  $('chipDiff').textContent = diff.label;
  const diffBox = $('chipDiffBox');
  diffBox.className = `chip chip-diff ${state.difficulty}`;
  diffBox.querySelector('i').className = `fa-solid ${diff.icon}`;
  $('questionText').textContent = cur.text;
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';

  const box = $('options');
  box.innerHTML = '';
  shuffle(cur.answers).forEach((ans, i) => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option';
    btn.dataset.answer = ans;
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = String(i + 1);
    const txt = document.createElement('span');
    txt.textContent = ans;
    btn.append(num, txt);
    btn.addEventListener('click', () => choose(btn));
    col.appendChild(btn);
    box.appendChild(col);
  });

  startTimer(diff.time);
}

function startTimer(seconds) {
  clearInterval(timerId);
  state.timeLimit = seconds;
  state.deadline = performance.now() + seconds * 1000;
  paintTime(seconds);
  timerId = setInterval(() => {
    const left = Math.max(0, (state.deadline - performance.now()) / 1000);
    paintTime(left);
    if (left <= 0) {
      clearInterval(timerId);
      choose(null); // time is up
    }
  }, 100);
}

function paintTime(left) {
  $('chipTime').textContent = `${Math.ceil(left)} s`;
  $('chipTimeBox').classList.toggle('danger', left <= 3);
}

function choose(btn) {
  if (!state || state.answered) return;
  state.answered = true;
  clearInterval(timerId);

  const cur = state.questions[state.index];
  const left = Math.max(0, (state.deadline - performance.now()) / 1000);
  const buttons = [...document.querySelectorAll('#options .option')];
  buttons.forEach((b) => {
    b.disabled = true;
    if (b.dataset.answer === cur.correct) b.classList.add('correct');
  });

  const fb = $('feedback');
  const isRight = btn && btn.dataset.answer === cur.correct;

  if (isRight) {
    state.correct++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const base = DIFFICULTY[state.difficulty].points;
    const timeBonus = Math.round(left);
    const streakBonus = state.streak >= 3 ? 5 : 0;
    const gained = base + timeBonus + streakBonus;
    state.score += gained;
    fb.textContent = `Correct! +${gained} XP`;
    fb.className = 'feedback ok';
    bumpScore();
  } else {
    state.streak = 0;
    if (btn) btn.classList.add('wrong');
    fb.textContent = btn ? 'Wrong answer!' : "Time's up!";
    fb.className = 'feedback no';
  }

  $('scoreValue').textContent = state.score;
  $('streakText').textContent = state.streak >= 2 ? `🔥 ${state.streak} in a row` : '';

  nextId = setTimeout(nextQuestion, NEXT_DELAY);
}

function bumpScore() {
  const el = $('scoreValue');
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function nextQuestion() {
  clearTimeout(nextId);
  if (!state) return;
  state.index++;
  if (state.index >= state.questions.length) finishGame();
  else renderQuestion();
}

/* keyboard: 1-4 select, Enter/Space skip to next after answering */
document.addEventListener('keydown', (e) => {
  if ($('gameScreen').classList.contains('d-none') || !state) return;
  if (!state.answered && ['1', '2', '3', '4'].includes(e.key)) {
    const btn = document.querySelectorAll('#options .option')[Number(e.key) - 1];
    if (btn) choose(btn);
  } else if (state.answered && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    nextQuestion();
  }
});

/* ---------- result ---------- */
function rankTitle(acc) {
  if (acc >= 90) return 'Quiz Legend';
  if (acc >= 70) return 'Quiz Master';
  if (acc >= 50) return 'Rising Star';
  return 'Keep Practicing';
}

function finishGame() {
  clearInterval(timerId);
  const total = state.questions.length;
  const acc = total ? Math.round((state.correct / total) * 100) : 0;

  $('resultTitle').textContent = rankTitle(acc);
  $('resultPlayer').textContent = `${state.name} · ${DIFFICULTY[state.difficulty].label} · ${state.category === 'random' ? 'Random' : state.category}`;
  $('resScore').textContent = state.score;
  $('resCorrect').textContent = `${state.correct}/${total}`;
  $('resAcc').textContent = `${acc}%`;

  const entry = {
    name: state.name,
    score: state.score,
    correct: state.correct,
    total,
    diff: state.difficulty,
    id: Date.now(),
  };
  const stored = loadScores();
  const base = stored.length ? stored : memoryScores;
  const list = [...base, entry].sort((a, b) => b.score - a.score).slice(0, 10);
  memoryScores = list;
  saveScores(list);

  renderBoard(list, entry.id);
  show('resultScreen');
}

function renderBoard(list, meId) {
  const ol = $('board');
  ol.innerHTML = '';
  list.slice(0, 5).forEach((r) => {
    const li = document.createElement('li');
    if (r.id === meId) li.classList.add('me');
    const nm = document.createElement('span');
    nm.className = 'nm';
    nm.textContent = r.name;
    const meta = document.createElement('span');
    meta.className = 'meta';
    meta.textContent = `${r.correct}/${r.total} · ${DIFFICULTY[r.diff].label}`;
    const pt = document.createElement('span');
    pt.className = 'pt';
    pt.textContent = r.score;
    li.append(nm, meta, pt);
    ol.appendChild(li);
  });
}

$('againBtn').addEventListener('click', () => startGame(lastSettings));
$('menuBtn').addEventListener('click', () => {
  clearTimeout(nextId);
  clearInterval(timerId);
  state = null;
  updateRoundsHint();
  show('setupScreen');
});

updateRoundsHint();
