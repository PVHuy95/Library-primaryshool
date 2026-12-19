'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState, useTransition } from 'react';
import { GeometryDiagram } from '@/components/GeometryDiagram';
import { formatNumber } from '@/lib/format';
import type { Exam, ExamLanguage, ExamQuestion, ExamSection } from '@/lib/types';

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];
const SUB_LABELS = ['a', 'b', 'c', 'd', 'e', 'g'];

interface ExamViewProps {
  exam: Exam;
  basePath: string;
}

interface NumberedSection {
  section: ExamSection;
  /** Số thứ tự "Câu n" bắt đầu của section này. */
  startNumber: number;
}

function newSeed(): number {
  return Math.floor(100000 + Math.random() * 900000);
}

/** Định dạng điểm theo ngôn ngữ của đề: "0,5 điểm" hoặc "0.5 pts". */
function formatPoints(points: number, language: ExamLanguage): string {
  if (language === 'en') {
    const text = Number.isInteger(points) ? `${points}.0` : `${points}`;
    return `${text} ${points === 1 ? 'point' : 'points'}`;
  }
  return `${formatNumber(points, 2)} điểm`;
}

function formatAnswer(question: ExamQuestion): string {
  const index = question.options?.indexOf(question.answer) ?? -1;
  return index >= 0 ? `${OPTION_LABELS[index]}. ${question.answer}` : question.answer;
}

/** Đánh số thứ tự "Câu 1, Câu 2..." xuyên suốt các phần của đề kiểm tra. */
function numberSections(sections: readonly ExamSection[]): NumberedSection[] {
  let current = 1;
  return sections.map((section) => {
    const startNumber = current;
    current += section.style === 'lettered' ? 1 : section.questions.length;
    return { section, startNumber };
  });
}

function WritingLines({ count }: { count?: number }) {
  if (!count || count <= 0) return null;
  return (
    <div className="writing-lines" aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="writing-line" />
      ))}
    </div>
  );
}

