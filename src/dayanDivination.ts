/**
 * Dayan Divination Simulator (大衍筮法模拟器)
 *
 * Simulates the traditional Chinese I Ching divination method using yarrow stalks.
 * Generates hexagrams through three changes per line, six lines per hexagram.
 */

import type { ChangeData, DivinationResult, HexagramResult, LineResult, LineValue } from './types.js';
import { LINE_DESCRIPTIONS } from './types.js';

/**
 * DayanDivination class implements the traditional yarrow stalk divination method
 */
export class DayanDivination {
  private lines: LineValue[] = [];
  public verbose: boolean;

  constructor(verbose = true) {
    /**
     * Initialize the Dayan divination simulator
     * @param verbose - Whether to display detailed process
     */
    this.verbose = verbose;
  }

  /**
   * Human-like splitting of stalks using Gaussian distribution
   * Simulates the "分二" (division into two) step
   */
  private humanSplit(total: number): { left: number; right: number } {
    const half = total / 2;
    // Simulate human error with Gaussian distribution
    let left = Math.round(this.gaussRandom(half, 2.0));

    // Boundary correction: each pile must have at least 1 stalk
    if (left < 1) left = 1;
    if (left >= total) left = total - 1;

    const right = total - left;
    return { left, right };
  }

  /**
   * Generate random number using Gaussian distribution
   */
  private gaussRandom(mean: number, stdDev: number): number {
    // Box-Muller transformation
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();

    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stdDev + mean;
  }

  /**
   * Calculate the physical count remainder
   */
  private calculatePhysicalCount(count: number): number {
    const remainder = count % 4;
    return remainder === 0 ? 4 : remainder;
  }

  /**
   * Display the counting process (揲四)
   */
  private displayPhysicalCount(pileName: string, count: number): number {
    if (!this.verbose) {
      return this.calculatePhysicalCount(count);
    }

    const dots = Math.floor(count / 4);
    const remainder = count % 4 === 0 ? 4 : count % 4;

    console.log(`      [${pileName}手] 揲四计数: ${'.'.repeat(dots)} 剩 ${remainder} 策`);

    return this.calculatePhysicalCount(count);
  }

  /**
   * Calculate data for a single change (一变)
   */
  private calculateChange(currentTotal: number): ChangeData {
    // 1. 分二 - Divide into two
    const { left, right } = this.humanSplit(currentTotal);

    // 2. 挂一 - Hang one
    const rightHang = right - 1;
    const hangOne = 1;

    // 3. 揲四 - Count by fours
    const leftRem = this.calculatePhysicalCount(left);
    const rightRem = this.calculatePhysicalCount(rightHang);

    // 4. 归奇 - Take remainder
    const removed = hangOne + leftRem + rightRem;
    const newTotal = currentTotal - removed;

    return {
      left,
      right,
      leftRem,
      rightRem,
      removed,
      newTotal,
    };
  }

  /**
   * Calculate a single line (一爻) through three changes (三变)
   */
  private calculateLine(): { value: LineValue; changes: ChangeData[] } {
    let currentStalks = 49;
    const changes: ChangeData[] = [];

    for (let i = 0; i < 3; i++) {
      const changeData = this.calculateChange(currentStalks);
      changes.push(changeData);
      currentStalks = changeData.newTotal;
    }

    // After three changes, determine the line value
    const finalNum = Math.floor(currentStalks / 4) as LineValue;
    return { value: finalNum, changes };
  }

  /**
   * Execute the complete calculation without displaying the process
   */
  simulate(): DivinationResult {
    const lineData: LineResult[] = [];
    const finalLines: LineValue[] = [];

    for (let i = 1; i <= 6; i++) {
      const { value, changes } = this.calculateLine();
      finalLines.push(value);
      lineData.push({
        lineIdx: i,
        value,
        changes,
      });
    }

    this.lines = finalLines;
    const hexResult = this.getHexagramResult();

    return {
      hexResult,
      processLog: lineData,
    };
  }

