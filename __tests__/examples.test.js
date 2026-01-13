/**
 * Examples converted to tests
 * These demonstrate various usage patterns of the I Ching library
 */
import { IChing } from '../dist/index.js';
import { HexagramInterpreter } from '../dist/index.js';
import { DayanDivination } from '../dist/index.js';
import { test } from 'node:test';
import assert from 'node:assert';

test('Example 1: Basic divination', async () => {
  console.log('\nExample 1: Basic Divination');
  console.log('='.repeat(60));

  const iching = new IChing(false, './hexagrams_data.json');
  const result = await iching.quickDivine("What does the future hold for me?");

  assert.ok(result, 'Result should exist');
  assert.ok(result.interpretation.originalHexagram, 'Should have original hexagram');
  assert.strictEqual(typeof result.result.originalBinary, 'string', 'Binary should be string');
  assert.ok(result.result.hasChange !== undefined, 'Should have hasChange property');
  assert.ok(Array.isArray(result.result.changingLines), 'Changing lines should be array');

  console.log(`\nResult Summary:`);
  console.log(`- Original Hexagram: ${result.interpretation.originalHexagram?.name_cn}`);
  console.log(`- Has Changed Hexagram: ${result.result.hasChange}`);
  console.log(`- Changing Lines: ${result.result.changingLines.join(', ')}`);

  console.log('\n✅ Example 1 test passed!');
});

test('Example 2: Quick divination', async () => {
  console.log('\nExample 2: Quick Divination');
  console.log('='.repeat(60));

  const iching = new IChing(false, './hexagrams_data.json');
  const result = await iching.quickDivine("Should I pursue this opportunity?");

  assert.ok(result, 'Result should exist');
  assert.ok(result.interpretation.originalHexagram, 'Should have original hexagram');
  assert.ok(result.interpretation.originalText, 'Should have interpretation text');
  assert.ok(Array.isArray(result.result.changingLines), 'Changing lines should be array');

  console.log(`\nResult Summary:`);
  console.log(`- Original Hexagram: ${result.interpretation.originalHexagram?.name_cn}`);
  console.log(`- Changing Lines: ${result.result.changingLines.join(', ')}`);

  console.log('\n✅ Example 2 test passed!');
});

test('Example 3: Divination engine only', async () => {
  console.log('\nExample 3: Divination Engine Only');
  console.log('='.repeat(60));

  const divination = new DayanDivination(false);
  const simulationData = divination.simulate();

  assert.ok(simulationData, 'Simulation data should exist');
  assert.ok(simulationData.hexResult, 'Should have hexResult');
  assert.strictEqual(typeof simulationData.hexResult.originalBinary, 'string', 'Binary should be string');
  assert.ok(Array.isArray(simulationData.hexResult.originalLines), 'Lines should be array');
  assert.strictEqual(simulationData.hexResult.originalLines.length, 6, 'Should have 6 lines');

  console.log(`\nDivination Lines:`);
  const lines = simulationData.hexResult.originalLines;
  lines.forEach((line, index) => {
    console.log(`Line ${index + 1}: ${line}`);
  });

  console.log(`\nBinary: ${simulationData.hexResult.originalBinary}`);
  console.log(`Has Changes: ${simulationData.hexResult.hasChange}`);

  console.log('\n✅ Example 3 test passed!');
});

test('Example 4: Interpreter only', async () => {
  console.log('\nExample 4: Interpreter Only');
  console.log('='.repeat(60));

  const interpreter = new HexagramInterpreter('./hexagrams_data.json');

  // Test getting hexagram by binary
  const hexagram = interpreter.getHexagramByBinary('111111');

  assert.ok(hexagram, 'Hexagram should exist');
  assert.strictEqual(hexagram.number, 1, 'Binary 111111 should be hexagram 1');
  assert.ok(hexagram.name_cn, 'Should have Chinese name');
  assert.ok(hexagram.judgement, 'Should have judgement text');

  console.log(`\nHexagram: ${hexagram.name_cn} (${hexagram.number})`);
  console.log(`\nJudgement: ${hexagram.judgement}`);

  // Test formatting with specific lines
  const text = interpreter.formatHexagramText(hexagram, [1, 3, 5]);
  assert.ok(text, 'Formatted text should exist');
  console.log(`\nFormatted with lines 1, 3, 5:`);
  console.log(text);

  // Test getting hexagram by number
  const hexagramByNumber = interpreter.getHexagramByNumber(64);
  assert.ok(hexagramByNumber, 'Hexagram 64 should exist');
  assert.strictEqual(hexagramByNumber.number, 64, 'Should be hexagram 64');
  console.log(`\nHexagram 64: ${hexagramByNumber.name_cn}`);

  console.log('\n✅ Example 4 test passed!');
});

test('Example 5: Custom hexagram', async () => {
  console.log('\nExample 5: Custom Hexagram');
  console.log('='.repeat(60));

  const iching = new IChing(false, './hexagrams_data.json');

  // Simulate a custom divination result
  const customResult = {
    originalBinary: '101010',
    changedBinary: '101011',
    originalLines: [7, 8, 7, 8, 7, 8],
    changingLines: [6],
    hasChange: true,
  };

  // Interpret the custom result
  const interpretation = (iching).interpreter.interpretDivinationResult(customResult);

  assert.ok(interpretation, 'Interpretation should exist');
  assert.ok(interpretation.originalHexagram, 'Should have original hexagram');
  assert.ok(interpretation.changedHexagram, 'Should have changed hexagram');
  assert.ok(Array.isArray(interpretation.changingLines), 'Changing lines should be array');

  console.log(`\nCustom Hexagram Result:`);
  console.log(`Original: ${interpretation.originalHexagram?.name_cn}`);
  console.log(`Changed: ${interpretation.changedHexagram?.name_cn}`);
  console.log(`Changing Lines: ${interpretation.changingLines.join(', ')}`);
  console.log(`\n${interpretation.originalText}`);

  console.log('\n✅ Example 5 test passed!');
});

test('Example 6: Batch divination', async () => {
  console.log('\nExample 6: Batch Divination');
  console.log('='.repeat(60));

  const iching = new IChing(false, './hexagrams_data.json');
  const questions = [
    "What about my career?",
    "What about my health?",
    "What about my relationships?",
    "What about my finances?",
  ];

  const results = [];

  for (const question of questions) {
    console.log(`\nDivining: ${question}`);
    const result = await iching.quickDivine(question);
    results.push({
      question,
      hexagram: result.interpretation.originalHexagram?.name_cn,
      lines: result.result.changingLines,
    });

    // Verify each result
    assert.ok(result, 'Each result should exist');
    assert.ok(result.interpretation.originalHexagram, 'Each should have hexagram');
  }

  console.log("\n" + "=".repeat(60));
  console.log("Batch Results Summary:");
  console.log("=".repeat(60));
  results.forEach((r, i) => {
    console.log(`\n${i + 1}. ${r.question}`);
    console.log(`   Hexagram: ${r.hexagram}, Changing Lines: ${r.lines.join(', ')}`);
  });

  assert.strictEqual(results.length, 4, 'Should have 4 results');

  console.log('\n✅ Example 6 test passed!');
});
