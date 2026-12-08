/**
 * Các chủ đề Tiếng Anh — toàn bộ hướng dẫn làm bài, câu hỏi, gợi ý và đáp án
 * đều bằng tiếng Anh.
 * - Từ vựng & ngữ cảnh, điền chữ, sắp xếp chữ: tự sinh từ kho từ vựng tiếng Anh.
 * - Đoán từ qua định nghĩa: Free Dictionary API (https://dictionaryapi.dev).
 * - Tìm từ cùng vần: Datamuse API (https://www.datamuse.com/api/).
 * - Đố vui: Open Trivia DB (https://opentdb.com).
 * Khi API lỗi hoặc không có mạng, tự động dùng dữ liệu tiếng Anh dự phòng.
 */
import {
  FALLBACK_TRIVIA,
  RHYME_SETS,
  vocabularyUpTo,
  type TriviaQuestion,
  type VocabularyWord,
  type WordCategory,
} from '../data/english';
import { fetchJson, HttpError, isRecord } from '../http';
import { BLANK, BUILT_IN_SOURCE, choiceQuestion, generatorTopic, uniqueQuestions } from '../question-utils';
import type { Rng } from '../random';
import type { Grade, Question, Topic } from '../types';

const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const SINGLE_WORD = /^[A-Za-z]+$/;
const BRACKET_PATTERN = /\[(.+?)\]/;

const DICTIONARY_API = 'Free Dictionary API (dictionaryapi.dev)';
const DATAMUSE_API = 'Datamuse API (datamuse.com)';
const TRIVIA_API = 'Open Trivia DB (opentdb.com)';

/** Các cặp nhóm từ có thể giao thoa nghĩa trong đời thực — không ghép chung ở bài Odd-one-out. */
const OVERLAPPING_CATEGORIES: ReadonlyArray<readonly [WordCategory, WordCategory]> = [
  ['animal', 'food & drink'],
  ['place', 'nature'],
  ['toy', 'sport & game'],
];

function categoriesOverlap(a: WordCategory, b: WordCategory): boolean {
  return OVERLAPPING_CATEGORIES.some(([left, right]) => (a === left && b === right) || (a === right && b === left));
}

function fallbackSource(apiName: string): string {
  return `${BUILT_IN_SOURCE} (tạm thời không kết nối được ${apiName})`;
}

function capitalizeSentence(text: string): string {
  return `${text[0].toUpperCase()}${text.slice(1)}.`;
}

/** Ưu tiên từ vựng của khối lớp đang chọn (kết hợp ôn tập lớp dưới) để sát trình độ. */
function pickWordForGrade(words: readonly VocabularyWord[], grade: Grade, rng: Rng): VocabularyWord {
  if (grade === 1 || rng.bool(0.25)) return rng.pick(words);
  const minGrade = rng.bool(0.7) ? grade : grade - 1;
  const recent = words.filter((w) => w.grade >= minGrade);
  return rng.pick(recent.length > 0 ? recent : words);
}

// ---------------------------------------------------------------------------
// Chủ đề tự sinh (100% nội dung tiếng Anh)
// ---------------------------------------------------------------------------

/** Hoàn thành câu tiếng Anh có ngữ cảnh, ưu tiên phương án nhiễu cùng nhóm từ. */
function makeSentenceVocabulary(words: readonly VocabularyWord[], grade: Grade, rng: Rng): Question {
  const word = pickWordForGrade(words, grade, rng);
  const prompt = word.sentence.replace(BRACKET_PATTERN, BLANK);
  const sameCategory = words.filter((item) => item.category === word.category && item.en !== word.en);
  const distractors = sameCategory.length >= 3 ? sameCategory.map((w) => w.en) : words.map((w) => w.en);
  return choiceQuestion(rng, `Complete the sentence: ${prompt}`, word.en, distractors);
}

/** Chọn 1 từ khác nhóm (Odd one out) trong 4 từ tiếng Anh. */
function makeOddOneOut(words: readonly VocabularyWord[], rng: Rng): Question {
  const byCategory = new Map<WordCategory, VocabularyWord[]>();
  for (const word of words) {
    const group = byCategory.get(word.category) ?? [];
    group.push(word);
    byCategory.set(word.category, group);
  }

  const mainCategories = [...byCategory.entries()]
    .filter(([, list]) => list.length >= 3)
    .map(([category]) => category);
  const mainCategory = rng.pick(mainCategories);
  const sameGroup = rng.sample(byCategory.get(mainCategory) ?? [], 3).map((w) => w.en);

  const oddCandidates = words.filter(
    (w) =>
      w.category !== mainCategory &&
      !categoriesOverlap(mainCategory, w.category) &&
      // "orange" vừa là quả vừa là màu sắc nên không ghép với nhóm màu.
      !(mainCategory === 'color' && w.en === 'orange'),
  );
  const oddWord = rng.pick(oddCandidates);

  return choiceQuestion(rng, 'Choose the odd one out:', oddWord.en, sameGroup);
}

