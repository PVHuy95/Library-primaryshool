/**
 * Kiểm tra toàn bộ bộ sinh đề: mọi chủ đề × mọi lớp × nhiều mã đề.
 * Chạy: npm run check:generators          (tất cả chủ đề)
 *       npm run check:generators -- --api (chỉ các chủ đề dùng API, cần mạng)
 */
import { SUBJECTS, TOPICS } from '../src/lib/catalog';
import { vocabularyUpTo } from '../src/lib/data/english';
import { EXAM_PERIODS, buildExam, totalExamPoints } from '../src/lib/exams';
import { createRng } from '../src/lib/random';
import { GRADES, type Question, type SubjectId } from '../src/lib/types';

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

function validate(question: Question, subject: SubjectId): string | null {
  const text = [question.prompt, question.answer, ...(question.options ?? [])].join(' | ');
  if (/NaN|undefined|Infinity|null/.test(text)) return `Giá trị lỗi: ${text}`;
  if (!question.prompt.trim() || !question.answer.trim()) return `Thiếu nội dung: ${text}`;
  if (subject === 'tieng-anh' && VIETNAMESE_CHARS.test(text)) {
    return `Câu hỏi Tiếng Anh có chứa tiếng Việt: ${text}`;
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
                if (prompts.has(q.prompt)) {
                  errors++;
                  console.error(`  ✗ Trùng câu hỏi trong đề ${subject.id} lớp ${grade} ${period.id} seed ${seed}: ${q.prompt}`);
                }
                prompts.add(q.prompt);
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

async function main(): Promise<void> {
  let errors = validateEnglishData();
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