/** Hiển thị đề kiểm tra định kì chuẩn mẫu trường tiểu học (kèm khung điểm & đáp án riêng trang). */
export function ExamView({ exam, basePath }: ExamViewProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showAnswers, setShowAnswers] = useState(false);
  const recentPassagesRef = useRef<{ path: string; titles: string[] }>({ path: basePath, titles: [] });

  const isEn = exam.language === 'en';
  const questionLabel = isEn ? 'Question' : 'Câu';
  const numbered = numberSections(exam.sections);
  const currentPassageTitle = exam.sections.find((s) => s.passage)?.passage?.title;

  const handleNewExam = (): void => {
    setShowAnswers(false);
    let skipParam = '';
    if (currentPassageTitle) {
      const state = recentPassagesRef.current;
      const baseTitles = state.path === basePath ? state.titles : [];
      const updated = [...baseTitles.filter((t) => t !== currentPassageTitle), currentPassageTitle].slice(-5);
      recentPassagesRef.current = { path: basePath, titles: updated };
      skipParam = `&skip=${encodeURIComponent(updated.join('|'))}`;
    }
    startTransition(() => router.push(`${basePath}?seed=${newSeed()}${skipParam}`));
  };

  return (
    <>
      <div className="toolbar no-print">
        <button type="button" className="button" onClick={handleNewExam} disabled={isPending}>
          {isPending ? '⏳ Đang tạo đề mới…' : '🔄 Tạo đề kiểm tra khác'}
        </button>
        <button type="button" className="button button-secondary" onClick={() => setShowAnswers((v) => !v)}>
          {showAnswers ? '🙈 Ẩn đáp án & biểu điểm' : '👀 Xem đáp án & biểu điểm'}
        </button>
        <button type="button" className="button button-secondary" onClick={() => window.print()}>
          🖨️ In đề kiểm tra{showAnswers ? ' + đáp án' : ''}
        </button>
      </div>

      <article className={`paper exam-paper ${isPending ? 'is-loading' : ''}`}>
        <div className="paper-fields">
          <span>{isEn ? 'School: ……………………………………' : 'Trường Tiểu học: …………………………'}</span>
          <span>{isEn ? 'Full name: …………………………………' : 'Họ và tên: …………………………………'}</span>
          <span>{isEn ? `Class: ${exam.grade}……` : `Lớp: ${exam.grade}……`}</span>
        </div>

        <header className="paper-header exam-header">
          <h1>
            {isEn
              ? `${exam.periodName.toUpperCase()} – ENGLISH (GRADE ${exam.grade})`
              : `ĐỀ ${exam.periodName.toUpperCase()} – MÔN ${exam.subjectName.toUpperCase()} LỚP ${exam.grade}`}
          </h1>
          <p className="paper-topic">
            {isEn
              ? `Time allowed: ${exam.durationMinutes} minutes · Test code: ${exam.seed}`
              : `Thời gian làm bài: ${exam.durationMinutes} phút (không kể thời gian phát đề) · Mã đề: ${exam.seed}`}
          </p>
        </header>

        <div className="score-box">
          <div className="score-cell">
            <strong>{isEn ? 'Score' : 'Điểm'}</strong>
          </div>
          <div className="comment-cell">
            <strong>{isEn ? 'Teacher’s comments' : 'Lời nhận xét của thầy, cô giáo'}</strong>
          </div>
        </div>

        {numbered.map(({ section, startNumber }, sectionIndex) => {
          const sectionPoints = section.questions.reduce((sum, q) => sum + q.points, 0);
          return (
            <section key={sectionIndex} className="exam-section">
              {section.heading && <h2 className="exam-part-heading">{section.heading}</h2>}

              {section.style === 'lettered' ? (
                <div className="question">
                  <p className="question-prompt">
                    <strong>
                      {questionLabel} {startNumber} ({formatPoints(sectionPoints, exam.language)}):
                    </strong>{' '}
                    {section.title}
                  </p>
                  <ul className="lettered-grid">
                    {section.questions.map((question, qIndex) => (
                      <li key={qIndex}>
                        <strong>{SUB_LABELS[qIndex]})</strong> {question.prompt}
                        {question.figure && <GeometryDiagram figure={question.figure} />}
                        <WritingLines count={question.writingLines} />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <>
                  <p className="paper-instruction">{section.title}</p>
                  {section.passage && (
                    <div className="reading-box">
                      <h3 className="reading-title">{section.passage.title}</h3>
                      <p className="reading-text">{section.passage.text}</p>
                      {section.passage.source && <p className="reading-source">({section.passage.source})</p>}
                    </div>
                  )}
                  <div className="exam-question-list">
                    {section.questions.map((question, qIndex) => (
                      <div key={qIndex} className="question">
                        <p className="question-prompt">
                          <strong>
                            {questionLabel} {startNumber + qIndex} ({formatPoints(question.points, exam.language)}):
                          </strong>{' '}
                          {question.prompt}
                        </p>
                        {question.figure && <GeometryDiagram figure={question.figure} />}
                        {question.options && (
                          <ul className="option-list">
                            {question.options.map((option, optIndex) => (
                              <li key={option}>
                                <strong>{OPTION_LABELS[optIndex]}.</strong> {option}
                              </li>
                            ))}
                          </ul>
                        )}
                        <WritingLines count={question.writingLines} />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          );
        })}
      </article>

      {showAnswers && (
        <section className="paper answer-key">
          <h2>
            {isEn
              ? `ANSWER KEY & GRADING GUIDE – ${exam.periodName} (Grade ${exam.grade}, Code ${exam.seed})`
              : `ĐÁP ÁN & BIỂU ĐIỂM – ${exam.periodName} môn ${exam.subjectName} (Lớp ${exam.grade}, mã đề ${exam.seed})`}
          </h2>
          <div className="exam-answer-list">
            {numbered.map(({ section, startNumber }, sectionIndex) =>
              section.style === 'lettered' ? (
                <div key={sectionIndex} className="exam-answer-item">
                  <strong>
                    {questionLabel} {startNumber} ({formatPoints(
                      section.questions.reduce((s, q) => s + q.points, 0),
                      exam.language,
                    )}):
                  </strong>{' '}
                  {section.questions
                    .map((q, idx) => `${SUB_LABELS[idx]}) ${formatAnswer(q)} (${formatPoints(q.points, exam.language)})`)
                    .join('  ·  ')}
                </div>
              ) : (
                section.questions.map((question, qIndex) => (
                  <div key={`${sectionIndex}-${qIndex}`} className="exam-answer-item">
                    <strong>
                      {questionLabel} {startNumber + qIndex} ({formatPoints(question.points, exam.language)}):
                    </strong>{' '}
                    {formatAnswer(question)}
                  </div>
                ))
              ),
            )}
          </div>
        </section>
      )}
    </>
  );
}