function makeVocabulary(grade: Grade, rng: Rng): Question {
  const words = vocabularyUpTo(grade);
  return rng.bool(0.7) ? makeSentenceVocabulary(words, grade, rng) : makeOddOneOut(words, rng);
}

function spellableWords(grade: Grade, maxLength: number): VocabularyWord[] {
  return vocabularyUpTo(grade).filter((w) => SINGLE_WORD.test(w.en) && w.en.length >= 3 && w.en.length <= maxLength);
}

function makeMissingLetters(grade: Grade, rng: Rng): Question {
  const word = pickWordForGrade(spellableWords(grade, grade <= 2 ? 7 : 9), grade, rng);
  const hiddenCount = grade <= 2 || word.en.length <= 4 ? 1 : 2;
  const hidden = new Set(rng.sample([...word.en].map((_, index) => index), hiddenCount));
  const display = [...word.en].map((letter, index) => (hidden.has(index) ? '_' : letter)).join(' ');
  return { prompt: `${display}   (Hint: ${word.clue})`, answer: word.en };
}

function makeScrambledWord(grade: Grade, rng: Rng): Question {
  const word = pickWordForGrade(spellableWords(grade, 10), grade, rng);
  const letters = [...word.en.toLowerCase()];
  let shuffled = rng.shuffle(letters);
  for (let attempt = 0; attempt < 5 && shuffled.join('') === letters.join(''); attempt++) {
    shuffled = rng.shuffle(letters);
  }
  return { prompt: `${shuffled.join(' / ')}   (Hint: ${word.clue})`, answer: word.en };
}

// ---------------------------------------------------------------------------
// Free Dictionary API: đoán từ qua định nghĩa
// ---------------------------------------------------------------------------

const NON_DEFINABLE_CATEGORIES: ReadonlySet<WordCategory> = new Set([
  'color',
  'number',
  'day of the week',
]);

/** Từ cụ thể, dễ định nghĩa (bỏ màu sắc, số đếm và thứ trong tuần). */
function isDefinableWord(word: VocabularyWord): boolean {
  return /^[a-z]+$/.test(word.en) && !NON_DEFINABLE_CATEGORIES.has(word.category);
}

/** Câu hỏi định nghĩa dự phòng 100% tiếng Anh khi không kết nối được Free Dictionary API. */
function makeFallbackDefinition(grade: Grade, rng: Rng): Question {
  const pool = vocabularyUpTo(grade).filter(isDefinableWord);
  const word = pickWordForGrade(pool, grade, rng);
  return choiceQuestion(rng, `"${capitalizeSentence(word.clue)}"`, word.en, pool.map((w) => w.en));
}

/** Lấy tất cả định nghĩa trong phản hồi của Free Dictionary API. */
function extractDefinitions(data: unknown): string[] {
  if (!Array.isArray(data)) return [];
  return data
    .filter(isRecord)
    .flatMap((entry) => (Array.isArray(entry.meanings) ? entry.meanings : []))
    .filter(isRecord)
    .flatMap((meaning) => (Array.isArray(meaning.definitions) ? meaning.definitions : []))
    .filter(isRecord)
    .map((definition) => (typeof definition.definition === 'string' ? definition.definition.trim() : ''))
    .filter(Boolean);
}

