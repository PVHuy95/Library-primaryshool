/**
 * Kho dữ liệu Tiếng Việt có sẵn (không có API miễn phí nào cung cấp
 * đề Tiếng Việt tiểu học, nên dữ liệu được biên soạn sẵn và sinh đề ngẫu nhiên).
 * Quy ước: phần đặt trong [ngoặc vuông] là phần học sinh cần điền.
 */
import type { Grade } from '../types';

export interface SpellingGroup {
  letters: readonly string[];
  grades: readonly Grade[];
  words: readonly string[];
}

export const SPELLING_GROUPS: readonly SpellingGroup[] = [
  {
    letters: ['c', 'k'],
    grades: [1, 2],
    words: [
      '[c]on cá', '[k]ì nghỉ', '[k]ính râm', '[c]ây cau', '[k]ẹo dừa', '[k]ể chuyện', '[c]ô giáo',
      '[k]em que', '[c]ặp sách', 'thước [k]ẻ', 'con [k]iến', 'quả [c]am', 'cái [k]éo', '[c]ủ khoai',
    ],
  },
  {
    letters: ['g', 'gh'],
    grades: [1, 2],
    words: [
      '[g]à trống', '[gh]ế gỗ', 'con [gh]ẹ', '[g]ói quà', '[gh]i nhớ', 'nhà [g]a', 'bàn [gh]ế',
      '[g]ấu bông', 'cái [g]ương', '[gh]i chép', '[g]ỗ lim', 'gồ [gh]ề',
    ],
  },
  {
    letters: ['ng', 'ngh'],
    grades: [1, 2],
    words: [
      '[ng]ôi nhà', '[ngh]ỉ hè', 'con [ngh]é', '[ng]ã tư', '[ngh]e nhạc', 'bắp [ng]ô', 'củ [ngh]ệ',
      '[ng]ày mai', 'suy [ngh]ĩ', 'con [ng]ựa', '[ngh]ề nghiệp', 'bé [ng]oan',
    ],
  },
  {
    letters: ['ch', 'tr'],
    grades: [2, 3, 4, 5],
    words: [
      '[tr]ường học', '[ch]ăm chỉ', 'con [tr]âu', 'quả [ch]uối', '[tr]ăng rằm', '[ch]ợ quê', 'cây [tr]e',
      'bánh [ch]ưng', '[tr]ò chơi', '[ch]ong chóng', 'quyển [tr]uyện', 'mái [tr]anh',
    ],
  },
  {
    letters: ['s', 'x'],
    grades: [2, 3, 4, 5],
    words: [
      '[s]ân trường', '[x]e đạp', 'màu [x]anh', '[s]ách vở', 'dòng [s]ông', '[x]ôi gấc', 'ngôi [s]ao',
      'cây [x]oài', '[s]ữa chua', 'hoa [s]en', '[x]inh đẹp', 'củ [s]ắn',
    ],
  },
  {
    letters: ['l', 'n'],
    grades: [2, 3, 4, 5],
    words: [
      'quả [l]ê', '[n]ón lá', 'con [n]ai', '[l]á cây', '[n]ước sạch', 'ông [n]ội', 'bông [l]úa',
      '[l]o lắng', 'cái [n]ồi', '[l]ặng lẽ', '[n]úi cao', 'lấp [l]ánh',
    ],
  },
  {
    letters: ['d', 'gi', 'r'],
    grades: [3, 4, 5],
    words: [
      '[gi]ó mùa', 'con [d]ê', 'cái [r]ổ', 'quả [d]ừa', '[gi]ày dép', '[r]au muống', '[r]ừng xanh',
      'cô [gi]áo', '[d]ũng cảm', '[r]ực rỡ', '[gi]ọt sương', 'cây [d]âu',
    ],
  },
];

export const ANTONYM_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['cao', 'thấp'], ['to', 'nhỏ'], ['dài', 'ngắn'], ['nóng', 'lạnh'], ['nhanh', 'chậm'],
  ['vui', 'buồn'], ['sáng', 'tối'], ['đen', 'trắng'], ['già', 'trẻ'], ['khỏe', 'yếu'],
  ['chăm chỉ', 'lười biếng'], ['thật thà', 'gian dối'], ['ngày', 'đêm'], ['trên', 'dưới'],
  ['đẹp', 'xấu'], ['cũ', 'mới'], ['đầy', 'vơi'], ['dũng cảm', 'hèn nhát'], ['sạch', 'bẩn'],
  ['rộng', 'hẹp'], ['nặng', 'nhẹ'], ['khô', 'ướt'], ['đông đúc', 'vắng vẻ'], ['mở', 'đóng'],
  ['thắng', 'thua'], ['trước', 'sau'], ['giàu', 'nghèo'], ['ngọt', 'đắng'], ['xa', 'gần'],
  ['khóc', 'cười'], ['đi', 'về'], ['mạnh mẽ', 'yếu ớt'],
];

