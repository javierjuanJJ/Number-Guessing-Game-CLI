import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startTimer, getElapsedMs, formatDuration } from '../src/lib/timer.js';

test('getElapsedMs mide tiempo transcurrido', () => {
  const start = startTimer();
  assert.ok(getElapsedMs(start) >= 0);
  assert.ok(getElapsedMs(start) < 1000);
});

test('formatDuration formatea segundos con un decimal', () => {
  assert.equal(formatDuration(500), '0.5s');
  assert.equal(formatDuration(12400), '12.4s');
});

test('formatDuration formatea minutos', () => {
  assert.equal(formatDuration(65000), '1m 05s');
});