  /**
   * Play back the entire divination process
   */
  playProcess(simulationData: DivinationResult): void {
    if (!this.verbose) return;

    console.log("\n" + "=".repeat(60));
    console.log("          大 衍 筮 法 · 全 过 程 模 拟");
    console.log("=".repeat(60));
    console.log("大衍之数五十，其用四十有九。");
    console.log("分而为二以象两，挂一以象三，");
    console.log("揲之以四以象四时，归奇于扐以象润。");
    console.log("=".repeat(60));

    const posNames = ["初", "二", "三", "四", "五", "上"];
    const processLog = simulationData.processLog;

    for (const lineStep of processLog) {
      const lineIdx = lineStep.lineIdx;
      const val = lineStep.value;
      const changes = lineStep.changes;

      console.log("\n" + "#".repeat(60));
      console.log(`###  正在演算：${posNames[lineIdx - 1]}爻  ###`);
      console.log("#".repeat(60));

      let currentTotal = 49;

      for (let changeIdx = 0; changeIdx < changes.length; changeIdx++) {
        const change = changes[changeIdx];

        console.log(`    < 第 ${lineIdx} 爻 - 第 ${changeIdx + 1} 变 >`);

        // Display: 分二
        console.log(`      [分二]  左手: ${change.left}  |  右手: ${change.right}  (总: ${currentTotal})`);

        // Display: 挂一
        console.log(`      [挂一]  取右一策，挂于左手小指`);

        // Display: 揲四
        this.displayPhysicalCount("左", change.left);
        this.displayPhysicalCount("右", change.right - 1);

        // Display: 归奇
        console.log(`      [归奇]  挂1 + 左余${change.leftRem} + 右余${change.rightRem} = 去掉 ${change.removed} 策`);
        console.log(`      [结余]  当前剩余: ${change.newTotal} 策`);
        console.log("-".repeat(60));

        currentTotal = change.newTotal;
      }

      // Display line result
      console.log(`  >>> ${posNames[lineIdx - 1]}爻 结果判定: 剩 ${currentTotal} 策 ÷ 4 = ${val}`);
      console.log(`  >>> 获得: ${LINE_DESCRIPTIONS[val]}`);
    }

    // Display final hexagram
    this.displayHexagram();
  }

  /**
   * Display the complete hexagram with visual representation
   */
  displayHexagram(): void {
    if (!this.verbose) return;

    console.log("\n\n");
    console.log("=".repeat(60));
    console.log(`${"【 本 卦 】".padStart(30)}`);
    console.log("=".repeat(60));

    // Display from top to bottom
    for (let i = 5; i >= 0; i--) {
      const num = this.lines[i];
      const posName = ["初", "二", "三", "四", "五", "上"][i];

      // Define symbols
      const yin = "— —";
      const yang = "———";

      let left = "";
      let name = "";

      if (num === 6) {
        left = `${yin} x`;
        name = "老阴";
      } else if (num === 7) {
        left = `${yang}  `;
        name = "少阳";
      } else if (num === 8) {
        left = `${yin}  `;
        name = "少阴";
      } else if (num === 9) {
        left = `${yang} o`;
        name = "老阳";
      }

      const label = `${posName}${num % 2 !== 0 ? '九' : '六'}:`;
      console.log(`${label.padEnd(4)} ${left.padEnd(9)} (${name})`);
    }

    console.log("=".repeat(60));
  }

  /**
   * Get the hexagram result
   */
  getHexagramResult(): HexagramResult {
    const originalBinary = this.lines
      .map(val => (val === 7 || val === 9 ? '1' : '0'))
      .join('');

    const changedBinary = this.lines
      .map(val => {
        if (val === 6) return '1'; // 老阴变阳
        if (val === 9) return '0'; // 老阳变阴
        return val === 7 ? '1' : '0'; // 少阳少阴不变
      })
      .join('');

    const changingLines: number[] = [];
    this.lines.forEach((val, idx) => {
      if (val === 6 || val === 9) {
        changingLines.push(idx + 1);
      }
    });

    return {
      originalLines: [...this.lines],
      originalBinary,
      changedBinary,
      changingLines,
      hasChange: changingLines.length > 0,
    };
  }

  /**
   * Run the complete divination process (backward compatibility)
   */
  run(): HexagramResult {
    const data = this.simulate();
    if (this.verbose) {
      this.playProcess(data);
    }
    return data.hexResult;
  }

  /**
   * Get the current lines
   */
  getLines(): LineValue[] {
    return [...this.lines];
  }
}
