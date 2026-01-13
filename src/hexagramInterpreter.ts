/**
 * Hexagram Interpreter (卦象解析模块)
 *
 * Responsible for looking up corresponding 64-hexagram information based on binary hexagrams
 * and extracting related text content.
 */

import type { Hexagram, HexagramData, HexagramResult, InterpretationResult } from './types.js';
import { BINARY_TO_NUMBER } from './types.js';
import * as fs from 'fs';
import * as path from 'path';

export class HexagramInterpreter {
  private hexagramsData: Record<string, Hexagram> = {};

  /**
   * Initialize the hexagram interpreter
   * @param dataPath - Path to hexagram data JSON file (optional)
   */
  constructor(dataPath?: string) {
    if (dataPath) {
      this.loadDataSync(dataPath);
    } else {
      // Try to load from default location
      this.loadDataFromDefault();
    }
  }

  /**
   * Load hexagram data from default location
   */
  private loadDataFromDefault(): void {
    try {
      // Try to load from project root or src directory
      const possiblePaths = [
        path.join(process.cwd(), 'hexagrams_data.json'),
        path.join(process.cwd(), 'src', 'hexagrams_data.json'),
        path.join(__dirname, '..', 'hexagrams_data.json'),
        path.join(__dirname, 'hexagrams_data.json'),
      ];

      for (const p of possiblePaths) {
        if (fs.existsSync(p)) {
          const data = JSON.parse(fs.readFileSync(p, 'utf-8')) as HexagramData;
          this.hexagramsData = data.hexagrams || {};
          return;
        }
      }

      console.warn('Warning: Could not find hexagrams_data.json in default locations');
    } catch (error) {
      console.warn('Warning: Could not load hexagram data from default location');
    }
  }

  /**
   * Load hexagram data synchronously
   */
  loadDataSync(dataPath: string): void {
    try {
      const resolvedPath = path.resolve(dataPath);
      const fileContent = fs.readFileSync(resolvedPath, 'utf-8');
      const data: HexagramData = JSON.parse(fileContent);
      this.hexagramsData = data.hexagrams || {};
    } catch (error) {
      console.error(`Error loading hexagram data: ${error}`);
    }
  }

  /**
   * Convert binary hexagram to number
   * @param binaryStr - Six-digit binary string
   * @returns Hexagram number (1-64), or undefined if not found
   */
  binaryToNumber(binaryStr: string): number | undefined {
    return BINARY_TO_NUMBER[binaryStr];
  }

  /**
   * Get hexagram information by number
   * @param number - Hexagram number (1-64)
   * @returns Hexagram information, or null if not found
   */
  getHexagramByNumber(number: number): Hexagram | null {
    return this.hexagramsData[number.toString()] || null;
  }

  /**
   * Get hexagram information by binary string
   * @param binaryStr - Six-digit binary string
   * @returns Hexagram information, or null if not found
   */
  getHexagramByBinary(binaryStr: string): Hexagram | null {
    const number = this.binaryToNumber(binaryStr);
    if (number === undefined) {
      return null;
    }
    return this.getHexagramByNumber(number);
  }

  /**
   * Format hexagram text for display
   * @param hexagramData - Hexagram data dictionary
   * @param includeLines - Array of line numbers to include, e.g., [1,3,5]
   * @returns Formatted text string
   */
  formatHexagramText(hexagramData: Hexagram | null, includeLines?: number[]): string {
    if (!hexagramData) {
      return "未找到卦象数据";
    }

    const textParts: string[] = [];

    // Basic information
    textParts.push(`【${hexagramData.name_cn}卦】`);
    textParts.push(`卦序: 第${hexagramData.number}卦`);

    // Judgement
    const judgement = hexagramData.judgement;
    if (judgement) {
      textParts.push(`\n卦辞: ${judgement}`);
    }

    // Judgement detail
    const judgementDetail = hexagramData.judgement_detail;
    if (judgementDetail) {
      textParts.push(`${judgementDetail}`);
    }

    // Image
    const image = hexagramData.image;
    if (image) {
      textParts.push(`\n${image}`);
    }

    // Line texts (if specified)
    if (includeLines && includeLines.length > 0 && hexagramData.lines) {
      textParts.push("\n相关爻辞:");
      for (const lineNum of includeLines) {
        const lineData = hexagramData.lines[lineNum.toString()];
        if (lineData) {
          textParts.push(`  ${lineData.text}`);
          textParts.push(`  ${lineData.image}`);
        }
      }
    }

    return textParts.join('\n');
  }

  /**
   * Interpret the result of Dayan divination
   * @param divinationResult - Result from DayanDivination
   * @returns Interpretation result
   */
  interpretDivinationResult(divinationResult: HexagramResult): InterpretationResult {
    const originalBinary = divinationResult.originalBinary;
    const changedBinary = divinationResult.changedBinary;
    const changingLines = divinationResult.changingLines;

    // Get hexagram data
    const originalHex = this.getHexagramByBinary(originalBinary);
    const changedHex = divinationResult.hasChange
      ? this.getHexagramByBinary(changedBinary)
      : null;

    // Determine text content based on number of changing lines
    let originalText = "";
    let changedText = "";
    let guide = "";

    if (changingLines.length === 0) {
      // No changing lines: use original hexagram judgement
      originalText = this.formatHexagramText(originalHex, undefined);
      guide = "六爻安静，无变卦。以本卦卦辞断之。";
    } else if (changingLines.length === 1) {
      // One changing line: use that line's text
      originalText = this.formatHexagramText(originalHex, changingLines);
      guide = `一爻动（第${changingLines[0]}爻）。以本卦变爻爻辞断之。`;
    } else if (changingLines.length === 2) {
      // Two changing lines: use both, with upper line as primary
      originalText = this.formatHexagramText(originalHex, changingLines);
      guide = `二爻动（第${changingLines.join(',')}爻）。以本卦二变爻之辞占，上爻为主。`;
    } else if (changingLines.length === 3) {
      // Three changing lines: use both hexagrams' judgements
      originalText = this.formatHexagramText(originalHex, undefined);
      if (changedHex) {
        changedText = this.formatHexagramText(changedHex, undefined);
      }
      guide = "三爻动。以本卦与之卦卦辞合占。";
    } else {
      // Multiple changing lines: use changed hexagram judgement as primary
      if (changedHex) {
        changedText = this.formatHexagramText(changedHex, undefined);
      }
      guide = `变爻多达${changingLines.length}个。以之卦卦辞为主。`;
    }

    return {
      originalHexagram: originalHex,
      changedHexagram: changedHex,
      originalText,
      changedText,
      changingLines,
      interpretationGuide: guide,
    };
  }
}
