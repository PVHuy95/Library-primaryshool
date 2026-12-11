import type { Rng } from './random';
import type { Grade, Level, Question, Topic, SubjectId } from './types';

/** Chỗ trống để học sinh điền trên giấy. */
export const BLANK = '…………';

export const GENERATOR_SOURCE = 'Bộ sinh đề tự động';
export const BUILT_IN_SOURCE = 'Kho câu hỏi có sẵn';

/**
 * Tạo câu hỏi trắc nghiệm với đáp án đúng và các phương án nhiễu.
 *
 * @param rng Bộ sinh ngẫu nhiên.
 * @param prompt Nội dung câu hỏi.
 * @param correct Đáp án đúng.
 * @param distractors Danh sách phương án nhiễu (sẽ lọc trùng và chọn ngẫu nhiên).
 * @param optionCount Tổng số phương án.
 */
export function choiceQuestion(
  rng: Rng,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  optionCount = 4,
): Question {
  const pool = [...new Set(distractors)].filter((item) => item !== correct);
  const options = rng.shuffle([correct, ...rng.sample(pool, optionCount - 1)]);
  return { prompt, options, answer: correct };
}

/**
 * Gọi `factory` nhiều lần để lấy đủ `count` câu hỏi không trùng nhau (theo nội dung và đáp án).
 * Trả về ít hơn `count` nếu kho dữ liệu không đủ.
 *
 * @param seen Tập khóa đã dùng (truyền vào để chống trùng giữa nhiều lần gọi).
 */
export function uniqueQuestions<T extends Question>(
  count: number,
  factory: () => T,
  seen: Set<string> = new Set<string>(),
): T[] {
  const questions: T[] = [];
  const maxAttempts = count * 40;

  for (let attempt = 0; attempt < maxAttempts && questions.length < count; attempt++) {
    const question = factory();
    const key = `${question.prompt}|${question.figure?.alt ?? ''}|${question.answer}`;
    if (seen.has(key)) continue;
    seen.add(key);
    questions.push(question);
  }
  return questions;
}

interface GeneratorTopicConfig {
  id: string;
  subject: SubjectId;
  name: string;
  instruction: string;
  grades: readonly Grade[];
  source?: string;
  make(level: Level, rng: Rng): Question;
}

/**
 * Tạo chủ đề dựa trên hàm sinh câu hỏi chạy hoàn toàn offline.
 * Phiếu ôn tập theo chủ đề trộn kiến thức cả hai học kì của lớp.
 */
export function generatorTopic(config: GeneratorTopicConfig): Topic {
  const { make, source = GENERATOR_SOURCE, ...meta } = config;
  return {
    ...meta,
    usesApi: false,
    async generate({ grade, count, rng }) {
      const questions = uniqueQuestions(count, () => make({ grade, semester: rng.bool() ? 1 : 2 }, rng));
      return { questions, source };
    },
  };
}
