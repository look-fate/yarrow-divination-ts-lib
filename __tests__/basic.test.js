/**
 * Basic test for the I Ching library
 */
import { IChing } from '../dist/index.js';
import { test } from 'node:test';
import assert from 'node:assert';

test('I Ching library basic functionality', async () => {
  console.log('\nTesting I Ching library...\n');

  const iching = new IChing(false, './hexagrams_data.json');
  const result = await iching.quickDivine();

  // Verify result structure
  assert.ok(result, 'Result should exist');
  assert.ok(result.result, 'Result should have result property');
  assert.ok(result.interpretation, 'Result should have interpretation property');

  // Verify hexagram data
  assert.ok(result.interpretation.originalHexagram, 'Should have original hexagram');
  assert.ok(result.interpretation.originalHexagram.name_cn, 'Hexagram should have Chinese name');
  assert.ok(result.interpretation.originalHexagram.number, 'Hexagram should have number');

  // Verify binary representation
  assert.strictEqual(typeof result.result.originalBinary, 'string', 'Binary should be string');
  assert.strictEqual(result.result.originalBinary.length, 6, 'Binary should be 6 characters');

  // Verify changing lines
  assert.ok(Array.isArray(result.result.changingLines), 'Changing lines should be array');

  console.log('Result:', {
    hexagram: result.interpretation.originalHexagram?.name_cn,
    number: result.interpretation.originalHexagram?.number,
    binary: result.result.originalBinary,
    changingLines: result.result.changingLines,
  });

  console.log('\n✅ Basic test completed successfully!');
});

test('Quick divination with question', async () => {
  const iching = new IChing(false, './hexagrams_data.json');
  const result = await iching.quickDivine("What about my future?");

  assert.ok(result, 'Result should exist');
  assert.strictEqual(typeof result.result.originalBinary, 'string', 'Binary should be string');
  assert.ok(result.interpretation.originalHexagram, 'Should have original hexagram');

  console.log('✅ Quick divination test completed successfully!');
});
