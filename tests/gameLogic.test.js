import test from 'node:test';
import assert from 'node:assert';
import { determineWinner } from '../gameLogic.js';

// Rock
test('Rock beats Scissors', () => {
  assert.strictEqual(determineWinner('Rock', 'Scissors'), 'Lose')
});

test('Rock ties with Rock', () => {
  assert.strictEqual(determineWinner('Rock', 'Rock'), 'Tied');
});

test('Rock loses to Paper', () => {
  assert.strictEqual(determineWinner('Rock', 'Paper'), 'Lose');
});

// Paper
test('Paper beats Rock', () => {
  assert.strictEqual(determineWinner('Paper', 'Rock'), 'Win');
});

test('Paper ties with Paper', () => {
  assert.strictEqual(determineWinner('Paper', 'Paper'), 'Tied');
});

test('Paper loses to Scissors', () => {
  assert.strictEqual(determineWinner('Paper', 'Scissors'), 'Lose');
});

// Scissors
test('Scissors loses to Rock', () => {
  assert.strictEqual(determineWinner('Scissors', 'Rock'), 'Lose');
});

test('Scissors beats Paper', () => {
  assert.strictEqual(determineWinner('Scissors', 'Paper'), 'Win');
});

test('Scissors ties with Scissors', () => {
  assert.strictEqual(determineWinner('Scissors', 'Scissors'), 'Tied');
});
