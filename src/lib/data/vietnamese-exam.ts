/**
 * Ngân hàng bài đọc hiểu (nạp từ file JSON `vietnamese-passages.json` để dễ chỉnh sửa/bổ sung)
 * và đề Tập làm văn bám sát chương trình SGK Tiếng Việt – Kết nối tri thức với cuộc sống.
 */
import type { Rng } from '../random';
import type { ExamPeriod, Grade, Semester } from '../types';
import rawPassages from './vietnamese-passages.json';

/** [câu hỏi, đáp án đúng, phương án sai 1, phương án sai 2, phương án sai 3]. */
export type ReadingChoice = readonly [string, string, string, string, string];

/** [câu hỏi tự luận đọc hiểu, gợi ý đáp án chấm]. */
export type OpenReadingItem = readonly [string, string];

export type PassageScope = 'midterm' | 'final' | 'both';

export interface ReadingPassage {
  grade: Grade;
  semester: Semester;
  /** Phạm vi kiểm tra: giữa kì, cuối kì, hoặc dùng chung cả học kì. */
  period: PassageScope;
  /** Chủ điểm tương ứng trong SGK Tiếng Việt – Kết nối tri thức. */
  theme: string;
  title: string;
  source: string;
  text: string;
  questions: readonly ReadingChoice[];
  openQuestions: readonly OpenReadingItem[];
}

export const READING_PASSAGES = rawPassages as unknown as readonly ReadingPassage[];

/**
 * Chọn bài đọc phù hợp với khối lớp và kì kiểm tra:
 * - Giữa kì: chỉ lấy các bài thuộc nửa đầu học kì (`midterm` hoặc `both`).
 * - Cuối kì: ôn toàn bộ học kì, ưu tiên các bài nửa cuối học kì (`final`, `both`).
 * - Loại trừ các bài vừa xem (`excludedTitles`) để bấm "Tạo đề khác" không bị lặp bài.
 */
export function pickReadingPassage(
  grade: Grade,
  period: ExamPeriod,
  rng: Rng,
  excludedTitles?: ReadonlySet<string>,
): ReadingPassage {
  const inSemester = READING_PASSAGES.filter((p) => p.grade === grade && p.semester === period.semester);
  const withoutExcluded = (list: readonly ReadingPassage[]): ReadingPassage[] =>
    excludedTitles && excludedTitles.size > 0
      ? list.filter((p) => !excludedTitles.has(p.title))
      : [...list];

  if (!period.isFinal) {
    const midtermPool = inSemester.filter((p) => p.period !== 'final');
    const freshMidterm = withoutExcluded(midtermPool);
    if (freshMidterm.length > 0) return rng.pick(freshMidterm);
    const freshSemester = withoutExcluded(inSemester);
    return rng.pick(freshSemester.length > 0 ? freshSemester : midtermPool.length > 0 ? midtermPool : inSemester);
  }

  const finalPreferred = inSemester.filter((p) => p.period !== 'midterm');
  const freshPreferred = withoutExcluded(finalPreferred);
  const freshAll = withoutExcluded(inSemester);
  if (freshPreferred.length > 0 && (rng.bool(0.75) || freshAll.length === freshPreferred.length)) {
    return rng.pick(freshPreferred);
  }
  if (freshAll.length > 0) return rng.pick(freshAll);
  return rng.pick(finalPreferred.length > 0 && rng.bool(0.75) ? finalPreferred : inSemester);
}