export const SYNONYM_GROUPS: ReadonlyArray<readonly string[]> = [
  ['to', 'lớn', 'khổng lồ'], ['nhỏ', 'bé', 'tí hon'], ['chăm chỉ', 'siêng năng', 'cần cù'],
  ['đẹp', 'xinh', 'xinh xắn'], ['nhanh', 'mau', 'lẹ'], ['hiền', 'hiền lành', 'hiền hậu'],
  ['mẹ', 'má', 'u'], ['bố', 'ba', 'cha'], ['ăn', 'xơi', 'chén'], ['Tổ quốc', 'đất nước', 'non sông'],
  ['dũng cảm', 'gan dạ', 'can đảm'], ['thông minh', 'sáng dạ', 'lanh lợi'], ['buồn', 'rầu', 'sầu'],
  ['nhìn', 'ngắm', 'xem'], ['đông đúc', 'tấp nập', 'nhộn nhịp'], ['yên tĩnh', 'tĩnh lặng', 'yên ắng'],
  ['vui vẻ', 'vui tươi', 'hớn hở'], ['trung thực', 'thật thà', 'ngay thẳng'],
];

/** Câu đã được tách thành các cụm từ bằng dấu "/". */
export const SENTENCES: readonly string[] = [
  'Mẹ em / là / cô giáo', 'Em / yêu / mái trường / của em', 'Con mèo / đang / bắt / chuột',
  'Bố / đọc / báo / mỗi sáng', 'Chúng em / chăm chỉ / học bài', 'Đàn chim / bay / về / tổ',
  'Ông bà / em / rất / hiền', 'Bạn Nam / đá bóng / rất / giỏi', 'Mùa hè / hoa phượng / nở / đỏ rực',
  'Em / giúp / mẹ / quét nhà', 'Cô giáo / dạy / em / tập viết', 'Mặt trời / mọc / ở / đằng đông',
  'Bầu trời / hôm nay / trong xanh', 'Chú gà trống / gáy / vang / sân', 'Những bông hoa / khoe sắc / trong / vườn',
  'Em / đánh răng / trước khi / đi ngủ', 'Lớp em / có / ba mươi / bạn', 'Bà / kể chuyện / cổ tích / cho em nghe',
  'Chú bộ đội / canh giữ / biên cương', 'Cánh đồng lúa / chín / vàng óng',
];

export const PROVERBS: readonly string[] = [
  'Ăn quả nhớ kẻ [trồng] cây', 'Uống nước nhớ [nguồn]', 'Có công mài sắt, có ngày nên [kim]',
  'Lá lành đùm lá [rách]', 'Gần mực thì đen, gần đèn thì [sáng]', 'Tốt gỗ hơn tốt [nước sơn]',
  'Chị ngã em [nâng]', 'Thương người như thể thương [thân]', 'Đi một ngày đàng, học một sàng [khôn]',
  'Không thầy đố mày làm [nên]', 'Kiến tha lâu cũng đầy [tổ]', 'Ở hiền gặp [lành]',
  'Một con ngựa đau, cả tàu bỏ [cỏ]', 'Tre già măng [mọc]', 'Cái nết đánh chết cái [đẹp]',
  'Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một [giàn]',
  'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi [cao]',
  'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy [ra]',
  'Muốn sang thì bắc cầu kiều, muốn con hay chữ thì yêu lấy [thầy]',
  'Học thầy không tày học [bạn]',
];

export type WordClass = 'noun' | 'verb' | 'adjective';

export const WORD_CLASSES: Record<WordClass, readonly string[]> = {
  noun: [
    'cái bàn', 'cây bút', 'con mèo', 'quyển sách', 'ngôi nhà', 'dòng sông', 'bầu trời', 'bác sĩ',
    'học sinh', 'xe đạp', 'cái cặp', 'bông hoa',
  ],
  verb: ['chạy', 'nhảy dây', 'đọc', 'viết', 'hát', 'múa', 'bơi', 'ngủ', 'vẽ', 'nấu cơm', 'quét nhà', 'tưới cây'],
  adjective: [
    'đẹp', 'xanh biếc', 'cao', 'chăm chỉ', 'nhanh nhẹn', 'thông minh', 'đỏ thắm', 'ngọt', 'tròn',
    'hiền lành', 'dũng cảm', 'thơm',
  ],
};