/** Trả về định nghĩa ngắn gọn, dễ hiểu, không chứa chính từ cần đoán. */
async function fetchDefinition(word: string): Promise<string | null> {
  const lower = word.toLowerCase();
  const data = await fetchJson(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lower)}`,
    { ttlMs: ONE_WEEK_MS },
  );
  const definition = extractDefinitions(data).find(
    (text) =>
      text.length >= 20 &&
      text.length <= 140 &&
      !text.toLowerCase().includes(lower) &&
      // Bỏ các nghĩa chuyên ngành (thường chứa tên riêng / tên khoa học viết hoa).
      !/[A-Z]/.test(text.slice(1)),
  );
  return definition ?? null;
}

async function generateDefinitionQuiz(grade: Grade, count: number, rng: Rng) {
  const pool = vocabularyUpTo(grade).filter(isDefinableWord);
  const candidates = rng.sample(pool, Math.min(pool.length, count + 5));
  const results = await Promise.allSettled(candidates.map((word) => fetchDefinition(word.en)));

  const questions: Question[] = [];
  results.forEach((result, index) => {
    if (result.status !== 'fulfilled' || !result.value || questions.length >= count) return;
    questions.push(
      choiceQuestion(rng, `"${result.value}"`, candidates[index].en, pool.map((w) => w.en)),
    );
  });

  if (questions.length === 0) {
    return {
      questions: uniqueQuestions(count, () => makeFallbackDefinition(grade, rng)),
      source: fallbackSource(DICTIONARY_API),
    };
  }
  if (questions.length < count) {
    const usedAnswers = new Set(questions.map((q) => q.answer));
    const extra = uniqueQuestions(count * 2, () => makeFallbackDefinition(grade, rng))
      .filter((q) => !usedAnswers.has(q.answer))
      .slice(0, count - questions.length);
    return { questions: [...questions, ...extra], source: `${DICTIONARY_API} + ${BUILT_IN_SOURCE}` };
  }
  return { questions, source: DICTIONARY_API };
}

// ---------------------------------------------------------------------------
// Datamuse API: tìm từ cùng vần
// ---------------------------------------------------------------------------

/** Đọc tần suất xuất hiện (số lần / 1 triệu từ) từ thẻ "f:12.3" của Datamuse. */
function wordFrequency(tags: unknown): number {
  if (!Array.isArray(tags)) return 0;
  const tag = tags.find((item): item is string => typeof item === 'string' && item.startsWith('f:'));
  return tag ? Number.parseFloat(tag.slice(2)) || 0 : 0;
}

/** Lấy các từ phổ biến, ngắn, cùng vần với `word`. */
async function fetchRhymes(word: string): Promise<string[]> {
  const data = await fetchJson(
    `https://api.datamuse.com/words?rel_rhy=${encodeURIComponent(word)}&md=f&max=80`,
    { ttlMs: ONE_WEEK_MS },
  );
  if (!Array.isArray(data)) return [];
  return data
    .filter(isRecord)
    .filter((item) => typeof item.word === 'string' && /^[a-z]{2,6}$/.test(item.word))
    .filter((item) => wordFrequency(item.tags) >= 5)
    .map((item) => item.word as string);
}

async function generateRhymeQuiz(count: number, rng: Rng) {
  const candidates = rng
    .shuffle(RHYME_SETS.flatMap((set) => set.map((word) => ({ set, word }))))
    .slice(0, count);
  const results = await Promise.allSettled(candidates.map(({ word }) => fetchRhymes(word)));
  let apiHits = 0;

  const questions = candidates.map(({ set, word }, index) => {
    const result = results[index];
    const apiRhymes = result.status === 'fulfilled' ? result.value.filter((w) => w !== word) : [];
    if (apiRhymes.length > 0) apiHits++;
    const rhymes = apiRhymes.length > 0 ? apiRhymes.slice(0, 10) : set.filter((w) => w !== word);
    const distractors = RHYME_SETS.filter((other) => other !== set)
      .flat()
      .filter((w) => !apiRhymes.includes(w));
    return choiceQuestion(rng, `Which word rhymes with "${word}"?`, rng.pick(rhymes), distractors);
  });

  const source = apiHits === 0
    ? fallbackSource(DATAMUSE_API)
    : apiHits < candidates.length
      ? `${DATAMUSE_API} + ${BUILT_IN_SOURCE}`
      : DATAMUSE_API;
  return { questions, source };
}

// ---------------------------------------------------------------------------
// Open Trivia DB: đố vui tiếng Anh
// ---------------------------------------------------------------------------

const TRIVIA_CATEGORIES = [
  { id: 27, name: 'Động vật' },
  { id: 17, name: 'Khoa học & Tự nhiên' },
  { id: 22, name: 'Địa lý' },
] as const;

function decodeUrlText(value: unknown): string {
  return typeof value === 'string' ? decodeURIComponent(value) : '';
}

/** Mã lỗi của Open Trivia DB: 1 = không đủ câu hỏi, 5 = gọi quá nhanh (giới hạn 1 lần / 5 giây). */
const TRIVIA_NOT_ENOUGH = 1;
const TRIVIA_RATE_LIMITED = 5;
const HTTP_TOO_MANY_REQUESTS = 429;
const TRIVIA_RATE_LIMIT_WAIT_MS = 5500;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function parseTrivia(results: unknown[]): TriviaQuestion[] {
  return results
    .filter(isRecord)
    .map((item) => ({
      question: decodeUrlText(item.question),
      correct: decodeUrlText(item.correct_answer),
      incorrect: Array.isArray(item.incorrect_answers) ? item.incorrect_answers.map(decodeUrlText) : [],
    }))
    .filter((item) => item.question && item.correct && item.incorrect.length >= 2);
}

