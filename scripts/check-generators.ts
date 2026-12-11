/**
 * Kiểm tra toàn bộ bộ sinh đề: mọi chủ đề × mọi lớp × nhiều mã đề.
 * Chạy: npm run check:generators          (tất cả chủ đề)
 *       npm run check:generators -- --api (chỉ các chủ đề dùng API, cần mạng)
 */
import { SUBJECTS, TOPICS } from '../src/lib/catalog';
import { vocabularyUpTo } from '../src/lib/data/english';
import { READING_PASSAGES } from '../src/lib/data/vietnamese-exam';
import { EXAM_PERIODS, buildExam, totalExamPoints } from '../src/lib/exams';
import { createRng } from '../src/lib/random';
import { GRADES, type GeometryFigure, type Question, type Semester, type SubjectId } from '../src/lib/types';

const SEEDS_PER_CASE = 40;
const COUNT = 30;
const VIETNAMESE_CHARS =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

function validateEnglishData(): number {
  let errors = 0;
  for (const item of vocabularyUpTo(5)) {
    const wordLeak = new RegExp(`\\b${item.en}s?\\b`, 'i');
    if (wordLeak.test(item.clue)) {
      errors++;
      console.error(`  ✗ Clue lộ đáp án "${item.en}": ${item.clue}`);
    }
    if (!item.sentence.includes(`[${item.en}]`)) {
      errors++;
      console.error(`  ✗ Sentence thiếu [${item.en}]: ${item.sentence}`);
    }
    const stripped = item.sentence.replace(`[${item.en}]`, '');
    if (wordLeak.test(stripped)) {
      errors++;
      console.error(`  ✗ Sentence lặp lại đáp án "${item.en}": ${item.sentence}`);
    }
    if (VIETNAMESE_CHARS.test(`${item.en} ${item.clue} ${item.sentence}`)) {
      errors++;
      console.error(`  ✗ Dữ liệu tiếng Anh lẫn tiếng Việt: ${item.en}`);
    }
  }
  return errors;
}

function validateFigure(figure: GeometryFigure): string | null {
  if (!Number.isFinite(figure.width) || !Number.isFinite(figure.height) || figure.width <= 0 || figure.height <= 0) {
    return `Kích thước hình vẽ không hợp lệ: ${figure.width}x${figure.height}`;
  }
  if (!figure.alt.trim()) return 'Hình vẽ thiếu mô tả alt';

  const elementCount =
    (figure.polygons?.length ?? 0) +
    (figure.circles?.length ?? 0) +
    (figure.lines?.length ?? 0) +
    (figure.points?.length ?? 0);
  if (elementCount === 0) return 'Hình vẽ rỗng';

  const inBounds = (x: number, y: number): boolean =>
    Number.isFinite(x) && Number.isFinite(y) && x >= -10 && x <= figure.width + 10 && y >= -10 && y <= figure.height + 10;

  for (const poly of figure.polygons ?? []) {
    if (poly.points.some(([x, y]) => !inBounds(x, y))) return `Đa giác tràn khung: ${figure.alt}`;
  }
  for (const circle of figure.circles ?? []) {
    if (!inBounds(circle.cx - circle.r, circle.cy - circle.r) || !inBounds(circle.cx + circle.r, circle.cy + circle.r)) {
      return `Hình tròn tràn khung: ${figure.alt}`;
    }
  }
  for (const line of figure.lines ?? []) {
    if (!inBounds(line.x1, line.y1) || !inBounds(line.x2, line.y2)) return `Đoạn thẳng tràn khung: ${figure.alt}`;
  }
  for (const point of figure.points ?? []) {
    if (!inBounds(point.x, point.y)) return `Điểm tràn khung: ${figure.alt}`;
  }
  return null;
}

