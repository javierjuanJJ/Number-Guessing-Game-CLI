import { GAME_RANGE, DIFFICULTY_OPTIONS, DIFFICULTIES } from '../consts/game.consts.js';

export function generateSecret(range = GAME_RANGE) {
  const min = Math.ceil(range.min);
  const max = Math.floor(range.max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getDifficultyByOption(option) {
  const id = DIFFICULTY_OPTIONS[option];
  return id ? DIFFICULTIES[id] : null;
}

export function buildFeedback(guess, secret) {
  if (guess > secret) return 'lower';
  if (guess < secret) return 'higher';
  return 'correct';
}

export function hasAttemptsLeft(used, total) {
  return used < total;
}

export function buildRoundResult(feedback, used, total) {
  if (feedback === 'correct') return 'win';
  if (!hasAttemptsLeft(used, total)) return 'lose';
  return 'continue';
}