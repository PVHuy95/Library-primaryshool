import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { WorksheetView } from '@/components/WorksheetView';
import { buildWorksheet, getSubject, getTopic, parseCount, parseGrade, parseSeed } from '@/lib/catalog';
import { randomSeed } from '@/lib/random';

interface WorksheetPageProps {
  params: Promise<{ grade: string; subject: string; topic: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Kiểm tra tham số URL và trả về lớp, môn, chủ đề hợp lệ (hoặc 404). */
async function resolveParams(params: WorksheetPageProps['params']) {
  const { grade: rawGrade, subject: subjectId, topic: topicId } = await params;
  const grade = parseGrade(rawGrade);
  const subject = getSubject(subjectId);
  const topic = getTopic(subjectId, topicId);
  if (!grade || !subject || !topic || !topic.grades.includes(grade)) notFound();
  return { grade, subject, topic };
}

export async function generateMetadata({ params }: WorksheetPageProps): Promise<Metadata> {
  const { grade, subject, topic } = await resolveParams(params);
  return { title: `${topic.name} – ${subject.name} lớp ${grade} | Thư viện đề Tiểu học` };
}

export default async function WorksheetPage({ params, searchParams }: WorksheetPageProps) {
  const { grade, subject, topic } = await resolveParams(params);
  const query = await searchParams;
  const basePath = `/lop/${grade}/${subject.id}/${topic.id}`;
  const count = parseCount(query.count);
  const seed = parseSeed(query.seed);

  if (seed === null) {
    redirect(`${basePath}?seed=${randomSeed()}&count=${count}`);
  }

  const worksheet = await buildWorksheet(topic, subject, grade, seed, count);

  return (
    <>
      <nav className="breadcrumb no-print">
        <Link href="/">Trang chủ</Link> › <Link href={`/lop/${grade}`}>Lớp {grade}</Link> ›{' '}
        <span>
          {subject.name}: {topic.name}
        </span>
      </nav>
      <WorksheetView worksheet={worksheet} basePath={basePath} />
    </>
  );
}
