import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isNewRecord, updateScoreBoard, formatScoreBoard } from '../src/lib/scoreBoard.js';

test('isNewRecord: sin récord previo es récord', () => {
  assert.ok(isNewRecord({ easy: null }, 'easy', 5, 1000));
});

test('isNewRecord: menos intentos es récord', () => {
  const scores = { easy: { attempts: 4, elapsedMs: 15000 } };
  assert.ok(isNewRecord(scores, 'easy', 3, 20000));
  assert.ok(!isNewRecord(scores, 'easy', 5, 1000));
});

test('isNewRecord: empate a intentos gana el menor tiempo', () => {
  const scores = { easy: { attempts: 4, elapsedMs: 15000 } };
  assert.ok(isNewRecord(scores, 'easy', 4, 14000));
  assert.ok(!isNewRecord(scores, 'easy', 4, 16000));
});

test('updateScoreBoard guarda la marca y conserva los demás', () => {
  const scores = { easy: { attempts: 2, elapsedMs: 900 }, medium: null, hard: null };
  const updated = updateScoreBoard(scores, 'easy', 1, 500);
  assert.equal(updated.easy.attempts, 1);
  assert.equal(updated.medium, null);
  assert.equal(updated.hard, null);
});

test('formatScoreBoard produce texto legible', () => {
  const text = formatScoreBoard({ easy: { attempts: 3, elapsedMs: 8500 }, medium: null, hard: null });
  assert.ok(text.includes('easy: 3 intentos, 8.5s'));
  assert.ok(text.includes('medium: sin récord'));
});