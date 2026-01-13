/**
 * I Ching Divination System (周易占卜系统)
 *
 * Integrates all modules to provide complete I Ching divination functionality.
 * Combines Dayan divination method with hexagram interpretation.
 */

import { DayanDivination } from './dayanDivination.js';
import { HexagramInterpreter } from './hexagramInterpreter.js';
import type { HexagramResult, InterpretationResult } from './types.js';

export class IChing {
  private divination: DayanDivination;
  private interpreter: HexagramInterpreter;
  public verbose: boolean;

  /**
   * Initialize the I Ching divination system
   * @param verbose - Whether to display detailed process
   * @param dataPath - Path to hexagram data JSON file (optional)
   */
  constructor(verbose = true, dataPath?: string) {
    this.divination = new DayanDivination(verbose);
    if (dataPath) {
      this.interpreter = new HexagramInterpreter(dataPath);
    } else {
      this.interpreter = new HexagramInterpreter();
    }
    this.verbose = verbose;
  }

  /**
   * Perform complete divination with interpretation
   * @param question - Divination question (optional)
   * @returns Complete divination result with interpretation
   */
  async divine(question = ""): Promise<{
    result: HexagramResult;
    interpretation: InterpretationResult;
  }> {
    // 1. Calculate hexagram result
    const simulationData = this.divination.simulate();
    const divinationResult = simulationData.hexResult;

    // 2. Interpret hexagram
    const interpretation = this.interpreter.interpretDivinationResult(divinationResult);

    // 3. Display process if verbose
    if (this.verbose) {
      console.log("\n" + "=".repeat(60));
      console.log("开始起卦...");
      console.log("=".repeat(60));

      this.divination.playProcess(simulationData);

      console.log("\n" + "=".repeat(60));
      console.log("卦象解析...");
      console.log("=".repeat(60) + "\n");

      // Display hexagram info
      const originalHex = interpretation.originalHexagram;
      if (originalHex) {
        console.log(`本卦: ${originalHex.name_cn}卦 (第${originalHex.number}卦)`);
      }

      const changedHex = interpretation.changedHexagram;
      if (changedHex) {
        console.log(`之卦: ${changedHex.name_cn}卦 (第${changedHex.number}卦)`);
      }

      if (interpretation.changingLines.length > 0) {
        console.log(`变爻: 第${interpretation.changingLines.join(', ')}爻`);
      }

      console.log("\n" + interpretation.interpretationGuide);
      console.log("\n" + "-".repeat(60));
      console.log(interpretation.originalText);

      if (interpretation.changedText) {
        console.log("\n" + "-".repeat(60));
        console.log(interpretation.changedText);
      }

      console.log("\n" + "=".repeat(60));
    }

    return {
      result: divinationResult,
      interpretation,
    };
  }

  /**
   * Quick divination without detailed process
   * @param question - Divination question (optional)
   * @returns Complete divination result with interpretation
   */
  async quickDivine(question = ""): Promise<{
    result: HexagramResult;
    interpretation: InterpretationResult;
  }> {
    const originalVerbose = this.verbose;
    this.divination.verbose = false;
    this.verbose = false;

    try {
      const result = await this.divine(question);
      return result;
    } finally {
      this.divination.verbose = originalVerbose;
      this.verbose = originalVerbose;
    }
  }

  /**
   * Get hexagram by binary string
   * @param binary - Six-digit binary string
   * @returns Hexagram information or null
   */
  getHexagramByBinary(binary: string) {
    return this.interpreter.getHexagramByBinary(binary);
  }

  /**
   * Get hexagram by number
   * @param number - Hexagram number (1-64)
   * @returns Hexagram information or null
   */
  getHexagramByNumber(number: number) {
    return this.interpreter.getHexagramByNumber(number);
  }

  /**
   * Convert binary to hexagram number
   * @param binaryStr - Six-digit binary string
   * @returns Hexagram number or undefined
   */
  binaryToNumber(binaryStr: string) {
    return this.interpreter.binaryToNumber(binaryStr);
  }

  /**
   * Format hexagram text
   * @param hexagram - Hexagram data
   * @param includeLines - Lines to include
   * @returns Formatted text
   */
  formatHexagramText(hexagram: any, includeLines?: number[]) {
    return this.interpreter.formatHexagramText(hexagram, includeLines);
  }
}
