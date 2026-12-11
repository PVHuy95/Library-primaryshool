/**
 * Bộ sinh bài tập Hình học trực quan kèm hình vẽ SVG cho tất cả các khối lớp 1–5
 * theo phân phối chương trình Toán GDPT 2018 (từng học kì 1 & 2):
 * - Lớp 1: Nhận biết, đếm hình vuông, hình tròn, hình tam giác, hình chữ nhật; độ dài đoạn thẳng (cm).
 * - Lớp 2: Đếm điểm (trong/ngoài hình), đếm đoạn thẳng, 3 điểm thẳng hàng, đường gấp khúc, đếm tam giác/tứ giác.
 * - Lớp 3: Trung điểm đoạn thẳng, tâm – bán kính – đường kính hình tròn, đếm góc vuông, chu vi & diện tích có hình vẽ.
 * - Lớp 4: Góc nhọn – góc vuông – góc tù – góc bẹt, cặp cạnh song song & vuông góc, hình bình hành, hình thoi.
 * - Lớp 5: Diện tích tam giác, hình thang, chu vi & diện tích hình tròn, hình hộp chữ nhật & hình lập phương 3D.
 */
import { formatNumber as fmt } from '../format';
import { levelKey } from '../level';
import { choiceQuestion } from '../question-utils';
import type { Rng } from '../random';
import type {
  DiagramCircle,
  DiagramLine,
  DiagramPoint,
  DiagramPolygon,
  GeometryFigure,
  Level,
  Question,
} from '../types';

const POINT_SETS: ReadonlyArray<readonly string[]> = [
  ['A', 'B', 'C', 'D', 'E', 'G', 'H'],
  ['M', 'N', 'P', 'Q', 'K', 'H', 'I'],
  ['D', 'E', 'G', 'H', 'I', 'K', 'L'],
  ['A', 'M', 'N', 'B', 'C', 'D', 'E'],
];

const SHAPE_FILL = '#f6f8fc';
const ACCENT_FILL = '#eef4ff';

function pickLabels(rng: Rng, count: number): string[] {
  return rng.pick(POINT_SETS).slice(0, count);
}

// ---------------------------------------------------------------------------
// LỚP 1: Nhận biết & đếm hình phẳng, độ dài đoạn thẳng
// ---------------------------------------------------------------------------

type BasicShapeKind = 'triangle' | 'square' | 'circle' | 'rectangle';

const BASIC_SHAPE_NAMES: Record<BasicShapeKind, string> = {
  triangle: 'hình tam giác',
  square: 'hình vuông',
  circle: 'hình tròn',
  rectangle: 'hình chữ nhật',
};

/** Vẽ một dãy 5–7 hình phẳng tách rời nhau để học sinh lớp 1 quan sát và đếm. */
function makeGrade1ShapeRow(rng: Rng): Question {
  const kinds: BasicShapeKind[] = ['triangle', 'square', 'circle', 'rectangle'];
  const target = rng.pick(kinds);
  const total = rng.int(5, 7);
  const items: BasicShapeKind[] = [
    target,
    ...Array.from({ length: total - 1 }, () => rng.pick(kinds)),
  ];
  const shuffled = rng.shuffle(items);
  const answerCount = shuffled.filter((item) => item === target).length;

  const polygons: DiagramPolygon[] = [];
  const circles: DiagramCircle[] = [];
  const slotWidth = 52;
  const startX = 14;

  shuffled.forEach((kind, index) => {
    const cx = startX + index * slotWidth + 22;
    const cy = 42;
    switch (kind) {
      case 'square':
        polygons.push({
          points: [
            [cx - 14, cy - 14],
            [cx + 14, cy - 14],
            [cx + 14, cy + 14],
            [cx - 14, cy + 14],
          ],
          fill: SHAPE_FILL,
        });
        break;
      case 'rectangle':
        polygons.push({
          points: [
            [cx - 20, cy - 11],
            [cx + 20, cy - 11],
            [cx + 20, cy + 11],
            [cx - 20, cy + 11],
          ],
          fill: ACCENT_FILL,
        });
        break;
      case 'triangle':
        polygons.push({
          points: [
            [cx, cy - 16],
            [cx - 17, cy + 14],
            [cx + 17, cy + 14],
          ],
          fill: SHAPE_FILL,
        });
        break;
      case 'circle':
        circles.push({ cx, cy, r: 14, fill: ACCENT_FILL });
        break;
    }
  });

  const label = BASIC_SHAPE_NAMES[target];
  return {
    prompt: `Quan sát hình vẽ dưới đây và cho biết có bao nhiêu ${label}?`,
    figure: {
      width: startX * 2 + total * slotWidth - 8,
      height: 84,
      alt: `Dãy hình gồm: ${shuffled.map((k) => BASIC_SHAPE_NAMES[k]).join(', ')}`,
      polygons,
      circles,
    },
    answer: `${answerCount} ${label}`,
  };
}

/** Vẽ bức tranh ghép từ các hình phẳng rời nhau (ngôi nhà, mặt trời, cây thông) cho Lớp 1. */
function makeGrade1SceneCount(rng: Rng): Question {
  const windowCount = rng.int(1, 2); // hình vuông
  const treeLayers = rng.int(1, 2); // mỗi tầng cây là 1 hình tam giác (+ 1 mái nhà tam giác)
  const sunAndWheels = rng.int(1, 3); // hình tròn (mặt trời + bánh xe/quả bóng)

  const polygons: DiagramPolygon[] = [
    // Thân nhà: 1 hình chữ nhật rõ rệt (rộng 104, cao 62)
    {
      points: [
        [40, 68],
        [144, 68],
        [144, 130],
        [40, 130],
      ],
      fill: SHAPE_FILL,
    },
    // Mái nhà: 1 hình tam giác
    {
      points: [
        [92, 24],
        [32, 68],
        [152, 68],
      ],
      fill: ACCENT_FILL,
    },
  ];

  // Cửa sổ hình vuông (20 × 20) tách hẳn bên trong thân nhà
  for (let i = 0; i < windowCount; i++) {
    const wx = 56 + i * 44;
    polygons.push({
      points: [
        [wx, 84],
        [wx + 22, 84],
        [wx + 22, 106],
        [wx, 106],
      ],
      fill: '#ffffff',
    });
  }

  // Tán cây thông bên phải (các tam giác chạm đỉnh, không lồng nhau) + thân cây chữ nhật dọc
  polygons.push({
    points: [
      [212, 104],
      [226, 104],
      [226, 130],
      [212, 130],
    ],
    fill: SHAPE_FILL,
  });
  for (let i = 0; i < treeLayers; i++) {
    const topY = 44 + i * 28;
    polygons.push({
      points: [
        [219, topY],
        [195, topY + 28],
        [243, topY + 28],
      ],
      fill: ACCENT_FILL,
    });
  }

  const circles: DiagramCircle[] = [{ cx: 285, cy: 36, r: 14, fill: SHAPE_FILL }];
  for (let i = 1; i < sunAndWheels; i++) {
    circles.push({ cx: 266 + (i - 1) * 32, cy: 116, r: 11, fill: ACCENT_FILL });
  }

  const counts: Record<BasicShapeKind, number> = {
    triangle: 1 + treeLayers,
    square: windowCount,
    circle: sunAndWheels,
    rectangle: 2, // thân nhà + thân cây
  };
  const target = rng.pick<BasicShapeKind>(['triangle', 'square', 'circle']);
  const label = BASIC_SHAPE_NAMES[target];

  return {
    prompt: `Hình ghép dưới đây có tất cả bao nhiêu ${label}?`,
    figure: {
      width: 325,
      height: 144,
      alt: `Hình ghép ngôi nhà có ${counts.triangle} tam giác, ${counts.square} vuông, ${counts.circle} tròn`,
      polygons,
      circles,
    },
    answer: `${counts[target]} ${label}`,
  };
}

