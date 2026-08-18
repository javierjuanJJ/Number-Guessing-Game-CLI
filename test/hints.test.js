import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildHintByType, pickRandomHint, HINT_TYPES } from '../src/lib/hints.js';

test('HINT_TYPES contiene los 4 tipos', () => {
  assert.deepEqual([...HINT_TYPES].sort(), ['decade', 'multiple', 'parity', 'range']);
});

test('buildHintByType parity', () => {
  assert.equal(buildHintByType(42, 'parity'), 'El número es PAR.');
  assert.equal(buildHintByType(41, 'parity'), 'El número es IMPAR.');
});

test('buildHintByType range cubre bordes 1 y 100', () => {
  assert.ok(buildHintByType(1, 'range').includes('1 y 25'));
  assert.ok(buildHintByType(100, 'range').includes('76 y 100'));
});

test('buildHintByType multiple', () => {
  assert.equal(buildHintByType(10, 'multiple'), 'El número es múltiplo de 2, 5.');
  assert.equal(buildHintByType(1, 'multiple'), 'No es múltiplo de 2, 3, 5 ni 7.');
});

test('buildHintByType decade en bordes', () => {
  assert.equal(buildHintByType(5, 'decade'), 'El número es menor que 10.');
  assert.equal(buildHintByType(42, 'decade'), 'El dígito de las decenas es 4.');
  assert.ok(buildHintByType(100, 'decade').includes('100'));
});

test('pickRandomHint no repite tipos y devuelve null al agotarse', () => {
  const used = [];
  for (let i = 0; i < 4; i++) {
    const hint = pickRandomHint(50, used);
    assert.ok(hint);
    assert.ok(!used.includes(hint.type));
    used.push(hint.type);
  }
  assert.equal(pickRandomHint(50, used), null);
});