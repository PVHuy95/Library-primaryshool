/**
 * Bộ sinh câu hỏi Toán nâng cao – Tư duy cho các khối lớp 1–5 (theo học kì).
 * Bao gồm dạng toán Lớp 2: Chọn 3 số trong 5 số cho sẵn sao cho tổng bằng X
 * (được kiểm tra đảm bảo chỉ có DUY NHẤT một bộ ba số thỏa mãn).
 */
import { formatNumber as fmt } from '../format';
import { BLANK } from '../question-utils';
import type { Rng } from '../random';
import type { DiagramCircle, DiagramPolygon, DiagramText, GeometryFigure, Level, Question } from '../types';

const NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Khôi', 'Lan', 'Mai', 'Minh', 'Nam', 'Ngọc', 'Tùng'];

/**
 * Đếm số bộ ba chỉ số (i < j < k) trong mảng có tổng đúng bằng `target`.
 */
function countTriplesWithSum(numbers: readonly number[], target: number): number {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        if (numbers[i] + numbers[j] + numbers[k] === target) {
          count++;
        }
      }
    }
  }
  return count;
}

/**
 * Dạng toán Lớp 2: Chọn 3 số trong 5 số cho sẵn sao cho tổng 3 số bằng X.
 * Luôn kiểm tra tính duy nhất của bộ ba đáp án trên toàn bộ 10 tổ hợp C(5, 3).
 */
export function makePick3Of5Sum(level: Level, rng: Rng): Question {
  const isSem2 = level.semester === 2;
  const minVal = isSem2 ? 12 : 5;
  const maxVal = isSem2 ? 180 : 45;

  for (let attempt = 0; attempt < 200; attempt++) {
    const picked = new Set<number>();
    while (picked.size < 5) {
      // HK2 xen kẽ số tròn chục và số có 2–3 chữ số để tính nhẩm hợp lí.
      const value =
        isSem2 && rng.bool(0.5) ? rng.int(2, 25) * 10 : rng.int(minVal, maxVal);
      picked.add(value);
    }
    const allFive = [...picked];
    const solution = allFive.slice(0, 3).sort((a, b) => a - b);
    const target = solution[0] + solution[1] + solution[2];
    if (level.semester === 1 && target > 100) continue;

    if (countTriplesWithSum(allFive, target) !== 1) continue;

    const displayed = rng.shuffle(allFive);
    return {
      prompt: `Cho 5 số: ${displayed.map((n) => fmt(n)).join('; ')}. Hãy chọn 3 số trong 5 số đã cho sao cho tổng của chúng bằng ${fmt(target)}.`,
      answer: `${solution.map((n) => fmt(n)).join('; ')} (vì ${solution.map((n) => fmt(n)).join(' + ')} = ${fmt(target)})`,
    };
  }

  // Trường hợp dự phòng chắc chắn có nghiệm duy nhất.
  return {
    prompt: 'Cho 5 số: 12; 19; 25; 34; 41. Hãy chọn 3 số trong 5 số đã cho sao cho tổng của chúng bằng 56.',
    answer: '12; 19; 25 (vì 12 + 19 + 25 = 56)',
  };
}

// ---------------------------------------------------------------------------
// LỚP 1 NÂNG CAO
// ---------------------------------------------------------------------------

