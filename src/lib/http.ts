interface CacheEntry {
  expiresAt: number;
  data: unknown;
}

const DEFAULT_TTL_MS = 6 * 60 * 60 * 1000;
const DEFAULT_TIMEOUT_MS = 6000;
const cache = new Map<string, CacheEntry>();

/** Lỗi HTTP kèm mã trạng thái (ví dụ 429 = gọi quá nhanh). */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    url: string,
  ) {
    super(`HTTP ${status} khi gọi ${url}`);
    this.name = 'HttpError';
  }
}

interface FetchJsonOptions {
  /** Thời gian lưu bộ nhớ đệm (ms). */
  ttlMs?: number;
  /** Thời gian chờ tối đa (ms). */
  timeoutMs?: number;
  /** Chỉ lưu bộ nhớ đệm khi hàm này trả về true (ví dụ: bỏ qua phản hồi báo lỗi). */
  shouldCache?: (data: unknown) => boolean;
}

/**
 * Gọi API trả về JSON, có bộ nhớ đệm trong RAM và giới hạn thời gian chờ.
 * Bộ nhớ đệm giúp giảm số lần gọi API miễn phí (nhiều API giới hạn tần suất).
 *
 * @throws Error khi mạng lỗi, quá thời gian hoặc mã HTTP không thành công.
 */
export async function fetchJson(url: string, options: FetchJsonOptions = {}): Promise<unknown> {
  const { ttlMs = DEFAULT_TTL_MS, timeoutMs = DEFAULT_TIMEOUT_MS, shouldCache = () => true } = options;
  const cached = cache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  const response = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new HttpError(response.status, url);
  }
  const data: unknown = await response.json();
  if (shouldCache(data)) {
    cache.set(url, { data, expiresAt: Date.now() + ttlMs });
  }
  return data;
}

/** Kiểm tra giá trị là object thường. */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
