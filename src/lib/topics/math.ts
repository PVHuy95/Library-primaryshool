/**
 * Bộ sinh đề Toán tự động bám theo chương trình GDPT 2018 (lớp 1–5).
 * Mỗi hàm `make...` sinh một câu hỏi dựa trên lớp và bộ sinh ngẫu nhiên.
 */
import { formatNumber as fmt } from '../format';
import { BLANK, generatorTopic } from '../question-utils';
import type { Rng } from '../random';
import type { Grade, Question, Topic } from '../types';

const MINUS = '–';

function compareSign(a: number, b: number): string {
  if (a > b) return '>';
  return a < b ? '<' : '=';
}

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/** Viết phân số ở dạng tối giản; nếu mẫu bằng 1 thì viết số tự nhiên. */
function reducedFraction(numerator: number, denominator: number): string {
  const divisor = gcd(numerator, denominator);
  const n = numerator / divisor;
  const d = denominator / divisor;
  return d === 1 ? `${n}` : `${n}/${d}`;
}

function properFraction(rng: Rng, maxDenominator = 9): [number, number] {
  const d = rng.int(2, maxDenominator);
  return [rng.int(1, d - 1), d];
}

// ---------------------------------------------------------------------------
// Cộng, trừ
// ---------------------------------------------------------------------------

const ADD_SUB_RANGE: Record<2 | 3 | 4, { min: number; max: number }> = {
  2: { min: 5, max: 100 },
  3: { min: 100, max: 10_000 },
  4: { min: 1000, max: 1_000_000 },
};

/** Lớp 1: cộng trừ trong phạm vi 10 hoặc phạm vi 100 không nhớ. */
function grade1Operands(rng: Rng): [number, number] {
  if (rng.bool()) {
    const a = rng.int(0, 10);
    return [a, rng.int(0, 10 - a)];
  }
  const tensA = rng.int(1, 8);
  const tensB = rng.int(0, 9 - tensA);
  const unitsA = rng.int(0, 9);
  const unitsB = rng.int(0, 9 - unitsA);
  return [tensA * 10 + unitsA, tensB * 10 + unitsB];
}

function makeAddSub(grade: Grade, rng: Rng): Question {
  const isAdd = rng.bool();

  if (grade === 5) {
    // Tính bằng số nguyên (phần trăm) để tránh sai số dấu phẩy động.
    let a = rng.int(100, 99_999);
    let b = rng.int(100, 99_999);
    if (!isAdd && a < b) [a, b] = [b, a];
    const result = isAdd ? a + b : a - b;
    return {
      prompt: `${fmt(a / 100, 2)} ${isAdd ? '+' : MINUS} ${fmt(b / 100, 2)} = ${BLANK}`,
      answer: fmt(result / 100, 2),
    };
  }

  let a: number;
  let b: number;
  if (grade === 1) {
    [a, b] = grade1Operands(rng);
  } else {
    const { min, max } = ADD_SUB_RANGE[grade];
    a = rng.int(min, max - min);
    b = rng.int(min, max - a);
  }
  const sum = a + b;
  return isAdd
    ? { prompt: `${fmt(a)} + ${fmt(b)} = ${BLANK}`, answer: fmt(sum) }
    : { prompt: `${fmt(sum)} ${MINUS} ${fmt(b)} = ${BLANK}`, answer: fmt(a) };
}

// ---------------------------------------------------------------------------
// So sánh số
// ---------------------------------------------------------------------------

const COMPARE_MAX: Record<1 | 2 | 3 | 4, number> = { 1: 100, 2: 1000, 3: 100_000, 4: 1_000_000_000 };

