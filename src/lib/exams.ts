/**
 * Bộ tạo đề kiểm tra định kì (Giữa HK1, Cuối HK1, Giữa HK2, Cuối HK2)
 * cho 3 môn Toán, Tiếng Việt, Tiếng Anh từ lớp 1 đến lớp 5.
 *
 * Cấu trúc đề bám theo Thông tư 27/2020/TT-BGDĐT (thang điểm 10) và
 * phân phối chương trình GDPT 2018 theo từng học kì.
 */
import { EXAM_PERIODS } from './constants';
import { vocabularyUpTo, type VocabularyWord } from './data/english';
import {
  ENGLISH_GRAMMAR_BANK,
  ENGLISH_PASSAGES,
  ENGLISH_SEMESTER_CATEGORIES,
  type EnglishChoiceItem,
} from './data/english-exam';
import {
  WRITING_PROMPTS,
  WRITING_RUBRICS,
  pickReadingPassage,
  type ReadingChoice,
} from './data/vietnamese-exam';
import { formatNumber as fmt } from './format';
import { choiceQuestion, uniqueQuestions } from './question-utils';
import { createRng, type Rng } from './random';
import {
  clueQuestion,
  isDefinableWord,
  missingLettersQuestion,
  oddOneOutQuestion,
  reorderSentenceQuestion,
  scrambleQuestion,
  sentenceQuestion,
  spellableWords,
} from './topics/english';
import { MATH_SKILLS, type MathSkill } from './topics/math';
import { VIETNAMESE_SKILLS, type VietnameseSkill } from './topics/vietnamese';
import type {
  Exam,
  ExamPeriod,
  ExamPeriodId,
  ExamQuestion,
  ExamSection,
  Grade,
  Level,
  Question,
  Subject,
  SubjectId,
} from './types';

export { EXAM_PERIODS };

export function getExamPeriod(id: string): ExamPeriod | undefined {
  return EXAM_PERIODS.find((period) => period.id === id);
}

function withPoints(question: Question, points: number, writingLines?: number): ExamQuestion {
  return { ...question, points, ...(writingLines ? { writingLines } : {}) };
}

function tupleToChoice(rng: Rng, item: ReadingChoice | EnglishChoiceItem, points: number): ExamQuestion {
  const [prompt, correct, ...wrong] = item;
  return withPoints(choiceQuestion(rng, prompt, correct, wrong), points);
}

// ---------------------------------------------------------------------------
// 1. ĐỀ KIỂM TRA MÔN TOÁN (10 điểm = 4đ Trắc nghiệm + 6đ Tự luận)
// ---------------------------------------------------------------------------

interface MathExamBlueprint {
  /** 4 kĩ năng cho 4 câu trắc nghiệm Phần I (mỗi câu 1,0 điểm). */
  mcqSkills: readonly [MathSkill, MathSkill, MathSkill, MathSkill];
  /** 4 kĩ năng cho Câu 5 – Tính (4 ý a, b, c, d × 0,5 = 2,0 điểm). */
  calcSkills: readonly [MathSkill, MathSkill, MathSkill, MathSkill];
  /** 2 kĩ năng cho Câu 6 (2 ý a, b × 0,5 = 1,0 điểm). */
  pairSkills: readonly [MathSkill, MathSkill];
  /** Tiêu đề Câu 6. */
  pairTitle: string;
  /** Kĩ năng cho Câu 7 (1,0 điểm: 2 ý × 0,5 hoặc 1 bài hình học 1,0 điểm). */
  practiceSkill: MathSkill;
  practiceCount: 1 | 2;
  practiceTitle: string;
}