/** Đề Viết / Tập làm văn bám theo yêu cầu từng học kì của bộ Kết nối tri thức. */
export const WRITING_PROMPTS: Record<Grade, Record<Semester, readonly string[]>> = {
  1: {
    1: [
      'Viết 1–2 câu giới thiệu về bản thân em (tên, tuổi, lớp học).',
      'Viết 1–2 câu nói về một con vật nuôi mà em yêu thích.',
      'Viết 1–2 câu nói về món đồ dùng học tập gắn bó với em.',
      'Viết 1–2 câu kể về việc tốt em đã làm giúp bố mẹ ở nhà.',
    ],
    2: [
      'Viết 2–3 câu kể về người bạn thân ngồi cùng lớp với em.',
      'Viết 2–3 câu nói về tình cảm của em đối với mẹ hoặc cô giáo.',
      'Viết 2–3 câu nói về một loài cây hoặc loài hoa ở sân trường em.',
      'Viết 2–3 câu kể về điều em mong thích nhất trong kì nghỉ hè sắp tới.',
    ],
  },
  2: {
    1: [
      'Viết đoạn văn (4–5 câu) kể lại một việc làm tốt của em ở trường hoặc ở nhà.',
      'Viết đoạn văn (4–5 câu) giới thiệu một đồ dùng học tập thân thiết của em.',
      'Viết đoạn văn (4–5 câu) kể về ông bà hoặc cha mẹ của em.',
      'Viết đoạn văn (4–5 câu) nói về tình cảm của em với thầy giáo hoặc cô giáo.',
      'Viết đoạn văn (4–5 câu) kể về một buổi học hoặc giờ ra chơi vui vẻ ở trường em.',
      'Viết đoạn văn (4–5 câu) kể về người bạn thân ngồi cùng bàn với em.',
      'Viết đoạn văn (4–5 câu) giới thiệu góc học tập gọn gàng của em ở nhà.',
      'Viết đoạn văn (4–5 câu) kể về những việc em làm để giúp đỡ gia đình vào ngày cuối tuần.',
    ],
    2: [
      'Viết đoạn văn (4–5 câu) tả một món đồ chơi mà em yêu thích nhất.',
      'Viết đoạn văn (4–5 câu) kể về một con vật nuôi đáng yêu mà em biết.',
      'Viết đoạn văn (4–5 câu) giới thiệu về mùa em thích nhất trong bốn mùa Xuân, Hạ, Thu, Đông.',
      'Viết đoạn văn (4–5 câu) kể về một chuyến đi chơi đáng nhớ của em cùng gia đình.',
      'Viết đoạn văn (4–5 câu) tả một loài cây hoặc loài hoa ở sân trường hoặc vườn nhà em.',
      'Viết đoạn văn (4–5 câu) kể về những việc em và các bạn đã làm để giữ gìn trường lớp xanh – sạch – đẹp.',
      'Viết đoạn văn (4–5 câu) kể về không khí chuẩn bị đón Tết ở gia đình em.',
      'Viết đoạn văn (4–5 câu) giới thiệu một cảnh đẹp ở quê hương hoặc nơi em đang sống.',
    ],
  },
  3: {
    1: [
      'Viết đoạn văn (5–7 câu) kể lại kỉ niệm đáng nhớ trong ngày khai trường của em.',
      'Viết đoạn văn (5–7 câu) nêu tình cảm, cảm xúc của em đối với ông bà hoặc cha mẹ.',
      'Viết đoạn văn (5–7 câu) kể về một người hàng xóm tốt bụng mà em quý mến.',
      'Viết đoạn văn (5–7 câu) giới thiệu góc học tập hoặc ngôi nhà thân thương của em.',
    ],
    2: [
      'Viết đoạn văn (5–7 câu) kể lại một ngày hội truyền thống hoặc buổi văn nghệ mà em được xem.',
      'Viết đoạn văn (5–7 câu) tả một cảnh đẹp thiên nhiên trên đất nước Việt Nam mà em yêu thích.',
      'Viết đoạn văn (5–7 câu) nêu lí do em yêu thích một nhân vật trong câu chuyện cổ tích đã đọc.',
      'Viết đoạn văn (5–7 câu) nêu những việc học sinh nên làm để bảo vệ môi trường xanh – sạch – đẹp.',
    ],
  },
  4: {
    1: [
      'Viết bài văn kể lại một câu chuyện em đã đọc hoặc đã nghe ca ngợi lòng trung thực hoặc tinh thần hiếu học.',
      'Viết đoạn văn nêu tình cảm, cảm xúc của em về một nhân vật có nghị lực vượt khó vươn lên.',
      'Viết bài văn kể lại một trải nghiệm đáng nhớ của em cùng bạn bè hoặc người thân.',
      'Viết đoạn văn tưởng tượng thêm đoạn kết mới cho một câu chuyện cổ tích hoặc ngụ ngôn mà em yêu thích.',
    ],
    2: [
      'Viết bài văn miêu tả một cây bóng mát ở sân trường hoặc một cây ăn quả ở vườn nhà em.',
      'Viết bài văn miêu tả một con vật thông minh, gần gũi với cuộc sống con người.',
      'Viết đoạn văn nêu tình cảm, cảm xúc của em về một danh nhân lịch sử có công với đất nước.',
      'Viết bài văn thuật lại một hoạt động ý nghĩa ở trường em (ví dụ: Tết trồng cây, ngày hội đọc sách).',
    ],
  },
  5: {
    1: [
      'Viết bài văn tả cảnh ngôi trường thân yêu của em vào buổi sáng trước giờ vào lớp.',
      'Viết bài văn kể sáng tạo một câu chuyện đã đọc về tấm gương hiếu học bằng lời của một nhân vật.',
      'Viết đoạn văn bày tỏ lòng biết ơn, tình cảm sâu sắc của em đối với thầy cô giáo dưới mái trường tiểu học.',
      'Viết bài văn tả một cơn mưa rào hoặc cảnh buổi bình minh trên quê hương em.',
    ],
    2: [
      'Viết bài văn tả một người thân trong gia đình hoặc một người lao động mà em luôn kính trọng.',
      'Viết bài văn tả một danh lam thắng cảnh hoặc cảnh đẹp quê hương đất nước Việt Nam.',
      'Viết đoạn văn nêu ý kiến tán thành một hoạt động giàu ý nghĩa (ví dụ: Giờ Trái Đất, tiết kiệm năng lượng, đền ơn đáp nghĩa).',
      'Viết bài văn kể lại một kỉ niệm sâu sắc khó quên của tuổi học trò dưới mái trường tiểu học.',
    ],
  },
};

/** Gợi ý chấm phần Tập làm văn theo lớp. */
export const WRITING_RUBRICS: Record<Grade, string> = {
  1: 'Viết đúng yêu cầu, đủ số câu, câu đúng chính tả, chữ viết rõ ràng.',
  2: 'Đúng nội dung đề; đủ 4–5 câu, câu văn rõ ý, biết dùng dấu chấm, dấu phẩy phù hợp; chữ viết sạch, ít lỗi chính tả.',
  3: 'Đoạn văn đúng chủ đề, đủ 5–7 câu, có câu mở đoạn và câu kết đoạn; dùng từ gợi tả, có cảm xúc; ít lỗi chính tả.',
  4: 'Bài viết đủ bố cục 3 phần (mở bài, thân bài, kết bài); nội dung đúng trọng tâm, chi tiết sinh động; biết dùng hình ảnh so sánh, nhân hóa; trình bày sạch đẹp.',
  5: 'Bài viết đủ bố cục 3 phần cân đối, nội dung giàu hình ảnh và cảm xúc chân thực; liên kết câu chặt chẽ, dùng từ tinh tế; chữ viết sạch đẹp, đúng chính tả.',
};