function makeCompare(grade: Grade, rng: Rng): Question {
  if (grade === 5) {
    if (rng.bool(0.15)) {
      const tenths = rng.int(11, 999);
      return {
        prompt: `${fmt(tenths / 10, 1)} ${BLANK} ${fmt(tenths / 10, 2, false)}`,
        answer: '=',
      };
    }
    const a = rng.int(100, 9999);
    const b = Math.max(1, a + rng.int(-60, 60));
    return { prompt: `${fmt(a / 100, 2)} ${BLANK} ${fmt(b / 100, 2)}`, answer: compareSign(a, b) };
  }

  const max = COMPARE_MAX[grade];
  const a = rng.int(0, max);
  let b: number;
  if (rng.bool(0.1)) {
    b = a;
  } else if (rng.bool()) {
    b = rng.int(0, max);
  } else {
    // Hai số gần nhau để học sinh phải so sánh từng hàng.
    const delta = rng.int(1, Math.max(1, Math.floor(max / 100)));
    b = Math.min(max, Math.max(0, a + (rng.bool() ? delta : -delta)));
  }
  return { prompt: `${fmt(a)} ${BLANK} ${fmt(b)}`, answer: compareSign(a, b) };
}

// ---------------------------------------------------------------------------
// Nhân, chia
// ---------------------------------------------------------------------------

/** Trả về [thừa số, số chia] sao cho tích = thừa số × số chia. */
function mulDivOperands(grade: Exclude<Grade, 5>, rng: Rng): [number, number] {
  switch (grade) {
    case 1:
    case 2:
      return [rng.int(1, 10), rng.pick([2, 5])];
    case 3:
      return rng.bool() ? [rng.int(1, 10), rng.int(2, 9)] : [rng.int(11, 999), rng.int(2, 9)];
    case 4:
      return rng.bool() ? [rng.int(100, 9999), rng.int(2, 9)] : [rng.int(100, 999), rng.int(11, 99)];
  }
}

function makeDecimalMulDiv(rng: Rng): Question {
  const tenths = rng.int(11, 999);
  const value = tenths / 10;
  if (rng.bool(0.25)) {
    const power = rng.pick([10, 100, 1000]);
    return { prompt: `${fmt(value, 1)} × ${fmt(power)} = ${BLANK}`, answer: fmt((tenths * power) / 10, 1) };
  }
  const multiplier = rng.int(2, 9);
  const product = (tenths * multiplier) / 10;
  return rng.bool()
    ? { prompt: `${fmt(value, 1)} × ${multiplier} = ${BLANK}`, answer: fmt(product, 1) }
    : { prompt: `${fmt(product, 1)} : ${multiplier} = ${BLANK}`, answer: fmt(value, 1) };
}

function makeMulDiv(grade: Grade, rng: Rng): Question {
  if (grade === 5) return makeDecimalMulDiv(rng);

  const [factor, divisor] = mulDivOperands(grade, rng);
  const product = factor * divisor;
  if (rng.bool()) {
    const [x, y] = rng.bool() ? [factor, divisor] : [divisor, factor];
    return { prompt: `${fmt(x)} × ${fmt(y)} = ${BLANK}`, answer: fmt(product) };
  }
  return { prompt: `${fmt(product)} : ${fmt(divisor)} = ${BLANK}`, answer: fmt(factor) };
}

// ---------------------------------------------------------------------------
// Tìm x
// ---------------------------------------------------------------------------

const FIND_X_MAX: Record<Grade, number> = { 1: 20, 2: 100, 3: 1000, 4: 100_000, 5: 1_000_000 };

