import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SUBJECTS, getTopics, parseGrade } from '@/lib/catalog';

interface GradePageProps {
  params: Promise<{ grade: string }>;
}

export default async function GradePage({ params }: GradePageProps) {
  const grade = parseGrade((await params).grade);
  if (!grade) notFound();

  return (
    <>
      <nav className="breadcrumb">
        <Link href="/">Trang chủ</Link> › <span>Lớp {grade}</span>
      </nav>
      <h1 className="page-title">Thư viện đề lớp {grade}</h1>

      {SUBJECTS.map((subject) => {
        const topics = getTopics(grade, subject.id);
        if (topics.length === 0) return null;
        return (
          <section key={subject.id} className={`subject-section subject-${subject.id}`}>
            <h2>
              <span aria-hidden>{subject.icon}</span> {subject.name}
            </h2>
            <div className="topic-grid">
              {topics.map((topic) => (
                <Link key={topic.id} href={`/lop/${grade}/${subject.id}/${topic.id}`} className="topic-card">
                  <span className="topic-name">{topic.name}</span>
                  <span className="topic-instruction">{topic.instruction}</span>
                  <span className={`badge ${topic.usesApi ? 'badge-api' : 'badge-local'}`}>
                    {topic.usesApi ? '🌟 Thử thách mở rộng' : '✏️ Luyện tập cơ bản'}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
