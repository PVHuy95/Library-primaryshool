/**
 * Các chủ đề Tiếng Việt: sinh đề ngẫu nhiên từ kho dữ liệu có sẵn.
 */
import { VIETNAMESE_ADVANCED_BANK } from '../data/vietnamese-advanced';
import {
  ANTONYM_PAIRS,
  PROVERBS,
  SENTENCES,
  SPELLING_GROUPS,
  SYNONYM_GROUPS,
  WORD_CLASSES,
  type WordClass,
} from '../data/vietnamese';
import { BLANK, BUILT_IN_SOURCE, choiceQuestion, generatorTopic } from '../question-utils';
import type { Rng } from '../random';
import type { Level, Question, Topic } from '../types';

const BRACKET_PATTERN = /\[(.+?)\]/;

/** Tách "[c]on cá" thành phần cần điền ("c"), câu có chỗ trống và câu đầy đủ. */
function parseBracket(text: string): { hidden: string; blanked: string; full: string } {
  const match = BRACKET_PATTERN.exec(text);
  if (!match) throw new Error(`Dữ liệu thiếu [ ]: ${text}`);
  return {
    hidden: match[1],
    blanked: text.replace(BRACKET_PATTERN, BLANK),
    full: text.replace(BRACKET_PATTERN, match[1]),
  };
}

function joinOptions(letters: readonly string[]): string {
  const quoted = letters.map((letter) => `"${letter}"`);
  return `${quoted.slice(0, -1).join(', ')} hay ${quoted[quoted.length - 1]}`;
}

function makeSpelling({ grade }: Level, rng: Rng): Question {
  const group = rng.pick(SPELLING_GROUPS.filter((item) => item.grades.includes(grade)));
  const { hidden, blanked, full } = parseBracket(rng.pick(group.words));
  return { prompt: `Điền ${joinOptions(group.letters)}: ${blanked}`, answer: `${hidden} (${full})` };
}

function makeAntonym(_level: Level, rng: Rng): Question {
  const pair = rng.pick(ANTONYM_PAIRS);
  const [word, antonym] = rng.bool() ? pair : [pair[1], pair[0]];
  const distractors = ANTONYM_PAIRS.filter((item) => item !== pair).flat();
  return choiceQuestion(rng, `Từ trái nghĩa với "${word}" là:`, antonym, distractors);
}

function makeSynonym(_level: Level, rng: Rng): Question {
  const group = rng.pick(SYNONYM_GROUPS);
  const [word, synonym] = rng.sample(group, 2);
  const distractors = SYNONYM_GROUPS.filter((item) => item !== group).flat();
  return choiceQuestion(rng, `Từ đồng nghĩa với "${word}" là:`, synonym, distractors);
}

function makeSentenceOrder(_level: Level, rng: Rng): Question {
  const sentence = rng.pick(SENTENCES);
  const chunks = sentence.split('/').map((chunk) => chunk.trim());
  let shuffled = rng.shuffle(chunks);
  for (let attempt = 0; attempt < 5 && shuffled.join() === chunks.join(); attempt++) {
    shuffled = rng.shuffle(chunks);
  }
  return { prompt: `${shuffled.join(' / ')}`, answer: `${chunks.join(' ')}.` };
}

function makeProverb(_level: Level, rng: Rng): Question {
  const { hidden, blanked } = parseBracket(rng.pick(PROVERBS));
  return { prompt: blanked, answer: hidden };
}

const WORD_CLASS_LABELS: Record<WordClass, { basic: string; advanced: string }> = {
  noun: { basic: 'từ chỉ sự vật', advanced: 'danh từ' },
  verb: { basic: 'từ chỉ hoạt động', advanced: 'động từ' },
  adjective: { basic: 'từ chỉ đặc điểm', advanced: 'tính từ' },
};

function makeWordClass({ grade }: Level, rng: Rng): Question {
  const classes = Object.keys(WORD_CLASSES) as WordClass[];
  const target = rng.pick(classes);
  const label = grade <= 3 ? WORD_CLASS_LABELS[target].basic : WORD_CLASS_LABELS[target].advanced;
  const distractors = classes.filter((item) => item !== target).flatMap((item) => WORD_CLASSES[item]);
  return choiceQuestion(rng, `Từ nào dưới đây là ${label}?`, rng.pick(WORD_CLASSES[target]), distractors);
}

/** Sinh câu hỏi Tiếng Việt nâng cao (kiểu câu, biện pháp tu từ, câu ghép, liên kết câu...). */
function makeVietnameseAdvanced({ grade }: Level, rng: Rng): Question {
  const [prompt, correct, ...wrong] = rng.pick(VIETNAMESE_ADVANCED_BANK[grade]);
  return choiceQuestion(rng, prompt, correct, wrong);
}

/** Các kĩ năng Tiếng Việt, dùng để ghép đề kiểm tra định kì. */
export const VIETNAMESE_SKILLS = {
  spelling: makeSpelling,
  sentenceOrder: makeSentenceOrder,
  antonym: makeAntonym,
  synonym: makeSynonym,
  wordClass: makeWordClass,
  proverb: makeProverb,
  advanced: makeVietnameseAdvanced,
} as const satisfies Record<string, (level: Level, rng: Rng) => Question>;

export type VietnameseSkill = keyof typeof VIETNAMESE_SKILLS;

export const VIETNAMESE_TOPICS: readonly Topic[] = [
  generatorTopic({
    id: 'chinh-ta',
    subject: 'tieng-viet',
    name: 'Chính tả: điền âm đầu',
    instruction: 'Điền chữ thích hợp vào chỗ chấm.',
    grades: [1, 2, 3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeSpelling,
  }),
  generatorTopic({
    id: 'sap-xep-cau',
    subject: 'tieng-viet',
    name: 'Sắp xếp từ thành câu',
    instruction: 'Sắp xếp các từ sau thành câu hoàn chỉnh rồi viết lại.',
    grades: [1, 2, 3],
    source: BUILT_IN_SOURCE,
    make: makeSentenceOrder,
  }),
  generatorTopic({
    id: 'trai-nghia',
    subject: 'tieng-viet',
    name: 'Từ trái nghĩa',
    instruction: 'Khoanh vào chữ cái đặt trước đáp án đúng.',
    grades: [2, 3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeAntonym,
  }),
  generatorTopic({
    id: 'tu-loai',
    subject: 'tieng-viet',
    name: 'Từ loại (sự vật, hoạt động, đặc điểm)',
    instruction: 'Khoanh vào chữ cái đặt trước đáp án đúng.',
    grades: [2, 3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeWordClass,
  }),
  generatorTopic({
    id: 'dong-nghia',
    subject: 'tieng-viet',
    name: 'Từ đồng nghĩa',
    instruction: 'Khoanh vào chữ cái đặt trước đáp án đúng.',
    grades: [3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeSynonym,
  }),
  generatorTopic({
    id: 'thanh-ngu',
    subject: 'tieng-viet',
    name: 'Thành ngữ, tục ngữ, ca dao',
    instruction: 'Điền từ còn thiếu vào chỗ chấm.',
    grades: [3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeProverb,
  }),
  generatorTopic({
    id: 'tieng-viet-nang-cao',
    subject: 'tieng-viet',
    name: 'Tiếng Việt nâng cao (Luyện câu & Biện pháp tu từ)',
    instruction: 'Đọc kĩ câu hỏi và khoanh vào chữ cái đặt trước đáp án đúng.',
    grades: [1, 2, 3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeVietnameseAdvanced,
  }),
];