function makeFindX(grade: Grade, rng: Rng): Question {
  const max = FIND_X_MAX[grade];
  const maxFactor = grade >= 4 ? 99 : 9;
  const kindCount = grade >= 3 ? 7 : 4;
  const result = (equation: string, x: number): Question => ({
    prompt: equation,
    answer: `x = ${fmt(x)}`,
  });

  switch (rng.int(0, kindCount - 1)) {
    case 0: {
      const x = rng.int(1, max / 2);
      const a = rng.int(1, max / 2);
      return result(`x + ${fmt(a)} = ${fmt(x + a)}`, x);
    }
    case 1: {
      const x = rng.int(1, max / 2);
      const a = rng.int(1, max / 2);
      return result(`${fmt(a)} + x = ${fmt(x + a)}`, x);
    }
    case 2: {
      const x = rng.int(2, max);
      const a = rng.int(1, x - 1);
      return result(`x ${MINUS} ${fmt(a)} = ${fmt(x - a)}`, x);
    }
    case 3: {
      const a = rng.int(2, max);
      const x = rng.int(1, a - 1);
      return result(`${fmt(a)} ${MINUS} x = ${fmt(a - x)}`, x);
    }
    case 4: {
      const a = rng.int(2, maxFactor);
      const x = rng.int(2, Math.floor(max / a));
      return result(`x × ${fmt(a)} = ${fmt(x * a)}`, x);
    }
    case 5: {
      const a = rng.int(2, maxFactor);
      const quotient = rng.int(2, Math.floor(max / a));
      return result(`x : ${fmt(a)} = ${fmt(quotient)}`, quotient * a);
    }
    default: {
      const x = rng.int(2, maxFactor);
      const quotient = rng.int(2, Math.floor(max / x));
      return result(`${fmt(x * quotient)} : x = ${fmt(quotient)}`, x);
    }
  }
}

// ---------------------------------------------------------------------------
// Dãy số
// ---------------------------------------------------------------------------

function makeSequence(grade: Grade, rng: Rng): Question {
  const config =
    grade === 1
      ? { steps: [1, 2, 5, 10], max: 100 }
      : grade === 2
        ? { steps: [2, 3, 4, 5, 10, 100], max: 1000 }
        : { steps: [5, 10, 25, 50, 100, 500, 1000], max: 10_000 };
  const length = 6;
  const step = rng.pick(config.steps);
  const start = rng.int(0, config.max - step * (length - 1));
  const terms = Array.from({ length }, (_, index) => start + index * step);
  if (rng.bool(0.3)) terms.reverse();

  const hidden = new Set(rng.sample([1, 2, 3, 4, 5], grade === 1 ? 1 : 2));
  return {
    prompt: terms.map((term, index) => (hidden.has(index) ? BLANK : fmt(term))).join('; '),
    answer: terms
      .filter((_, index) => hidden.has(index))
      .map((term) => fmt(term))
      .join('; '),
  };
}

// ---------------------------------------------------------------------------
// Giá trị biểu thức
// ---------------------------------------------------------------------------

function makeExpression(grade: Grade, rng: Rng): Question {
  const big = grade <= 3 ? 100 : grade === 4 ? 1000 : 10_000;
  const small = grade <= 3 ? 9 : grade === 4 ? 20 : 50;
  const templates: Array<() => [string, number]> = [
    () => {
      const [a, b, c] = [rng.int(1, big), rng.int(2, big), rng.int(2, small)];
      return [`${fmt(a)} + ${fmt(b)} × ${c}`, a + b * c];
    },
    () => {
      const [a, c] = [rng.int(2, big), rng.int(2, small)];
      const b = rng.int(1, a * c - 1);
      return [`${fmt(a)} × ${c} ${MINUS} ${fmt(b)}`, a * c - b];
    },
    () => {
      const [a, b, c] = [rng.int(1, big), rng.int(1, big), rng.int(2, small)];
      return [`(${fmt(a)} + ${fmt(b)}) × ${c}`, (a + b) * c];
    },
    () => {
      const a = rng.int(2, big);
      const b = rng.int(1, a - 1);
      const c = rng.int(2, small);
      return [`(${fmt(a)} ${MINUS} ${fmt(b)}) × ${c}`, (a - b) * c];
    },
    () => {
      const [c, quotient, b] = [rng.int(2, small), rng.int(2, big), rng.int(1, big)];
      return [`${fmt(c * quotient)} : ${c} + ${fmt(b)}`, quotient + b];
    },
    () => {
      const [c, quotient] = [rng.int(2, small), rng.int(2, big)];
      const total = c * quotient;
      const a = rng.int(1, total - 1);
      return [`(${fmt(a)} + ${fmt(total - a)}) : ${c}`, quotient];
    },
    () => {
      const [b, c] = [rng.int(2, big), rng.int(2, small)];
      const a = b * c + rng.int(1, big);
      return [`${fmt(a)} ${MINUS} ${fmt(b)} × ${c}`, a - b * c];
    },
  ];
  const [expression, value] = rng.pick(templates)();
  return { prompt: `${expression} = ${BLANK}`, answer: fmt(value) };
}

