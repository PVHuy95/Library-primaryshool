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
          Chọn lớp để luyện tập theo chuyên đề hoặc tạo <strong>đề kiểm tra Giữa kì &amp; Cuối kì (Học kì I, II)</strong>{' '}
          thang điểm 10 chuẩn chương trình tiểu học. In ra giấy A4 kèm đáp án ở trang riêng.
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
              <span className="grade-meta">{topicCount} chuyên đề · 4 kì kiểm tra</span>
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
