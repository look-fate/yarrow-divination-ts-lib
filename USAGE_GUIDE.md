# 使用指南 / Usage Guide

## 快速开始 / Quick Start

### 安装和运行 / Installation & Running

```bash
# 1. 进入项目目录
cd yarrow-divination-ts-lib

# 2. 安装依赖
pnpm install

# 3. 开发模式运行
pnpm dev

# 4. 构建生产版本
pnpm build
```

### 在浏览器中使用 / Usage in Browser

打开 `http://localhost:5173` (默认Vite端口)

### 在Node.js项目中使用 / Using in Node.js Project

```typescript
import { IChing } from 'yarrow-divination-ts-lib';

const iching = new IChing();
const result = await iching.quickDivine();

console.log(result.interpretation.originalText);
```

## API 详细用法 / Detailed API Usage

### 1. IChing 类 / IChing Class

最常用的主类，整合了起卦和解卦功能。

```typescript
import { IChing } from './src/index';

const iching = new IChing(
  verbose = true,    // 是否显示详细过程
  dataPath = '/hexagrams_data.json'  // 卦象数据路径
);
```

#### 1.1 divine(question?: string)

执行完整占卜，包含详细过程显示。

```typescript
const result = await iching.divine("我的事业发展如何？");

console.log(result.interpretation.originalHexagram?.name_cn);
// 输出: "乾" 或其他卦名

console.log(result.result.originalBinary);
// 输出: "111111" 或其他二进制
```

#### 1.2 quickDivine(question?: string)

快速占卜，不显示详细过程。

```typescript
const result = await iching.quickDivine("这个决定正确吗？");

// 直接获取结果
console.log(result.interpretation.originalText);
// 输出完整的卦辞和爻辞
```

#### 1.3 getHexagramByBinary(binary: string)

根据二进制获取卦象信息。

```typescript
const hexagram = iching.getHexagramByBinary('111111');

if (hexagram) {
  console.log(hexagram.name_cn);  // "乾"
  console.log(hexagram.judgement); // "乾：元，亨，利，贞。"
}
```

#### 1.4 getHexagramByNumber(number: number)

根据卦序获取卦象信息。

```typescript
const hexagram = iching.getHexagramByNumber(1);

if (hexagram) {
  console.log(hexagram.name_cn);  // "乾"
  console.log(hexagram.binary);   // "111111"
}
```

### 2. DayanDivination 类 / DayanDivination Class

纯粹的大衍筮法起卦引擎，不包含卦象解释。

```typescript
import { DayanDivination } from './src/index';

const divination = new DayanDivination(verbose = true);
```

#### 2.1 simulate()

执行计算但不显示过程。

```typescript
const data = divination.simulate();

console.log(data.hexResult.originalBinary);
// 输出: "101010" 这样的二进制

console.log(data.processLog);
// 包含每一爻的详细计算过程
```

#### 2.2 run()

运行完整过程并显示详情。

```typescript
const result = divination.run();

// 自动显示起卦过程
// 返回最终的卦象结果
```

#### 2.3 getHexagramResult()

获取计算的卦象结果。

```typescript
const hexagram = divination.getHexagramResult();

console.log(hexagram.originalLines);
// 输出: [7, 8, 7, 8, 7, 8] (爻值)

console.log(hexagram.changingLines);
// 输出: [1, 3, 5] (变爻位置)
```

### 3. HexagramInterpreter 类 / HexagramInterpreter Class

纯粹的卦象解析器，不包含起卦功能。

```typescript
import { HexagramInterpreter } from './src/index';

const interpreter = new HexagramInterpreter(
  dataPath = '/hexagrams_data.json'
);
```

#### 3.1 getHexagramByBinary(binaryStr: string)

```typescript
const hexagram = interpreter.getHexagramByBinary('111111');
// 返回完整卦象数据
```

#### 3.2 getHexagramByNumber(number: number)

```typescript
const hexagram = interpreter.getHexagramByNumber(1);
// 返回第1卦（乾卦）
```

#### 3.3 formatHexagramText(hexagram, includeLines?)

