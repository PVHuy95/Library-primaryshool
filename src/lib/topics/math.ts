/**
 * Bộ sinh đề Toán tự động bám theo chương trình GDPT 2018 (lớp 1–5, từng học kì).
 *
 * Mỗi dạng bài có một bảng mốc cấp độ (xem `LevelTable`): mã 11 = lớp 1 học kì 1,
 * 12 = lớp 1 học kì 2, ..., 52 = lớp 5 học kì 2. Bảng quy định phạm vi số và kiến thức
 * tương ứng với nội dung SGK (bám theo thứ tự bài học của bộ Kết nối tri thức).
 */
import { formatNumber as fmt } from '../format';
import { byLevel, levelKey, type LevelTable } from '../level';
import { capitalize, readDecimal, readVietnameseNumber, toRoman } from '../number-words';
import { BLANK, generatorTopic } from '../question-utils';
import type { Rng } from '../random';
import type { Level, Question, Topic } from '../types';

const MINUS = '–';
const DAYS = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
const NAMES = ['An', 'Bình', 'Lan', 'Mai', 'Minh', 'Hoa', 'Nam', 'Hà', 'Tùng', 'Linh', 'Khôi', 'Ngọc'];
const ITEMS = ['quả táo', 'viên bi', 'cái kẹo', 'quyển vở', 'bông hoa', 'cái bút chì', 'nhãn vở'];
const GIVERS = ['mẹ', 'bố', 'bà', 'ông', 'cô giáo', 'anh trai'];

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

/** Viết thời điểm: 7 giờ, 7 giờ 15 phút. */
function formatClock(hours: number, minutes: number): string {
  return minutes === 0 ? `${hours} giờ` : `${hours} giờ ${minutes} phút`;
}

// ---------------------------------------------------------------------------
// Cộng, trừ
// ---------------------------------------------------------------------------

type IntegerAddSubSpec =
  | { kind: 'within10' }
  | { kind: 'noCarry100' }
  | { kind: 'range'; min: number; max: number };
type AddSubSpec = IntegerAddSubSpec | { kind: 'decimal' };

const ADD_SUB: LevelTable<AddSubSpec> = [
  [11, { kind: 'within10' }], // Lớp 1 HK1: cộng, trừ trong phạm vi 10
  [12, { kind: 'noCarry100' }], // Lớp 1 HK2: phạm vi 100 không nhớ
  [21, { kind: 'range', min: 5, max: 100 }], // Lớp 2 HK1: phạm vi 100 có nhớ
  [22, { kind: 'range', min: 100, max: 1000 }], // Lớp 2 HK2 – lớp 3 HK1: phạm vi 1000
  [32, { kind: 'range', min: 1000, max: 100_000 }], // Lớp 3 HK2: phạm vi 100 000
  [41, { kind: 'range', min: 10_000, max: 10_000_000 }], // Lớp 4: số có nhiều chữ số
  [51, { kind: 'decimal' }], // Lớp 5: số thập phân
];

function integerOperands(spec: IntegerAddSubSpec, rng: Rng): [number, number] {
  switch (spec.kind) {
    case 'within10': {
      const a = rng.int(0, 10);
      return [a, rng.int(0, 10 - a)];
    }
    case 'noCarry100': {
      const tensA = rng.int(1, 8);
      const tensB = rng.int(0, 9 - tensA);
      const unitsA = rng.int(0, 9);
      const unitsB = rng.int(0, 9 - unitsA);
      return [tensA * 10 + unitsA, tensB * 10 + unitsB];
    }
    case 'range': {
      const a = rng.int(spec.min, spec.max - spec.min);
      return [a, rng.int(spec.min, spec.max - a)];
    }
  }
}