const MATH_BLUEPRINTS: Record<Grade, Record<ExamPeriodId, MathExamBlueprint>> = {
  1: {
    'giua-ki-1': {
      mcqSkills: ['readNumber', 'addSub', 'sequence', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'addSub', 'addSub'],
      pairSkills: ['compare', 'compare'],
      pairTitle: 'Điền dấu >, <, = thích hợp vào chỗ chấm:',
      practiceSkill: 'sequence',
      practiceCount: 2,
      practiceTitle: 'Viết số thích hợp vào chỗ chấm:',
    },
    'cuoi-ki-1': {
      mcqSkills: ['readNumber', 'addSub', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'addSub', 'addSub'],
      pairSkills: ['compare', 'findX'],
      pairTitle: 'Điền dấu >, <, = hoặc tìm số thích hợp thay cho dấu ?:',
      practiceSkill: 'sequence',
      practiceCount: 2,
      practiceTitle: 'Viết số thích hợp vào dãy số:',
    },
    'giua-ki-2': {
      mcqSkills: ['readNumber', 'addSub', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'addSub', 'addSub'],
      pairSkills: ['compare', 'compare'],
      pairTitle: 'Điền dấu >, <, = thích hợp vào chỗ chấm:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Quan sát hình vẽ và viết câu trả lời:',
    },
    'cuoi-ki-2': {
      mcqSkills: ['readNumber', 'addSub', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'addSub', 'addSub'],
      pairSkills: ['compare', 'findX'],
      pairTitle: 'Điền dấu >, <, = hoặc tìm số thích hợp thay cho dấu ?:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Quan sát hình vẽ và thực hiện yêu cầu:',
    },
  },
  2: {
    'giua-ki-1': {
      mcqSkills: ['readNumber', 'addSub', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'addSub', 'addSub'],
      pairSkills: ['findX', 'compare'],
      pairTitle: 'Tìm số thích hợp hoặc điền dấu >, <, =:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Quan sát hình vẽ và thực hiện yêu cầu:',
    },
    'cuoi-ki-1': {
      mcqSkills: ['readNumber', 'addSub', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'addSub', 'addSub'],
      pairSkills: ['findX', 'compare'],
      pairTitle: 'Tìm số thích hợp hoặc điền dấu >, <, =:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Quan sát hình vẽ và thực hiện yêu cầu:',
    },
    'giua-ki-2': {
      mcqSkills: ['readNumber', 'mulDiv', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'units'],
      pairTitle: 'Tìm số thích hợp và đổi đơn vị đo:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Quan sát hình vẽ và thực hiện yêu cầu:',
    },
    'cuoi-ki-2': {
      mcqSkills: ['readNumber', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'units'],
      pairTitle: 'Tìm số thích hợp và đổi đơn vị đo:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Quan sát hình vẽ và thực hiện yêu cầu:',
    },
  },
  3: {
    'giua-ki-1': {
      mcqSkills: ['readNumber', 'mulDiv', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'findX'],
      pairTitle: 'Tìm x:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'cuoi-ki-1': {
      mcqSkills: ['readNumber', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['addSub', 'mulDiv', 'mulDiv', 'expression'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'giua-ki-2': {
      mcqSkills: ['readNumber', 'mulDiv', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'units',
      practiceCount: 2,
      practiceTitle: 'Viết số thích hợp vào chỗ chấm:',
    },
    'cuoi-ki-2': {
      mcqSkills: ['readNumber', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
  },
  4: {
    'giua-ki-1': {
      mcqSkills: ['readNumber', 'addSub', 'time', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'units',
      practiceCount: 2,
      practiceTitle: 'Viết số thích hợp vào chỗ chấm:',
    },
    'cuoi-ki-1': {
      mcqSkills: ['readNumber', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'giua-ki-2': {
      mcqSkills: ['readNumber', 'fraction', 'units', 'geometry'],
      calcSkills: ['mulDiv', 'mulDiv', 'fraction', 'fraction'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'cuoi-ki-2': {
      mcqSkills: ['fraction', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['fraction', 'fraction', 'fraction', 'fraction'],
      pairSkills: ['findX', 'expression'],
      pairTitle: 'Tìm x và tính giá trị của biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
  },
  5: {
    'giua-ki-1': {
      mcqSkills: ['readNumber', 'fraction', 'units', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'fraction', 'fraction'],
      pairSkills: ['compare', 'units'],
      pairTitle: 'So sánh số thập phân và đổi đơn vị đo:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'cuoi-ki-1': {
      mcqSkills: ['readNumber', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['addSub', 'addSub', 'mulDiv', 'mulDiv'],
      pairSkills: ['compare', 'expression'],
      pairTitle: 'Điền dấu thích hợp và tính giá trị biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'giua-ki-2': {
      mcqSkills: ['readNumber', 'mulDiv', 'units', 'geometry'],
      calcSkills: ['addSub', 'mulDiv', 'mulDiv', 'fraction'],
      pairSkills: ['units', 'units'],
      pairTitle: 'Viết số thích hợp vào chỗ chấm:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
    'cuoi-ki-2': {
      mcqSkills: ['readNumber', 'fraction', 'units', 'geometry'],
      calcSkills: ['addSub', 'mulDiv', 'fraction', 'fraction'],
      pairSkills: ['units', 'expression'],
      pairTitle: 'Đổi đơn vị đo và tính giá trị biểu thức:',
      practiceSkill: 'geometry',
      practiceCount: 1,
      practiceTitle: 'Giải bài toán hình học sau:',
    },
  },
};

/** Phân loại hình dạng đáp án để sinh phương án nhiễu cùng kiểu (cùng đơn vị, cùng dạng chữ/số). */
function answerFamily(answer: string): string {
  if (/^\d+\/\d+$/.test(answer)) return 'fraction';
  if (/^[IVXLCDM]+$/.test(answer)) return 'roman';
  if (answer.startsWith('Thế kỉ')) return 'century';
  if (answer.includes('giờ')) return 'clock';
  if (/thứ|Chủ nhật/.test(answer)) return 'weekday';
  if (/[a-zA-Zà-ỹÀ-Ỹ]/.test(answer) && !/\d/.test(answer)) return 'words';
  return 'numeric';
}

/** Sinh các đáp án nhiễu gần với số đúng (giữ nguyên tiền tố như "x = " và hậu tố đơn vị như " cm²"). */
function numericDistractors(answer: string): string[] {
  const fractionMatch = /^(\d+)\/(\d+)$/.exec(answer);
  if (fractionMatch) {
    const n = Number(fractionMatch[1]);
    const d = Number(fractionMatch[2]);
    return [`${n + 1}/${d}`, `${Math.max(1, n - 1)}/${d + 1}`, `${n}/${d + 1}`, `${d}/${n}`, `${n + 2}/${d + 1}`];
  }

  const match = /^(.*?)(\d[\d\u00A0]*(?:,\d+)?)(.*)$/.exec(answer);
  if (!match) return [];
  const [, prefix, rawNumber, suffix] = match;
  const normalized = rawNumber.replace(/\u00A0/g, '').replace(',', '.');
  const decimals = rawNumber.includes(',') ? rawNumber.split(',')[1].length : 0;

  if (decimals > 0) {
    const scale = 10 ** decimals;
    const scaled = Math.round(Number(normalized) * scale);
    const deltas = [1, -1, 10, -10, scale, -scale, 2, 5];
    return deltas
      .map((delta) => scaled + delta)
      .filter((candidate) => candidate > 0 && candidate !== scaled)
      .map((candidate) => `${prefix}${fmt(candidate / scale, decimals)}${suffix}`);
  }

  const value = Number(normalized);
  const candidates =
    value >= 1 && value <= 15
      ? [value + 1, value - 1, value + 2, value - 2, value + 3, value + 4]
      : [
          value + 1,
          value - 1,
          value + 10,
          value - 10,
          value + 2,
          value + 5,
          value * 10,
          Math.floor(value / 10),
          value + 100,
        ];
  const minAllowed = value >= 1 && value <= 15 ? 1 : 0;
  return candidates
    .filter((candidate) => candidate >= minAllowed && candidate !== value)
    .map((candidate) => `${prefix}${fmt(candidate)}${suffix}`);
}

/** Chuyển một câu hỏi Toán tự luận ngắn sang câu hỏi trắc nghiệm 4 lựa chọn A, B, C, D. */
function makeMathMcq(skill: MathSkill, level: Level, rng: Rng, seen: Set<string>): ExamQuestion {
  const generator = MATH_SKILLS[skill];
  // Tránh lấy dạng so sánh >, <, = cho câu trắc nghiệm 4 đáp án.
  let base = uniqueQuestions(1, () => generator(level, rng), seen)[0] ?? generator(level, rng);
  for (let attempt = 0; attempt < 10 && ['>', '<', '='].includes(base.answer); attempt++) {
    base = generator(level, rng);
  }
  seen.add(`${base.prompt}|${base.figure?.alt ?? ''}|${base.answer}`);

  if (base.options) {
    return withPoints(base, 1);
  }

  const family = answerFamily(base.answer);
  const pool: string[] = family === 'numeric' || family === 'fraction' ? numericDistractors(base.answer) : [];

  for (let attempt = 0; attempt < 50 && new Set(pool).size < 5; attempt++) {
    const sibling = generator(level, rng).answer;
    if (sibling !== base.answer && answerFamily(sibling) === family) {
      pool.push(sibling);
    }
  }
  if (new Set(pool).size < 3) {
    pool.push(...numericDistractors(base.answer), '1', '2', '10', '100');
  }

  return withPoints(
    { ...choiceQuestion(rng, base.prompt, base.answer, pool), ...(base.figure ? { figure: base.figure } : {}) },
    1,
  );
}

function buildMathExam(grade: Grade, period: ExamPeriod, seed: number): Exam {
  const rng = createRng(seed);
  const level: Level = { grade, semester: period.semester };
  const blueprint = MATH_BLUEPRINTS[grade][period.id];
  const seen = new Set<string>();

  const pickOpenQuestion = (skill: MathSkill): Question => {
    for (let attempt = 0; attempt < 20; attempt++) {
      const candidate = MATH_SKILLS[skill](level, rng);
      if (!candidate.options) return candidate;
    }
    return MATH_SKILLS[skill](level, rng);
  };

  const pickSkill = (skill: MathSkill, points: number, writingLines?: number): ExamQuestion => {
    const q = uniqueQuestions(1, () => pickOpenQuestion(skill), seen)[0] ?? pickOpenQuestion(skill);
    return withPoints(q, points, writingLines);
  };

  const mcqQuestions = blueprint.mcqSkills.map((skill) => makeMathMcq(skill, level, rng, seen));
  const calcQuestions = blueprint.calcSkills.map((skill) => pickSkill(skill, 0.5));
  const pairQuestions = blueprint.pairSkills.map((skill) => pickSkill(skill, 0.5));
  const practicePoints = blueprint.practiceCount === 1 ? 1 : 0.5;
  const practiceLines = blueprint.practiceCount === 1 ? (grade <= 2 ? 2 : 4) : undefined;
  const practiceQuestions = Array.from({ length: blueprint.practiceCount }, () =>
    pickSkill(blueprint.practiceSkill, practicePoints, practiceLines),
  );
  const wordProblem = pickSkill('wordProblem', 1.5, 5);
  // Lớp 2 luôn đưa dạng "Chọn 3 số trong 5 số có tổng bằng X" vào câu nâng cao;
  // các khối khác dùng bộ Toán nâng cao theo đúng lớp & học kì.
  const bonusSkill: MathSkill = grade === 2 ? 'pick3Of5Sum' : 'advanced';
  const bonusQuestion = pickSkill(bonusSkill, 0.5, 2);

  const sections: ExamSection[] = [
    {
      heading: 'PHẦN I. TRẮC NGHIỆM (4,0 điểm)',
      title: 'Khoanh vào chữ cái đặt trước câu trả lời đúng:',
      style: 'numbered',
      questions: mcqQuestions,
    },
    {
      heading: 'PHẦN II. TỰ LUẬN (6,0 điểm)',
      title: 'Tính:',
      style: 'lettered',
      questions: calcQuestions,
    },
    {
      title: blueprint.pairTitle,
      style: 'lettered',
      questions: pairQuestions,
    },
    {
      title: blueprint.practiceTitle,
      style: blueprint.practiceCount === 1 ? 'numbered' : 'lettered',
      questions: practiceQuestions,
    },
    {
      title: 'Giải bài toán sau:',
      style: 'numbered',
      questions: [wordProblem],
    },
    {
      title: 'Bài toán nâng cao – Tư duy:',
      style: 'numbered',
      questions: [bonusQuestion],
    },
  ];

  return {
    grade,
    language: 'vi',
    subjectName: 'Toán',
    periodName: period.name,
    durationMinutes: grade <= 2 ? 35 : 40,
    seed,
    sections,
  };
}

// ---------------------------------------------------------------------------
// 2. ĐỀ KIỂM TRA MÔN TIẾNG VIỆT (10 điểm = 6đ Đọc hiểu & LTVC + 4đ Viết)
// ---------------------------------------------------------------------------

interface VietnameseSkillSlot {
  skill: VietnameseSkill;
  points: number;
  writingLines?: number;
}

const VIETNAMESE_LANGUAGE_SLOTS: Record<Grade, readonly VietnameseSkillSlot[]> = {
  1: [
    { skill: 'spelling', points: 0.75 },
    { skill: 'advanced', points: 0.75 },
    { skill: 'sentenceOrder', points: 1.5, writingLines: 2 },
  ],
  2: [
    { skill: 'spelling', points: 0.5 },
    { skill: 'wordClass', points: 0.5 },
    { skill: 'antonym', points: 0.5 },
    { skill: 'advanced', points: 0.5 },
    { skill: 'sentenceOrder', points: 1, writingLines: 2 },
  ],
  3: [
    { skill: 'spelling', points: 0.5 },
    { skill: 'wordClass', points: 0.5 },
    { skill: 'synonym', points: 0.5 },
    { skill: 'proverb', points: 0.75 },
    { skill: 'advanced', points: 0.75 },
  ],
  4: [
    { skill: 'spelling', points: 0.5 },
    { skill: 'wordClass', points: 0.5 },
    { skill: 'synonym', points: 0.5 },
    { skill: 'proverb', points: 0.75 },
    { skill: 'advanced', points: 0.75 },
  ],
  5: [
    { skill: 'spelling', points: 0.5 },
    { skill: 'wordClass', points: 0.5 },
    { skill: 'synonym', points: 0.5 },
    { skill: 'proverb', points: 0.75 },
    { skill: 'advanced', points: 0.75 },
  ],
};

const ESSAY_LINES_BY_GRADE: Record<Grade, number> = { 1: 4, 2: 6, 3: 7, 4: 10, 5: 10 };

function buildVietnameseExam(
  grade: Grade,
  period: ExamPeriod,
  seed: number,
  excludedPassages?: ReadonlySet<string>,
): Exam {
  const rng = createRng(seed);
  const level: Level = { grade, semester: period.semester };
  const passage = pickReadingPassage(grade, period, rng, excludedPassages);
  const sampledChoices = rng.sample(passage.questions, Math.min(4, passage.questions.length));
  const openQuestion = rng.pick(passage.openQuestions);

  const readingQuestions: ExamQuestion[] = [
    ...sampledChoices.map((item) => tupleToChoice(rng, item, 0.5)),
    withPoints({ prompt: openQuestion[0], answer: openQuestion[1] }, 1, 2),
  ];

  const seen = new Set<string>();
  const languageQuestions = VIETNAMESE_LANGUAGE_SLOTS[grade].map(({ skill, points, writingLines }) => {
    const q =
      uniqueQuestions(1, () => VIETNAMESE_SKILLS[skill](level, rng), seen)[0] ??
      VIETNAMESE_SKILLS[skill](level, rng);
    if (skill === 'sentenceOrder') {
      return withPoints(
        { prompt: `Sắp xếp các từ ngữ sau thành câu hoàn chỉnh:\n${q.prompt}`, answer: q.answer },
        points,
        writingLines,
      );
    }
    if (skill === 'proverb') {
      return withPoints(
        { prompt: `Điền từ còn thiếu để hoàn thành câu tục ngữ, ca dao sau:\n${q.prompt}`, answer: q.answer },
        points,
      );
    }
    return withPoints(q, points, writingLines);
  });

  const writingPrompt = rng.pick(WRITING_PROMPTS[grade][period.semester]);
  const writingQuestion = withPoints(
    { prompt: writingPrompt, answer: `Hướng dẫn chấm: ${WRITING_RUBRICS[grade]}` },
    4,
    ESSAY_LINES_BY_GRADE[grade],
  );

  const sections: ExamSection[] = [
    {
      heading: 'PHẦN I. ĐỌC HIỂU VÀ KIẾN THỨC TIẾNG VIỆT (6,0 điểm)',
      title: '1. Đọc thầm bài văn sau và trả lời các câu hỏi (3,0 điểm):',
      passage: { title: passage.title, text: passage.text, source: passage.source },
      style: 'numbered',
      questions: readingQuestions,
    },
    {
      title: grade <= 2 ? '2. Bài tập chính tả, từ và câu (3,0 điểm):' : '2. Luyện từ và câu (3,0 điểm):',
      style: 'numbered',
      questions: languageQuestions,
    },
    {
      heading: 'PHẦN II. VIẾT – TẬP LÀM VĂN (4,0 điểm)',
      title: 'Thực hiện yêu cầu sau:',
      style: 'numbered',
      questions: [writingQuestion],
    },
  ];

  return {
    grade,
    language: 'vi',
    subjectName: 'Tiếng Việt',
    periodName: period.name,
    durationMinutes: grade <= 2 ? 40 : 60,
    seed,
    sections,
  };
}

// ---------------------------------------------------------------------------
// 3. ĐỀ KIỂM TRA MÔN TIẾNG ANH (10 points — 100% nội dung tiếng Anh)
// ---------------------------------------------------------------------------

/** Lấy kho từ phù hợp học kì: ưu tiên nhóm chủ đề của học kì đang kiểm tra, kết hợp ôn tập lớp trước. */
function englishSemesterPool(grade: Grade, period: ExamPeriod): {
  focused: VocabularyWord[];
  full: VocabularyWord[];
} {
  const full = vocabularyUpTo(grade);
  const categories = new Set(ENGLISH_SEMESTER_CATEGORIES[grade][period.semester]);
  // Bài cuối kì mở rộng thêm từ vựng của cả lớp hiện tại; bài giữa kì tập trung sát nhóm chủ đề học kì.
  const focused = full.filter(
    (word) => categories.has(word.category) || (period.isFinal && word.grade === grade),
  );
  return { focused: focused.length >= 8 ? focused : full, full };
}

function buildEnglishExam(
  grade: Grade,
  period: ExamPeriod,
  seed: number,
  excludedPassages?: ReadonlySet<string>,
): Exam {
  const rng = createRng(seed);
  const { focused, full } = englishSemesterPool(grade, period);
  const preferredCategories = new Set(ENGLISH_SEMESTER_CATEGORIES[grade][period.semester]);
  const seen = new Set<string>();

  // PART I: Vocabulary & Grammar (4.0 points = 4 questions × 1.0 point)
  const oddOneOut = withPoints(oddOneOutQuestion(full, rng, preferredCategories), 1);
  const sentenceWords = rng.sample(focused, 2);
  const vocabQuestions = sentenceWords.map((word) => withPoints(sentenceQuestion(word, full, rng), 1));

  const grammarChoices = rng.sample(ENGLISH_GRAMMAR_BANK[grade][period.semester], 1);
  const grammarQuestions = grammarChoices.map((item) => tupleToChoice(rng, item, 1));

  const part1Questions: ExamQuestion[] = [oddOneOut, ...vocabQuestions, ...grammarQuestions];
  if (grade >= 3 && period.isFinal) {
    // Đề cuối kì lớp 3–5 thay 1 câu điền câu bằng 1 câu đọc định nghĩa tiếng Anh.
    const definable = focused.filter(isDefinableWord);
    if (definable.length >= 4) {
      part1Questions[2] = withPoints(clueQuestion(rng.pick(definable), full.filter(isDefinableWord), rng), 1);
    }
  }

  // PART II: Reading (3.0 points = 3 questions × 1.0 point)
  const passages = ENGLISH_PASSAGES.filter((p) => p.grade === grade && p.semester === period.semester);
  const freshPassages =
    excludedPassages && excludedPassages.size > 0
      ? passages.filter((p) => !excludedPassages.has(p.title))
      : passages;
  const passage = rng.pick(freshPassages.length > 0 ? freshPassages : passages);
  const readingQuestions = passage.questions.map((item) => tupleToChoice(rng, item, 1));

  // PART III: Writing (3.0 points)
  const spellPool = spellableWords(focused, grade <= 2 ? 7 : 10);
  const fallbackSpellPool = spellPool.length >= 4 ? spellPool : spellableWords(full, 10);
  const writingSections: ExamSection[] = [];

  if (grade === 1) {
    // Lớp 1: 2 câu điền chữ cái (2 × 0.75) + 2 câu sắp xếp chữ cái từ ngắn (2 × 0.75) = 3.0 pts
    const words = rng.sample(fallbackSpellPool, 4);
    writingSections.push(
      {
        heading: 'PART III. WRITING (3.0 points)',
        title: 'Fill in the missing letters to complete each word:',
        style: 'numbered',
        questions: [
          withPoints(missingLettersQuestion(words[0], grade, rng), 0.75),
          withPoints(missingLettersQuestion(words[1], grade, rng), 0.75),
        ],
      },
      {
        title: 'Unscramble the letters to make a correct word:',
        style: 'numbered',
        questions: [
          withPoints(scrambleQuestion(words[2], rng), 0.75),
          withPoints(scrambleQuestion(words[3], rng), 0.75),
        ],
      },
    );
  } else {
    // Lớp 2–5: 2 câu sắp xếp chữ cái thành từ (2 × 0.5 = 1.0 pt) + 2 câu sắp xếp từ thành câu (2 × 1.0 = 2.0 pts)
    const wordsForScramble = rng.sample(fallbackSpellPool, 2);
    const wordsForReorder = uniqueQuestions(
      2,
      () => reorderSentenceQuestion(rng.pick(focused), rng),
      seen,
    );
    writingSections.push(
      {
        heading: 'PART III. WRITING (3.0 points)',
        title: 'Unscramble the letters to make a correct word:',
        style: 'numbered',
        questions: wordsForScramble.map((w) => withPoints(scrambleQuestion(w, rng), 0.5)),
      },
      {
        title: 'Reorder the words to make a complete sentence:',
        style: 'numbered',
        questions: wordsForReorder.map((q) => withPoints(q, 1, 1)),
      },
    );
  }

  const sections: ExamSection[] = [
    {
      heading: 'PART I. VOCABULARY AND GRAMMAR (4.0 points)',
      title: 'Circle the letter A, B, C, or D to choose the correct answer:',
      style: 'numbered',
      questions: part1Questions,
    },
    {
      heading: 'PART II. READING (3.0 points)',
      title: 'Read the passage carefully and circle the correct answer:',
      passage: { title: passage.title, text: passage.text },
      style: 'numbered',
      questions: readingQuestions,
    },
    ...writingSections,
  ];

  return {
    grade,
    language: 'en',
    subjectName: 'English',
    periodName: period.englishName,
    durationMinutes: grade <= 2 ? 35 : 40,
    seed,
    sections,
  };
}

// ---------------------------------------------------------------------------
// Hàm tạo đề kiểm tra chung
// ---------------------------------------------------------------------------

export function buildExam(
  subject: Subject,
  grade: Grade,
  period: ExamPeriod,
  seed: number,
  excludedPassages?: ReadonlySet<string>,
): Exam {
  const builders: Record<SubjectId, () => Exam> = {
    toan: () => buildMathExam(grade, period, seed),
    'tieng-viet': () => buildVietnameseExam(grade, period, seed, excludedPassages),
    'tieng-anh': () => buildEnglishExam(grade, period, seed, excludedPassages),
  };
  return builders[subject.id]();
}

/** Tính tổng điểm của toàn bộ đề kiểm tra. */
export function totalExamPoints(exam: Exam): number {
  return exam.sections.reduce(
    (sum, section) => sum + section.questions.reduce((sectionSum, q) => sectionSum + q.points, 0),
    0,
  );
}
