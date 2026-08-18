import { MESSAGES } from './consts/game.consts.js';
import { printWelcome, printRules, printSuccess, printError, printInfo, readDifficultyOption, readValidNumber } from './lib/cli.js';
import { generateSecret, buildFeedback, hasAttemptsLeft, buildRoundResult } from './lib/gameLogic.js';

function playRound() {
  const difficulty = readDifficultyOption();
  const secret = generateSecret();
  let used = 0;

  while (hasAttemptsLeft(used, difficulty.attempts)) {
    printInfo(MESSAGES.guessPromptHeader.replace('{current}', used + 1).replace('{total}', difficulty.attempts));
    const guess = readValidNumber('Tu intento: ', 1, 100);
    const feedback = buildFeedback(guess, secret);
    const roundResult = buildRoundResult(feedback, used + 1, difficulty.attempts);

    if (roundResult === 'win') {
      printSuccess(MESSAGES.winPrompt);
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

try {
  printWelcome();
  printRules();
  playRound();
} catch (err) {
  printError(`Ocurrió un error: ${err.message}`);
}