'use client';

import { useEffect } from 'react';

const DEVTOOLS_SHIFT_KEYS = new Set(['I', 'J', 'C']);
const MAC_ALT_KEYS = new Set(['I', 'J', 'C', 'U']);

/** Kiểm tra tổ hợp phím mở DevTools hoặc Xem nguồn trang (View Source). */
function isDevToolsShortcut(event: KeyboardEvent): boolean {
  if (event.key === 'F12') return true;

  const key = event.key.toUpperCase();
  const ctrlOrCmd = event.ctrlKey || event.metaKey;

  if (ctrlOrCmd && event.shiftKey && DEVTOOLS_SHIFT_KEYS.has(key)) return true;
  if (event.metaKey && event.altKey && MAC_ALT_KEYS.has(key)) return true;
  if (ctrlOrCmd && !event.shiftKey && !event.altKey && key === 'U') return true;

  return false;
}

/**
 * Chặn phím tắt mở F12 / DevTools / View Source ở môi trường production,
 * vẫn giữ nguyên chuột phải để phụ huynh và giáo viên thao tác bình thường.
 */
export function DevToolsGuard(): null {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (isDevToolsShortcut(event)) {
        event.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return null;
}