格式化卦象文本。

```typescript
const hexagram = interpreter.getHexagramByNumber(1);

// 格式化完整卦象
const fullText = interpreter.formatHexagramText(hexagram);

// 格式化特定爻
const withLines = interpreter.formatHexagramText(hexagram, [1, 3, 5]);
```

#### 3.4 interpretDivinationResult(divinationResult)

解释起卦结果。

```typescript
const divinationResult = {
  originalBinary: '111111',
  changedBinary: '111110',
  changingLines: [6],
  hasChange: true,
  originalLines: [7, 8, 7, 8, 7, 9]
};

const interpretation = interpreter.interpretDivinationResult(divinationResult);

console.log(interpretation.originalText);
// 输出本卦的解释文本
```

## 数据结构 / Data Structures

### 爻值类型 / LineValue Type

```typescript
type LineValue = 6 | 7 | 8 | 9;

// 6 - 老阴 (Old Yin) - 变爻，变为阳
// 7 - 少阳 (Young Yang) - 不变
// 8 - 少阴 (Young Yin) - 不变
// 9 - 老阳 (Old Yang) - 变爻，变为阴
```

### 卦象结果 / HexagramResult

```typescript
interface HexagramResult {
  originalLines: LineValue[];      // [7, 8, 7, 8, 7, 8]
  originalBinary: string;          // "101010"
  changedBinary: string;          // "101011" (如果有变爻)
  changingLines: number[];         // [1, 3, 5] (变爻位置，1-6)
  hasChange: boolean;             // true/false
}
```

### 卦象数据 / Hexagram Data

```typescript
interface Hexagram {
  number: number;                 // 1-64
  name_cn: string;               // "乾"
  trigrams: {
    upper: string;               // "乾"
    lower: string;               // "乾"
  };
  binary: string;                // "111111"
  judgement: string;             // "乾：元，亨，利，贞。"
  judgement_detail: string;      // 彖传
  image: string;                // 象传
  lines: Record<string, {       // 六爻爻辞
    text: string;               // "初九：潜龙，勿用。"
    image: string;             // "《象》曰：..."
  }>;
}
```

## 实用示例 / Practical Examples

### 示例 1: 简单占卜 / Example 1: Simple Divination

```typescript
import { IChing } from './src/index';

async function simpleDivination() {
  const iching = new IChing(false);
  const result = await iching.quickDivine("今天运势如何？");

  console.log(`本卦: ${result.interpretation.originalHexagram?.name_cn}`);
  console.log(`解释: ${result.interpretation.originalText}`);
}

simpleDivination();
```

### 示例 2: 多次占卜 / Example 2: Multiple Divinations

```typescript
import { IChing } from './src/index';

async function multipleDivinations() {
  const iching = new IChing(false);
  const questions = [
    "事业发展",
    "感情状况",
    "健康状况",
    "财运如何"
  ];

  for (const question of questions) {
    console.log(`\n=== ${question} ===`);
    const result = await iching.quickDivine(question);
    console.log(result.interpretation.originalHexagram?.name_cn);
  }
}

multipleDivinations();
```

### 示例 3: 自定义二进制解读 / Example 3: Custom Binary Interpretation

```typescript
import { HexagramInterpreter } from './src/index';

function customHexagramExample() {
  const interpreter = new HexagramInterpreter();

  // 解读自定义卦象
  const customBinary = '110001'; // 巽上坤下，風地观

  const hexagram = interpreter.getHexagramByBinary(customBinary);

  if (hexagram) {
    console.log(`卦名: ${hexagram.name_cn}`);
    console.log(`卦辞: ${hexagram.judgement}`);
    console.log(`二进制: ${hexagram.binary}`);
  }
}

customHexagramExample();
```

### 示例 4: 显示起卦过程 / Example 4: Show Divination Process

```typescript
import { IChing } from './src/index';

async function detailedDivination() {
  const iching = new IChing(true); // 开启详细模式

  const result = await iching.divine("重要决定");

  // 将会显示:
  // - 分二过程
  // - 挂一过程
  // - 揲四过程
  // - 归奇过程
  // - 最终卦象
}

detailedDivination();
```

