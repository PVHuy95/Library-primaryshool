/**
 * Bộ sinh số ngẫu nhiên có hạt giống (seeded) để mỗi "mã đề" luôn tạo ra cùng một đề.
 */

export interface Rng {
  /** Số thực trong khoảng [0, 1). */
  next(): number;
  /** Số nguyên trong khoảng [min, max] (bao gồm hai đầu). */
  int(min: number, max: number): number;
  /** Trả về true với xác suất `probability`. */
  bool(probability?: number): boolean;
  /** Chọn ngẫu nhiên một phần tử. */
  pick<T>(items: readonly T[]): T;
  /** Trả về bản sao đã xáo trộn. */
  shuffle<T>(items: readonly T[]): T[];
  /** Lấy ngẫu nhiên `size` phần tử không trùng nhau. */
  sample<T>(items: readonly T[], size: number): T[];
}

/**
 * Tạo bộ sinh số ngẫu nhiên theo thuật toán mulberry32.
 *
 * @param seed Hạt giống (mã đề).
 * @returns Đối tượng Rng.
 */
export function createRng(seed: number): Rng {
  let state = seed >>> 0;

  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const int = (min: number, max: number): number => {
    const low = Math.ceil(min);
    const high = Math.floor(max);
    if (high < low) {
      throw new RangeError(`Khoảng không hợp lệ: [${min}, ${max}]`);
    }
    return Math.floor(next() * (high - low + 1)) + low;
  };

  const shuffle = <T,>(items: readonly T[]): T[] => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = int(0, i);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  return {
    next,
    int,
    bool: (probability = 0.5) => next() < probability,
    pick: <T,>(items: readonly T[]): T => {
      if (items.length === 0) {
        throw new RangeError('Không thể chọn phần tử từ mảng rỗng');
      }
      return items[int(0, items.length - 1)];
    },
    shuffle,
    sample: <T,>(items: readonly T[], size: number): T[] => shuffle(items).slice(0, size),
  };
}

/** Tạo mã đề ngẫu nhiên (6 chữ số). */
export function randomSeed(): number {
  return Math.floor(100000 + Math.random() * 900000);
}