function validate(question: Question, subject: SubjectId): string | null {
  const text = [question.prompt, question.answer, ...(question.options ?? [])].join(' | ');
  if (/NaN|undefined|Infinity|null/.test(text)) return `Giá trị lỗi: ${text}`;
  if (!question.prompt.trim() || !question.answer.trim()) return `Thiếu nội dung: ${text}`;
  if (subject === 'tieng-anh' && VIETNAMESE_CHARS.test(text)) {
    return `Câu hỏi Tiếng Anh có chứa tiếng Việt: ${text}`;
  }
  if (question.figure) {
    const figureProblem = validateFigure(question.figure);
    if (figureProblem) return figureProblem;
  }
  if (question.options) {
    if (!question.options.includes(question.answer)) return `Đáp án không nằm trong phương án: ${text}`;
    if (new Set(question.options).size !== question.options.length) return `Phương án trùng: ${text}`;
    if (question.options.length < 2) return `Quá ít phương án: ${text}`;
  }
  return null;
}

function validateAllExams(): number {
  let errors = 0;
  let checked = 0;
  for (const grade of GRADES) {
    for (const period of EXAM_PERIODS) {
      for (const subject of SUBJECTS) {
        let sampleCount = 0;
        for (let seed = 1; seed <= 30; seed++) {
          checked++;
          try {
            const exam = buildExam(subject, grade, period, seed);
            const points = totalExamPoints(exam);
            if (points !== 10) {
              errors++;
              console.error(`  ✗ Đề ${subject.id} lớp ${grade} ${period.id} seed ${seed}: tổng điểm = ${points} (khác 10)`);
            }
            const prompts = new Set<string>();
            for (const section of exam.sections) {
              const sectionMeta = [
                section.heading ?? '',
                section.title,
                section.passage?.title ?? '',
                section.passage?.text ?? '',
              ].join(' ');
              if (subject.id === 'tieng-anh' && VIETNAMESE_CHARS.test(sectionMeta)) {
                errors++;
                console.error(`  ✗ Đề Tiếng Anh lẫn tiếng Việt (${period.id} lớp ${grade}): ${sectionMeta}`);
              }
              for (const q of section.questions) {
                const problem = validate(q, subject.id);
                if (problem) {
                  errors++;
                  console.error(`  ✗ Đề ${subject.id} lớp ${grade} ${period.id} seed ${seed}: ${problem}`);
                }
                const promptKey = `${q.prompt}|${q.figure?.alt ?? ''}`;
                if (prompts.has(promptKey)) {
                  errors++;
                  console.error(`  ✗ Trùng câu hỏi trong đề ${subject.id} lớp ${grade} ${period.id} seed ${seed}: ${q.prompt}`);
                }
                prompts.add(promptKey);
              }
            }
            if (subject.id === 'toan') {
              const hasFigure = exam.sections.some((s) => s.questions.some((q) => Boolean(q.figure)));
              if (!hasFigure) {
                errors++;
                console.error(`  ✗ Đề Toán lớp ${grade} ${period.id} seed ${seed} thiếu câu hỏi Hình học có hình vẽ`);
              }
            }
            if (seed === 1) {
              sampleCount = exam.sections.reduce((sum, s) => sum + s.questions.length, 0);
            }
          } catch (error) {
            errors++;
            console.error(`  ✗ Lỗi sinh đề ${subject.id} lớp ${grade} ${period.id} seed ${seed}: ${(error as Error).message}`);
          }
        }
        console.log(`✓ exam/${period.id}/${subject.id} lớp ${grade}: 10/10 điểm · ${sampleCount} ý câu hỏi`);
      }
    }
  }
  console.log(`Đã kiểm tra ${checked} đề kiểm tra định kì (60 cấu trúc × 30 mã đề).`);
  return errors;
}

