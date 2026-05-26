// ── Variables d'état ──────────────────────────────
let score          = 0;
let timeLeft       = 60;
let currentNumber  = 0;
let numberInterval = null;
let timerInterval  = null;
let feedbackTimeout = null;

// ── Sélection des éléments DOM ───────────────────
const btnStart     = document.getElementById('btnStart');
const btnRestart   = document.getElementById('btnRestart');
const scoreValue   = document.getElementById('scoreValue');
const timerValue   = document.getElementById('timerValue');
const currentEl    = document.getElementById('currentNumber');
const feedbackEl   = document.getElementById('feedback');
const finalScoreEl = document.getElementById('finalScore');
const numpad       = document.getElementById('numpad');

// ── Écouteurs d'événements ───────────────────────
btnStart.addEventListener('click', startGame);
btnRestart.addEventListener('click', restartGame);

// ── Fonctions utilitaires ────────────────────────

/**
 * Génère un nombre aléatoire entre 1 et 10
 * @returns {number}
 */
function randomNumber() {
  return Math.floor(Math.random() * 10) + 1;
}

/**
 * Affiche un écran et masque les autres (avec animation)
 * @param {string} id - ID de l'écran à afficher
 */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  target.classList.remove('slide-in');
  void target.offsetWidth; // force reflow pour relancer l'animation CSS
  target.classList.add('slide-in');
}

// ── Logique du jeu ───────────────────────────────

/**
 * Construit le pavé numérique de 1 à 10
 */
function buildNumpad() {
  numpad.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const btn = document.createElement('button');
    btn.className   = 'num-btn';
    btn.textContent = i;
    btn.id          = `btn-${i}`;
    btn.addEventListener('click', () => handleGuess(i, btn));
    numpad.appendChild(btn);
  }
}

/**
 * Met à jour le nombre affiché avec une animation flash
 */
function updateDisplay() {
  currentEl.classList.add('flash');
  setTimeout(() => {
    currentNumber       = randomNumber();
    currentEl.textContent = currentNumber;
    currentEl.classList.remove('flash');
  }, 80);
}

/**
 * Vérifie la réponse du joueur et met à jour le score
 * @param {number} guess  - Nombre choisi par le joueur
 * @param {HTMLElement} btn - Bouton cliqué
 */
function handleGuess(guess, btn) {
  clearTimeout(feedbackTimeout);

  if (guess === currentNumber) {
    // ✓ Bonne réponse : score augmente
    score++;
    scoreValue.textContent = score;
    feedbackEl.textContent = '✓ Correct !';
    feedbackEl.className   = 'feedback correct';
    btn.classList.add('correct-flash');
    setTimeout(() => btn.classList.remove('correct-flash'), 300);
  } else {
    // ✗ Mauvaise réponse : score inchangé
    feedbackEl.textContent = '✗ Raté';
    feedbackEl.className   = 'feedback wrong';
    btn.classList.add('wrong-flash');
    setTimeout(() => btn.classList.remove('wrong-flash'), 300);
  }

  // Efface le feedback après 400 ms
  feedbackTimeout = setTimeout(() => {
    feedbackEl.textContent = '';
    feedbackEl.className   = 'feedback';
  }, 400);
}

/**
 * Démarre une nouvelle partie
 */
function startGame() {
  // Réinitialisation
  score         = 0;
  timeLeft      = 60;
  currentNumber = randomNumber();

  scoreValue.textContent = 0;
  timerValue.textContent = 60;
  timerValue.classList.remove('danger');
  currentEl.textContent  = currentNumber;
  feedbackEl.textContent = '';

  showScreen('gameScreen');
  buildNumpad();

  // Changement du nombre toutes les 500 ms
  numberInterval = setInterval(updateDisplay, 500);

  // Compte à rebours de 60 à 0 (toutes les secondes)
  timerInterval = setInterval(() => {
    timeLeft--;
    timerValue.textContent = timeLeft;

    if (timeLeft <= 10) timerValue.classList.add('danger');
    if (timeLeft <= 0)  endGame();
  }, 1000);
}

/**
 * Termine la partie et affiche l'écran de fin
 */
function endGame() {
  clearInterval(numberInterval);
  clearInterval(timerInterval);
  finalScoreEl.textContent = score;
  showScreen('endScreen');
}

/**
 * Retourne à l'écran d'accueil
 */
function restartGame() {
  showScreen('startScreen');
}