function makeGrade1Advanced(level: Level, rng: Rng): Question {
  const variant = rng.int(0, 2);

  if (variant === 0) {
    // Bài toán xếp hàng (rất phổ biến trong Toán tư duy lớp 1)
    const name = rng.pick(NAMES);
    const maxPos = level.semester === 2 ? 12 : 6;
    const front = rng.int(2, maxPos);
    const back = rng.int(2, maxPos);
    const total = front + back - 1;
    return {
      prompt: `Các bạn xếp thành một hàng dọc. ${name} đứng thứ ${front} tính từ đầu hàng và đứng thứ ${back} tính từ cuối hàng. Hỏi hàng đó có tất cả bao nhiêu bạn?`,
      answer: `${total} bạn (vì ${front} + ${back} – 1 = ${total})`,
    };
  }

  if (variant === 1) {
    // Chọn 2 số trong 4 số có tổng bằng X (nghiệm duy nhất)
    const maxNum = level.semester === 2 ? 40 : 9;
    for (let attempt = 0; attempt < 100; attempt++) {
      const set = new Set<number>();
      while (set.size < 4) set.add(rng.int(1, maxNum));
      const nums = [...set];
      const [a, b] = [nums[0], nums[1]].sort((x, y) => x - y);
      const target = a + b;
      if (level.semester === 1 && target > 10) continue;
      let pairCount = 0;
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          if (nums[i] + nums[j] === target) pairCount++;
        }
      }
      if (pairCount !== 1) continue;
      const shown = rng.shuffle(nums);
      return {
        prompt: `Cho 4 số: ${shown.join('; ')}. Chọn 2 số trong các số đã cho có tổng bằng ${target}.`,
        answer: `${a} và ${b} (vì ${a} + ${b} = ${target})`,
      };
    }
  }

  // Bài toán tính 2 bước thêm – bớt
  const name = rng.pick(NAMES);
  const start = rng.int(4, level.semester === 2 ? 35 : 8);
  const give = rng.int(1, start - 1);
  const more = rng.int(2, level.semester === 2 ? 20 : 5);
  const result = start - give + more;
  return {
    prompt: `${name} có ${start} cái kẹo. ${name} cho em ${give} cái kẹo rồi được mẹ thưởng thêm ${more} cái kẹo nữa. Hỏi bây giờ ${name} có bao nhiêu cái kẹo?`,
    answer: `${result} cái kẹo`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 2 NÂNG CAO: Xác suất (chắc chắn / có thể / không thể) & Điền số theo tranh
// ---------------------------------------------------------------------------

interface CertaintyScenario {
  context: string;
  /** Mỗi phần tử là [câu có chỗ trống BLANK, đáp án: 'chắc chắn' | 'có thể' | 'không thể']. */
  statements: ReadonlyArray<readonly [string, 'chắc chắn' | 'có thể' | 'không thể']>;
}

const GRADE2_CERTAINTY_SCENARIOS: readonly CertaintyScenario[] = [
  {
    context:
      'Tổng kết cuối tháng, cô giáo tuyên dương các bạn bằng một số quà tặng gồm: bút mực, bút chì, hộp bút. Cô yêu cầu mỗi bạn bốc thăm ngẫu nhiên một món quà.',
    statements: [
      [`Tất cả quà tặng ${BLANK} là đồ dùng học tập.`, 'chắc chắn'],
      [`Một số bạn ${BLANK} bốc thăm được cây bút mực.`, 'có thể'],
      [`Một bạn ${BLANK} bốc thăm được một quả bóng đá.`, 'không thể'],
    ],
  },
  {
    context:
      'Trên bàn có một giỏ trái cây gồm: quả táo, quả cam và quả chuối. Bạn Lan nhắm mắt lấy ngẫu nhiên một quả trong giỏ.',
    statements: [
      [`Quả Lan lấy ra ${BLANK} là một loại trái cây.`, 'chắc chắn'],
      [`Lan ${BLANK} lấy được quả cam.`, 'có thể'],
      [`Lan ${BLANK} lấy được một quyển vở trong giỏ.`, 'không thể'],
    ],
  },
  {
    context:
      'Trong hộp kín chỉ có các viên bi màu xanh và các viên bi màu đỏ. Bạn Minh thò tay lấy ngẫu nhiên một viên bi.',
    statements: [
      [`Viên bi Minh lấy ra ${BLANK} có màu xanh hoặc màu đỏ.`, 'chắc chắn'],
      [`Minh ${BLANK} lấy được viên bi màu đỏ.`, 'có thể'],
      [`Minh ${BLANK} lấy được viên bi màu vàng.`, 'không thể'],
    ],
  },
  {
    context:
      'Trong túi có 3 tấm thẻ ghi các số 2, 4, 6. Bạn Hà rút ngẫu nhiên một tấm thẻ mà không nhìn vào túi.',
    statements: [
      [`Số ghi trên tấm thẻ Hà rút ra ${BLANK} là số bé hơn 10.`, 'chắc chắn'],
      [`Hà ${BLANK} rút được tấm thẻ ghi số 4.`, 'có thể'],
      [`Hà ${BLANK} rút được tấm thẻ ghi số 9.`, 'không thể'],
    ],
  },
  {
    context:
      'Trên giá sách góc lớp có các quyển truyện cổ tích, truyện tranh và báo Nhi Đồng. Bạn Nam chọn ngẫu nhiên một quyển để đọc.',
    statements: [
      [`Nam ${BLANK} chọn được một quyển truyện cổ tích.`, 'có thể'],
      [`Quyển sách Nam chọn ${BLANK} là sách báo dành cho thiếu nhi.`, 'chắc chắn'],
      [`Nam ${BLANK} lấy ra được một chiếc thước kẻ từ giá sách đó.`, 'không thể'],
    ],
  },
  {
    context:
      'Hộp quà sinh nhật của Hoa có các chiếc kẹo vị cam và kẹo vị dâu. Hoa mời mỗi bạn lấy ngẫu nhiên một chiếc kẹo.',
    statements: [
      [`Mỗi bạn ${BLANK} lấy được một chiếc kẹo.`, 'chắc chắn'],
      [`Bạn Bình ${BLANK} lấy được chiếc kẹo vị dâu.`, 'có thể'],
      [`Bạn An ${BLANK} lấy được một chiếc bánh chưng trong hộp kẹo đó.`, 'không thể'],
    ],
  },
];

/** Dạng toán Lớp 2: Chọn khả năng xảy ra (chắc chắn, có thể, không thể). */
function makeGrade2Certainty(rng: Rng): Question {
  const scenario = rng.pick(GRADE2_CERTAINTY_SCENARIOS);
  const [first, second] = rng.sample(scenario.statements, 2);
  return {
    prompt: `${scenario.context}\nChọn khả năng xảy ra (chắc chắn, có thể, không thể) điền vào chỗ chấm:\n- ${first[0]}\n- ${second[0]}`,
    answer: `Ý 1: ${first[1]}; Ý 2: ${second[1]}`,
  };
}

type IconKind = 'triangle' | 'square' | 'diamond' | 'circle';

const ICON_SYMBOL: Record<IconKind, string> = {
  triangle: '△',
  square: '□',
  diamond: '◇',
  circle: '◯',
};

const ICON_FILL: Record<IconKind, string> = {
  triangle: '#dbe4ee',
  square: '#cbd5e1',
  diamond: '#fde68a',
  circle: '#bfdbfe',
};

/** Thêm một hình biểu tượng (tam giác, vuông, thoi hoặc tròn) vào hình vẽ SVG tại tâm (cx, cy). */
function pushIcon(
  kind: IconKind,
  cx: number,
  cy: number,
  polygons: DiagramPolygon[],
  circles: DiagramCircle[],
): void {
  const r = 12;
  if (kind === 'circle') {
    circles.push({ cx, cy, r: r - 1, fill: ICON_FILL.circle });
    return;
  }
  if (kind === 'square') {
    polygons.push({
      points: [
        [cx - r, cy - r],
        [cx + r, cy - r],
        [cx + r, cy + r],
        [cx - r, cy + r],
      ],
      fill: ICON_FILL.square,
    });
    return;
  }
  if (kind === 'diamond') {
    polygons.push({
      points: [
        [cx, cy - r - 1],
        [cx + r + 1, cy],
        [cx, cy + r + 1],
        [cx - r - 1, cy],
      ],
      fill: ICON_FILL.diamond,
    });
    return;
  }
  polygons.push({
    points: [
      [cx, cy - r - 1],
      [cx - r - 1, cy + r],
      [cx + r + 1, cy + r],
    ],
    fill: ICON_FILL.triangle,
  });
}

/**
 * Dạng toán Lớp 2: Điền số thích hợp theo tranh (hệ phép tính bằng hình vẽ SVG).
 * Ví dụ: △ + △ = 16; △ + □ = 17; □ + □ = ◇ → hỏi △ và ◇.
 */
function makeGrade2PictureEquation(level: Level, rng: Rng): Question {
  const [icon1, icon2, icon3] = rng.sample<IconKind>(['triangle', 'square', 'diamond', 'circle'], 3);
  const maxBase = level.semester === 2 ? 25 : 15;
  const a = rng.int(4, maxBase);
  let b = rng.int(4, maxBase);
  if (b === a) b += 1;

  const pattern = rng.int(0, 2);
  const polygons: DiagramPolygon[] = [];
  const circles: DiagramCircle[] = [];
  const texts: DiagramText[] = [];

  const rowY = [24, 62, 100];
  const drawRow = (
    rowIndex: number,
    left: IconKind,
    op: '+' | '–',
    mid: IconKind,
    right: IconKind | number,
  ): void => {
    const y = rowY[rowIndex];
    pushIcon(left, 28, y, polygons, circles);
    texts.push({ x: 60, y: y + 5, text: op });
    pushIcon(mid, 92, y, polygons, circles);
    texts.push({ x: 124, y: y + 5, text: '=' });
    if (typeof right === 'number') {
      texts.push({ x: 158, y: y + 5, text: `${right}` });
    } else {
      pushIcon(right, 158, y, polygons, circles);
    }
  };

  let ask1: IconKind;
  let val1: number;
  let ask2: IconKind;
  let val2: number;
  let altDesc: string;

  if (pattern === 0) {
    // Mẫu giống đề thi: S1 + S1 = 2a; S1 + S2 = a + b; S2 + S2 = S3
    drawRow(0, icon1, '+', icon1, a * 2);
    drawRow(1, icon1, '+', icon2, a + b);
    drawRow(2, icon2, '+', icon2, icon3);
    ask1 = icon1;
    val1 = a;
    ask2 = icon3;
    val2 = b * 2;
    altDesc = `${ICON_SYMBOL[icon1]}+${ICON_SYMBOL[icon1]}=${a * 2}, ${ICON_SYMBOL[icon1]}+${ICON_SYMBOL[icon2]}=${a + b}, ${ICON_SYMBOL[icon2]}+${ICON_SYMBOL[icon2]}=${ICON_SYMBOL[icon3]}`;
  } else if (pattern === 1) {
    // Mẫu kết hợp phép trừ: S1 + S1 = 2a; S2 – S1 = d; S2 + S1 = S3
    const diff = rng.int(2, 9);
    const valB = a + diff;
    drawRow(0, icon1, '+', icon1, a * 2);
    drawRow(1, icon2, '–', icon1, diff);
    drawRow(2, icon2, '+', icon1, icon3);
    ask1 = icon2;
    val1 = valB;
    ask2 = icon3;
    val2 = valB + a;
    altDesc = `${ICON_SYMBOL[icon1]}+${ICON_SYMBOL[icon1]}=${a * 2}, ${ICON_SYMBOL[icon2]}-${ICON_SYMBOL[icon1]}=${diff}, ${ICON_SYMBOL[icon2]}+${ICON_SYMBOL[icon1]}=${ICON_SYMBOL[icon3]}`;
  } else {
    // Mẫu 3 hình liên tiếp: S1 + S1 = 2a; S1 + S2 = a + b; S2 + S3 = b + c
    let c = rng.int(4, maxBase);
    if (c === b) c += 2;
    drawRow(0, icon1, '+', icon1, a * 2);
    drawRow(1, icon1, '+', icon2, a + b);
    drawRow(2, icon2, '+', icon3, b + c);
    ask1 = icon2;
    val1 = b;
    ask2 = icon3;
    val2 = c;
    altDesc = `${ICON_SYMBOL[icon1]}+${ICON_SYMBOL[icon1]}=${a * 2}, ${ICON_SYMBOL[icon1]}+${ICON_SYMBOL[icon2]}=${a + b}, ${ICON_SYMBOL[icon2]}+${ICON_SYMBOL[icon3]}=${b + c}`;
  }

  // Hai ô điền đáp số bên phải hình vẽ
  pushIcon(ask1, 224, 38, polygons, circles);
  texts.push({ x: 244, y: 43, text: ': …………', anchor: 'start' });
  pushIcon(ask2, 224, 84, polygons, circles);
  texts.push({ x: 244, y: 89, text: ': …………', anchor: 'start' });

  const figure: GeometryFigure = {
    width: 332,
    height: 124,
    alt: `Điền số theo tranh: ${altDesc}`,
    polygons,
    circles,
    texts,
  };

  return {
    prompt: 'Em hãy điền số thích hợp theo tranh dưới đây:',
    figure,
    answer: `${ICON_SYMBOL[ask1]} = ${val1}; ${ICON_SYMBOL[ask2]} = ${val2}`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 2 NÂNG CAO (tổng hợp 7 dạng toán tư duy)
// ---------------------------------------------------------------------------

function grade2AdvancedGenerators(level: Level): ReadonlyArray<(rng: Rng) => Question> {
  return [
    (rng) => makePick3Of5Sum(level, rng),
    (rng) => makeGrade2Certainty(rng),
    (rng) => makeGrade2PictureEquation(level, rng),
    (rng) => {
      // Tìm số lớn nhất / bé nhất có hai chữ số biết tổng hai chữ số bằng S
      const sum = rng.int(5, 16);
      if (rng.bool()) {
        const tens = Math.min(9, sum);
        const units = sum - tens;
        return {
          prompt: `Tìm số lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng ${sum}.`,
          answer: `${tens * 10 + units}`,
        };
      }
      const tens = Math.max(1, sum - 9);
      const units = sum - tens;
      return {
        prompt: `Tìm số bé nhất có hai chữ số mà tổng hai chữ số của nó bằng ${sum}.`,
        answer: `${tens * 10 + units}`,
      };
    },
    (rng) => {
      // Bài toán tính ngược từ cuối
      const secret = rng.int(10, level.semester === 2 ? 80 : 40);
      const add = rng.int(5, 25);
      const sub = rng.int(4, 20);
      const finalVal = secret + add - sub;
      return {
        prompt: `Tìm một số, biết rằng nếu lấy số đó cộng với ${add} rồi trừ đi ${sub} thì được kết quả là ${finalVal}.`,
        answer: `${secret}`,
      };
    },
    (rng) => {
      // Tính nhanh bằng cách ghép cặp tròn chục
      const a1 = rng.int(1, 3) * 10 + rng.int(1, 9);
      const a2 = rng.int(1, 3) * 10 + (10 - (a1 % 10));
      const b1 = rng.int(1, 3) * 10 + rng.int(1, 9);
      const b2 = rng.int(1, 3) * 10 + (10 - (b1 % 10));
      const terms = rng.shuffle([a1, a2, b1, b2]);
      return {
        prompt: `Tính nhanh: ${terms.join(' + ')} = ${BLANK}`,
        answer: `${a1 + a2 + b1 + b2}`,
      };
    },
    (rng) => {
      // Bài toán hiệu số tuổi không đổi theo thời gian
      const [n1, n2] = rng.sample(NAMES, 2);
      const ageSmall = rng.int(6, 10);
      const diff = rng.int(2, 7);
      const yearsLater = rng.int(3, 8);
      return rng.bool()
        ? {
            prompt: `Hiện nay ${n1} ${ageSmall + diff} tuổi, ${n2} ${ageSmall} tuổi. Hỏi ${yearsLater} năm nữa ${n1} hơn ${n2} bao nhiêu tuổi?`,
            answer: `${diff} tuổi (hiệu số tuổi không thay đổi theo thời gian)`,
          }
        : {
            prompt: `Hiện nay tổng số tuổi của hai anh em ${n1} và ${n2} là ${ageSmall * 2 + diff} tuổi. Hỏi ${yearsLater} năm nữa tổng số tuổi của hai anh em là bao nhiêu?`,
            answer: `${ageSmall * 2 + diff + yearsLater * 2} tuổi`,
          };
    },
  ];
}

function makeGrade2Advanced(level: Level, rng: Rng): Question {
  return rng.pick(grade2AdvancedGenerators(level))(rng);
}

// ---------------------------------------------------------------------------
// LỚP 3 NÂNG CAO
// ---------------------------------------------------------------------------

function makeGrade3Advanced(level: Level, rng: Rng): Question {
  const variant = rng.int(0, 3);

  if (variant === 0) {
    // Phép chia có dư với số dư lớn nhất có thể
    const divisor = rng.int(3, 9);
    const quotient = rng.int(12, level.semester === 2 ? 120 : 45);
    const remainder = divisor - 1;
    const dividend = divisor * quotient + remainder;
    return {
      prompt: `Trong một phép chia cho ${divisor}, thương là ${quotient} và số dư là số dư lớn nhất có thể. Tìm số bị chia.`,
      answer: `${fmt(dividend)} (số dư lớn nhất là ${remainder}; ${quotient} × ${divisor} + ${remainder} = ${fmt(dividend)})`,
    };
  }

  if (variant === 1) {
    // Tính nhanh bằng cách đặt thừa số chung
    const factor = rng.int(6, 25);
    const p1 = rng.int(2, 8);
    const p2 = 10 - p1;
    return {
      prompt: `Tính bằng cách thuận tiện nhất: ${factor} × ${p1} + ${factor} × ${p2} = …………`,
      answer: `${fmt(factor * 10)}`,
    };
  }

  if (variant === 2) {
    // Bài toán cho – nhận bằng nhau
    const [n1, n2] = rng.sample(NAMES, 2);
    const transfer = rng.int(3, 15);
    const second = rng.int(12, 50);
    const first = second + transfer * 2;
    return {
      prompt: `${n1} có ${first} viên bi. Nếu ${n1} cho ${n2} ${transfer} viên bi thì số bi của hai bạn bằng nhau. Hỏi lúc đầu ${n2} có bao nhiêu viên bi?`,
      answer: `${second} viên bi`,
    };
  }

  // Hình chữ nhật biết chiều dài gấp k lần chiều rộng
  const width = rng.int(4, 15);
  const times = rng.int(2, 4);
  const length = width * times;
  const askArea = level.semester === 2 && rng.bool();
  return {
    prompt: `Một hình chữ nhật có chiều rộng ${width} cm, chiều dài gấp ${times} lần chiều rộng. Tính ${askArea ? 'diện tích' : 'chu vi'} hình chữ nhật đó.`,
    answer: askArea ? `${length * width} cm²` : `${(length + width) * 2} cm`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 4 NÂNG CAO
// ---------------------------------------------------------------------------

function makeGrade4Advanced(level: Level, rng: Rng): Question {
  const variant = rng.int(0, 3);

  if (variant === 0) {
    // Tính bằng cách thuận tiện nhất
    if (rng.bool()) {
      const a = rng.int(12, 95);
      const b = rng.int(15, 85);
      const c = 100 - b;
      return {
        prompt: `Tính bằng cách thuận tiện nhất: ${a} × ${b} + ${a} × ${c} = …………`,
        answer: `${fmt(a * 100)}`,
      };
    }
    const [pairA, pairB] = rng.pick([
      [25, 4],
      [125, 8],
      [50, 2],
      [20, 5],
    ]);
    const middle = rng.int(13, 89);
    return {
      prompt: `Tính bằng cách thuận tiện nhất: ${pairA} × ${middle} × ${pairB} = …………`,
      answer: `${fmt(pairA * pairB * middle)}`,
    };
  }

  if (variant === 1) {
    // Trung bình cộng nâng cao (tìm số thứ ba)
    const avg = rng.int(20, 60);
    const first = avg + rng.int(-12, 12);
    const second = avg + rng.int(-12, 12);
    const third = avg * 3 - first - second;
    return {
      prompt: `Trung bình cộng của ba số là ${avg}. Biết số thứ nhất là ${first}, số thứ hai là ${second}. Tìm số thứ ba.`,
      answer: `${third}`,
    };
  }

  if (variant === 2 && level.semester === 2) {
    // Bài toán Tổng – Tỉ (Lớp 4 HK2)
    const num = rng.int(1, 3);
    const den = num + rng.int(1, 4);
    const partValue = rng.int(5, 25);
    const total = (num + den) * partValue;
    return {
      prompt: `Tổng của hai số là ${total}. Số bé bằng ${num}/${den} số lớn. Tìm hai số đó.`,
      answer: `Số bé: ${num * partValue}; số lớn: ${den * partValue}`,
    };
  }

  // Bài toán đếm số hạng của dãy số cách đều
  const step = rng.pick([2, 3, 4, 5]);
  const start = rng.int(1, 10);
  const count = rng.int(12, 30);
  const end = start + (count - 1) * step;
  return {
    prompt: `Cho dãy số cách đều: ${start}; ${start + step}; ${start + step * 2}; …; ${end}. Hỏi dãy số trên có bao nhiêu số hạng?`,
    answer: `${count} số hạng`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 5 NÂNG CAO
// ---------------------------------------------------------------------------

function makeGrade5Advanced(level: Level, rng: Rng): Question {
  const variant = rng.int(0, 3);

  if (variant === 0) {
    // Tính nhanh số thập phân
    if (rng.bool()) {
      const a = rng.int(12, 89) / 10;
      const b = rng.int(15, 85) / 10;
      const c = Math.round((10 - b) * 10) / 10;
      return {
        prompt: `Tính bằng cách thuận tiện nhất: ${fmt(a, 1)} × ${fmt(b, 1)} + ${fmt(a, 1)} × ${fmt(c, 1)} = …………`,
        answer: fmt(a * 10, 1),
      };
    }
    const middle = rng.int(15, 95) / 10;
    const [p1, p2, prod] = rng.pick([
      ['0,25', '4', 1],
      ['0,5', '2', 1],
      ['0,125', '8', 1],
      ['2,5', '4', 10],
    ]);
    return {
      prompt: `Tính bằng cách thuận tiện nhất: ${p1} × ${fmt(middle, 1)} × ${p2} = …………`,
      answer: fmt(middle * prod, 1),
    };
  }

  if (variant === 1 && level.semester === 2) {
    // Bài toán giảm giá theo tỉ số phần trăm
    const priceThousand = rng.pick([120, 150, 200, 250, 300, 400, 500]);
    const discount = rng.pick([10, 15, 20, 25]);
    const price = priceThousand * 1000;
    const finalPrice = (price * (100 - discount)) / 100;
    return {
      prompt: `Một chiếc ba lô có giá niêm yết ${fmt(price)} đồng. Nhân dịp năm học mới, cửa hàng giảm giá ${discount}%. Hỏi sau khi giảm giá, chiếc ba lô có giá bao nhiêu tiền?`,
      answer: `${fmt(finalPrice)} đồng`,
    };
  }

  if (variant === 2 && level.semester === 2) {
    // Hai ô tô đi ngược chiều gặp nhau
    const v1 = rng.int(35, 55);
    const v2 = rng.int(40, 60);
    const hours = rng.int(2, 5);
    const distance = (v1 + v2) * hours;
    return {
      prompt: `Hai ô tô xuất phát cùng lúc từ hai tỉnh A và B cách nhau ${distance} km, đi ngược chiều nhau. Ô tô thứ nhất đi với vận tốc ${v1} km/giờ, ô tô thứ hai đi với vận tốc ${v2} km/giờ. Hỏi sau mấy giờ hai ô tô gặp nhau?`,
      answer: `${hours} giờ`,
    };
  }

  // Bài toán Hiệu – Tỉ / tìm 2 số thập phân khi dịch dấu phẩy sang phải 1 hàng (gấp 10 lần)
  const smallTenths = rng.int(12, 85);
  const diffTenths = smallTenths * 9;
  return {
    prompt: `Khi dời dấu phẩy của một số thập phân sang bên phải một chữ số thì số đó tăng thêm ${fmt(diffTenths / 10, 1)} đơn vị. Tìm số thập phân ban đầu.`,
    answer: fmt(smallTenths / 10, 1),
  };
}

// ---------------------------------------------------------------------------
// Hàm điều phối Toán nâng cao theo khối lớp
// ---------------------------------------------------------------------------

/** Sinh câu hỏi Toán nâng cao – Tư duy phù hợp từng khối lớp và học kì. */
export function makeMathAdvanced(level: Level, rng: Rng): Question {
  switch (level.grade) {
    case 1:
      return makeGrade1Advanced(level, rng);
    case 2:
      return makeGrade2Advanced(level, rng);
    case 3:
      return makeGrade3Advanced(level, rng);
    case 4:
      return makeGrade4Advanced(level, rng);
    case 5:
      return makeGrade5Advanced(level, rng);
  }
}

/**
 * Sinh 2 câu Toán tư duy – nâng cao KHÁC DẠNG nhau cho đề kiểm tra định kì.
 * Với Lớp 2, chọn ngẫu nhiên 2 trong 7 dạng (gồm chọn 3/5 số, chắc chắn/có thể/không thể,
 * điền số theo tranh, tìm số theo tổng chữ số, tính ngược, tính nhanh, tuổi anh em).
 */
export function makeMathAdvancedPair(level: Level, rng: Rng): [Question, Question] {
  if (level.grade === 2) {
    const [firstGen, secondGen] = rng.sample(grade2AdvancedGenerators(level), 2);
    return [firstGen(rng), secondGen(rng)];
  }
  const first = makeMathAdvanced(level, rng);
  for (let attempt = 0; attempt < 30; attempt++) {
    const second = makeMathAdvanced(level, rng);
    // Đảm bảo hai câu không trùng nội dung và không lặp cùng một khung câu mở đầu.
    if (second.prompt !== first.prompt && second.prompt.slice(0, 18) !== first.prompt.slice(0, 18)) {
      return [first, second];
    }
  }
  return [first, makeMathAdvanced(level, rng)];
}
