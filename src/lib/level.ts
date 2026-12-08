/**
 * Cấp độ học tập = lớp × học kì. Dùng để các bộ sinh đề chọn phạm vi kiến thức
 * bám sát chương trình từng học kì.
 */
import type { Level } from './types';

/** Bảng mốc: [mã cấp độ bắt đầu áp dụng, giá trị]. Phải sắp xếp tăng dần theo mã. */
export type LevelTable<T> = ReadonlyArray<readonly [number, T]>;

/** Mã cấp độ để so sánh nhanh, ví dụ lớp 3 học kì 2 → 32. */
export function levelKey(level: Level): number {
  return level.grade * 10 + level.semester;
}

/**
 * Lấy giá trị áp dụng cho cấp độ: mốc lớn nhất có mã ≤ mã cấp độ hiện tại.
 * Nếu cấp độ nhỏ hơn mọi mốc thì dùng mốc đầu tiên.
 */
export function byLevel<T>(level: Level, table: LevelTable<T>): T {
  const key = levelKey(level);
  let result = table[0][1];
  for (const [from, value] of table) {
    if (key >= from) result = value;
  }
  return result;
}