// ---------------------------------------------------------------------------
// Toán có lời văn
// ---------------------------------------------------------------------------

const NAMES = ['An', 'Bình', 'Lan', 'Mai', 'Minh', 'Hoa', 'Nam', 'Hà', 'Tùng', 'Linh', 'Khôi', 'Ngọc'];
const ITEMS = ['quả táo', 'viên bi', 'cái kẹo', 'quyển vở', 'bông hoa', 'cái bút chì', 'nhãn vở'];
const GIVERS = ['mẹ', 'bố', 'bà', 'ông', 'cô giáo', 'anh trai'];

interface WordProblemTemplate {
  grades: readonly Grade[];
  make(grade: Grade, rng: Rng): Question;
}

const WORD_PROBLEMS: readonly WordProblemTemplate[] = [
  {
    grades: [1, 2],
    make: (grade, rng) => {
      const max = grade === 1 ? 10 : 100;
      const [name, item, giver] = [rng.pick(NAMES), rng.pick(ITEMS), rng.pick(GIVERS)];
      const a = rng.int(1, max - 1);
      const b = rng.int(1, max - a);
      return {
        prompt: `${name} có ${a} ${item}, ${giver} cho thêm ${b} ${item}. Hỏi ${name} có tất cả bao nhiêu ${item}?`,
        answer: `${a + b} ${item}`,
      };
    },
  },
  {
    grades: [1, 2],
    make: (grade, rng) => {
      const a = rng.int(2, grade === 1 ? 10 : 100);
      const b = rng.int(1, a - 1);
      return {
        prompt: `Trên cành cây có ${a} con chim, sau đó có ${b} con bay đi. Hỏi trên cành còn lại bao nhiêu con chim?`,
        answer: `${a - b} con chim`,
      };
    },
  },
  {
    grades: [2, 3],
    make: (grade, rng) => {
      const perBox = grade === 2 ? rng.pick([2, 5]) : rng.int(2, 9);
      const boxes = rng.int(2, 10);
      const item = rng.pick(ITEMS);
      return {
        prompt: `Mỗi hộp có ${perBox} ${item}. Hỏi ${boxes} hộp như thế có tất cả bao nhiêu ${item}?`,
        answer: `${perBox * boxes} ${item}`,
      };
    },
  },
  {
    grades: [2, 3],
    make: (grade, rng) => {
      const friends = grade === 2 ? rng.pick([2, 5]) : rng.int(2, 9);
      const each = rng.int(2, 10);
      const item = rng.pick(ITEMS);
      return {
        prompt: `Có ${friends * each} ${item} chia đều cho ${friends} bạn. Hỏi mỗi bạn được bao nhiêu ${item}?`,
        answer: `${each} ${item}`,
      };
    },
  },
  {
    grades: [3, 4],
    make: (_grade, rng) => {
      const [first, second] = rng.sample(NAMES, 2);
      const a = rng.int(2, 50);
      const times = rng.int(2, 9);
      return {
        prompt: `${first} có ${a} viên bi, số bi của ${second} gấp ${times} lần số bi của ${first}. Hỏi ${second} có bao nhiêu viên bi?`,
        answer: `${a * times} viên bi`,
      };
    },
  },
  {
    grades: [3, 4],
    make: (_grade, rng) => {
      const part = rng.int(2, 9);
      const sold = rng.int(5, 100);
      return {
        prompt: `Một cửa hàng có ${fmt(part * sold)} kg gạo, đã bán được 1/${part} số gạo đó. Hỏi cửa hàng đã bán được bao nhiêu ki-lô-gam gạo?`,
        answer: `${fmt(sold)} kg`,
      };
    },
  },
  {
    grades: [4, 5],
    make: (_grade, rng) => {
      const [n1, n2, n3] = rng.sample(NAMES, 3);
      const average = rng.int(25, 40);
      const a = average + rng.int(-4, 4);
      const b = average + rng.int(-4, 4);
      const c = average * 3 - a - b;
      return {
        prompt: `Ba bạn ${n1}, ${n2}, ${n3} lần lượt cân nặng ${a} kg, ${b} kg và ${c} kg. Hỏi trung bình mỗi bạn cân nặng bao nhiêu ki-lô-gam?`,
        answer: `${average} kg`,
      };
    },
  },
  {
    grades: [4, 5],
    make: (_grade, rng) => {
      const smaller = rng.int(20, 300);
      const difference = rng.int(5, 100);
      const larger = smaller + difference;
      return {
        prompt: `Hai lớp 4A và 4B trồng được tất cả ${larger + smaller} cây. Lớp 4A trồng được nhiều hơn lớp 4B ${difference} cây. Hỏi mỗi lớp trồng được bao nhiêu cây?`,
        answer: `Lớp 4A: ${larger} cây; lớp 4B: ${smaller} cây`,
      };
    },
  },
  {
    grades: [5],
    make: (_grade, rng) => {
      const total = rng.pick([20, 25, 30, 40, 50]);
      const percents = [10, 20, 25, 40, 50, 60, 75, 80].filter((p) => (total * p) % 100 === 0);
      const percent = rng.pick(percents);
      return {
        prompt: `Lớp em có ${total} học sinh, trong đó số học sinh nữ chiếm ${percent}%. Hỏi lớp em có bao nhiêu học sinh nữ?`,
        answer: `${(total * percent) / 100} học sinh nữ`,
      };
    },
  },
  {
    grades: [5],
    make: (_grade, rng) => {
      const speed = rng.int(30, 60);
      const hours = rng.int(2, 5);
      return rng.bool()
        ? {
            prompt: `Một ô tô đi với vận tốc ${speed} km/giờ trong ${hours} giờ. Tính quãng đường ô tô đi được.`,
            answer: `${speed * hours} km`,
          }
        : {
            prompt: `Một ô tô đi quãng đường ${speed * hours} km hết ${hours} giờ. Tính vận tốc của ô tô.`,
            answer: `${speed} km/giờ`,
          };
    },
  },
];

