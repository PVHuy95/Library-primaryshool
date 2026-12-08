import type { ExamPeriod } from './types';

/** Các lựa chọn số câu trong một phiếu ôn tập (dùng chung cho server và client). */
export const COUNT_OPTIONS = [10, 15, 20, 30] as const;
export const DEFAULT_COUNT = 10;

/** 4 kì kiểm tra định kì trong năm học tiểu học. */
export const EXAM_PERIODS: readonly ExamPeriod[] = [
  {
    id: 'giua-ki-1',
    name: 'Kiểm tra Giữa học kì I',
    englishName: 'First Semester Midterm Test',
    semester: 1,
    isFinal: false,
  },
  {
    id: 'cuoi-ki-1',
    name: 'Kiểm tra Cuối học kì I',
    englishName: 'First Semester Final Test',
    semester: 1,
    isFinal: true,
  },
  {
    id: 'giua-ki-2',
    name: 'Kiểm tra Giữa học kì II',
    englishName: 'Second Semester Midterm Test',
    semester: 2,
    isFinal: false,
  },
  {
    id: 'cuoi-ki-2',
    name: 'Kiểm tra Cuối học kì II',
    englishName: 'Second Semester Final Test',
    semester: 2,
    isFinal: true,
  },
];
