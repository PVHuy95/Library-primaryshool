import type { Rng } from './random';

export const GRADES = [1, 2, 3, 4, 5] as const;
export type Grade = (typeof GRADES)[number];

export type SubjectId = 'toan' | 'tieng-viet' | 'tieng-anh';

export type Semester = 1 | 2;

/** Cấp độ học tập: lớp và học kì đang học. */
export interface Level {
  grade: Grade;
  semester: Semester;
}

/** Đường thẳng hoặc đoạn thẳng trên hình vẽ minh họa. */
export interface DiagramLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
}

/** Đa giác (tam giác, tứ giác, mặt khối hộp...) trên hình vẽ minh họa. */
export interface DiagramPolygon {
  points: ReadonlyArray<readonly [number, number]>;
  fill?: string;
  dashed?: boolean;
}

/** Hình tròn trên hình vẽ minh họa. */
export interface DiagramCircle {
  cx: number;
  cy: number;
  r: number;
  fill?: string;
}

/** Điểm có chấm tròn và nhãn chữ cái (A, B, C, O, M...). */
export interface DiagramPoint {
  x: number;
  y: number;
  label?: string;
  dx?: number;
  dy?: number;
}

/** Nhãn chữ hoặc số đo cạnh (ví dụ "6 cm", "h = 4 dm"). */
export interface DiagramText {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
}

/** Kí hiệu góc vuông tại đỉnh (vx, vy) hướng về hai điểm (p1x, p1y) và (p2x, p2y). */
export interface DiagramRightAngle {
  vx: number;
  vy: number;
  p1x: number;
  p1y: number;
  p2x: number;
  p2y: number;
  size?: number;
}

/** Cung nhỏ đánh dấu góc tại đỉnh (vx, vy) từ tia p1 đến tia p2. */
export interface DiagramArc {
  vx: number;
  vy: number;
  p1x: number;
  p1y: number;
  p2x: number;
  p2y: number;
  radius?: number;
}

/** Dữ liệu hình vẽ SVG thuần JSON để hiển thị trên màn hình và in giấy A4. */
export interface GeometryFigure {
  width: number;
  height: number;
  alt: string;
  polygons?: readonly DiagramPolygon[];
  circles?: readonly DiagramCircle[];
  lines?: readonly DiagramLine[];
  rightAngles?: readonly DiagramRightAngle[];
  arcs?: readonly DiagramArc[];
  points?: readonly DiagramPoint[];
  texts?: readonly DiagramText[];
}

/** Một câu hỏi trong phiếu ôn tập. */
export interface Question {
  /** Nội dung câu hỏi (chỗ trống được thể hiện bằng dấu chấm). */
  prompt: string;
  /** Hình vẽ hình học minh họa (nếu có). */
  figure?: GeometryFigure;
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

// ---------------------------------------------------------------------------
// Đề kiểm tra định kì
// ---------------------------------------------------------------------------

export type ExamPeriodId = 'giua-ki-1' | 'cuoi-ki-1' | 'giua-ki-2' | 'cuoi-ki-2';

export interface ExamPeriod {
  id: ExamPeriodId;
  name: string;
  englishName: string;
  semester: Semester;
  isFinal: boolean;
}

export type ExamLanguage = 'vi' | 'en';

export interface ExamQuestion extends Question {
  points: number;
  /** Số dòng kẻ chấm để học sinh viết bài làm (bài giải, đoạn văn...). */
  writingLines?: number;
}

export interface ReadingText {
  title: string;
  text: string;
  /** Nguồn trích dẫn in nghiêng góc phải dưới bài đọc, ví dụ "Truyện cổ tích Việt Nam". */
  source?: string;
}

export interface ExamSection {
  /** Tiêu đề phần lớn, ví dụ "PHẦN I. TRẮC NGHIỆM (4 điểm)". */
  heading?: string;
  /** Yêu cầu của nhóm câu hỏi. */
  title: string;
  passage?: ReadingText;
  /**
   * numbered: mỗi câu hỏi là một "Câu n";
   * lettered: cả nhóm là một "Câu n", các ý đánh a), b), c)...
   */
  style: 'numbered' | 'lettered';
  questions: ExamQuestion[];
}

export interface Exam {
  grade: Grade;
  language: ExamLanguage;
  subjectName: string;
  periodName: string;
  durationMinutes: number;
  seed: number;
  sections: ExamSection[];
  note?: string;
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
