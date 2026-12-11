'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { GeometryDiagram } from '@/components/GeometryDiagram';
import { COUNT_OPTIONS } from '@/lib/constants';
import type { Question, Worksheet } from '@/lib/types';

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];

interface WorksheetViewProps {
  worksheet: Worksheet;
  basePath: string;
}

/** Đáp án hiển thị cho một câu: "B. con mèo" với trắc nghiệm, nguyên văn với tự luận. */
function formatAnswer(question: Question): string {
  const index = question.options?.indexOf(question.answer) ?? -1;
  return index >= 0 ? `${OPTION_LABELS[index]}. ${question.answer}` : question.answer;
}

function newSeed(): number {
  return Math.floor(100000 + Math.random() * 900000);
}

/** Phiếu ôn tập: thanh công cụ (đổi đề, số câu, đáp án, in) và nội dung phiếu. */
export function WorksheetView({ worksheet, basePath }: WorksheetViewProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showAnswers, setShowAnswers] = useState(false);

  const navigate = (seed: number, count: number): void => {
    setShowAnswers(false);
    startTransition(() => router.push(`${basePath}?seed=${seed}&count=${count}`));
  };

  const { questions } = worksheet;

  return (
    <>
      <div className="toolbar no-print">
        <button type="button" className="button" onClick={() => navigate(newSeed(), worksheet.requestedCount)} disabled={isPending}>
          {isPending ? '⏳ Đang tạo đề…' : '🔄 Tạo đề khác'}
        </button>
        <label className="count-select">
          Số câu:
          <select
            value={worksheet.requestedCount}
            onChange={(event) => navigate(worksheet.seed, Number(event.target.value))}
            disabled={isPending}
          >
            {COUNT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option} câu
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="button button-secondary" onClick={() => setShowAnswers((value) => !value)}>
          {showAnswers ? '🙈 Ẩn đáp án' : '👀 Xem đáp án'}
        </button>
        <button type="button" className="button button-secondary" onClick={() => window.print()}>
          🖨️ In phiếu{showAnswers ? ' + đáp án' : ''}
        </button>
      </div>

      <article className={`paper ${isPending ? 'is-loading' : ''}`}>
        <div className="paper-fields">
          <span>Họ và tên: ……………………………………………</span>
          <span>Lớp: ……………</span>
          <span>Ngày: ……/……/………</span>
        </div>
        <header className="paper-header">
          <h1>
            PHIẾU ÔN TẬP MÔN {worksheet.subjectName.toUpperCase()} – LỚP {worksheet.grade}
          </h1>
          <p className="paper-topic">
            {worksheet.topicName} · Mã đề: {worksheet.seed}
          </p>
        </header>

        <p className="paper-instruction">{worksheet.instruction}</p>

        {questions.length < worksheet.requestedCount && (
          <p className="paper-note no-print">
            Kho câu hỏi của dạng bài này hiện có {questions.length} câu khác nhau.
          </p>
        )}

        <ol className="question-list">
          {questions.map((question, index) => (
            <li key={index} className="question">
              <p className="question-prompt">{question.prompt}</p>
              {question.figure && <GeometryDiagram figure={question.figure} />}
              {question.options && (
                <ul className="option-list">
                  {question.options.map((option, optionIndex) => (
                    <li key={option}>
                      <strong>{OPTION_LABELS[optionIndex]}.</strong> {option}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <p className="paper-source">Nguồn đề: {worksheet.source}</p>
      </article>

      {showAnswers && (
        <section className="paper answer-key">
          <h2>
            ĐÁP ÁN – {worksheet.topicName} (Lớp {worksheet.grade}, mã đề {worksheet.seed})
          </h2>
          <ol className="answer-list">
            {questions.map((question, index) => (
              <li key={index}>{formatAnswer(question)}</li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
