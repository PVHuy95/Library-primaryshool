/**
 * Đọc số bằng chữ theo cách đọc trong SGK Toán tiểu học và chuyển sang số La Mã.
 */

const DIGIT_WORDS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const SCALE_WORDS = ['', 'nghìn', 'triệu', 'tỉ'];

/**
 * Đọc một nhóm 3 chữ số (1–999).
 *
 * @param value Giá trị của nhóm.
 * @param readHundreds Luôn đọc hàng trăm (dùng cho các nhóm không đứng đầu, ví dụ "không trăm").
 */
function readGroup(value: number, readHundreds: boolean): string {
  const hundreds = Math.floor(value / 100);
  const tens = Math.floor(value / 10) % 10;
  const units = value % 10;
  const hasHundreds = readHundreds || hundreds > 0;
  const words: string[] = [];

  if (hasHundreds) words.push(`${DIGIT_WORDS[hundreds]} trăm`);

  if (tens === 0) {
    if (units > 0 && hasHundreds) words.push('linh');
  } else {
    words.push(tens === 1 ? 'mười' : `${DIGIT_WORDS[tens]} mươi`);
  }

  if (units > 0) {
    let unitWord = DIGIT_WORDS[units];
    if (units === 1 && tens >= 2) unitWord = 'mốt';
    else if (units === 5 && tens >= 1) unitWord = 'lăm';
    else if (units === 4 && tens >= 2) unitWord = 'tư';
    words.push(unitWord);
  }
  return words.join(' ');
}

/** Đọc số tự nhiên (0 đến dưới 1 000 tỉ), ví dụ 1 005 → "một nghìn không trăm linh năm". */
export function readVietnameseNumber(value: number): string {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`Chỉ đọc được số tự nhiên: ${value}`);
  }
  if (value === 0) return 'không';

  const groups: number[] = [];
  for (let rest = value; rest > 0; rest = Math.floor(rest / 1000)) {
    groups.push(rest % 1000);
  }

  const words: string[] = [];
  for (let index = groups.length - 1; index >= 0; index--) {
    if (groups[index] === 0) continue;
    const isLeading = index === groups.length - 1;
    const scale = SCALE_WORDS[index];
    words.push(`${readGroup(groups[index], !isLeading)}${scale ? ` ${scale}` : ''}`);
  }
  return words.join(' ');
}

/**
 * Đọc số thập phân từ phần nguyên và chuỗi chữ số phần thập phân,
 * ví dụ (3, "05") → "ba phẩy không năm".
 */
export function readDecimal(integerPart: number, fractionDigits: string): string {
  const leadingZeros = /^0*/.exec(fractionDigits)?.[0].length ?? 0;
  const rest = fractionDigits.slice(leadingZeros);
  const fractionWords = [
    ...Array.from({ length: leadingZeros }, () => 'không'),
    ...(rest ? [readVietnameseNumber(Number(rest))] : []),
  ];
  return `${readVietnameseNumber(integerPart)} phẩy ${fractionWords.join(' ')}`;
}

const ROMAN_SYMBOLS: ReadonlyArray<readonly [number, string]> = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

/** Chuyển số tự nhiên (1–3999) sang số La Mã. */
export function toRoman(value: number): string {
  let rest = value;
  let result = '';
  for (const [amount, symbol] of ROMAN_SYMBOLS) {
    while (rest >= amount) {
      result += symbol;
      rest -= amount;
    }
  }
  return result;
}

/** Viết hoa chữ cái đầu. */
export function capitalize(text: string): string {
  return text ? `${text[0].toUpperCase()}${text.slice(1)}` : text;
}