function makeAddSub(level: Level, rng: Rng): Question {
  const spec = byLevel(level, ADD_SUB);
  const isAdd = rng.bool();

  if (spec.kind === 'decimal') {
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

  const [a, b] = integerOperands(spec, rng);
  const sum = a + b;
  return isAdd
    ? { prompt: `${fmt(a)} + ${fmt(b)} = ${BLANK}`, answer: fmt(sum) }
    : { prompt: `${fmt(sum)} ${MINUS} ${fmt(b)} = ${BLANK}`, answer: fmt(a) };
}

// ---------------------------------------------------------------------------
// So sánh số
// ---------------------------------------------------------------------------

const COMPARE: LevelTable<number | 'decimal'> = [
  [11, 10],
  [12, 100],
  [22, 1000],
  [32, 100_000],
  [41, 999_999_999],
  [51, 'decimal'],
];

function makeCompare(level: Level, rng: Rng): Question {
  const max = byLevel(level, COMPARE);

  if (max === 'decimal') {
    if (rng.bool(0.15)) {
      const tenths = rng.int(11, 999);
      return { prompt: `${fmt(tenths / 10, 1)} ${BLANK} ${fmt(tenths / 10, 2, false)}`, answer: '=' };
    }
    const a = rng.int(100, 9999);
    const b = Math.max(1, a + rng.int(-60, 60));
    return { prompt: `${fmt(a / 100, 2)} ${BLANK} ${fmt(b / 100, 2)}`, answer: compareSign(a, b) };
  }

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

type IntegerMulDivSpec = 'table25' | 'tables' | 'fiveDigits' | 'oneDigitLarge' | 'twoDigits';

const MUL_DIV: LevelTable<IntegerMulDivSpec | 'decimal'> = [
  [11, 'table25'], // Lớp 2 HK2: bảng nhân, chia 2 và 5
  [31, 'tables'], // Lớp 3 HK1: bảng 2–9, nhân/chia số có 2, 3 chữ số với số có 1 chữ số
  [32, 'fiveDigits'], // Lớp 3 HK2: số có 4, 5 chữ số với số có 1 chữ số
  [41, 'oneDigitLarge'], // Lớp 4 HK1: số có nhiều chữ số với số có 1 chữ số
  [42, 'twoDigits'], // Lớp 4 HK2: nhân, chia với số có 2 chữ số
  [51, 'decimal'], // Lớp 5: số thập phân
];

/** Trả về [thừa số, số chia] sao cho tích = thừa số × số chia. */
function mulDivOperands(spec: IntegerMulDivSpec, rng: Rng): [number, number] {
  switch (spec) {
    case 'table25':
      return [rng.int(1, 10), rng.pick([2, 5])];
    case 'tables':
      return rng.bool() ? [rng.int(1, 10), rng.int(2, 9)] : [rng.int(11, 999), rng.int(2, 9)];
    case 'fiveDigits':
      return rng.bool() ? [rng.int(1000, 9999), rng.int(2, 9)] : [rng.int(10_000, 19_999), rng.int(2, 4)];
    case 'oneDigitLarge':
      return [rng.int(1000, 99_999), rng.int(2, 9)];
    case 'twoDigits':
      return [rng.int(100, 999), rng.int(11, 99)];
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

function makeMulDiv(level: Level, rng: Rng): Question {
  const spec = byLevel(level, MUL_DIV);
  if (spec === 'decimal') return makeDecimalMulDiv(rng);

  const [factor, divisor] = mulDivOperands(spec, rng);
  const product = factor * divisor;
  if (rng.bool()) {
    const [x, y] = rng.bool() ? [factor, divisor] : [divisor, factor];
    return { prompt: `${fmt(x)} × ${fmt(y)} = ${BLANK}`, answer: fmt(product) };
  }
  return { prompt: `${fmt(product)} : ${fmt(divisor)} = ${BLANK}`, answer: fmt(factor) };
}

// ---------------------------------------------------------------------------
// Tìm thành phần chưa biết (tìm x)
// ---------------------------------------------------------------------------

interface FindXSpec {
  max: number;
  /** 4 = chỉ cộng/trừ; 7 = thêm nhân/chia. */
  kinds: number;
  maxFactor: number;
}

const FIND_X: LevelTable<FindXSpec> = [
  [11, { max: 10, kinds: 4, maxFactor: 2 }],
  [12, { max: 100, kinds: 4, maxFactor: 2 }],
  [22, { max: 1000, kinds: 7, maxFactor: 5 }],
  [31, { max: 1000, kinds: 7, maxFactor: 9 }],
  [32, { max: 100_000, kinds: 7, maxFactor: 9 }],
  [41, { max: 1_000_000, kinds: 7, maxFactor: 9 }],
  [42, { max: 1_000_000, kinds: 7, maxFactor: 99 }],
];

function makeFindX(level: Level, rng: Rng): Question {
  const { max, kinds, maxFactor } = byLevel(level, FIND_X);
  // Lớp 1, 2 dùng dấu "?" thay cho x như trong SGK.
  const unknown = level.grade <= 2 ? '?' : 'x';
  const result = (equation: string, value: number): Question => ({
    prompt: equation.replace('□', unknown),
    answer: level.grade <= 2 ? fmt(value) : `x = ${fmt(value)}`,
  });

  switch (rng.int(0, kinds - 1)) {
    case 0: {
      const x = rng.int(1, max / 2);
      const a = rng.int(1, max / 2);
      return result(`□ + ${fmt(a)} = ${fmt(x + a)}`, x);
    }
    case 1: {
      const x = rng.int(1, max / 2);
      const a = rng.int(1, max / 2);
      return result(`${fmt(a)} + □ = ${fmt(x + a)}`, x);
    }
    case 2: {
      const x = rng.int(2, max);
      const a = rng.int(1, x - 1);
      return result(`□ ${MINUS} ${fmt(a)} = ${fmt(x - a)}`, x);
    }
    case 3: {
      const a = rng.int(2, max);
      const x = rng.int(1, a - 1);
      return result(`${fmt(a)} ${MINUS} □ = ${fmt(a - x)}`, x);
    }
    case 4: {
      const a = rng.int(2, maxFactor);
      const x = rng.int(2, Math.floor(max / a));
      return result(`□ × ${fmt(a)} = ${fmt(x * a)}`, x);
    }
    case 5: {
      const a = rng.int(2, maxFactor);
      const quotient = rng.int(2, Math.floor(max / a));
      return result(`□ : ${fmt(a)} = ${fmt(quotient)}`, quotient * a);
    }
    default: {
      const x = rng.int(2, maxFactor);
      const quotient = rng.int(2, Math.floor(max / x));
      return result(`${fmt(x * quotient)} : □ = ${fmt(quotient)}`, x);
    }
  }
}

// ---------------------------------------------------------------------------
// Dãy số
// ---------------------------------------------------------------------------

interface SequenceSpec {
  steps: readonly number[];
  max: number;
  hidden: number;
}

const SEQUENCE: LevelTable<SequenceSpec> = [
  [11, { steps: [1, 2], max: 10, hidden: 1 }],
  [12, { steps: [1, 2, 5, 10], max: 100, hidden: 1 }],
  [21, { steps: [2, 5, 10], max: 100, hidden: 2 }],
  [22, { steps: [2, 3, 4, 5, 10, 100], max: 1000, hidden: 2 }],
  [31, { steps: [5, 10, 50, 100], max: 1000, hidden: 2 }],
  [32, { steps: [100, 500, 1000, 5000, 10_000], max: 100_000, hidden: 2 }],
];

function makeSequence(level: Level, rng: Rng): Question {
  const { steps, max, hidden: hiddenCount } = byLevel(level, SEQUENCE);
  const length = 6;
  const step = rng.pick(steps);
  const start = rng.int(0, max - step * (length - 1));
  const terms = Array.from({ length }, (_, index) => start + index * step);
  if (rng.bool(0.3)) terms.reverse();

  const hidden = new Set(rng.sample([1, 2, 3, 4, 5], hiddenCount));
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

const EXPRESSION: LevelTable<{ big: number; small: number }> = [
  [11, { big: 100, small: 9 }],
  [32, { big: 1000, small: 9 }],
  [41, { big: 1000, small: 20 }],
  [42, { big: 10_000, small: 50 }],
];

function makeExpression(level: Level, rng: Rng): Question {
  const { big, small } = byLevel(level, EXPRESSION);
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

interface WordProblemTemplate {
  /** Áp dụng từ mã cấp độ `from` đến `to` (bao gồm). */
  from: number;
  to: number;
  make(level: Level, rng: Rng): Question;
}

const WORD_PROBLEM_MAX: LevelTable<number> = [[11, 10], [12, 100], [22, 1000]];

const WORD_PROBLEMS: readonly WordProblemTemplate[] = [
  {
    from: 11,
    to: 22,
    make: (level, rng) => {
      const max = byLevel(level, WORD_PROBLEM_MAX);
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
    from: 11,
    to: 22,
    make: (level, rng) => {
      const max = byLevel(level, WORD_PROBLEM_MAX);
      const a = rng.int(2, max);
      const b = rng.int(1, a - 1);
      return max <= 10
        ? {
            prompt: `Trên cành cây có ${a} con chim, sau đó có ${b} con bay đi. Hỏi trên cành còn lại bao nhiêu con chim?`,
            answer: `${a - b} con chim`,
          }
        : {
            prompt: `Thư viện trường có ${fmt(a)} quyển sách, đã cho học sinh mượn ${fmt(b)} quyển. Hỏi thư viện còn lại bao nhiêu quyển sách?`,
            answer: `${fmt(a - b)} quyển sách`,
          };
    },
  },
  {
    from: 21,
    to: 22,
    make: (level, rng) => {
      const max = byLevel(level, WORD_PROBLEM_MAX);
      const [first, second] = rng.sample(NAMES, 2);
      const a = rng.int(5, Math.floor(max / 2));
      const more = rng.int(2, Math.floor(max / 2) - 1);
      return rng.bool()
        ? {
            prompt: `${first} có ${a} viên bi, ${second} có nhiều hơn ${first} ${more} viên bi. Hỏi ${second} có bao nhiêu viên bi?`,
            answer: `${a + more} viên bi`,
          }
        : {
            prompt: `${first} cao ${a + more} cm, ${second} thấp hơn ${first} ${more} cm. Hỏi ${second} cao bao nhiêu xăng-ti-mét?`,
            answer: `${a} cm`,
          };
    },
  },
  {
    from: 22,
    to: 31,
    make: (level, rng) => {
      const perBox = level.grade === 2 ? rng.pick([2, 5]) : rng.int(2, 9);
      const boxes = rng.int(2, 10);
      const item = rng.pick(ITEMS);
      return {
        prompt: `Mỗi hộp có ${perBox} ${item}. Hỏi ${boxes} hộp như thế có tất cả bao nhiêu ${item}?`,
        answer: `${perBox * boxes} ${item}`,
      };
    },
  },
  {
    from: 22,
    to: 31,
    make: (level, rng) => {
      const friends = level.grade === 2 ? rng.pick([2, 5]) : rng.int(2, 9);
      const each = rng.int(2, 10);
      const item = rng.pick(ITEMS);
      return {
        prompt: `Có ${friends * each} ${item} chia đều cho ${friends} bạn. Hỏi mỗi bạn được bao nhiêu ${item}?`,
        answer: `${each} ${item}`,
      };
    },
  },
  {
    from: 31,
    to: 41,
    make: (_level, rng) => {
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
    from: 31,
    to: 41,
    make: (_level, rng) => {
      const part = rng.int(2, 9);
      const sold = rng.int(5, 100);
      return {
        prompt: `Một cửa hàng có ${fmt(part * sold)} kg gạo, đã bán được 1/${part} số gạo đó. Hỏi cửa hàng đã bán được bao nhiêu ki-lô-gam gạo?`,
        answer: `${fmt(sold)} kg`,
      };
    },
  },
  {
    from: 32,
    to: 41,
    make: (_level, rng) => {
      const book = rng.int(2, 15) * 1000;
      const pens = rng.int(1, 10) * 500;
      const paid = 50_000;
      return {
        prompt: `Mẹ mua một quyển truyện giá ${fmt(book)} đồng và một hộp bút màu giá ${fmt(pens)} đồng. Mẹ đưa cô bán hàng tờ ${fmt(paid)} đồng. Hỏi cô bán hàng phải trả lại mẹ bao nhiêu tiền?`,
        answer: `${fmt(paid - book - pens)} đồng`,
      };
    },
  },
  {
    from: 41,
    to: 52,
    make: (_level, rng) => {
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
    from: 41,
    to: 52,
    make: (_level, rng) => {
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
    from: 42,
    to: 51,
    make: (_level, rng) => {
      const denominator = rng.pick([2, 3, 4, 5]);
      const numerator = rng.int(1, denominator - 1);
      const total = denominator * rng.int(6, 9);
      return {
        prompt: `Lớp em có ${total} học sinh, trong đó ${numerator}/${denominator} số học sinh thích đá bóng. Hỏi lớp em có bao nhiêu học sinh thích đá bóng?`,
        answer: `${(total * numerator) / denominator} học sinh`,
      };
    },
  },
  {
    from: 51,
    to: 51,
    make: (_level, rng) => {
      const length = rng.int(2000, 5000);
      const cut = rng.int(500, length - 500);
      return {
        prompt: `Một tấm vải dài ${fmt(length / 100, 2)} m. Người ta đã cắt đi ${fmt(cut / 100, 2)} m để may quần áo. Hỏi tấm vải còn lại dài bao nhiêu mét?`,
        answer: `${fmt((length - cut) / 100, 2)} m`,
      };
    },
  },
  {
    from: 52,
    to: 52,
    make: (_level, rng) => {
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
    from: 52,
    to: 52,
    make: (_level, rng) => {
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
  {
    from: 52,
    to: 52,
    make: (_level, rng) => {
      const [length, width, height] = [rng.int(2, 4), rng.int(1, 3), rng.int(1, 2)];
      return {
        prompt: `Một bể nước dạng hình hộp chữ nhật có chiều dài ${length} m, chiều rộng ${width} m, chiều cao ${height} m. Hỏi bể chứa được nhiều nhất bao nhiêu lít nước? (1 dm³ = 1 lít)`,
        answer: `${fmt(length * width * height * 1000)} lít`,
      };
    },
  },
];

function makeWordProblem(level: Level, rng: Rng): Question {
  const key = levelKey(level);
  const templates = WORD_PROBLEMS.filter((template) => key >= template.from && key <= template.to);
  return rng.pick(templates.length > 0 ? templates : WORD_PROBLEMS).make(level, rng);
}

// ---------------------------------------------------------------------------
// Phân số
// ---------------------------------------------------------------------------

type FractionKind =
  | 'reduce'
  | 'compare'
  | 'addSame'
  | 'subSame'
  | 'addRelated'
  | 'addDiff'
  | 'subDiff'
  | 'multiply'
  | 'divide';

const FRACTION_KINDS: LevelTable<readonly FractionKind[]> = [
  [11, ['reduce', 'compare', 'addSame', 'subSame']],
  [42, ['reduce', 'compare', 'addSame', 'subSame', 'addRelated', 'multiply', 'divide']],
  [51, ['compare', 'addDiff', 'subDiff', 'multiply', 'divide']],
];

function makeFraction(level: Level, rng: Rng): Question {
  switch (rng.pick(byLevel(level, FRACTION_KINDS))) {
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
    case 'addRelated': {
      // Lớp 4: cộng hai phân số mà mẫu số này chia hết cho mẫu số kia.
      const b = rng.int(2, 5);
      const d = b * rng.int(2, 3);
      const a = rng.int(1, b - 1);
      const c = rng.int(1, d - 1);
      return { prompt: `${a}/${b} + ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * d + c * b, b * d) };
    }
    case 'addDiff':
    case 'subDiff': {
      let [a, b] = properFraction(rng);
      let [c, d] = properFraction(rng);
      if (rng.bool()) {
        return { prompt: `${a}/${b} + ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * d + c * b, b * d) };
      }
      if (a * d < c * b) [a, b, c, d] = [c, d, a, b];
      return { prompt: `${a}/${b} ${MINUS} ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * d - c * b, b * d) };
    }
    case 'multiply': {
      const [a, b] = properFraction(rng);
      const [c, d] = properFraction(rng);
      return { prompt: `${a}/${b} × ${c}/${d} = ${BLANK}`, answer: reducedFraction(a * c, b * d) };
    }
    case 'divide': {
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
  minLevel: number;
}

interface UnitFamily {
  /** Có thể đổi ra số thập phân (hệ thập phân) hay không. */
  decimal: boolean;
  units: readonly Unit[];
}

const UNIT_FAMILIES: readonly UnitFamily[] = [
  {
    decimal: true,
    units: [
      { name: 'km', factor: 1_000_000, minLevel: 22 },
      { name: 'm', factor: 1000, minLevel: 22 },
      { name: 'dm', factor: 100, minLevel: 22 },
      { name: 'cm', factor: 10, minLevel: 22 },
      { name: 'mm', factor: 1, minLevel: 22 },
    ],
  },
  {
    decimal: true,
    units: [
      { name: 'l', factor: 1000, minLevel: 31 },
      { name: 'ml', factor: 1, minLevel: 31 },
    ],
  },
  {
    decimal: true,
    units: [
      { name: 'tấn', factor: 1_000_000, minLevel: 41 },
      { name: 'tạ', factor: 100_000, minLevel: 41 },
      { name: 'yến', factor: 10_000, minLevel: 41 },
      { name: 'kg', factor: 1000, minLevel: 31 },
      { name: 'g', factor: 1, minLevel: 31 },
    ],
  },
  {
    decimal: false,
    units: [
      { name: 'ngày', factor: 86_400, minLevel: 41 },
      { name: 'giờ', factor: 3600, minLevel: 31 },
      { name: 'phút', factor: 60, minLevel: 31 },
      { name: 'giây', factor: 1, minLevel: 41 },
    ],
  },
  {
    decimal: false,
    units: [
      { name: 'thế kỉ', factor: 100, minLevel: 41 },
      { name: 'năm', factor: 1, minLevel: 41 },
    ],
  },
  {
    decimal: true,
    units: [
      { name: 'km²', factor: 10_000_000_000, minLevel: 51 },
      { name: 'ha', factor: 100_000_000, minLevel: 51 },
      { name: 'm²', factor: 10_000, minLevel: 41 },
      { name: 'dm²', factor: 100, minLevel: 41 },
      { name: 'cm²', factor: 1, minLevel: 41 },
    ],
  },
  {
    decimal: true,
    units: [
      { name: 'm³', factor: 1_000_000, minLevel: 52 },
      { name: 'dm³', factor: 1000, minLevel: 52 },
      { name: 'cm³', factor: 1, minLevel: 52 },
    ],
  },
];

const MAX_UNIT_RATIO: LevelTable<number> = [[11, 1000], [31, 10_000]];
/** Đơn vị đo xuất hiện sớm nhất ở lớp 2 học kì 2. */
const FIRST_UNIT_LEVEL = 22;

function makeUnitConversion(level: Level, rng: Rng): Question {
  const key = Math.max(levelKey(level), FIRST_UNIT_LEVEL);
  const maxRatio = byLevel(level, MAX_UNIT_RATIO);
  const pairs = UNIT_FAMILIES.flatMap((family) => {
    const units = family.units.filter((unit) => unit.minLevel <= key);
    return units.flatMap((big, index) =>
      units
        .slice(index + 1)
        .filter((small) => big.factor / small.factor <= maxRatio)
        .map((small) => ({ big, small, decimal: family.decimal })),
    );
  });
  const { big, small, decimal } = rng.pick(pairs);
  const ratio = big.factor / small.factor;
  const modes = key >= 51 && decimal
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
  minLevel: number;
  make(rng: Rng, unit: string): Question;
}

const SHAPES: readonly ShapeTemplate[] = [
  {
    minLevel: 31,
    make: (rng, u) => {
      const [a, b, c] = [rng.int(3, 20), rng.int(3, 20), rng.int(3, 20)];
      return {
        prompt: `Tính chu vi hình tam giác có độ dài các cạnh là ${a} ${u}, ${b} ${u} và ${c} ${u}.`,
        answer: `${a + b + c} ${u}`,
      };
    },
  },
  {
    minLevel: 31,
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
    minLevel: 31,
    make: (rng, u) => {
      const a = rng.int(2, 30);
      return { prompt: `Tính chu vi hình vuông có cạnh ${a} ${u}.`, answer: `${a * 4} ${u}` };
    },
  },
  {
    minLevel: 32,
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
    minLevel: 32,
    make: (rng, u) => {
      const a = rng.int(2, 30);
      return { prompt: `Tính diện tích hình vuông có cạnh ${a} ${u}.`, answer: `${a * a} ${u}²` };
    },
  },
  {
    minLevel: 51,
    make: (rng, u) => {
      const [base, height] = [rng.int(2, 15) * 2, rng.int(2, 20)];
      return {
        prompt: `Tính diện tích hình tam giác có độ dài đáy ${base} ${u}, chiều cao ${height} ${u}.`,
        answer: `${(base * height) / 2} ${u}²`,
      };
    },
  },
  {
    minLevel: 51,
    make: (rng, u) => {
      const [a, b, h] = [rng.int(10, 30), rng.int(2, 9), rng.int(1, 10) * 2];
      return {
        prompt: `Tính diện tích hình thang có độ dài hai đáy là ${a} ${u} và ${b} ${u}, chiều cao ${h} ${u}.`,
        answer: `${((a + b) * h) / 2} ${u}²`,
      };
    },
  },
  {
    minLevel: 51,
    make: (rng, u) => {
      const r = rng.int(1, 20);
      // Dùng số nguyên (phần trăm) để tính với π = 3,14.
      return rng.bool()
        ? { prompt: `Tính chu vi hình tròn có bán kính ${r} ${u}.`, answer: `${fmt((r * 628) / 100, 2)} ${u}` }
        : { prompt: `Tính diện tích hình tròn có bán kính ${r} ${u}.`, answer: `${fmt((r * r * 314) / 100, 2)} ${u}²` };
    },
  },
  {
    minLevel: 52,
    make: (rng, u) => {
      const [a, b, c] = [rng.int(5, 20), rng.int(2, 10), rng.int(2, 10)];
      return rng.bool()
        ? {
            prompt: `Tính thể tích hình hộp chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}, chiều cao ${c} ${u}.`,
            answer: `${a * b * c} ${u}³`,
          }
        : {
            prompt: `Tính diện tích xung quanh của hình hộp chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}, chiều cao ${c} ${u}.`,
            answer: `${(a + b) * 2 * c} ${u}²`,
          };
    },
  },
  {
    minLevel: 52,
    make: (rng, u) => {
      const a = rng.int(2, 12);
      return rng.bool()
        ? { prompt: `Tính thể tích hình lập phương có cạnh ${a} ${u}.`, answer: `${a * a * a} ${u}³` }
        : { prompt: `Tính diện tích toàn phần của hình lập phương có cạnh ${a} ${u}.`, answer: `${a * a * 6} ${u}²` };
    },
  },
];

/** Hình học xuất hiện sớm nhất ở lớp 3 học kì 1 (chu vi). */
const FIRST_GEOMETRY_LEVEL = 31;

function makeGeometry(level: Level, rng: Rng): Question {
  const key = Math.max(levelKey(level), FIRST_GEOMETRY_LEVEL);
  // Ưu tiên kiến thức mới của học kì đang học (60%), còn lại ôn kiến thức cũ.
  const current = SHAPES.filter((shape) => shape.minLevel === key);
  const all = SHAPES.filter((shape) => shape.minLevel <= key);
  const pool = current.length > 0 && rng.bool(0.6) ? current : all;
  return rng.pick(pool).make(rng, rng.pick(['cm', 'dm', 'm']));
}

// ---------------------------------------------------------------------------
// Đọc, viết, cấu tạo số
// ---------------------------------------------------------------------------

const NUMBER_RANGE: LevelTable<number> = [
  [11, 10],
  [12, 100],
  [22, 1000],
  [32, 100_000],
  [41, 999_999_999],
];
const PLACE_NAMES = [
  'đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu', 'trăm triệu',
];
const DECIMAL_PLACE_NAMES = ['phần mười', 'phần trăm', 'phần nghìn'];

function randomNumberUpTo(max: number, rng: Rng): number {
  return rng.int(max >= 100 ? Math.floor(max / 10) : 0, max);
}

function makeNumberComposition(max: number, rng: Rng): Question {
  const value = rng.int(Math.max(10, Math.floor(max / 10)), max);
  const digits = [...String(value)].reverse();
  const parts = digits
    .map((digit, place) => (digit === '0' ? '' : `${digit} ${PLACE_NAMES[place]}`))
    .filter(Boolean)
    .reverse();
  return { prompt: `Số gồm ${parts.join(', ')} viết là: ${BLANK}`, answer: fmt(value) };
}

function makeDigitValue(max: number, rng: Rng): Question {
  for (let attempt = 0; attempt < 20; attempt++) {
    const value = rng.int(Math.floor(max / 10), max - 1);
    const text = String(value);
    const index = rng.int(0, text.length - 1);
    const digit = text[index];
    // Chọn chữ số khác 0 và chỉ xuất hiện một lần để đáp án duy nhất.
    if (digit === '0' || text.indexOf(digit) !== text.lastIndexOf(digit)) continue;
    const placeValue = Number(digit) * 10 ** (text.length - 1 - index);
    return { prompt: `Giá trị của chữ số ${digit} trong số ${fmt(value)} là: ${BLANK}`, answer: fmt(placeValue) };
  }
  return makeNumberComposition(max, rng);
}

function makeRomanNumeral(rng: Rng): Question {
  const value = rng.int(1, 20);
  return rng.bool()
    ? { prompt: `Số La Mã ${toRoman(value)} có giá trị là: ${BLANK}`, answer: `${value}` }
    : { prompt: `Số ${value} viết bằng chữ số La Mã là: ${BLANK}`, answer: toRoman(value) };
}

function makeDecimalNumber(rng: Rng): Question {
  const integerPart = rng.int(0, 999);
  const digitCount = rng.int(1, 3);
  const fraction = Array.from({ length: digitCount }, (_, index) =>
    String(index === digitCount - 1 ? rng.int(1, 9) : rng.int(0, 9)),
  ).join('');
  const written = `${integerPart},${fraction}`;
  const words = readDecimal(integerPart, fraction);

  switch (rng.int(0, 2)) {
    case 0:
      return { prompt: `Số thập phân “${words}” viết là: ${BLANK}`, answer: written };
    case 1:
      return { prompt: `Đọc số thập phân ${written}: ${BLANK}`, answer: capitalize(words) };
    default: {
      const parts = [
        `${integerPart} đơn vị`,
        ...[...fraction].map((digit, place) => (digit === '0' ? '' : `${digit} ${DECIMAL_PLACE_NAMES[place]}`)),
      ].filter(Boolean);
      return { prompt: `Số thập phân gồm ${parts.join(', ')} viết là: ${BLANK}`, answer: written };
    }
  }
}

function makeReadWriteNumber(level: Level, rng: Rng): Question {
  const key = levelKey(level);
  if (key >= 51 && rng.bool(0.7)) return makeDecimalNumber(rng);

  const max = byLevel(level, NUMBER_RANGE);
  const variants: Array<() => Question> = [
    () => {
      const value = randomNumberUpTo(max, rng);
      return { prompt: `Số “${readVietnameseNumber(value)}” viết là: ${BLANK}`, answer: fmt(value) };
    },
    () => {
      const value = randomNumberUpTo(max, rng);
      return { prompt: `Đọc số ${fmt(value)}: ${BLANK}`, answer: capitalize(readVietnameseNumber(value)) };
    },
  ];
  if (key >= 12) variants.push(() => makeNumberComposition(max, rng));
  if (key >= 32) variants.push(() => makeDigitValue(max, rng));
  if (key === 32) variants.push(() => makeRomanNumeral(rng));
  return rng.pick(variants)();
}

// ---------------------------------------------------------------------------
// Xem đồng hồ, lịch và thời gian
// ---------------------------------------------------------------------------

function makeWholeHour(rng: Rng): Question {
  const hour = rng.int(1, 12);
  return {
    prompt: `Kim ngắn chỉ vào số ${hour}, kim dài chỉ vào số 12. Đồng hồ chỉ: ${BLANK}`,
    answer: `${hour} giờ`,
  };
}

function makeNextDay(rng: Rng): Question {
  const index = rng.int(0, 6);
  return rng.bool()
    ? { prompt: `Hôm nay là ${DAYS[index]}. Ngày mai là: ${BLANK}`, answer: DAYS[(index + 1) % 7] }
    : { prompt: `Hôm nay là ${DAYS[index]}. Hôm qua là: ${BLANK}`, answer: DAYS[(index + 6) % 7] };
}

function makeQuarterClock(rng: Rng): Question {
  const hour = rng.int(1, 11);
  const minutes = rng.pick([15, 30, 45]);
  const extra = minutes === 30
    ? ` (hoặc ${hour} giờ rưỡi)`
    : minutes === 45
      ? ` (hoặc ${hour + 1} giờ kém 15 phút)`
      : '';
  return {
    prompt: `Kim giờ ở giữa số ${hour} và số ${hour + 1}, kim phút chỉ vào số ${minutes / 5}. Đồng hồ chỉ: ${BLANK}`,
    answer: `${formatClock(hour, minutes)}${extra}`,
  };
}

function makeCalendar(rng: Rng): Question {
  const day = rng.int(1, 15);
  const offset = rng.int(1, 13);
  const month = rng.int(1, 12);
  const weekday = rng.int(0, 6);
  return {
    prompt: `Ngày ${day} tháng ${month} là ${DAYS[weekday]}. Ngày ${day + offset} tháng ${month} cùng năm đó là: ${BLANK}`,
    answer: DAYS[(weekday + offset) % 7],
  };
}

function makeFiveMinuteClock(rng: Rng): Question {
  const hour = rng.int(1, 11);
  const minutes = rng.int(1, 11) * 5;
  const extra = minutes >= 35 ? ` (hoặc ${hour + 1} giờ kém ${60 - minutes} phút)` : '';
  return {
    prompt: `Kim giờ ở giữa số ${hour} và số ${hour + 1}, kim phút chỉ vào số ${minutes / 5}. Đồng hồ chỉ: ${BLANK}`,
    answer: `${formatClock(hour, minutes)}${extra}`,
  };
}

function makeElapsedTime(rng: Rng): Question {
  const name = rng.pick(NAMES);
  const startHour = rng.int(6, 15);
  const startMinute = rng.int(0, 11) * 5;
  const duration = rng.int(3, 18) * 5;
  const end = startHour * 60 + startMinute + duration;
  return {
    prompt: `${name} bắt đầu làm bài lúc ${formatClock(startHour, startMinute)} và làm trong ${duration} phút. Hỏi ${name} làm xong lúc mấy giờ?`,
    answer: formatClock(Math.floor(end / 60), end % 60),
  };
}

function makeCentury(rng: Rng): Question {
  const year = rng.int(1001, 2025);
  return { prompt: `Năm ${year} thuộc thế kỉ: ${BLANK}`, answer: `Thế kỉ ${toRoman(Math.ceil(year / 100))}` };
}

function makeTime(level: Level, rng: Rng): Question {
  const key = levelKey(level);
  const variants: Array<() => Question> = [() => makeWholeHour(rng), () => makeNextDay(rng)];
  if (key >= 21) variants.push(() => makeQuarterClock(rng), () => makeCalendar(rng));
  if (key >= 31) variants.push(() => makeFiveMinuteClock(rng), () => makeElapsedTime(rng));
  if (key >= 41) variants.push(() => makeCentury(rng));
  return rng.pick(variants)();
}

// ---------------------------------------------------------------------------
// Danh sách kĩ năng (dùng cho đề kiểm tra) và chủ đề Toán
// ---------------------------------------------------------------------------

/** Các kĩ năng Toán, dùng để ghép đề kiểm tra định kì. */
export const MATH_SKILLS = {
  readNumber: makeReadWriteNumber,
  compare: makeCompare,
  sequence: makeSequence,
  addSub: makeAddSub,
  mulDiv: makeMulDiv,
  findX: makeFindX,
  expression: makeExpression,
  wordProblem: makeWordProblem,
  units: makeUnitConversion,
  geometry: makeGeometry,
  fraction: makeFraction,
  time: makeTime,
} as const satisfies Record<string, (level: Level, rng: Rng) => Question>;

export type MathSkill = keyof typeof MATH_SKILLS;

export const MATH_TOPICS: readonly Topic[] = [
  generatorTopic({
    id: 'doc-viet-so',
    subject: 'toan',
    name: 'Đọc, viết và cấu tạo số',
    instruction: 'Viết hoặc đọc số thích hợp vào chỗ chấm.',
    grades: [1, 2, 3, 4, 5],
    make: makeReadWriteNumber,
  }),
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
    id: 'tim-so',
    subject: 'toan',
    name: 'Tìm số thích hợp',
    instruction: 'Tìm số thích hợp thay cho dấu ?.',
    grades: [1, 2],
    make: makeFindX,
  }),
  generatorTopic({
    id: 'tim-x',
    subject: 'toan',
    name: 'Tìm x',
    instruction: 'Tìm x, biết:',
    grades: [3, 4, 5],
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
    id: 'thoi-gian',
    subject: 'toan',
    name: 'Xem đồng hồ, xem lịch',
    instruction: 'Viết câu trả lời thích hợp vào chỗ chấm.',
    grades: [1, 2, 3, 4],
    make: makeTime,
  }),
  generatorTopic({
    id: 'doi-don-vi',
    subject: 'toan',
    name: 'Đổi đơn vị đo',
    instruction: 'Viết số thích hợp vào chỗ chấm.',
    grades: [2, 3, 4, 5],
    make: makeUnitConversion,
  }),
  generatorTopic({
    id: 'hinh-hoc',
    subject: 'toan',
    name: 'Chu vi, diện tích, thể tích',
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
