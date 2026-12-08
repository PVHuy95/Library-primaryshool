/**
 * Danh mục môn học, chủ đề và hàm tạo phiếu ôn tập.
 */
import { COUNT_OPTIONS, DEFAULT_COUNT } from './constants';
import { createRng } from './random';
import { ENGLISH_TOPICS } from './topics/english';
import { MATH_TOPICS } from './topics/math';
import { VIETNAMESE_TOPICS } from './topics/vietnamese';
import { GRADES, type Grade, type Subject, type Topic, type Worksheet } from './types';

export const SUBJECTS: readonly Subject[] = [
  { id: 'toan', name: 'Toán', icon: '🔢', description: 'Tính toán, so sánh, đổi đơn vị, giải toán có lời văn' },
  { id: 'tieng-viet', name: 'Tiếng Việt', icon: '📖', description: 'Chính tả, từ ngữ, câu, thành ngữ – tục ngữ' },
  { id: 'tieng-anh', name: 'Tiếng Anh', icon: '🌍', description: 'Từ vựng, chính tả, vần và đố vui tiếng Anh' },
];

export const TOPICS: readonly Topic[] = [...MATH_TOPICS, ...VIETNAMESE_TOPICS, ...ENGLISH_TOPICS];

export function parseGrade(value: string): Grade | null {
  const grade = Number(value);
  return GRADES.find((g) => g === grade) ?? null;
}

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((subject) => subject.id === id);
}

export function getTopics(grade: Grade, subjectId: string): Topic[] {
  return TOPICS.filter((topic) => topic.subject === subjectId && topic.grades.includes(grade));
}

export function getTopic(subjectId: string, topicId: string): Topic | undefined {
  return TOPICS.find((topic) => topic.subject === subjectId && topic.id === topicId);
}

/** Đọc số câu từ query string, chỉ chấp nhận các giá trị trong COUNT_OPTIONS. */
export function parseCount(value: unknown): number {
  const count = Number(value);
  return COUNT_OPTIONS.find((option) => option === count) ?? DEFAULT_COUNT;
}

/** Đọc mã đề (số nguyên dương) từ query string. */
export function parseSeed(value: unknown): number | null {
  const seed = Number(value);
  return Number.isInteger(seed) && seed > 0 && seed < 2 ** 31 ? seed : null;
}

/**
 * Tạo phiếu ôn tập. Cùng một mã đề (seed) sẽ cho ra cùng một đề
 * (với chủ đề lấy từ API, kết quả phụ thuộc thêm vào dữ liệu API tại thời điểm gọi).
 */
export async function buildWorksheet(
  topic: Topic,
  subject: Subject,
  grade: Grade,
  seed: number,
  count: number,
): Promise<Worksheet> {
  const { questions, source } = await topic.generate({ grade, count, rng: createRng(seed) });
  return {
    grade,
    subjectName: subject.name,
    topicName: topic.name,
    instruction: topic.instruction,
    seed,
    requestedCount: count,
    questions,
    source,
  };
}
