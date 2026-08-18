import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateSecret, getDifficultyByOption, buildFeedback, hasAttemptsLeft, buildRoundResult } from '../src/lib/gameLogic.js';

test('generateSecret devuelve enteros en [1,100]', () => {
  for (let i = 0; i < 1000; i++) {
    const secret = generateSecret({ min: 1, max: 100 });
    assert.ok(Number.isInteger(secret));
    assert.ok(secret >= 1 && secret <= 100);
  }
});

test('getDifficultyByOption resuelve 1..3', () => {
  assert.equal(getDifficultyByOption(1).id, 'easy');
  assert.equal(getDifficultyByOption(2).id, 'medium');
  assert.equal(getDifficultyByOption(3).id, 'hard');
  assert.equal(getDifficultyByOption(0), null);
  assert.equal(getDifficultyByOption(4), null);
});

test('buildFeedback devuelve higher/lower/correct', () => {
  assert.equal(buildFeedback(42, 50), 'higher');
  assert.equal(buildFeedback(60, 50), 'lower');
  assert.equal(buildFeedback(50, 50), 'correct');
});

test('hasAttemptsLeft comprueba intentos restantes', () => {
  assert.ok(hasAttemptsLeft(0, 3));
  assert.ok(hasAttemptsLeft(2, 3));
  assert.ok(!hasAttemptsLeft(3, 3));
  assert.ok(!hasAttemptsLeft(5, 3));
});

test('buildRoundResult devuelve win/lose/continue', () => {
  assert.equal(buildRoundResult('correct', 1, 3), 'win');
  assert.equal(buildRoundResult('higher', 3, 3), 'lose');
  assert.equal(buildRoundResult('lower', 1, 3), 'continue');
});
