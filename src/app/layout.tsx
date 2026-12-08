import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Thư viện đề Tiểu học – Ôn tập lớp 1 đến lớp 5',
  description:
    'Thư viện phiếu ôn tập miễn phí môn Toán, Tiếng Việt, Tiếng Anh cho học sinh tiểu học, tự động sinh đề mới và in ra giấy.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <header className="site-header no-print">
          <Link href="/" className="logo">
            <span aria-hidden>📚</span> Thư viện đề Tiểu học
          </Link>
          <nav className="grade-nav" aria-label="Chọn lớp">
            {[1, 2, 3, 4, 5].map((grade) => (
              <Link key={grade} href={`/lop/${grade}`}>
                Lớp {grade}
              </Link>
            ))}
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer no-print">
          Đề được sinh tự động và lấy từ các API miễn phí (Free Dictionary API, Datamuse, Open Trivia DB).
          Phụ huynh, thầy cô nên xem lại đề trước khi giao cho học sinh.
        </footer>
      </body>
    </html>
  );
}
