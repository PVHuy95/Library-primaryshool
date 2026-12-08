import type { Rng } from './random';

export const GRADES = [1, 2, 3, 4, 5] as const;
export type Grade = (typeof GRADES)[number];

export type SubjectId = 'toan' | 'tieng-viet' | 'tieng-anh';

/** Một câu hỏi trong phiếu ôn tập. */
export interface Question {
  /** Nội dung câu hỏi (chỗ trống được thể hiện bằng dấu chấm). */
  prompt: string;
  /** Các phương án trắc nghiệm (nếu có). */
  options?: string[];
  /** Đáp án đúng (với câu trắc nghiệm, là một phần tử trong `options`). */
  answer: string;
}

export interface TopicContext {
  grade: Grade;
  count: number;
  rng: Rng;
}

export interface GenerateResult {
  questions: Question[];
  /** Nguồn thực tế của câu hỏi (có thể là nguồn dự phòng khi API lỗi). */
  source: string;
}

/** Một dạng bài / chủ đề ôn tập. */
export interface Topic {
  id: string;
  subject: SubjectId;
  name: string;
  /** Yêu cầu chung in ở đầu phiếu, ví dụ "Tính nhẩm". */
  instruction: string;
  grades: readonly Grade[];
  /** true nếu chủ đề lấy dữ liệu từ API bên ngoài. */
  usesApi: boolean;
  generate(context: TopicContext): Promise<GenerateResult>;
}

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string;
  description: string;
}

/** Phiếu ôn tập hoàn chỉnh, sẵn sàng hiển thị và in. */
export interface Worksheet {
  grade: Grade;
  subjectName: string;
  topicName: string;
  instruction: string;
  seed: number;
  requestedCount: number;
  questions: Question[];
  source: string;
}
