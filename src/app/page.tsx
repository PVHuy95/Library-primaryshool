import Link from 'next/link';
import { SUBJECTS, TOPICS } from '@/lib/catalog';
import { GRADES } from '@/lib/types';

const GRADE_MASCOTS = ['🐣', '🐰', '🦊', '🐼', '🦁'];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Ôn tập vui mỗi ngày 🎒</h1>
        <p>
          Chọn lớp, chọn môn và dạng bài – hệ thống tự tạo phiếu ôn tập mới mỗi lần bấm. In ra giấy để các
          con tự làm, đáp án in riêng ở trang cuối cho phụ huynh.
        </p>
      </section>

      <section className="grade-grid" aria-label="Danh sách lớp">
        {GRADES.map((grade, index) => {
          const topicCount = TOPICS.filter((topic) => topic.grades.includes(grade)).length;
          return (
            <Link key={grade} href={`/lop/${grade}`} className={`grade-card grade-${grade}`}>
              <span className="grade-mascot" aria-hidden>
                {GRADE_MASCOTS[index]}
              </span>
              <span className="grade-title">Lớp {grade}</span>
              <span className="grade-meta">{topicCount} dạng bài</span>
            </Link>
          );
        })}
      </section>

      <section className="subject-intro">
        {SUBJECTS.map((subject) => (
          <div key={subject.id} className="subject-intro-item">
            <span aria-hidden>{subject.icon}</span>
            <div>
              <strong>{subject.name}</strong>
              <p>{subject.description}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
