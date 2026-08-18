import fs from 'node:fs';
import { GAME_RANGE, DIFFICULTIES, DIFFICULTY_OPTIONS, MESSAGES } from '../consts/game.consts.js';

const BOLD = '\x1b[1m';
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const CYAN = '\x1b[36m';
const RESET = '\x1b[0m';

export function printBold(text) {
  process.stdout.write(`${BOLD}${text}${RESET}\n`);
}

export function printSuccess(text) {
  process.stdout.write(`${GREEN}${text}${RESET}\n`);
}

export function printError(text) {
  process.stdout.write(`${RED}${text}${RESET}\n`);
}

export function printInfo(text) {
  process.stdout.write(`${CYAN}${text}${RESET}\n`);
}

export function printWelcome() {
  printBold(MESSAGES.welcome);
}

export function printRules() {
  printInfo(MESSAGES.rules);
}

let stdinFd;
function getStdinFd() {
  if (stdinFd !== undefined) return stdinFd;
  try {
    stdinFd = fs.openSync('/dev/stdin', 'r');
  } catch {
    stdinFd = process.stdin.fd;
  }
  return stdinFd;
}

function readByteSync(fd, buffer) {
  for (;;) {
    try {
      return fs.readSync(fd, buffer, 0, 1, null);
    } catch (err) {
      if (err.code !== 'EAGAIN') throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5);
    }
  }
}

export function readLineSync(prompt) {
  process.stdout.write(prompt);
  let input = '';
  const buffer = Buffer.alloc(1);
  const fd = getStdinFd();
  for (;;) {
    const bytes = readByteSync(fd, buffer);
    if (bytes === 0) {
      if (input.length === 0) throw new Error('No se pudo leer la entrada (fin de entrada).');
      break;
    }
    const char = buffer.toString('utf8');
    if (char === '\n') break;
    if (char === '\r') continue;
    input += char;
  }
  return input;
}

export function readValidNumber(prompt, min, max) {
  for (;;) {
    const raw = readLineSync(prompt).trim();
    if (raw === '') {
      printError(MESSAGES.guessInvalid);
      continue;
    }
    const num = Number(raw);
    if (!Number.isInteger(num) || num < min || num > max) {
      printError(MESSAGES.guessInvalid);
      continue;
    }
    return num;
  }
}

export function readDifficultyOption() {
  for (;;) {
    const raw = readLineSync(MESSAGES.difficultyPrompt).trim();
    const option = Number(raw);
    if (!Number.isInteger(option) || !DIFFICULTY_OPTIONS[option]) {
      printError(MESSAGES.difficultyInvalid);
      continue;
    }
    return DIFFICULTIES[DIFFICULTY_OPTIONS[option]];
  }
}