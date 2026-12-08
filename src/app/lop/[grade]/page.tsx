import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SUBJECTS, getTopics, parseGrade } from '@/lib/catalog';
import { EXAM_PERIODS } from '@/lib/constants';
import type { Semester } from '@/lib/types';

interface GradePageProps {
  params: Promise<{ grade: string }>;
}

const SEMESTERS: ReadonlyArray<{ id: Semester; label: string }> = [
  { id: 1, label: 'Học kì I' },
  { id: 2, label: 'Học kì II' },
];

export default async function GradePage({ params }: GradePageProps) {
  const grade = parseGrade((await params).grade);
  if (!grade) notFound();

  return (
    <>
      <nav className="breadcrumb">
        <Link href="/">Trang chủ</Link> › <span>Lớp {grade}</span>
      </nav>
      <h1 className="page-title">Thư viện đề lớp {grade}</h1>

      <section className="exam-panel">
        <div className="exam-panel-header">
          <h2>📝 Đề kiểm tra định kì – Lớp {grade} (Thang điểm 10)</h2>
          <p>
            Đề tổng hợp gồm cả trắc nghiệm và tự luận, bám sát phân phối chương trình Học kì I và Học kì II
            của từng môn học.
          </p>
        </div>

        <div className="semester-grid">
          {SEMESTERS.map((semester) => {
            const periods = EXAM_PERIODS.filter((period) => period.semester === semester.id);
            return (
              <div key={semester.id} className="semester-card">
                <h3 className="semester-title">{semester.label}</h3>
                {periods.map((period) => (
                  <div key={period.id} className="period-row">
                    <span className="period-name">{period.name}</span>
                    <div className="period-subjects">
                      {SUBJECTS.map((subject) => (
                        <Link
                          key={subject.id}
                          href={`/lop/${grade}/kiem-tra/${period.id}/${subject.id}`}
                          className="exam-link"
                        >
                          <span aria-hidden>{subject.icon}</span> {subject.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {SUBJECTS.map((subject) => {
        const topics = getTopics(grade, subject.id);
        if (topics.length === 0) return null;
        return (
          <section key={subject.id} className={`subject-section subject-${subject.id}`}>
            <h2>
              <span aria-hidden>{subject.icon}</span> Ôn tập chuyên đề {subject.name}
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
