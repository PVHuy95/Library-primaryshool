import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ExamView } from '@/components/ExamView';
import { SUBJECTS, getSubject, parseGrade, parseSeed } from '@/lib/catalog';
import { EXAM_PERIODS, buildExam, getExamPeriod } from '@/lib/exams';
import { randomSeed } from '@/lib/random';

interface ExamPageProps {
  params: Promise<{ grade: string; period: string; subject: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function resolveExamParams(params: ExamPageProps['params']) {
  const { grade: rawGrade, period: periodId, subject: subjectId } = await params;
  const grade = parseGrade(rawGrade);
  const period = getExamPeriod(periodId);
  const subject = getSubject(subjectId);
  if (!grade || !period || !subject) notFound();
  return { grade, period, subject };
}

export async function generateMetadata({ params }: ExamPageProps): Promise<Metadata> {
  const { grade, period, subject } = await resolveExamParams(params);
  return { title: `${period.name} – ${subject.name} lớp ${grade} | Thư viện đề Tiểu học` };
}

export default async function ExamPage({ params, searchParams }: ExamPageProps) {
  const { grade, period, subject } = await resolveExamParams(params);
  const query = await searchParams;
  const basePath = `/lop/${grade}/kiem-tra/${period.id}/${subject.id}`;
  const seed = parseSeed(query.seed);

  if (seed === null) {
    redirect(`${basePath}?seed=${randomSeed()}`);
  }

  const rawSkip = typeof query.skip === 'string' ? query.skip : '';
  const excludedPassages = rawSkip
    ? new Set(
        rawSkip
          .split('|')
          .map((item) => item.trim())
          .filter(Boolean)
          .slice(0, 8),
      )
    : undefined;

  const exam = buildExam(subject, grade, period, seed, excludedPassages);

  return (
    <>
      <nav className="breadcrumb no-print">
        <Link href="/">Trang chủ</Link> › <Link href={`/lop/${grade}`}>Lớp {grade}</Link> ›{' '}
        <span>
          {period.name} – {subject.name}
        </span>
      </nav>

      <div className="exam-switcher no-print">
        <div className="switcher-group">
          <span className="switcher-label">Kì kiểm tra:</span>
          {EXAM_PERIODS.map((item) => (
            <Link
              key={item.id}
              href={`/lop/${grade}/kiem-tra/${item.id}/${subject.id}`}
              className={`pill ${item.id === period.id ? 'pill-active' : ''}`}
            >
              {item.name.replace('Kiểm tra ', '')}
            </Link>
          ))}
        </div>
        <div className="switcher-group">
          <span className="switcher-label">Môn:</span>
          {SUBJECTS.map((item) => (
            <Link
              key={item.id}
              href={`/lop/${grade}/kiem-tra/${period.id}/${item.id}`}
              className={`pill ${item.id === subject.id ? 'pill-active' : ''}`}
            >
              <span aria-hidden>{item.icon}</span> {item.name}
            </Link>
          ))}
        </div>
      </div>

      <ExamView exam={exam} basePath={basePath} />
    </>
  );
}