/** Đoạn thẳng nối tiếp theo đơn vị xăng-ti-mét cho Lớp 1 HK2. */
function makeGrade1SegmentAdd(rng: Rng): Question {
  const [p1, p2, p3] = pickLabels(rng, 3);
  const a = rng.int(2, 9);
  const b = rng.int(2, 10 - Math.min(8, a) + 4);
  const total = a + b;
  const x1 = 36;
  const x3 = 284;
  const x2 = Math.round(x1 + ((x3 - x1) * a) / total);
  const y = 52;

  return {
    prompt: `Quan sát hình vẽ và cho biết đoạn thẳng ${p1}${p3} dài bao nhiêu xăng-ti-mét?`,
    figure: {
      width: 320,
      height: 82,
      alt: `Đoạn thẳng ${p1}${p2} dài ${a} cm nối tiếp ${p2}${p3} dài ${b} cm`,
      lines: [{ x1, y1: y, x2: x3, y2: y }],
      points: [
        { x: x1, y, label: p1, dy: 20 },
        { x: x2, y, label: p2, dy: 20 },
        { x: x3, y, label: p3, dy: 20 },
      ],
      texts: [
        { x: (x1 + x2) / 2, y: y - 12, text: `${a} cm` },
        { x: (x2 + x3) / 2, y: y - 12, text: `${b} cm` },
      ],
    },
    answer: `${total} cm`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 2: Điểm, đoạn thẳng, ba điểm thẳng hàng, đường gấp khúc, tam giác – tứ giác
// ---------------------------------------------------------------------------

/** Đếm tổng số điểm hoặc số điểm nằm trong / nằm ngoài hình vẽ (Lớp 2). */
function makeGrade2CountPoints(rng: Rng): Question {
  const insidePool: ReadonlyArray<readonly [number, number]> = [
    [112, 62],
    [154, 54],
    [132, 90],
    [168, 86],
  ];
  const outsidePool: ReadonlyArray<readonly [number, number]> = [
    [36, 42],
    [44, 102],
    [244, 44],
    [248, 104],
  ];

  const inCount = rng.int(1, 4);
  const outCount = rng.int(1, 3);
  const labels = pickLabels(rng, inCount + outCount);
  const inCoords = rng.sample(insidePool, inCount);
  const outCoords = rng.sample(outsidePool, outCount);

  const points: DiagramPoint[] = [
    ...inCoords.map(([x, y], idx) => ({ x, y, label: labels[idx], dy: -8 })),
    ...outCoords.map(([x, y], idx) => ({ x, y, label: labels[inCount + idx], dy: -8 })),
  ];

  const isCircle = rng.bool();
  const shapeName = isCircle ? 'hình tròn' : 'hình chữ nhật';
  const figure: GeometryFigure = {
    width: 288,
    height: 136,
    alt: `${shapeName} có ${inCount} điểm bên trong và ${outCount} điểm bên ngoài (${labels.join(', ')})`,
    ...(isCircle
      ? { circles: [{ cx: 142, cy: 72, r: 52, fill: SHAPE_FILL }] }
      : {
          polygons: [
            {
              points: [
                [76, 26],
                [206, 26],
                [206, 114],
                [76, 114],
              ],
              fill: SHAPE_FILL,
            },
          ],
        }),
    points,
  };

  const mode = rng.int(0, 2);
  if (mode === 0) {
    return {
      prompt: 'Trong hình vẽ dưới đây có tất cả bao nhiêu điểm đã được đánh dấu?',
      figure,
      answer: `${inCount + outCount} điểm`,
    };
  }
  if (mode === 1) {
    return {
      prompt: `Quan sát hình vẽ và cho biết có bao nhiêu điểm nằm ở bên trong ${shapeName}?`,
      figure,
      answer: `${inCount} điểm`,
    };
  }
  return {
    prompt: `Quan sát hình vẽ và cho biết có bao nhiêu điểm nằm ở bên ngoài ${shapeName}?`,
    figure,
    answer: `${outCount} điểm`,
  };
}

/** Đếm số đoạn thẳng trong hình vẽ (trên một đường thẳng, trong tam giác, tứ giác, hoặc hai đường cắt nhau). */
function makeGrade2CountSegments(rng: Rng): Question {
  const variant = rng.int(0, 4);

  if (variant === 0) {
    // n điểm thẳng hàng trên 1 đoạn thẳng (n = 3, 4, 5) → n(n - 1)/2 đoạn thẳng
    const n = rng.int(3, 5);
    const labels = pickLabels(rng, n);
    const xStart = 36;
    const xEnd = 284;
    const y = 44;
    const step = (xEnd - xStart) / (n - 1);
    const points: DiagramPoint[] = labels.map((label, idx) => ({
      x: Math.round(xStart + idx * step),
      y,
      label,
      dy: -10,
    }));
    const count = (n * (n - 1)) / 2;
    return {
      prompt: `Trên đường thẳng có các điểm ${labels.join(', ')} như hình vẽ. Hỏi có tất cả bao nhiêu đoạn thẳng?`,
      figure: {
        width: 320,
        height: 74,
        alt: `Đoạn thẳng gồm ${n} điểm thẳng hàng ${labels.join(', ')}`,
        lines: [{ x1: xStart, y1: y, x2: xEnd, y2: y }],
        points,
      },
      answer: `${count} đoạn thẳng`,
    };
  }

  if (variant === 1) {
    // Hình tam giác nối 1 hoặc 2 đoạn từ đỉnh xuống cạnh đáy
    const innerCount = rng.int(1, 2);
    const labels = pickLabels(rng, 3 + innerCount);
    const top: [number, number] = [145, 22];
    const left: [number, number] = [45, 116];
    const right: [number, number] = [245, 116];
    const innerPoints: Array<[number, number]> =
      innerCount === 1 ? [[145, 116]] : [[110, 116], [180, 116]];

    // Số điểm trên đáy là m = innerCount + 2 → đáy có m(m-1)/2 đoạn + m đoạn từ đỉnh = m(m+1)/2
    const m = innerCount + 2;
    const totalSegments = (m * (m + 1)) / 2;

    return {
      prompt: `Hình vẽ dưới đây (tam giác ${labels[0]}${labels[1]}${labels[2]}) có tất cả bao nhiêu đoạn thẳng?`,
      figure: {
        width: 290,
        height: 144,
        alt: `Tam giác ${labels[0]}${labels[1]}${labels[2]} có ${innerCount} đoạn nối từ đỉnh ${labels[0]} xuống đáy`,
        polygons: [{ points: [top, left, right], fill: SHAPE_FILL }],
        lines: innerPoints.map(([ix, iy]) => ({ x1: top[0], y1: top[1], x2: ix, y2: iy })),
        points: [
          { x: top[0], y: top[1], label: labels[0], dy: -8 },
          { x: left[0], y: left[1], label: labels[1], dx: -10, dy: 14 },
          { x: right[0], y: right[1], label: labels[2], dx: 10, dy: 14 },
          ...innerPoints.map(([ix, iy], idx) => ({ x: ix, y: iy, label: labels[3 + idx], dy: 18 })),
        ],
      },
      answer: `${totalSegments} đoạn thẳng`,
    };
  }

  if (variant === 2) {
    // Hình tứ giác có 1 đường chéo (5 đoạn thẳng) hoặc 2 đường chéo cắt nhau tại O (10 đoạn thẳng)
    const twoDiagonals = rng.bool();
    const [a, b, c, d] = pickLabels(rng, 4);
    const pA: [number, number] = [66, 28];
    const pB: [number, number] = [214, 28];
    const pC: [number, number] = [234, 112];
    const pD: [number, number] = [46, 112];
    const lines: DiagramLine[] = [{ x1: pA[0], y1: pA[1], x2: pC[0], y2: pC[1] }];
    const points: DiagramPoint[] = [
      { x: pA[0], y: pA[1], label: a, dx: -10, dy: -6 },
      { x: pB[0], y: pB[1], label: b, dx: 10, dy: -6 },
      { x: pC[0], y: pC[1], label: c, dx: 10, dy: 16 },
      { x: pD[0], y: pD[1], label: d, dx: -10, dy: 16 },
    ];
    if (twoDiagonals) {
      lines.push({ x1: pB[0], y1: pB[1], x2: pD[0], y2: pD[1] });
      points.push({ x: 140, y: 70, label: 'O', dy: -10 });
    }
    return {
      prompt: `Hình tứ giác ${a}${b}${c}${d} dưới đây có tất cả bao nhiêu đoạn thẳng?`,
      figure: {
        width: 280,
        height: 142,
        alt: `Tứ giác ${a}${b}${c}${d} có ${twoDiagonals ? '2 đường chéo cắt tại O' : '1 đường chéo'}`,
        polygons: [{ points: [pA, pB, pC, pD], fill: SHAPE_FILL }],
        lines,
        points,
      },
      answer: `${twoDiagonals ? 10 : 5} đoạn thẳng`,
    };
  }

  if (variant === 3) {
    // Hai đoạn thẳng cắt nhau tại điểm O ở giữa: 2 × 3 = 6 đoạn thẳng
    const [a, b, c, d] = pickLabels(rng, 4);
    return {
      prompt: `Hai đoạn thẳng ${a}${c} và ${b}${d} cắt nhau tại điểm O như hình vẽ. Hỏi trong hình có tất cả bao nhiêu đoạn thẳng?`,
      figure: {
        width: 260,
        height: 130,
        alt: `Hai đoạn thẳng ${a}${c} và ${b}${d} cắt nhau tại O`,
        lines: [
          { x1: 42, y1: 30, x2: 218, y2: 102 },
          { x1: 42, y1: 102, x2: 218, y2: 30 },
        ],
        points: [
          { x: 42, y: 30, label: a, dx: -12, dy: -2 },
          { x: 218, y: 102, label: c, dx: 12, dy: 10 },
          { x: 42, y: 102, label: d, dx: -12, dy: 10 },
          { x: 218, y: 30, label: b, dx: 12, dy: -2 },
          { x: 130, y: 66, label: 'O', dy: -11 },
        ],
      },
      answer: '6 đoạn thẳng',
    };
  }

  // Đường gấp khúc 3 hoặc 4 đoạn
  const segmentCount = rng.int(3, 4);
  const labels = pickLabels(rng, segmentCount + 1);
  const coords: ReadonlyArray<readonly [number, number]> = (
    [
      [36, 98],
      [102, 34],
      [172, 98],
      [238, 36],
      [292, 94],
    ] as const
  ).slice(0, segmentCount + 1);

  const lines: DiagramLine[] = coords.slice(0, -1).map(([x1, y1], idx) => ({
    x1,
    y1,
    x2: coords[idx + 1][0],
    y2: coords[idx + 1][1],
  }));

  return {
    prompt: `Đường gấp khúc ${labels.join('')} trong hình vẽ gồm bao nhiêu đoạn thẳng?`,
    figure: {
      width: 328,
      height: 126,
      alt: `Đường gấp khúc ${labels.join('')} gồm ${segmentCount} đoạn`,
      lines,
      points: coords.map(([x, y], idx) => ({
        x,
        y,
        label: labels[idx],
        dy: idx % 2 === 0 ? 18 : -10,
      })),
    },
    answer: `${segmentCount} đoạn thẳng`,
  };
}

/** Nhận biết ba điểm thẳng hàng trên hình vẽ (Lớp 2). */
function makeGrade2CollinearPoints(rng: Rng): Question {
  const [topLabel, leftLabel, midLabel, rightLabel] = pickLabels(rng, 4);
  const correct = `${leftLabel}, ${midLabel}, ${rightLabel}`;
  const distractors = [
    `${topLabel}, ${leftLabel}, ${midLabel}`,
    `${topLabel}, ${midLabel}, ${rightLabel}`,
    `${topLabel}, ${leftLabel}, ${rightLabel}`,
  ];
  const choice = choiceQuestion(
    rng,
    'Quan sát hình vẽ dưới đây và cho biết ba điểm nào thẳng hàng?',
    correct,
    distractors,
  );
  return {
    ...choice,
    figure: {
      width: 270,
      height: 132,
      alt: `Tam giác ${topLabel}${leftLabel}${rightLabel} có điểm ${midLabel} nằm trên cạnh ${leftLabel}${rightLabel}`,
      polygons: [
        {
          points: [
            [135, 24],
            [42, 104],
            [228, 104],
          ],
          fill: SHAPE_FILL,
        },
      ],
      points: [
        { x: 135, y: 24, label: topLabel, dy: -8 },
        { x: 42, y: 104, label: leftLabel, dx: -10, dy: 14 },
        { x: 135, y: 104, label: midLabel, dy: 18 },
        { x: 228, y: 104, label: rightLabel, dx: 10, dy: 14 },
      ],
    },
  };
}

/** Tính độ dài đường gấp khúc có ghi số đo trên từng đoạn (Lớp 2). */
function makeGrade2PolylineLength(level: Level, rng: Rng): Question {
  const segmentCount = rng.int(2, level.semester === 2 ? 4 : 3);
  const unit = level.semester === 2 ? rng.pick(['cm', 'dm']) : 'cm';
  const labels = pickLabels(rng, segmentCount + 1);
  const lengths = Array.from({ length: segmentCount }, () => rng.int(3, level.semester === 2 ? 18 : 12));
  const total = lengths.reduce((sum, item) => sum + item, 0);

  const coords: ReadonlyArray<readonly [number, number]> = (
    [
      [36, 104],
      [106, 34],
      [182, 104],
      [254, 34],
      [318, 100],
    ] as const
  ).slice(0, segmentCount + 1);

  return {
    prompt: `Tính độ dài đường gấp khúc ${labels.join('')} theo kích thước trên hình vẽ.`,
    figure: {
      width: coords[coords.length - 1][0] + 40,
      height: 134,
      alt: `Đường gấp khúc ${labels.join('')} có các đoạn ${lengths.map((l) => `${l} ${unit}`).join(', ')}`,
      lines: coords.slice(0, -1).map(([x1, y1], idx) => ({
        x1,
        y1,
        x2: coords[idx + 1][0],
        y2: coords[idx + 1][1],
      })),
      points: coords.map(([x, y], idx) => ({
        x,
        y,
        label: labels[idx],
        dy: idx % 2 === 0 ? 18 : -10,
      })),
      texts: lengths.map((len, idx) => {
        const [x1, y1] = coords[idx];
        const [x2, y2] = coords[idx + 1];
        return {
          x: (x1 + x2) / 2 + (idx % 2 === 0 ? -12 : 12),
          y: (y1 + y2) / 2 - 4,
          text: `${len} ${unit}`,
        };
      }),
    },
    answer: `${total} ${unit}`,
  };
}

/** Đếm số hình tam giác hoặc số hình tứ giác trong hình ghép (Lớp 2). */
function makeGrade2CountPolygons(rng: Rng): Question {
  const variant = rng.int(0, 3);

  if (variant === 0) {
    // Tam giác chia thành k phần nhỏ từ đỉnh xuống đáy (k = 2 → 3 tam giác; k = 3 → 6 tam giác)
    const parts = rng.int(2, 3);
    const count = (parts * (parts + 1)) / 2;
    const top: [number, number] = [140, 20];
    const leftX = 38;
    const rightX = 242;
    const baseY = 114;
    const step = (rightX - leftX) / parts;
    const innerLines: DiagramLine[] = Array.from({ length: parts - 1 }, (_, i) => ({
      x1: top[0],
      y1: top[1],
      x2: Math.round(leftX + (i + 1) * step),
      y2: baseY,
    }));

    return {
      prompt: 'Hình vẽ dưới đây có tất cả bao nhiêu hình tam giác?',
      figure: {
        width: 280,
        height: 134,
        alt: `Hình tam giác chia thành ${parts} phần từ đỉnh xuống đáy`,
        polygons: [
          {
            points: [
              top,
              [leftX, baseY],
              [rightX, baseY],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines: innerLines,
      },
      answer: `${count} hình tam giác`,
    };
  }

  if (variant === 1) {
    // Hình chữ nhật chia thành k cột (k = 2 → 3 hình tứ giác; k = 3 → 6 hình tứ giác)
    const cols = rng.int(2, 3);
    const count = (cols * (cols + 1)) / 2;
    const leftX = 44;
    const rightX = 242;
    const step = (rightX - leftX) / cols;
    const dividers: DiagramLine[] = Array.from({ length: cols - 1 }, (_, i) => {
      const x = Math.round(leftX + (i + 1) * step);
      return { x1: x, y1: 26, x2: x, y2: 108 };
    });

    return {
      prompt: 'Hình vẽ dưới đây có tất cả bao nhiêu hình tứ giác?',
      figure: {
        width: 286,
        height: 132,
        alt: `Hình tứ giác lớn chia thành ${cols} ô tứ giác ghép liền nhau`,
        polygons: [
          {
            points: [
              [leftX, 26],
              [rightX, 26],
              [rightX, 108],
              [leftX, 108],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines: dividers,
      },
      answer: `${count} hình tứ giác`,
    };
  }

  if (variant === 2) {
    // Hình chữ nhật kẻ 2 đường chéo cắt nhau → 4 tam giác nhỏ + 4 tam giác ghép đôi = 8 hình tam giác
    // Hoặc kẻ 1 đường chéo → 2 hình tam giác (đơn giản, phù hợp Lớp 2)
    const twoDiagonals = rng.bool(0.35);
    const lines: DiagramLine[] = [{ x1: 50, y1: 26, x2: 230, y2: 106 }];
    if (twoDiagonals) lines.push({ x1: 230, y1: 26, x2: 50, y2: 106 });

    return {
      prompt: 'Quan sát hình vẽ dưới đây và cho biết có tất cả bao nhiêu hình tam giác?',
      figure: {
        width: 280,
        height: 132,
        alt: `Hình chữ nhật có ${twoDiagonals ? 'hai đường chéo' : 'một đường chéo'}`,
        polygons: [
          {
            points: [
              [50, 26],
              [230, 26],
              [230, 106],
              [50, 106],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines,
      },
      answer: `${twoDiagonals ? 8 : 2} hình tam giác`,
    };
  }

  // Hình tứ giác kẻ 1 đoạn từ đỉnh trên bên trái xuống điểm giữa cạnh đáy → 1 tam giác + 2 hình tứ giác
  const askTriangle = rng.bool();
  return {
    prompt: `Hình vẽ dưới đây có bao nhiêu ${askTriangle ? 'hình tam giác' : 'hình tứ giác'}?`,
    figure: {
      width: 280,
      height: 132,
      alt: 'Hình chữ nhật có một đoạn nối từ đỉnh trên bên trái xuống điểm giữa cạnh đáy',
      polygons: [
        {
          points: [
            [48, 26],
            [232, 26],
            [232, 106],
            [48, 106],
          ],
          fill: SHAPE_FILL,
        },
      ],
      lines: [{ x1: 48, y1: 26, x2: 126, y2: 106 }],
    },
    answer: askTriangle ? '1 hình tam giác' : '2 hình tứ giác',
  };
}

// ---------------------------------------------------------------------------
// LỚP 3: Trung điểm, Hình tròn (tâm, bán kính, đường kính), Góc vuông, Chu vi & Diện tích
// ---------------------------------------------------------------------------

function makeGrade3Midpoint(rng: Rng): Question {
  const [a, m, b] = rng.pick([
    ['A', 'M', 'B'],
    ['M', 'I', 'N'],
    ['C', 'O', 'D'],
    ['P', 'K', 'Q'],
  ]);
  const half = rng.int(3, 24);
  const unit = rng.pick(['cm', 'dm']);
  const askTotal = rng.bool();

  return {
    prompt: askTotal
      ? `Cho ${m} là trung điểm của đoạn thẳng ${a}${b} như hình vẽ. Biết ${a}${m} = ${half} ${unit}, tính độ dài đoạn thẳng ${a}${b}.`
      : `Cho ${m} là trung điểm của đoạn thẳng ${a}${b} dài ${half * 2} ${unit} như hình vẽ. Tính độ dài đoạn thẳng ${m}${b}.`,
    figure: {
      width: 300,
      height: 82,
      alt: `Đoạn thẳng ${a}${b} có trung điểm ${m}, số đo ${askTotal ? half : half * 2} ${unit}`,
      lines: [
        { x1: 38, y1: 48, x2: 262, y2: 48 },
        // Hai vạch đánh dấu hai đoạn bằng nhau
        { x1: 94, y1: 42, x2: 94, y2: 54 },
        { x1: 206, y1: 42, x2: 206, y2: 54 },
      ],
      points: [
        { x: 38, y: 48, label: a, dy: 20 },
        { x: 150, y: 48, label: m, dy: 20 },
        { x: 262, y: 48, label: b, dy: 20 },
      ],
      texts: [
        askTotal
          ? { x: 94, y: 30, text: `${half} ${unit}` }
          : { x: 150, y: 28, text: `${half * 2} ${unit}` },
      ],
    },
    answer: askTotal ? `${half * 2} ${unit}` : `${half} ${unit}`,
  };
}

function makeGrade3CircleRadiusDiameter(rng: Rng): Question {
  const r = rng.int(3, 25);
  const unit = rng.pick(['cm', 'dm']);
  const mode = rng.int(0, 2);
  const cx = 135;
  const cy = 74;
  const radPx = 50;
  // Điểm M nằm trên đường tròn ở góc ~55°
  const mx = Math.round(cx + radPx * Math.cos(-1.0));
  const my = Math.round(cy + radPx * Math.sin(-1.0));

  const figure: GeometryFigure = {
    width: 270,
    height: 148,
    alt: `Hình tròn tâm O, đường kính AB, bán kính OM (${r} ${unit})`,
    circles: [{ cx, cy, r: radPx, fill: SHAPE_FILL }],
    lines: [
      { x1: cx - radPx, y1: cy, x2: cx + radPx, y2: cy },
      { x1: cx, y1: cy, x2: mx, y2: my },
    ],
    points: [
      { x: cx - radPx, y: cy, label: 'A', dx: -12, dy: 5 },
      { x: cx + radPx, y: cy, label: 'B', dx: 12, dy: 5 },
      { x: cx, y: cy, label: 'O', dy: 18 },
      { x: mx, y: my, label: 'M', dx: 10, dy: -6 },
    ],
    texts:
      mode === 0
        ? [{ x: (cx + mx) / 2 + 16, y: (cy + my) / 2, text: `${r} ${unit}` }]
        : mode === 1
          ? [{ x: cx, y: cy - 8, text: `${r * 2} ${unit}` }]
          : [],
  };

  if (mode === 0) {
    return {
      prompt: `Hình tròn tâm O dưới đây có bán kính OM = ${r} ${unit}. Tính độ dài đường kính AB.`,
      figure,
      answer: `${r * 2} ${unit}`,
    };
  }
  if (mode === 1) {
    return {
      prompt: `Hình tròn tâm O dưới đây có đường kính AB = ${r * 2} ${unit}. Tính độ dài bán kính OM.`,
      figure,
      answer: `${r} ${unit}`,
    };
  }
  return {
    prompt: 'Quan sát hình tròn tâm O dưới đây và cho biết trên hình có bao nhiêu bán kính được vẽ?',
    figure,
    answer: '3 bán kính',
  };
}

function makeGrade3RightAngles(rng: Rng): Question {
  const variant = rng.int(0, 2);

  if (variant === 0) {
    // Hình thang vuông ABCD (vuông tại A và D): 2 góc vuông
    const [a, b, c, d] = pickLabels(rng, 4);
    return {
      prompt: `Hình tứ giác ${a}${b}${c}${d} dưới đây có bao nhiêu góc vuông?`,
      figure: {
        width: 260,
        height: 132,
        alt: `Hình thang vuông ${a}${b}${c}${d} vuông tại ${a} và ${d}`,
        polygons: [
          {
            points: [
              [56, 28],
              [172, 28],
              [222, 106],
              [56, 106],
            ],
            fill: SHAPE_FILL,
          },
        ],
        points: [
          { x: 56, y: 28, label: a, dx: -10, dy: -6 },
          { x: 172, y: 28, label: b, dx: 10, dy: -6 },
          { x: 222, y: 106, label: c, dx: 10, dy: 14 },
          { x: 56, y: 106, label: d, dx: -10, dy: 14 },
        ],
      },
      answer: '2 góc vuông',
    };
  }

  if (variant === 1) {
    // Hình tam giác vuông tại A: 1 góc vuông
    const [a, b, c] = pickLabels(rng, 3);
    return {
      prompt: `Hình tam giác ${a}${b}${c} dưới đây có bao nhiêu góc vuông?`,
      figure: {
        width: 250,
        height: 132,
        alt: `Tam giác vuông ${a}${b}${c} vuông tại ${a}`,
        polygons: [
          {
            points: [
              [60, 26],
              [60, 106],
              [206, 106],
            ],
            fill: SHAPE_FILL,
          },
        ],
        points: [
          { x: 60, y: 26, label: b, dx: -10, dy: -4 },
          { x: 60, y: 106, label: a, dx: -10, dy: 14 },
          { x: 206, y: 106, label: c, dx: 10, dy: 14 },
        ],
      },
      answer: '1 góc vuông',
    };
  }

  // Hình chữ nhật có kẻ vạch đứng ở giữa: 8 góc vuông
  const [a, b, c, d] = pickLabels(rng, 4);
  return {
    prompt: `Hình chữ nhật ${a}${b}${c}${d} được kẻ thêm đoạn thẳng đứng MN như hình vẽ. Hỏi trong hình có tất cả bao nhiêu góc vuông?`,
    figure: {
      width: 270,
      height: 136,
      alt: `Hình chữ nhật ${a}${b}${c}${d} có đoạn thẳng đứng MN vuông góc hai đáy`,
      polygons: [
        {
          points: [
            [48, 28],
            [222, 28],
            [222, 106],
            [48, 106],
          ],
          fill: SHAPE_FILL,
        },
      ],
      lines: [{ x1: 135, y1: 28, x2: 135, y2: 106 }],
      points: [
        { x: 48, y: 28, label: a, dx: -10, dy: -6 },
        { x: 135, y: 28, label: 'M', dy: -8 },
        { x: 222, y: 28, label: b, dx: 10, dy: -6 },
        { x: 222, y: 106, label: c, dx: 10, dy: 16 },
        { x: 135, y: 106, label: 'N', dy: 18 },
        { x: 48, y: 106, label: d, dx: -10, dy: 16 },
      ],
    },
    answer: '8 góc vuông',
  };
}

/** Chu vi và diện tích hình chữ nhật, hình vuông, tam giác (có hình vẽ ghi số đo cạnh). */
function makeGrade3RectSquareTriangle(level: Level, rng: Rng): Question {
  const u = rng.pick(['cm', 'dm', 'm']);
  const allowArea = levelKey(level) >= 32;
  const kind = rng.pick(allowArea ? ['rectArea', 'sqArea', 'rectPerim', 'sqPerim', 'LShapeArea'] : ['triPerim', 'rectPerim', 'sqPerim']);

  if (kind === 'triPerim') {
    const [a, b, c] = [rng.int(4, 20), rng.int(5, 20), rng.int(6, 20)];
    const [pA, pB, pC] = pickLabels(rng, 3);
    return {
      prompt: `Tính chu vi hình tam giác ${pA}${pB}${pC} có kích thước như hình vẽ.`,
      figure: {
        width: 260,
        height: 136,
        alt: `Tam giác ${pA}${pB}${pC} cạnh ${a} ${u}, ${b} ${u}, ${c} ${u}`,
        polygons: [
          {
            points: [
              [126, 24],
              [44, 108],
              [218, 108],
            ],
            fill: SHAPE_FILL,
          },
        ],
        points: [
          { x: 126, y: 24, label: pA, dy: -8 },
          { x: 44, y: 108, label: pB, dx: -10, dy: 14 },
          { x: 218, y: 108, label: pC, dx: 10, dy: 14 },
        ],
        texts: [
          { x: 70, y: 64, text: `${a} ${u}` },
          { x: 188, y: 64, text: `${b} ${u}` },
          { x: 131, y: 126, text: `${c} ${u}` },
        ],
      },
      answer: `${a + b + c} ${u}`,
    };
  }

  if (kind === 'sqPerim' || kind === 'sqArea') {
    const side = rng.int(3, 25);
    const isArea = kind === 'sqArea';
    return {
      prompt: `Tính ${isArea ? 'diện tích' : 'chu vi'} hình vuông ABCD có cạnh ${side} ${u} như hình vẽ.`,
      figure: {
        width: 220,
        height: 136,
        alt: `Hình vuông ABCD cạnh ${side} ${u}`,
        polygons: [
          {
            points: [
              [68, 24],
              [152, 24],
              [152, 108],
              [68, 108],
            ],
            fill: SHAPE_FILL,
          },
        ],
        rightAngles: [{ vx: 68, vy: 108, p1x: 68, p1y: 24, p2x: 152, p2y: 108, size: 8 }],
        points: [
          { x: 68, y: 24, label: 'A', dx: -10, dy: -4 },
          { x: 152, y: 24, label: 'B', dx: 10, dy: -4 },
          { x: 152, y: 108, label: 'C', dx: 10, dy: 14 },
          { x: 68, y: 108, label: 'D', dx: -10, dy: 14 },
        ],
        texts: [{ x: 110, y: 18, text: `${side} ${u}` }],
      },
      answer: isArea ? `${side * side} ${u}²` : `${side * 4} ${u}`,
    };
  }

  if (kind === 'LShapeArea') {
    // Hai hình chữ nhật ghép liền nhau thành một hình chữ nhật lớn hoặc chữ L
    const w1 = rng.int(4, 12);
    const w2 = rng.int(3, 10);
    const h1 = rng.int(6, 14);
    const h2 = rng.int(3, h1 - 2);
    const area = w1 * h1 + w2 * h2;
    return {
      prompt: 'Tính diện tích hình ghép dưới đây (các góc đều là góc vuông).',
      figure: {
        width: 280,
        height: 146,
        alt: `Hình chữ L ghép bởi khối trái ${w1}×${h1} ${u} và khối phải ${w2}×${h2} ${u}`,
        polygons: [
          {
            points: [
              [52, 24],
              [136, 24],
              [136, 68],
              [216, 68],
              [216, 116],
              [52, 116],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines: [{ x1: 136, y1: 68, x2: 136, y2: 116, dashed: true }],
        texts: [
          { x: 94, y: 18, text: `${w1} ${u}` },
          { x: 30, y: 74, text: `${h1} ${u}` },
          { x: 176, y: 62, text: `${w2} ${u}` },
          { x: 240, y: 96, text: `${h2} ${u}` },
        ],
      },
      answer: `${area} ${u}²`,
    };
  }

  const length = rng.int(6, 28);
  const width = rng.int(3, length - 2);
  const isArea = kind === 'rectArea';
  return {
    prompt: `Tính ${isArea ? 'diện tích' : 'chu vi'} hình chữ nhật ABCD có kích thước như hình vẽ.`,
    figure: {
      width: 270,
      height: 134,
      alt: `Hình chữ nhật ABCD dài ${length} ${u}, rộng ${width} ${u}`,
      polygons: [
        {
          points: [
            [52, 26],
            [212, 26],
            [212, 104],
            [52, 104],
          ],
          fill: SHAPE_FILL,
        },
      ],
      rightAngles: [{ vx: 52, vy: 104, p1x: 52, p1y: 26, p2x: 212, p2y: 104, size: 8 }],
      points: [
        { x: 52, y: 26, label: 'A', dx: -10, dy: -4 },
        { x: 212, y: 26, label: 'B', dx: 10, dy: -4 },
        { x: 212, y: 104, label: 'C', dx: 10, dy: 14 },
        { x: 52, y: 104, label: 'D', dx: -10, dy: 14 },
      ],
      texts: [
        { x: 132, y: 19, text: `${length} ${u}` },
        { x: 238, y: 70, text: `${width} ${u}` },
      ],
    },
    answer: isArea ? `${length * width} ${u}²` : `${(length + width) * 2} ${u}`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 4: Góc nhọn/tù/bẹt, Cạnh song song & vuông góc, Hình bình hành, Hình thoi
// ---------------------------------------------------------------------------

function makeGrade4AnglesAndLines(rng: Rng): Question {
  const variant = rng.int(0, 2);

  if (variant === 0) {
    // Nhận biết góc nhọn, góc vuông, góc tù, góc bẹt đỉnh O
    const kinds = [
      { label: 'Góc nhọn', angleDeg: rng.int(35, 65) },
      { label: 'Góc vuông', angleDeg: 90 },
      { label: 'Góc tù', angleDeg: rng.int(115, 145) },
      { label: 'Góc bẹt', angleDeg: 180 },
    ] as const;
    const chosen = rng.pick(kinds);
    const ox = 130;
    const oy = 96;
    const rayLen = 78;
    const rad = (-chosen.angleDeg * Math.PI) / 180;
    const x1 = ox + rayLen;
    const y1 = oy;
    const x2 = Math.round(ox + rayLen * Math.cos(rad));
    const y2 = Math.round(oy + rayLen * Math.sin(rad));

    const choice = choiceQuestion(
      rng,
      'Góc đỉnh O, cạnh OA, OB trong hình vẽ dưới đây là góc gì?',
      chosen.label,
      kinds.map((k) => k.label),
    );
    return {
      ...choice,
      figure: {
        width: 260,
        height: 126,
        alt: `Góc AOB có độ mở ${chosen.angleDeg} độ`,
        lines: [
          { x1: ox, y1: oy, x2: x1, y2: y1 },
          { x1: ox, y1: oy, x2: x2, y2: y2 },
        ],
        ...(chosen.angleDeg === 90
          ? { rightAngles: [{ vx: ox, vy: oy, p1x: x1, p1y: y1, p2x: x2, p2y: y2, size: 11 }] }
          : { arcs: [{ vx: ox, vy: oy, p1x: x2, p1y: y2, p2x: x1, p2y: y1, radius: 18 }] }),
        points: [
          { x: ox, y: oy, label: 'O', dy: 18 },
          { x: x1, y: y1, label: 'A', dx: 10, dy: 5 },
          { x: x2, y: y2, label: 'B', dx: chosen.angleDeg >= 120 ? -10 : 8, dy: -6 },
        ],
      },
    };
  }

  if (variant === 1) {
    // Đếm góc nhọn / góc tù / góc vuông trong hình thang vuông hoặc hình thoi
    const isRhombus = rng.bool();
    const [a, b, c, d] = pickLabels(rng, 4);
    if (isRhombus) {
      const askAcute = rng.bool();
      return {
        prompt: `Hình thoi ${a}${b}${c}${d} dưới đây có bao nhiêu ${askAcute ? 'góc nhọn' : 'góc tù'}?`,
        figure: {
          width: 260,
          height: 132,
          alt: `Hình thoi ${a}${b}${c}${d}`,
          polygons: [
            {
              points: [
                [130, 20],
                [222, 66],
                [130, 112],
                [38, 66],
              ],
              fill: SHAPE_FILL,
            },
          ],
          points: [
            { x: 130, y: 20, label: a, dy: -7 },
            { x: 222, y: 66, label: b, dx: 12, dy: 5 },
            { x: 130, y: 112, label: c, dy: 16 },
            { x: 38, y: 66, label: d, dx: -12, dy: 5 },
          ],
        },
        answer: askAcute ? '2 góc nhọn' : '2 góc tù',
      };
    }

    const target = rng.pick([
      { name: 'góc vuông', count: 2 },
      { name: 'góc nhọn', count: 1 },
      { name: 'góc tù', count: 1 },
    ]);
    return {
      prompt: `Hình thang vuông ${a}${b}${c}${d} dưới đây có bao nhiêu ${target.name}?`,
      figure: {
        width: 260,
        height: 132,
        alt: `Hình thang vuông ${a}${b}${c}${d} vuông tại ${a} và ${d}`,
        polygons: [
          {
            points: [
              [54, 26],
              [162, 26],
              [220, 106],
              [54, 106],
            ],
            fill: SHAPE_FILL,
          },
        ],
        rightAngles: [
          { vx: 54, vy: 26, p1x: 162, p1y: 26, p2x: 54, p2y: 106, size: 9 },
          { vx: 54, vy: 106, p1x: 54, p1y: 26, p2x: 220, p2y: 106, size: 9 },
        ],
        points: [
          { x: 54, y: 26, label: a, dx: -10, dy: -5 },
          { x: 162, y: 26, label: b, dx: 10, dy: -5 },
          { x: 220, y: 106, label: c, dx: 10, dy: 14 },
          { x: 54, y: 106, label: d, dx: -10, dy: 14 },
        ],
      },
      answer: `${target.count} ${target.name}`,
    };
  }

  // Đếm cặp cạnh song song / cặp cạnh vuông góc
  const shape = rng.pick(['rectangle', 'rightTrapezoid', 'parallelogram'] as const);
  const askParallel = shape === 'parallelogram' || rng.bool();
  const [a, b, c, d] = pickLabels(rng, 4);

  if (shape === 'rectangle') {
    return {
      prompt: `Hình chữ nhật ${a}${b}${c}${d} dưới đây có bao nhiêu cặp cạnh ${askParallel ? 'song song' : 'vuông góc'} với nhau?`,
      figure: {
        width: 260,
        height: 130,
        alt: `Hình chữ nhật ${a}${b}${c}${d}`,
        polygons: [
          {
            points: [
              [52, 26],
              [208, 26],
              [208, 102],
              [52, 102],
            ],
            fill: SHAPE_FILL,
          },
        ],
        points: [
          { x: 52, y: 26, label: a, dx: -10, dy: -5 },
          { x: 208, y: 26, label: b, dx: 10, dy: -5 },
          { x: 208, y: 102, label: c, dx: 10, dy: 15 },
          { x: 52, y: 102, label: d, dx: -10, dy: 15 },
        ],
      },
      answer: askParallel ? '2 cặp cạnh' : '4 cặp cạnh',
    };
  }

  if (shape === 'rightTrapezoid') {
    return {
      prompt: `Hình thang vuông ${a}${b}${c}${d} dưới đây có bao nhiêu cặp cạnh ${askParallel ? 'song song' : 'vuông góc'} với nhau?`,
      figure: {
        width: 260,
        height: 130,
        alt: `Hình thang vuông ${a}${b}${c}${d} có ${a}${b} song song ${d}${c}`,
        polygons: [
          {
            points: [
              [56, 26],
              [162, 26],
              [216, 104],
              [56, 104],
            ],
            fill: SHAPE_FILL,
          },
        ],
        rightAngles: [
          { vx: 56, vy: 26, p1x: 162, p1y: 26, p2x: 56, p2y: 104, size: 9 },
          { vx: 56, vy: 104, p1x: 56, p1y: 26, p2x: 216, p2y: 104, size: 9 },
        ],
        points: [
          { x: 56, y: 26, label: a, dx: -10, dy: -5 },
          { x: 162, y: 26, label: b, dx: 10, dy: -5 },
          { x: 216, y: 104, label: c, dx: 10, dy: 15 },
          { x: 56, y: 104, label: d, dx: -10, dy: 15 },
        ],
      },
      answer: askParallel ? '1 cặp cạnh' : '2 cặp cạnh',
    };
  }

  return {
    prompt: `Hình bình hành ${a}${b}${c}${d} dưới đây có bao nhiêu cặp cạnh đối diện song song với nhau?`,
    figure: {
      width: 270,
      height: 130,
      alt: `Hình bình hành ${a}${b}${c}${d}`,
      polygons: [
        {
          points: [
            [78, 26],
            [224, 26],
            [192, 104],
            [46, 104],
          ],
          fill: SHAPE_FILL,
        },
      ],
      points: [
        { x: 78, y: 26, label: a, dx: -10, dy: -5 },
        { x: 224, y: 26, label: b, dx: 10, dy: -5 },
        { x: 192, y: 104, label: c, dx: 10, dy: 15 },
        { x: 46, y: 104, label: d, dx: -10, dy: 15 },
      ],
    },
    answer: '2 cặp cạnh',
  };
}

function makeGrade4ParallelogramRhombus(rng: Rng): Question {
  const u = rng.pick(['cm', 'dm', 'm']);
  if (rng.bool()) {
    // Hình bình hành ABCD có đáy a, chiều cao h
    const base = rng.int(6, 28);
    const height = rng.int(4, 18);
    return {
      prompt: 'Tính diện tích hình bình hành ABCD có kích thước như hình vẽ.',
      figure: {
        width: 280,
        height: 140,
        alt: `Hình bình hành ABCD đáy ${base} ${u}, chiều cao ${height} ${u}`,
        polygons: [
          {
            points: [
              [82, 26],
              [232, 26],
              [198, 106],
              [48, 106],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines: [{ x1: 82, y1: 26, x2: 82, y2: 106, dashed: true }],
        rightAngles: [{ vx: 82, vy: 106, p1x: 82, p1y: 26, p2x: 198, p2y: 106, size: 9 }],
        points: [
          { x: 82, y: 26, label: 'A', dx: -8, dy: -6 },
          { x: 232, y: 26, label: 'B', dx: 10, dy: -6 },
          { x: 198, y: 106, label: 'C', dx: 10, dy: 15 },
          { x: 48, y: 106, label: 'D', dx: -10, dy: 15 },
          { x: 82, y: 106, label: 'H', dy: 18 },
        ],
        texts: [
          { x: 104, y: 70, text: `${height} ${u}`, anchor: 'start' },
          { x: 138, y: 126, text: `${base} ${u}` },
        ],
      },
      answer: `${base * height} ${u}²`,
    };
  }

  // Hình thoi ABCD có hai đường chéo d1, d2
  const d1 = rng.int(4, 15) * 2;
  const d2 = rng.int(3, 12) * 2;
  return {
    prompt: `Tính diện tích hình thoi ABCD có độ dài hai đường chéo AC = ${d1} ${u} và BD = ${d2} ${u} như hình vẽ.`,
    figure: {
      width: 280,
      height: 144,
      alt: `Hình thoi ABCD đường chéo ${d1} ${u} và ${d2} ${u}`,
      polygons: [
        {
          points: [
            [140, 20],
            [232, 72],
            [140, 124],
            [48, 72],
          ],
          fill: SHAPE_FILL,
        },
      ],
      lines: [
        { x1: 140, y1: 20, x2: 140, y2: 124, dashed: true },
        { x1: 48, y1: 72, x2: 232, y2: 72, dashed: true },
      ],
      rightAngles: [{ vx: 140, vy: 72, p1x: 140, p1y: 20, p2x: 232, p2y: 72, size: 8 }],
      points: [
        { x: 140, y: 20, label: 'B', dy: -6 },
        { x: 232, y: 72, label: 'C', dx: 12, dy: 5 },
        { x: 140, y: 124, label: 'D', dy: 16 },
        { x: 48, y: 72, label: 'A', dx: -12, dy: 5 },
      ],
      texts: [
        { x: 184, y: 65, text: `AC = ${d1} ${u}` },
        { x: 146, y: 102, text: `BD = ${d2} ${u}`, anchor: 'start' },
      ],
    },
    answer: `${(d1 * d2) / 2} ${u}²`,
  };
}

// ---------------------------------------------------------------------------
// LỚP 5: Tam giác, Hình thang, Hình tròn (HK1) & Hình hộp chữ nhật, Hình lập phương 3D (HK2)
// ---------------------------------------------------------------------------

function makeGrade5PlaneShapes(rng: Rng): Question {
  const u = rng.pick(['cm', 'dm', 'm']);
  const kind = rng.int(0, 2);

  if (kind === 0) {
    // Diện tích hình tam giác ABC có đáy BC, đường cao AH
    const base = rng.int(3, 16) * 2;
    const height = rng.int(4, 20);
    return {
      prompt: 'Tính diện tích hình tam giác ABC có kích thước như hình vẽ.',
      figure: {
        width: 270,
        height: 142,
        alt: `Tam giác ABC đáy ${base} ${u}, chiều cao ${height} ${u}`,
        polygons: [
          {
            points: [
              [116, 22],
              [44, 108],
              [226, 108],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines: [{ x1: 116, y1: 22, x2: 116, y2: 108, dashed: true }],
        rightAngles: [{ vx: 116, vy: 108, p1x: 116, p1y: 22, p2x: 226, p2y: 108, size: 9 }],
        points: [
          { x: 116, y: 22, label: 'A', dy: -7 },
          { x: 44, y: 108, label: 'B', dx: -10, dy: 14 },
          { x: 226, y: 108, label: 'C', dx: 10, dy: 14 },
          { x: 116, y: 108, label: 'H', dy: 18 },
        ],
        texts: [
          { x: 122, y: 70, text: `${height} ${u}`, anchor: 'start' },
          { x: 152, y: 126, text: `${base} ${u}` },
        ],
      },
      answer: `${(base * height) / 2} ${u}²`,
    };
  }

  if (kind === 1) {
    // Diện tích hình thang ABCD có đáy bé b, đáy lớn a, chiều cao h
    const a = rng.int(12, 28);
    const b = rng.int(4, a - 4);
    const h = rng.int(2, 10) * 2;
    return {
      prompt: 'Tính diện tích hình thang ABCD có kích thước như hình vẽ.',
      figure: {
        width: 280,
        height: 144,
        alt: `Hình thang ABCD đáy bé ${b} ${u}, đáy lớn ${a} ${u}, cao ${h} ${u}`,
        polygons: [
          {
            points: [
              [88, 28],
              [192, 28],
              [234, 108],
              [46, 108],
            ],
            fill: SHAPE_FILL,
          },
        ],
        lines: [{ x1: 88, y1: 28, x2: 88, y2: 108, dashed: true }],
        rightAngles: [{ vx: 88, vy: 108, p1x: 88, p1y: 28, p2x: 234, p2y: 108, size: 9 }],
        points: [
          { x: 88, y: 28, label: 'A', dx: -10, dy: -5 },
          { x: 192, y: 28, label: 'B', dx: 10, dy: -5 },
          { x: 234, y: 108, label: 'C', dx: 10, dy: 14 },
          { x: 46, y: 108, label: 'D', dx: -10, dy: 14 },
          { x: 88, y: 108, label: 'H', dy: 18 },
        ],
        texts: [
          { x: 140, y: 20, text: `${b} ${u}` },
          { x: 94, y: 72, text: `${h} ${u}`, anchor: 'start' },
          { x: 152, y: 126, text: `${a} ${u}` },
        ],
      },
      answer: `${((a + b) * h) / 2} ${u}²`,
    };
  }

  // Chu vi hoặc diện tích hình tròn bán kính r (π = 3,14)
  const r = rng.int(2, 18);
  const askArea = rng.bool();
  return {
    prompt: `Tính ${askArea ? 'diện tích' : 'chu vi'} hình tròn tâm O có bán kính r = ${r} ${u} như hình vẽ.`,
    figure: {
      width: 240,
      height: 140,
      alt: `Hình tròn tâm O bán kính ${r} ${u}`,
      circles: [{ cx: 120, cy: 70, r: 48, fill: SHAPE_FILL }],
      lines: [{ x1: 120, y1: 70, x2: 168, y2: 70 }],
      points: [{ x: 120, y: 70, label: 'O', dx: -10, dy: 5 }],
      texts: [{ x: 144, y: 62, text: `${r} ${u}` }],
    },
    answer: askArea ? `${fmt((r * r * 314) / 100, 2)} ${u}²` : `${fmt((r * 628) / 100, 2)} ${u}`,
  };
}

function makeGrade5SolidShapes(rng: Rng): Question {
  const u = rng.pick(['cm', 'dm', 'm']);

  if (rng.bool()) {
    // Hình hộp chữ nhật 3D (chiều dài a, chiều rộng b, chiều cao c)
    const a = rng.int(6, 18);
    const b = rng.int(3, a - 1);
    const c = rng.int(3, 12);
    const askVolume = rng.bool();

    // Tọa độ chiếu xiên khối hộp chữ nhật
    const fx = 48;
    const fy = 48;
    const fw = 128;
    const fh = 66;
    const dx = 38;
    const dy = -24;

    return {
      prompt: askVolume
        ? 'Tính thể tích hình hộp chữ nhật có kích thước như hình vẽ.'
        : 'Tính diện tích xung quanh của hình hộp chữ nhật có kích thước như hình vẽ.',
      figure: {
        width: 276,
        height: 142,
        alt: `Hình hộp chữ nhật dài ${a} ${u}, rộng ${b} ${u}, cao ${c} ${u}`,
        polygons: [
          // Mặt trên
          {
            points: [
              [fx, fy],
              [fx + dx, fy + dy],
              [fx + fw + dx, fy + dy],
              [fx + fw, fy],
            ],
            fill: ACCENT_FILL,
          },
          // Mặt bên phải
          {
            points: [
              [fx + fw, fy],
              [fx + fw + dx, fy + dy],
              [fx + fw + dx, fy + fh + dy],
              [fx + fw, fy + fh],
            ],
            fill: SHAPE_FILL,
          },
          // Mặt trước
          {
            points: [
              [fx, fy],
              [fx + fw, fy],
              [fx + fw, fy + fh],
              [fx, fy + fh],
            ],
            fill: SHAPE_FILL,
          },
        ],
        // 3 cạnh khuất bên trong vẽ nét đứt
        lines: [
          { x1: fx + dx, y1: fy + dy, x2: fx + dx, y2: fy + fh + dy, dashed: true },
          { x1: fx, y1: fy + fh, x2: fx + dx, y2: fy + fh + dy, dashed: true },
          { x1: fx + dx, y1: fy + fh + dy, x2: fx + fw + dx, y2: fy + fh + dy, dashed: true },
        ],
        texts: [
          { x: fx + fw / 2, y: fy + fh + 18, text: `${a} ${u}` },
          { x: fx + fw + dx / 2 + 16, y: fy + fh + dy / 2 + 10, text: `${b} ${u}`, anchor: 'start' },
          { x: fx - 8, y: fy + fh / 2 + 4, text: `${c} ${u}`, anchor: 'end' },
        ],
      },
      answer: askVolume ? `${a * b * c} ${u}³` : `${(a + b) * 2 * c} ${u}²`,
    };
  }

  // Hình lập phương 3D cạnh a
  const a = rng.int(2, 12);
  const askVolume = rng.bool();
  const fx = 66;
  const fy = 48;
  const side = 70;
  const dx = 28;
  const dy = -20;

  return {
    prompt: askVolume
      ? `Tính thể tích hình lập phương có cạnh ${a} ${u} như hình vẽ.`
      : `Tính diện tích toàn phần của hình lập phương có cạnh ${a} ${u} như hình vẽ.`,
    figure: {
      width: 240,
      height: 142,
      alt: `Hình lập phương cạnh ${a} ${u}`,
      polygons: [
        {
          points: [
            [fx, fy],
            [fx + dx, fy + dy],
            [fx + side + dx, fy + dy],
            [fx + side, fy],
          ],
          fill: ACCENT_FILL,
        },
        {
          points: [
            [fx + side, fy],
            [fx + side + dx, fy + dy],
            [fx + side + dx, fy + side + dy],
            [fx + side, fy + side],
          ],
          fill: SHAPE_FILL,
        },
        {
          points: [
            [fx, fy],
            [fx + side, fy],
            [fx + side, fy + side],
            [fx, fy + side],
          ],
          fill: SHAPE_FILL,
        },
      ],
      lines: [
        { x1: fx + dx, y1: fy + dy, x2: fx + dx, y2: fy + side + dy, dashed: true },
        { x1: fx, y1: fy + side, x2: fx + dx, y2: fy + side + dy, dashed: true },
        { x1: fx + dx, y1: fy + side + dy, x2: fx + side + dx, y2: fy + side + dy, dashed: true },
      ],
      texts: [{ x: fx + side / 2, y: fy + side + 18, text: `${a} ${u}` }],
    },
    answer: askVolume ? `${a * a * a} ${u}³` : `${a * a * 6} ${u}²`,
  };
}

// ---------------------------------------------------------------------------
// Hàm điều phối chung theo Lớp & Học kì
// ---------------------------------------------------------------------------

/** Sinh câu hỏi Hình học kèm hình vẽ SVG bám sát khối lớp và học kì. */
export function makeGeometry(level: Level, rng: Rng): Question {
  const key = levelKey(level);

  if (key === 11) {
    return rng.bool(0.65) ? makeGrade1ShapeRow(rng) : makeGrade1SceneCount(rng);
  }
  if (key === 12) {
    const roll = rng.next();
    if (roll < 0.4) return makeGrade1SegmentAdd(rng);
    return roll < 0.75 ? makeGrade1ShapeRow(rng) : makeGrade1SceneCount(rng);
  }
  if (level.grade === 2) {
    const generators: Array<() => Question> = [
      () => makeGrade2CountPoints(rng),
      () => makeGrade2CountSegments(rng),
      () => makeGrade2CollinearPoints(rng),
      () => makeGrade2PolylineLength(level, rng),
      () => makeGrade2CountPolygons(rng),
    ];
    return rng.pick(generators)();
  }
  if (key === 31) {
    const generators: Array<() => Question> = [
      () => makeGrade3Midpoint(rng),
      () => makeGrade3CircleRadiusDiameter(rng),
      () => makeGrade3RightAngles(rng),
      () => makeGrade3RectSquareTriangle(level, rng),
    ];
    return rng.pick(generators)();
  }
  if (key === 32) {
    return rng.bool(0.65)
      ? makeGrade3RectSquareTriangle(level, rng)
      : rng.pick([() => makeGrade3Midpoint(rng), () => makeGrade3CircleRadiusDiameter(rng), () => makeGrade3RightAngles(rng)])();
  }
  if (key === 41) {
    return rng.bool(0.75) ? makeGrade4AnglesAndLines(rng) : makeGrade3RectSquareTriangle(level, rng);
  }
  if (key === 42) {
    return rng.bool(0.7) ? makeGrade4ParallelogramRhombus(rng) : makeGrade4AnglesAndLines(rng);
  }
  if (key === 51) {
    return makeGrade5PlaneShapes(rng);
  }
  return rng.bool(0.7) ? makeGrade5SolidShapes(rng) : makeGrade5PlaneShapes(rng);
}