### 示例 5: 批量占卜分析 / Example 5: Batch Analysis

```typescript
import { IChing } from './src/index';

async function batchAnalysis() {
  const iching = new IChing(false);
  const results: any[] = [];

  // 执行5次占卜
  for (let i = 0; i < 5; i++) {
    const result = await iching.quickDivine();
    results.push({
      hexagram: result.interpretation.originalHexagram?.name_cn,
      binary: result.result.originalBinary,
      changes: result.result.changingLines.length
    });
  }

  // 分析结果
  console.log("占卜统计:");
  results.forEach((r, i) => {
    console.log(`${i + 1}. ${r.hexagram} (${r.binary}) - ${r.changes}个变爻`);
  });
}

batchAnalysis();
```

## 解读规则 / Interpretation Rules

### 变爻数量与解读方式 / Changing Lines & Interpretation

| 变爻数量 | 解读方式 | 说明 |
|---------|---------|------|
| 0个 | 本卦卦辞 | 六爻安静，无变卦 |
| 1个 | 变爻爻辞 | 以本卦变爻爻辞断之 |
| 2个 | 两变爻辞 | 以二变爻之辞占，上爻为主 |
| 3个 | 本卦+之卦卦辞 | 以本卦与之卦卦辞合占 |
| 4+个 | 之卦卦辞 | 变爻多达X个，以之卦卦辞为主 |

### 爻值含义 / Line Value Meanings

| 爻值 | 名称 | 性质 | 是否变爻 |
|------|------|------|---------|
| 6 | 老阴 | 阴爻 | ✅ 变为阳 |
| 7 | 少阳 | 阳爻 | ❌ 不变 |
| 8 | 少阴 | 阴爻 | ❌ 不变 |
| 9 | 老阳 | 阳爻 | ✅ 变为阴 |

## 注意事项 / Important Notes

### 1. 异步操作 / Async Operations

所有占卜方法都是异步的，需要使用 `await`：

```typescript
// ❌ 错误
const result = iching.quickDivine();

// ✅ 正确
const result = await iching.quickDivine();
```

### 2. 数据文件 / Data File

确保 `hexagrams_data.json` 文件在正确位置：
- 开发环境: `public/hexagrams_data.json`
- 构建后: `dist/hexagrams_data.json`

### 3. 浏览器兼容性 / Browser Compatibility

```typescript
// 需要在浏览器环境中运行
if (typeof window !== 'undefined') {
  const result = await iching.divine();
}
```

### 4. 错误处理 / Error Handling

```typescript
try {
  const result = await iching.quickDivine("我的问题");
  console.log(result.interpretation.originalText);
} catch (error) {
  console.error("占卜出错:", error);
}
```

## 常见问题 / FAQ

### Q: 如何修改卦象数据？
A: 编辑 `public/hexagrams_data.json` 文件，然后重新构建。

### Q: 如何添加新的解读规则？
A: 修改 `hexagramInterpreter.ts` 中的 `interpretDivinationResult` 方法。

### Q: 如何自定义起卦算法？
A: 修改 `dayanDivination.ts` 中的 `calculateChange` 和 `calculateLine` 方法。

### Q: 如何在React项目中使用？
A: 安装依赖后，直接导入使用：
```typescript
import { IChing } from 'yarrow-divination-ts-lib';

function DivinationComponent() {
  const [result, setResult] = useState(null);

  const performDivination = async () => {
    const iching = new IChing(false);
    const res = await iching.quickDivine();
    setResult(res);
  };

  return (
    <div>
      <button onClick={performDivination}>起卦</button>
      {result && <pre>{result.interpretation.originalText}</pre>}
    </div>
  );
}
```

## 更多资源 / More Resources

- [README.md](./README.md) - 项目概述
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - 项目总结
- [src/examples.ts](./src/examples.ts) - 更多示例
- [src/demo.ts](./src/demo.ts) - 演示程序
