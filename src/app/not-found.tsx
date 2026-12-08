import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Không tìm thấy trang 🙈</h1>
      <p>Dạng bài này không tồn tại hoặc không dành cho lớp đã chọn.</p>
      <Link href="/" className="button">
        Về trang chủ
      </Link>
    </section>
  );
}