function makeWordProblem(grade: Grade, rng: Rng): Question {
  const templates = WORD_PROBLEMS.filter((template) => template.grades.includes(grade));
  return rng.pick(templates).make(grade, rng);
}

// ---------------------------------------------------------------------------
// Phân số
// ---------------------------------------------------------------------------

function makeFraction(grade: Grade, rng: Rng): Question {
  const kinds = grade === 4
    ? ['reduce', 'compare', 'addSame', 'subSame', 'multiply']
    : ['compare', 'addDiff', 'subDiff', 'multiply', 'divide'];

  switch (rng.pick(kinds)) {
    case 'reduce': {
      let [n, d] = properFraction(rng);
      while (gcd(n, d) !== 1) [n, d] = properFraction(rng);
      const k = rng.int(2, 9);
      return { prompt: `Rút gọn phân số ${n * k}/${d * k} = ${BLANK}`, answer: `${n}/${d}` };
    }
    case 'compare': {
      const [a, b] = properFraction(rng);
      const [c, d] = properFraction(rng);
      return { prompt: `${a}/${b} ${BLANK} ${c}/${d}`, answer: compareSign(a * d, c * b) };
    }
    case 'addSame':
    case 'subSame': {
      const d = rng.int(3, 12);
      const a = rng.int(2, d - 1);
      const b = rng.int(1, a - 1);
      return rng.bool()
        ? { prompt: `${a}/${d} + ${b}/${d} = ${BLANK}`, answer: reducedFraction(a + b, d) }
        : { prompt: `${a}/${d} ${MINUS} ${b}/${d} = ${BLANK}`, answer: reducedFraction(a - b, d) };
    }
    case 'addDiff':
    case 'subDiff': {
      let [a, b] = properFraction(rng);
      let [c, d] = properFraction(rng);
      if (rng.bool()) {
        return { prompt: `${a}/${b} + ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * d + c * b, b * d) };
      }
      if (a * d < c * b) [a, b, c, d] = [c, d, a, b];
      return {
        prompt: `${a}/${b} ${MINUS} ${c}/${d} = ${BLANK}`,
        answer: reducedFraction(a * d - c * b, b * d),
      };
    }
    case 'multiply': {
      const [a, b] = properFraction(rng);
      const [c, d] = properFraction(rng);
      return { prompt: `${a}/${b} × ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * c, b * d) };
    }
    default: {
      const [a, b] = properFraction(rng);
      const [c, d] = properFraction(rng);
      return { prompt: `${a}/${b} : ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * d, b * c) };
    }
  }
}

// ---------------------------------------------------------------------------
// Đổi đơn vị đo
// ---------------------------------------------------------------------------

interface Unit {
  name: string;
  factor: number;
  minGrade: Grade;
}

interface UnitFamily {
  /** Có thể đổi sang số thập phân (hệ thập phân) hay không. */
  decimal: boolean;
  units: readonly Unit[];
}

const UNIT_FAMILIES: readonly UnitFamily[] = [
  {
    decimal: true,
    units: [
      { name: 'km', factor: 1_000_000, minGrade: 3 },
      { name: 'm', factor: 1000, minGrade: 3 },
      { name: 'dm', factor: 100, minGrade: 3 },
      { name: 'cm', factor: 10, minGrade: 3 },
      { name: 'mm', factor: 1, minGrade: 3 },
    ],
  },
  {
    decimal: true,
    units: [
      { name: 'tấn', factor: 1_000_000, minGrade: 4 },
      { name: 'tạ', factor: 100_000, minGrade: 4 },
      { name: 'yến', factor: 10_000, minGrade: 4 },
      { name: 'kg', factor: 1000, minGrade: 3 },
      { name: 'g', factor: 1, minGrade: 3 },
    ],
  },
  {
    decimal: false,
    units: [
      { name: 'giờ', factor: 3600, minGrade: 3 },
      { name: 'phút', factor: 60, minGrade: 3 },
      { name: 'giây', factor: 1, minGrade: 4 },
    ],
  },
  {
    decimal: true,
    units: [
      { name: 'm²', factor: 10_000, minGrade: 4 },
      { name: 'dm²', factor: 100, minGrade: 4 },
      { name: 'cm²', factor: 1, minGrade: 4 },
    ],
  },
];

const MAX_UNIT_RATIO = 10_000;

function makeUnitConversion(grade: Grade, rng: Rng): Question {
  const pairs = UNIT_FAMILIES.flatMap((family) => {
    const units = family.units.filter((unit) => unit.minGrade <= grade);
    return units.flatMap((big, index) =>
      units
        .slice(index + 1)
        .filter((small) => big.factor / small.factor <= MAX_UNIT_RATIO)
        .map((small) => ({ big, small, decimal: family.decimal })),
    );
  });
  const { big, small, decimal } = rng.pick(pairs);
  const ratio = big.factor / small.factor;
  const modes = grade === 5 && decimal
    ? ['toSmall', 'compound', 'toBigDecimal', 'decimalToSmall']
    : ['toSmall', 'compound'];

  switch (rng.pick(modes)) {
    case 'toSmall': {
      const value = rng.int(2, 20);
      return { prompt: `${value} ${big.name} = ${BLANK} ${small.name}`, answer: `${fmt(value * ratio)} ${small.name}` };
    }
    case 'compound': {
      const whole = rng.int(1, 9);
      const rest = rng.int(1, ratio - 1);
      return {
        prompt: `${whole} ${big.name} ${fmt(rest)} ${small.name} = ${BLANK} ${small.name}`,
        answer: `${fmt(whole * ratio + rest)} ${small.name}`,
      };
    }
    case 'toBigDecimal': {
      let value = rng.int(1, ratio * 10 - 1);
      if (value % ratio === 0) value += 1;
      return { prompt: `${fmt(value)} ${small.name} = ${BLANK} ${big.name}`, answer: `${fmt(value / ratio, 4)} ${big.name}` };
    }
    default: {
      let tenths = rng.int(11, 99);
      if (tenths % 10 === 0) tenths += 1;
      return {
        prompt: `${fmt(tenths / 10, 1)} ${big.name} = ${BLANK} ${small.name}`,
        answer: `${fmt((tenths * ratio) / 10)} ${small.name}`,
      };
    }
  }
}

// ---------------------------------------------------------------------------
// Hình học
// ---------------------------------------------------------------------------

interface ShapeTemplate {
  minGrade: Grade;
  make(rng: Rng, unit: string): Question;
}

const SHAPES: readonly ShapeTemplate[] = [
  {
    minGrade: 3,
    make: (rng, u) => {
      const a = rng.int(5, 30);
      const b = rng.int(2, a - 1);
      return {
        prompt: `Tính chu vi hình chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}.`,
        answer: `${(a + b) * 2} ${u}`,
      };
    },
  },
  {
    minGrade: 3,
    make: (rng, u) => {
      const a = rng.int(5, 30);
      const b = rng.int(2, a - 1);
      return {
        prompt: `Tính diện tích hình chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}.`,
        answer: `${a * b} ${u}²`,
      };
    },
  },
  {
    minGrade: 3,
    make: (rng, u) => {
      const a = rng.int(2, 30);
      return rng.bool()
        ? { prompt: `Tính chu vi hình vuông có cạnh ${a} ${u}.`, answer: `${a * 4} ${u}` }
        : { prompt: `Tính diện tích hình vuông có cạnh ${a} ${u}.`, answer: `${a * a} ${u}²` };
    },
  },
  {
    minGrade: 4,
    make: (rng, u) => {
      const [base, height] = [rng.int(5, 30), rng.int(2, 20)];
      return {
        prompt: `Tính diện tích hình bình hành có độ dài đáy ${base} ${u}, chiều cao ${height} ${u}.`,
        answer: `${base * height} ${u}²`,
      };
    },
  },
  {
    minGrade: 4,
    make: (rng, u) => {
      const [d1, d2] = [rng.int(2, 20), rng.int(1, 10) * 2];
      return {
        prompt: `Tính diện tích hình thoi có độ dài hai đường chéo là ${d1} ${u} và ${d2} ${u}.`,
        answer: `${(d1 * d2) / 2} ${u}²`,
      };
    },
  },
  {
    minGrade: 5,
    make: (rng, u) => {
      const [base, height] = [rng.int(2, 15) * 2, rng.int(2, 20)];
      return {
        prompt: `Tính diện tích hình tam giác có độ dài đáy ${base} ${u}, chiều cao ${height} ${u}.`,
        answer: `${(base * height) / 2} ${u}²`,
      };
    },
  },
  {
    minGrade: 5,
    make: (rng, u) => {
      const [a, b, h] = [rng.int(10, 30), rng.int(2, 9), rng.int(1, 10) * 2];
      return {
        prompt: `Tính diện tích hình thang có độ dài hai đáy là ${a} ${u} và ${b} ${u}, chiều cao ${h} ${u}.`,
        answer: `${((a + b) * h) / 2} ${u}²`,
      };
    },
  },
  {
    minGrade: 5,
    make: (rng, u) => {
      const r = rng.int(1, 20);
      // Dùng số nguyên (phần trăm) để tính với π = 3,14.
      return rng.bool()
        ? { prompt: `Tính chu vi hình tròn có bán kính ${r} ${u}.`, answer: `${fmt((r * 628) / 100, 2)} ${u}` }
        : { prompt: `Tính diện tích hình tròn có bán kính ${r} ${u}.`, answer: `${fmt((r * r * 314) / 100, 2)} ${u}²` };
    },
  },
];

function makeGeometry(grade: Grade, rng: Rng): Question {
  const templates = SHAPES.filter((shape) => shape.minGrade <= grade);
  return rng.pick(templates).make(rng, rng.pick(['cm', 'dm', 'm']));
}

// ---------------------------------------------------------------------------
// Danh sách chủ đề Toán
// ---------------------------------------------------------------------------

export const MATH_TOPICS: readonly Topic[] = [
  generatorTopic({
    id: 'cong-tru',
    subject: 'toan',
    name: 'Phép cộng, phép trừ',
    instruction: 'Tính.',
    grades: [1, 2, 3, 4, 5],
    make: makeAddSub,
  }),
  generatorTopic({
    id: 'so-sanh',
    subject: 'toan',
    name: 'So sánh số',
    instruction: 'Điền dấu >, <, = thích hợp vào chỗ chấm.',
    grades: [1, 2, 3, 4, 5],
    make: makeCompare,
  }),
  generatorTopic({
    id: 'day-so',
    subject: 'toan',
    name: 'Điền số vào dãy số',
    instruction: 'Viết số thích hợp vào chỗ chấm.',
    grades: [1, 2, 3],
    make: makeSequence,
  }),
  generatorTopic({
    id: 'nhan-chia',
    subject: 'toan',
    name: 'Phép nhân, phép chia',
    instruction: 'Tính.',
    grades: [2, 3, 4, 5],
    make: makeMulDiv,
  }),
  generatorTopic({
    id: 'tim-x',
    subject: 'toan',
    name: 'Tìm x',
    instruction: 'Tìm x, biết:',
    grades: [2, 3, 4, 5],
    make: makeFindX,
  }),
  generatorTopic({
    id: 'bieu-thuc',
    subject: 'toan',
    name: 'Tính giá trị biểu thức',
    instruction: 'Tính giá trị của biểu thức.',
    grades: [3, 4, 5],
    make: makeExpression,
  }),
  generatorTopic({
    id: 'loi-van',
    subject: 'toan',
    name: 'Toán có lời văn',
    instruction: 'Giải các bài toán sau.',
    grades: [1, 2, 3, 4, 5],
    make: makeWordProblem,
  }),
  generatorTopic({
    id: 'doi-don-vi',
    subject: 'toan',
    name: 'Đổi đơn vị đo',
    instruction: 'Viết số thích hợp vào chỗ chấm.',
    grades: [3, 4, 5],
    make: makeUnitConversion,
  }),
  generatorTopic({
    id: 'hinh-hoc',
    subject: 'toan',
    name: 'Chu vi và diện tích',
    instruction: 'Giải các bài toán hình học sau.',
    grades: [3, 4, 5],
    make: makeGeometry,
  }),
  generatorTopic({
    id: 'phan-so',
    subject: 'toan',
    name: 'Phân số',
    instruction: 'Tính hoặc điền vào chỗ chấm (viết kết quả ở dạng tối giản).',
    grades: [4, 5],
    make: makeFraction,
  }),
];
