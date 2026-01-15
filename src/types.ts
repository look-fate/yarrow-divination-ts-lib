/**
 * Type definitions for I Ching Divination Library
 */

// Line values from Dayan divination
export type LineValue = 6 | 7 | 8 | 9;

/**
 * Line information with detailed breakdown
 */
export interface LineInfo {
  lineIndex: number;        // 1-6 (bottom to top)
  value: LineValue;         // 6, 7, 8, or 9
  changes: ChangeData[];    // Three changes that led to this line
}

/**
 * Data for a single change (揲四过程的一变)
 */
export interface ChangeData {
  left: number;         // Left pile after division
  right: number;        // Right pile after division
  leftRem: number;      // Remainder from left pile
  rightRem: number;     // Remainder from right pile
  removed: number;      // Total removed stalks
  newTotal: number;     // Remaining stalks
}

/**
 * Hexagram line information
 */
export interface HexagramLine {
  text: string;
  image: string;
}

/**
 * Hexagram structure containing all hexagram data
 */
export interface Hexagram {
  number: number;
  name_cn: string;
  trigrams: {
    upper: string;
    lower: string;
  };
  binary: string;
  judgement: string;
  judgement_detail: string;
  image: string;
  lines: Record<string, HexagramLine>;
}

/**
 * Trigram information
 */
export interface TrigramInfo {
  symbol: string;
  element: string;
}

/**
 * Hexagram data containing all 64 hexagrams and trigram info
 */
export interface HexagramData {
  hexagrams: Record<string, Hexagram>;
  trigrams?: Record<string, TrigramInfo>;
}

/**
 * Result of a single line calculation
 */
export interface LineResult {
  lineIdx: number;
  value: LineValue;
  changes: ChangeData[];
}

/**
 * Complete divination result from Dayan method
 */
export interface DivinationResult {
  hexResult: HexagramResult;
  processLog: LineResult[];
}

/**
 * Hexagram calculation result
 */
export interface HexagramResult {
  originalLines: LineValue[];      // Original line values [6,7,8,9,...]
  originalBinary: string;          // Original hexagram binary
  changedBinary: string;          // Changed hexagram binary
  changingLines: number[];        // Positions of changing lines (1-6)
  hasChange: boolean;              // Whether there are changing lines
}

/**
 * Individual hexagram information
 */
export interface HexagramInfo {
  hexagram: Hexagram;
  binary: string;
}

/**
 * Interpretation result
 */
export interface InterpretationResult {
  originalHexagram: Hexagram | null;
  changedHexagram: Hexagram | null;
  originalText: string;
  changedText: string;
  changingLines: number[];
  interpretationGuide: string;
}

/**
 * Binary to number mapping for 64 hexagrams
 */
export const BINARY_TO_NUMBER: Record<string, number> = {
  "111111": 1,  // 乾为天
  "000000": 2,  // 坤为地
  "010001": 3,  // 水雷屯
  "100010": 4,  // 山水蒙
  "010111": 5,  // 水天需
  "111010": 6,  // 天水讼
  "000010": 7,  // 地水师
  "010000": 8,  // 水地比
  "110111": 9,  // 风天小畜
  "111011": 10, // 天泽履
  "000111": 11, // 地天泰
  "111000": 12, // 天地否
  "111101": 13, // 天火同人
  "101111": 14, // 火天大有
  "000100": 15, // 地山谦
  "001000": 16, // 雷地豫
  "011001": 17, // 泽雷随
  "100110": 18, // 山风蛊
  "000011": 19, // 地泽临
  "110000": 20, // 风地观
  "101001": 21, // 火雷噬嗑
  "100101": 22, // 山火贲
  "100000": 23, // 山地剥
  "000001": 24, // 地雷复
  "111001": 25, // 天雷无妄
  "100111": 26, // 山天大畜
  "100001": 27, // 山雷颐
  "011110": 28, // 泽风大过
  "010010": 29, // 坎为水
  "101101": 30, // 离为火
  "011100": 31, // 泽山咸
  "001110": 32, // 雷风恒
  "111100": 33, // 天山遁
  "001111": 34, // 雷天大壮
  "101000": 35, // 火地晋
  "000101": 36, // 地火明夷
  "110101": 37, // 风火家人
  "101011": 38, // 火泽睽
  "010100": 39, // 水山蹇
  "001010": 40, // 雷水解
  "100011": 41, // 山泽损
  "110001": 42, // 风雷益
  "011111": 43, // 泽天夬
  "111110": 44, // 天风姤
  "011000": 45, // 泽地萃
  "000110": 46, // 地风升
  "011010": 47, // 泽水困
  "010110": 48, // 水风井
  "011101": 49, // 泽火革
  "101110": 50, // 火风鼎
  "001001": 51, // 震为雷
  "100100": 52, // 艮为山
  "110100": 53, // 风山渐
  "001011": 54, // 雷泽归妹
  "001101": 55, // 雷火丰
  "101100": 56, // 火山旅
  "110110": 57, // 巽为风
  "011011": 58, // 兑为泽
  "110010": 59, // 风水涣
  "010011": 60, // 水泽节
  "110011": 61, // 风泽中孚
  "001100": 62, // 雷山小过
  "010101": 63, // 水火既济
  "101010": 64, // 火水未济
};

/**
 * Position names for the six lines (bottom to top)
 */
export const POSITION_NAMES = ["初", "二", "三", "四", "五", "上"] as const;

/**
 * Line value descriptions
 */
export const LINE_DESCRIPTIONS: Record<LineValue, string> = {
  6: "老阴 (六) -> 变",
  7: "少阳 (七) -> 不变",
  8: "少阴 (八) -> 不变",
  9: "老阳 (九) -> 变",
};

/**
 * Yin and Yang line symbols
 */
export const LINE_SYMBOLS = {
  yin: "— —",
  yang: "———",
};