/** Gọi Open Trivia DB và trả về mã phản hồi (lỗi HTTP 429 được quy về mã "gọi quá nhanh"). */
async function requestTrivia(url: string): Promise<{ code: unknown; data: unknown }> {
  try {
    const data = await fetchJson(url, { shouldCache: (body) => isRecord(body) && body.response_code === 0 });
    return { code: isRecord(data) ? data.response_code : undefined, data };
  } catch (error) {
    if (error instanceof HttpError && error.status === HTTP_TOO_MANY_REQUESTS) {
      return { code: TRIVIA_RATE_LIMITED, data: null };
    }
    throw error;
  }
}

/**
 * Lấy tối đa 50 câu (hoặc 20 nếu chủ đề không đủ câu).
 * Nếu bị giới hạn tần suất thì chờ rồi thử lại một lần.
 */
async function fetchTrivia(categoryId: number): Promise<TriviaQuestion[]> {
  const amounts = [50, 20];
  let retriedAfterRateLimit = false;

  for (let index = 0; index < amounts.length; ) {
    const { code, data } = await requestTrivia(
      `https://opentdb.com/api.php?amount=${amounts[index]}&category=${categoryId}&difficulty=easy&type=multiple&encode=url3986`,
    );

    if (code === 0 && isRecord(data) && Array.isArray(data.results)) return parseTrivia(data.results);
    if (code === TRIVIA_RATE_LIMITED && !retriedAfterRateLimit) {
      retriedAfterRateLimit = true;
      await sleep(TRIVIA_RATE_LIMIT_WAIT_MS);
      continue;
    }
    if (code !== TRIVIA_NOT_ENOUGH) break;
    index++;
  }
  throw new Error('Open Trivia DB không trả về dữ liệu hợp lệ');
}

function triviaToQuestion(rng: Rng, item: TriviaQuestion): Question {
  return choiceQuestion(rng, item.question, item.correct, item.incorrect);
}

async function generateTriviaQuiz(count: number, rng: Rng) {
  const category = rng.pick(TRIVIA_CATEGORIES);
  try {
    const pool = await fetchTrivia(category.id);
    if (pool.length === 0) throw new Error('Không có câu hỏi');
    return {
      questions: rng.sample(pool, count).map((item) => triviaToQuestion(rng, item)),
      source: `${TRIVIA_API} – chủ đề ${category.name}`,
    };
  } catch {
    return {
      questions: rng.sample(FALLBACK_TRIVIA, count).map((item) => triviaToQuestion(rng, item)),
      source: fallbackSource(TRIVIA_API),
    };
  }
}

// ---------------------------------------------------------------------------
// Danh sách chủ đề Tiếng Anh
// ---------------------------------------------------------------------------

export const ENGLISH_TOPICS: readonly Topic[] = [
  generatorTopic({
    id: 'tu-vung',
    subject: 'tieng-anh',
    name: 'Từ vựng (Vocabulary)',
    instruction: 'Circle the letter A, B, C, or D to choose the correct answer.',
    grades: [1, 2, 3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeVocabulary,
  }),
  generatorTopic({
    id: 'dien-chu',
    subject: 'tieng-anh',
    name: 'Điền chữ cái còn thiếu (Missing Letters)',
    instruction: 'Fill in the missing letters to complete each word.',
    grades: [1, 2, 3],
    source: BUILT_IN_SOURCE,
    make: makeMissingLetters,
  }),
  generatorTopic({
    id: 'sap-xep-chu',
    subject: 'tieng-anh',
    name: 'Sắp xếp chữ cái thành từ (Word Scramble)',
    instruction: 'Unscramble the letters to make a correct word.',
    grades: [2, 3, 4, 5],
    source: BUILT_IN_SOURCE,
    make: makeScrambledWord,
  }),
  {
    id: 'doan-tu',
    subject: 'tieng-anh',
    name: 'Đoán từ qua định nghĩa (Word Definitions)',
    instruction: 'Read the definition and choose the correct word.',
    grades: [3, 4, 5],
    usesApi: true,
    generate: ({ grade, count, rng }) => generateDefinitionQuiz(grade, count, rng),
  },
  {
    id: 'cung-van',
    subject: 'tieng-anh',
    name: 'Tìm từ cùng vần (Rhymes)',
    instruction: 'Choose the word that rhymes with the given word.',
    grades: [3, 4, 5],
    usesApi: true,
    generate: ({ count, rng }) => generateRhymeQuiz(count, rng),
  },
  {
    id: 'do-vui',
    subject: 'tieng-anh',
    name: 'Đố vui tiếng Anh (English Quiz)',
    instruction: 'Read the question and choose the correct answer.',
    grades: [4, 5],
    usesApi: true,
    generate: ({ count, rng }) => generateTriviaQuiz(count, rng),
  },
];
