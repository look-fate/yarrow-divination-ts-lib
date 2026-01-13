/**
 * Yarrow Divination TypeScript Library
 *
 * A complete I Ching divination library based on the traditional Dayan method.
 * Supports hexagram generation, interpretation, and Chinese philosophical texts.
 */

// Export all classes
export { DayanDivination } from './dayanDivination.js';
export { HexagramInterpreter } from './hexagramInterpreter.js';
export { IChing } from './iching.js';

// Export all types
export type {
  LineValue,
  LineInfo,
  ChangeData,
  HexagramLine,
  Hexagram,
  HexagramData,
  LineResult,
  DivinationResult,
  HexagramResult,
  HexagramInfo,
  InterpretationResult,
} from './types.js';

// Export constants
export {
  BINARY_TO_NUMBER,
  POSITION_NAMES,
  LINE_DESCRIPTIONS,
  LINE_SYMBOLS,
} from './types.js';

/**
 * Quick start example:
 *
 * ```typescript
 * import { IChing } from 'yarrow-divination';
 *
 * // Create I Ching instance
 * const iching = new IChing(true); // true for verbose mode
 *
 * // Perform divination
 * const result = await iching.divine("What is my future?");
 *
 * console.log('Hexagram:', result.interpretation.originalHexagram?.name_cn);
 * console.log('Changing lines:', result.result.changingLines);
 * ```
 */

/**
 * For non-verbose quick divination:
 *
 * ```typescript
 * import { IChing } from 'yarrow-divination';
 *
 * const iching = new IChing(false); // false for quiet mode
 * const result = await iching.quickDivine("Will I succeed?");
 *
 * console.log(result.interpretation.originalText);
 * ```
 */
