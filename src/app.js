import { MESSAGES } from './consts/game.consts.js';
import { printWelcome, printRules, printSuccess, printError, printInfo, readDifficultyOption, readEnhancedGuess, readPlayAgain } from './lib/cli.js';
import { generateSecret, buildFeedback, hasAttemptsLeft, buildRoundResult } from './lib/gameLogic.js';
import { startTimer, getElapsedMs, formatDuration } from './lib/timer.js';
import { pickRandomHint } from './lib/hints.js';
import { loadScoreBoard, saveScoreBoard, isNewRecord, updateScoreBoard, formatScoreBoard } from './lib/scoreBoard.js';

function playRound() {
  const difficulty = readDifficultyOption(printRecordTable);
  const start = startTimer();
  const secret = generateSecret();
  let used = 0;
  const hintsUsed = [];

  while (hasAttemptsLeft(used, difficulty.attempts)) {
    printInfo(MESSAGES.guessPromptHeader.replace('{current}', used + 1).replace('{total}', difficulty.attempts));
    const entry = readEnhancedGuess('Tu intento: ', 1, 100);

    if (entry.type === 'hint') {
      const hint = pickRandomHint(secret, hintsUsed);
      if (!hint) {
        printInfo('Ya usaste todas las pistas disponibles.');
      } else {
        hintsUsed.push(hint.type);
        printInfo(hint.message);
      }
      continue;
    }

    const guess = entry.value;
    const feedback = buildFeedback(guess, secret);
    const roundResult = buildRoundResult(feedback, used + 1, difficulty.attempts);

    if (roundResult === 'win') {
      const elapsedMs = getElapsedMs(start);
      printSuccess(MESSAGES.winPrompt);
      printInfo(`Tiempo: ${formatDuration(elapsedMs)}`);
      handleRecord(difficulty, used + 1, elapsedMs);
      return;
    }

    if (roundResult === 'lose') {
      printError(MESSAGES.losePrompt);
      printInfo(MESSAGES.revealSecret.replace('{secret}', secret));
      return;
    }

    used += 1;
    if (feedback === 'higher') printSuccess(MESSAGES.higher);
    else printError(MESSAGES.lower);
  }
}

function handleRecord(difficulty, attempts, elapsedMs) {
  const scores = loadScoreBoard() ?? { easy: null, medium: null, hard: null };
  if (!isNewRecord(scores, difficulty.id, attempts, elapsedMs)) return;
  const updated = updateScoreBoard(scores, difficulty.id, attempts, elapsedMs);
  saveScoreBoard(updated);
  printSuccess(`¡Nuevo récord en dificultad ${difficulty.name} con ${attempts} intentos!`);
}

function printRecordTable() {
  const scores = loadScoreBoard();
  if (scores === null) {
    printInfo('Aún no hay récords guardados.');
    return;
  }
  printInfo(formatScoreBoard(scores));
}

try {
  printWelcome();
  printRules();
  let playing = true;
  while (playing) {
    playRound();
    playing = readPlayAgain();
  }
} catch (err) {
  printError(`Ocurrió un error: ${err.message}`);
}