function validateVietnamesePassages(): number {
  let errors = 0;
  const titles = new Set<string>();
  for (const passage of READING_PASSAGES) {
    if (titles.has(passage.title)) {
      errors++;
      console.error(`  ✗ Trùng tiêu đề bài đọc: ${passage.title}`);
    }
    titles.add(passage.title);
    if (!passage.text.trim() || !passage.source.trim()) {
      errors++;
      console.error(`  ✗ Bài đọc thiếu nội dung hoặc nguồn: ${passage.title}`);
    }
    if (passage.questions.length < 4) {
      errors++;
      console.error(`  ✗ Bài đọc "${passage.title}" có ít hơn 4 câu trắc nghiệm`);
    }
    for (const tuple of passage.questions) {
      if (tuple.length !== 5 || tuple.some((item) => !item.trim())) {
        errors++;
        console.error(`  ✗ Câu hỏi trắc nghiệm lỗi ở bài "${passage.title}": ${tuple.join(' | ')}`);
      }
      const options = tuple.slice(1);
      if (new Set(options).size !== options.length) {
        errors++;
        console.error(`  ✗ Phương án trùng nhau ở bài "${passage.title}": ${tuple.join(' | ')}`);
      }
    }
    if (passage.openQuestions.length < 1 || passage.openQuestions.some(([q, a]) => !q.trim() || !a.trim())) {
      errors++;
      console.error(`  ✗ Câu hỏi tự luận lỗi ở bài "${passage.title}"`);
    }
  }
  const semesters: readonly Semester[] = [1, 2];
  for (const grade of GRADES) {
    for (const semester of semesters) {
      const list = READING_PASSAGES.filter((p) => p.grade === grade && p.semester === semester);
      if (list.length < 4) {
        errors++;
        console.error(`  ✗ Lớp ${grade} HK${semester} có quá ít bài đọc (${list.length})`);
      }
    }
  }
  console.log(`Đã kiểm tra ${READING_PASSAGES.length} bài đọc Tiếng Việt (bộ Kết nối tri thức & kho dân gian).`);
  return errors;
}

async function main(): Promise<void> {
  let errors = validateEnglishData() + validateVietnamesePassages();
  const apiOnly = process.argv.includes('--api');
  if (!apiOnly) {
    errors += validateAllExams();
  }
  for (const topic of TOPICS.filter((item) => !apiOnly || item.usesApi)) {
    if (topic.subject === 'tieng-anh' && VIETNAMESE_CHARS.test(topic.instruction)) {
      errors++;
      console.error(`  ✗ Instruction Tiếng Anh có chứa tiếng Việt (${topic.id}): ${topic.instruction}`);
    }
    for (const grade of topic.grades) {
      const seeds = topic.usesApi ? 2 : SEEDS_PER_CASE;
      let minCount = Infinity;
      let sample: Question | undefined;
      for (let seed = 1; seed <= seeds; seed++) {
        try {
          const { questions, source } = await topic.generate({ grade, count: COUNT, rng: createRng(seed) });
          minCount = Math.min(minCount, questions.length);
          sample ??= questions[0];
          if (seed === 1 && topic.usesApi) console.log(`    nguồn: ${source}`);
          for (const question of questions) {
            const problem = validate(question, topic.subject);
            if (problem) {
              errors++;
              console.error(`  ✗ ${topic.id} lớp ${grade} seed ${seed}: ${problem}`);
            }
            if ((topic.id === 'hinh-hoc-truc-quan' || topic.id === 'hinh-hoc') && !question.figure) {
              errors++;
              console.error(`  ✗ ${topic.id} lớp ${grade} seed ${seed}: thiếu hình vẽ minh họa`);
            }
          }
        } catch (error) {
          errors++;
          console.error(`  ✗ ${topic.id} lớp ${grade} seed ${seed}: ${(error as Error).message}`);
        }
      }
      console.log(
        `✓ ${topic.subject}/${topic.id} lớp ${grade}: tối thiểu ${minCount}/${COUNT} câu · ví dụ: ${sample?.prompt} → ${sample?.answer}`,
      );
    }
  }
  console.log(errors === 0 ? '\nTất cả bộ sinh đề hoạt động tốt.' : `\nCó ${errors} lỗi.`);
  process.exitCode = errors === 0 ? 0 : 1;
}

void main();
