/**
 * Bài đọc hiểu và đề Tập làm văn cho đề kiểm tra Tiếng Việt, theo từng lớp và học kì.
 * Các bài đọc do dự án tự biên soạn (không sao chép SGK), độ dài và chủ đề
 * tương ứng với chủ điểm của từng học kì trong chương trình GDPT 2018.
 */
import type { Grade, Semester } from '../types';

/** [câu hỏi, đáp án đúng, phương án sai 1, phương án sai 2, phương án sai 3]. */
export type ReadingChoice = readonly [string, string, string, string, string];

export interface ReadingPassage {
  grade: Grade;
  semester: Semester;
  title: string;
  text: string;
  questions: readonly ReadingChoice[];
  /** Câu hỏi tự luận ngắn và gợi ý đáp án. */
  openQuestion: readonly [string, string];
}

export const READING_PASSAGES: readonly ReadingPassage[] = [
  // ----------------------------- Lớp 1 -----------------------------
  {
    grade: 1,
    semester: 1,
    title: 'Bé giúp mẹ',
    text: 'Mẹ đi chợ. Bé ở nhà. Bé quét nhà giúp mẹ. Mẹ về, mẹ khen bé ngoan.',
    questions: [
      ['Mẹ đi đâu?', 'Đi chợ', 'Đi học', 'Đi làm', 'Đi chơi'],
      ['Bé làm gì giúp mẹ?', 'Quét nhà', 'Nấu cơm', 'Rửa bát', 'Tưới cây'],
      ['Mẹ khen bé thế nào?', 'Ngoan', 'Xinh', 'Giỏi', 'Khỏe'],
      ['Ai ở nhà?', 'Bé', 'Bố', 'Bà', 'Mẹ'],
    ],
    openQuestion: ['Em đã giúp mẹ việc gì ở nhà?', 'HS viết 1 câu, ví dụ: Em giúp mẹ nhặt rau.'],
  },
  {
    grade: 1,
    semester: 1,
    title: 'Gà con',
    text: 'Gà con có bộ lông vàng. Gà con đi theo gà mẹ. Gà mẹ bới đất tìm giun cho gà con.',
    questions: [
      ['Gà con có bộ lông màu gì?', 'Màu vàng', 'Màu đen', 'Màu trắng', 'Màu đỏ'],
      ['Gà con đi theo ai?', 'Gà mẹ', 'Gà bố', 'Vịt mẹ', 'Chó con'],
      ['Gà mẹ tìm gì cho gà con?', 'Giun', 'Thóc', 'Cá', 'Rau'],
      ['Gà mẹ bới gì?', 'Bới đất', 'Bới cỏ', 'Bới lá', 'Bới cát'],
    ],
    openQuestion: ['Kể tên một con vật nuôi trong nhà em.', 'HS viết tên con vật, ví dụ: con mèo, con chó, con gà.'],
  },
  {
    grade: 1,
    semester: 2,
    title: 'Hoa phượng',
    text: 'Mùa hè đến, cây phượng ở sân trường nở hoa đỏ rực. Ve kêu râm ran trên cành. Chúng em biết sắp được nghỉ hè.',
    questions: [
      ['Hoa phượng nở vào mùa nào?', 'Mùa hè', 'Mùa xuân', 'Mùa thu', 'Mùa đông'],
      ['Hoa phượng có màu gì?', 'Đỏ rực', 'Vàng tươi', 'Trắng tinh', 'Tím biếc'],
      ['Cây phượng được trồng ở đâu?', 'Sân trường', 'Vườn nhà', 'Bờ sông', 'Công viên'],
      ['Con gì kêu râm ran trên cành?', 'Con ve', 'Chim sẻ', 'Con ếch', 'Con dế'],
    ],
    openQuestion: ['Em thích làm gì vào dịp nghỉ hè?', 'HS viết 1 câu, ví dụ: Em thích được về quê thăm ông bà.'],
  },
  {
    grade: 1,
    semester: 2,
    title: 'Bạn Nam chăm chỉ',
    text: 'Sáng nào Nam cũng dậy sớm tập thể dục. Ăn sáng xong, Nam tự soạn sách vở rồi đến trường. Ở lớp, Nam chăm chú nghe cô giảng bài. Cô giáo khen Nam là học sinh chăm chỉ.',
    questions: [
      ['Nam dậy sớm để làm gì?', 'Tập thể dục', 'Xem ti vi', 'Chơi bóng', 'Đi chợ'],
      ['Ai soạn sách vở cho Nam?', 'Nam tự soạn', 'Mẹ soạn giúp', 'Bố soạn giúp', 'Chị soạn giúp'],
      ['Ở lớp, Nam làm gì?', 'Chăm chú nghe cô giảng bài', 'Nói chuyện riêng', 'Ngủ gật', 'Vẽ lên bàn'],
      ['Cô giáo khen Nam thế nào?', 'Chăm chỉ', 'Dũng cảm', 'Vui tính', 'Khéo tay'],
    ],
    openQuestion: ['Em học được điều gì ở bạn Nam?', 'HS viết 1 câu, ví dụ: Em học bạn Nam dậy sớm và tự soạn sách vở.'],
  },

  // ----------------------------- Lớp 2 -----------------------------
  {
    grade: 2,
    semester: 1,
    title: 'Chiếc bút chì của Mai',
    text: 'Mai có một chiếc bút chì màu xanh. Đó là quà sinh nhật bố tặng Mai. Mai giữ gìn chiếc bút rất cẩn thận. Một hôm, Lan ngồi bên cạnh quên mang bút. Mai liền cho Lan mượn chiếc bút của mình. Lan cảm ơn Mai và hứa sẽ giữ gìn chiếc bút thật cẩn thận.',
    questions: [
      ['Chiếc bút chì của Mai có màu gì?', 'Màu xanh', 'Màu đỏ', 'Màu vàng', 'Màu tím'],
      ['Ai đã tặng Mai chiếc bút chì?', 'Bố', 'Mẹ', 'Cô giáo', 'Bà'],
      ['Vì sao Lan phải mượn bút của Mai?', 'Vì Lan quên mang bút', 'Vì bút của Lan bị gãy', 'Vì bút của Lan hết mực', 'Vì Lan làm mất bút'],
      ['Mai là người bạn như thế nào?', 'Tốt bụng, biết giúp đỡ bạn', 'Keo kiệt, ích kỉ', 'Nóng tính', 'Lười biếng'],
    ],
    openQuestion: ['Nếu là Lan, em sẽ nói gì với Mai?', 'HS viết 1–2 câu, ví dụ: Cảm ơn bạn đã cho mình mượn bút!'],
  },
  {
    grade: 2,
    semester: 1,
    title: 'Ông của em',
    text: 'Ông em năm nay đã tám mươi tuổi. Tóc ông bạc trắng như cước. Sáng nào ông cũng dậy sớm tưới cây trong vườn. Tối đến, ông thường kể chuyện cổ tích cho em nghe. Em rất yêu ông và mong ông luôn mạnh khỏe.',
    questions: [
      ['Năm nay ông của bạn nhỏ bao nhiêu tuổi?', 'Tám mươi tuổi', 'Bảy mươi tuổi', 'Sáu mươi tuổi', 'Chín mươi tuổi'],
      ['Tóc của ông như thế nào?', 'Bạc trắng như cước', 'Đen nhánh', 'Hoa râm', 'Vàng óng'],
      ['Buổi sáng, ông thường làm gì?', 'Tưới cây trong vườn', 'Đi chợ', 'Đọc báo', 'Nấu cơm'],
      ['Buổi tối, ông thường làm gì?', 'Kể chuyện cổ tích cho em nghe', 'Xem ti vi', 'Đi dạo', 'Chơi cờ'],
    ],
    openQuestion: ['Viết một câu nói về tình cảm của em với ông bà.', 'HS viết 1 câu, ví dụ: Em rất yêu quý ông bà của em.'],
  },
  {
    grade: 2,
    semester: 2,
    title: 'Mùa xuân về',
    text: 'Mùa xuân đến, cây bàng trước ngõ đâm chồi nảy lộc. Những chiếc lá non xanh mơn mởn. Đàn chim sẻ ríu rít gọi nhau. Hoa đào, hoa mai khoe sắc thắm. Mọi người háo hức chuẩn bị đón Tết.',
    questions: [
      ['Cây gì trước ngõ đâm chồi nảy lộc?', 'Cây bàng', 'Cây phượng', 'Cây đa', 'Cây xoài'],
      ['Những chiếc lá non như thế nào?', 'Xanh mơn mởn', 'Vàng úa', 'Đỏ thắm', 'Khô héo'],
      ['Loài chim nào ríu rít gọi nhau?', 'Chim sẻ', 'Chim én', 'Chim sáo', 'Chim cò'],
      ['Những loài hoa nào khoe sắc thắm?', 'Hoa đào, hoa mai', 'Hoa sen, hoa súng', 'Hoa cúc, hoa hồng', 'Hoa phượng, hoa bằng lăng'],
    ],
    openQuestion: ['Em thích nhất điều gì khi mùa xuân đến?', 'HS viết 1–2 câu, ví dụ: Em thích được mặc quần áo mới và đi chúc Tết ông bà.'],
  },
  {
    grade: 2,
    semester: 2,
    title: 'Kiến và chim gáy',
    text: 'Một chú kiến khát nước bò xuống suối uống nước. Chẳng may, kiến bị dòng nước cuốn đi. Chim gáy đậu trên cành thấy vậy liền thả xuống một chiếc lá. Kiến bám vào chiếc lá và vào được bờ. Ít lâu sau, kiến thấy người thợ săn đang ngắm bắn chim gáy. Kiến liền bò lên đốt vào chân anh ta. Người thợ săn giật mình, chim gáy bay thoát.',
    questions: [
      ['Vì sao kiến bò xuống suối?', 'Vì kiến khát nước', 'Vì kiến đi tìm mồi', 'Vì kiến muốn tắm', 'Vì kiến đi chơi'],
      ['Chim gáy đã cứu kiến bằng cách nào?', 'Thả xuống một chiếc lá', 'Gắp kiến lên bờ', 'Gọi bạn đến giúp', 'Bay xuống suối'],
      ['Kiến đã cứu chim gáy bằng cách nào?', 'Đốt vào chân người thợ săn', 'Kêu thật to', 'Chạy đi báo tin', 'Cắn đứt dây cung'],
      ['Câu chuyện khuyên chúng ta điều gì?', 'Biết giúp đỡ nhau và nhớ ơn người đã giúp mình', 'Phải luôn chăm chỉ học tập', 'Không được nói dối', 'Phải tập thể dục mỗi ngày'],
    ],
    openQuestion: ['Em đã từng giúp đỡ ai chưa? Hãy kể lại bằng 1–2 câu.', 'HS kể ngắn gọn một việc giúp đỡ người khác, câu văn rõ ý.'],
  },

  // ----------------------------- Lớp 3 -----------------------------
  {
    grade: 3,
    semester: 1,
    title: 'Ngày khai trường',
    text: 'Sáng nay, sân trường rộn rã tiếng trống khai giảng năm học mới. Các bạn học sinh mặc quần áo mới, khăn quàng đỏ thắm trên vai. Lá cờ đỏ sao vàng tung bay trước gió. Cô hiệu trưởng đọc thư của Chủ tịch nước gửi các em học sinh. Em thầm hứa sẽ chăm ngoan, học giỏi để không phụ lòng thầy cô và cha mẹ.',
    questions: [
      ['Bài văn kể về sự kiện gì?', 'Lễ khai giảng năm học mới', 'Lễ tổng kết năm học', 'Tết Trung thu', 'Hội khỏe Phù Đổng'],
      ['Các bạn học sinh mặc trang phục như thế nào?', 'Quần áo mới, khăn quàng đỏ thắm trên vai', 'Áo mưa và ủng', 'Đồ thể thao', 'Áo khoác dày'],
      ['Ai đọc thư của Chủ tịch nước?', 'Cô hiệu trưởng', 'Cô giáo chủ nhiệm', 'Bạn lớp trưởng', 'Bác bảo vệ'],
      ['Bạn nhỏ đã hứa điều gì?', 'Chăm ngoan, học giỏi', 'Đi chơi thật nhiều', 'Xem ti vi mỗi ngày', 'Được nghỉ học'],
    ],
    openQuestion: ['Viết 1–2 câu nói về cảm xúc của em trong ngày khai giảng.', 'HS nêu được cảm xúc (vui, háo hức, hồi hộp...) bằng câu văn đúng ngữ pháp.'],
  },
  {
    grade: 3,
    semester: 1,
    title: 'Người bạn nhỏ của bà',
    text: 'Bà cụ hàng xóm sống một mình. Chiều nào, bé Hà cũng sang thăm bà. Hà giúp bà nhặt rau, xâu kim và đọc báo cho bà nghe. Bà thường xoa đầu Hà, cười hiền hậu: “Cháu là người bạn nhỏ của bà đấy!”. Nhờ có Hà, căn nhà nhỏ của bà lúc nào cũng vui vẻ, ấm áp.',
    questions: [
      ['Bà cụ hàng xóm sống với ai?', 'Sống một mình', 'Sống với con cháu', 'Sống với bé Hà', 'Sống với hàng xóm'],
      ['Bé Hà sang thăm bà khi nào?', 'Chiều nào cũng sang', 'Chỉ sáng chủ nhật', 'Mỗi tháng một lần', 'Chỉ dịp Tết'],
      ['Hà đã giúp bà những việc gì?', 'Nhặt rau, xâu kim, đọc báo', 'Nấu cơm, giặt quần áo', 'Quét sân, tưới cây', 'Đi chợ, rửa bát'],
      ['Từ “hiền hậu” là từ chỉ gì?', 'Từ chỉ đặc điểm', 'Từ chỉ sự vật', 'Từ chỉ hoạt động', 'Từ chỉ thời gian'],
    ],
    openQuestion: ['Em có suy nghĩ gì về việc làm của bạn Hà?', 'HS nêu được: Hà là bạn nhỏ tốt bụng, biết quan tâm, giúp đỡ người già...'],
  },
  {
    grade: 3,
    semester: 2,
    title: 'Hội đua thuyền',
    text: 'Mỗi độ xuân về, làng em lại tổ chức hội đua thuyền trên sông. Từ sáng sớm, hai bên bờ sông đã chật kín người xem. Những chiếc thuyền dài được trang trí cờ hoa rực rỡ. Tiếng trống vang lên, các tay chèo đồng loạt khua mái chèo. Thuyền lướt nhanh như tên bắn. Tiếng reo hò cổ vũ vang dậy cả một khúc sông.',
    questions: [
      ['Hội đua thuyền được tổ chức vào mùa nào?', 'Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'],
      ['Hội đua thuyền diễn ra ở đâu?', 'Trên sông', 'Trên biển', 'Ở sân đình', 'Ở hồ bơi'],
      ['Những chiếc thuyền được trang trí như thế nào?', 'Cờ hoa rực rỡ', 'Đèn lồng đỏ', 'Lá cây xanh', 'Bóng bay nhiều màu'],
      ['Câu “Thuyền lướt nhanh như tên bắn.” sử dụng biện pháp gì?', 'So sánh', 'Nhân hóa', 'Điệp từ', 'Liệt kê'],
    ],
    openQuestion: ['Kể tên một lễ hội ở quê em hoặc một lễ hội mà em biết.', 'HS nêu tên lễ hội, ví dụ: Hội Lim, lễ hội Đền Hùng, hội chọi trâu...'],
  },
  {
    grade: 3,
    semester: 2,
    title: 'Cây bàng trong sân trường',
    text: 'Giữa sân trường em có một cây bàng cổ thụ. Mùa xuân, cây khoác chiếc áo xanh non. Mùa hè, tán lá xòe rộng như chiếc ô khổng lồ che mát cho chúng em vui chơi. Mùa thu, lá bàng chuyển dần sang màu đỏ. Mùa đông, cây trụi lá, chỉ còn những cành khẳng khiu. Em yêu cây bàng như một người bạn thân thiết.',
    questions: [
      ['Cây bàng được trồng ở đâu?', 'Giữa sân trường', 'Trước cổng nhà', 'Bên bờ ao', 'Trong công viên'],
      ['Mùa hè, tán bàng được so sánh với hình ảnh nào?', 'Chiếc ô khổng lồ', 'Chiếc áo xanh non', 'Ngọn đuốc đỏ', 'Tấm thảm vàng'],
      ['Mùa thu, lá bàng có màu gì?', 'Màu đỏ', 'Màu xanh non', 'Màu trắng', 'Màu tím'],
      ['Mùa đông, cây bàng trông như thế nào?', 'Trụi lá, cành khẳng khiu', 'Lá xanh um tùm', 'Nở đầy hoa', 'Sai trĩu quả'],
    ],
    openQuestion: ['Viết một câu có hình ảnh so sánh nói về một loài cây.', 'HS viết câu có từ so sánh (như, giống như...), ví dụ: Lá cờ đỏ rực như ngọn lửa.'],
  },

  // ----------------------------- Lớp 4 -----------------------------
  {
    grade: 4,
    semester: 1,
    title: 'Chiếc ví bị đánh rơi',
    text: 'Tuấn là lớp trưởng lớp 4A. Một hôm, trên đường đến trường, Tuấn nhặt được một chiếc ví trong có nhiều tiền và giấy tờ. Tuấn không ngần ngại mang chiếc ví đến đồn công an gần nhất. Nhờ giấy tờ trong ví, các chú công an đã tìm được người đánh rơi. Người đó rất cảm động, muốn tặng Tuấn một món quà nhưng Tuấn lễ phép từ chối: “Cháu chỉ làm việc mà ai cũng nên làm thôi ạ!”. Hôm sau, cô giáo tuyên dương Tuấn trước toàn trường.',
    questions: [
      ['Trên đường đến trường, Tuấn nhặt được gì?', 'Một chiếc ví có tiền và giấy tờ', 'Một chiếc cặp sách', 'Một chiếc điện thoại', 'Một quyển truyện'],
      ['Tuấn đã làm gì với chiếc ví?', 'Mang đến đồn công an gần nhất', 'Giữ lại làm của riêng', 'Mang về nhà cho mẹ', 'Để lại chỗ cũ'],
      ['Nhờ đâu các chú công an tìm được người đánh rơi?', 'Nhờ giấy tờ trong ví', 'Nhờ camera an ninh', 'Nhờ người đi đường', 'Nhờ cô giáo của Tuấn'],
      ['Câu chuyện ca ngợi đức tính nào của Tuấn?', 'Trung thực', 'Dũng cảm', 'Chăm chỉ', 'Khiêm tốn'],
    ],
    openQuestion: ['Đặt một câu nói về đức tính trung thực.', 'HS đặt câu đúng ngữ pháp, nội dung về trung thực, ví dụ: Bạn Lan luôn trung thực khi làm bài kiểm tra.'],
  },
  {
    grade: 4,
    semester: 1,
    title: 'Cánh đồng quê em',
    text: 'Quê em có cánh đồng lúa rộng mênh mông. Vào mùa lúa chín, cả cánh đồng như một tấm thảm vàng óng trải dài tới chân trời. Gió thổi nhẹ, sóng lúa nhấp nhô, hương lúa chín thơm ngào ngạt. Các bác nông dân hối hả gặt lúa, gương mặt ai cũng rạng rỡ niềm vui được mùa. Lũ trẻ chúng em chạy nhảy trên bờ ruộng, thả những cánh diều bay cao trong nắng chiều.',
    questions: [
      ['Vào mùa lúa chín, cánh đồng được so sánh với hình ảnh nào?', 'Tấm thảm vàng óng', 'Biển nước mênh mông', 'Bức tranh xanh mướt', 'Dòng sông uốn khúc'],
      ['Hương lúa chín được miêu tả như thế nào?', 'Thơm ngào ngạt', 'Thoang thoảng', 'Nồng nặc', 'Ngọt lịm'],
      ['Các bác nông dân đang làm gì?', 'Hối hả gặt lúa', 'Cày ruộng', 'Gieo mạ', 'Tát nước'],
      ['Từ “mênh mông” trong bài thuộc từ loại nào?', 'Tính từ', 'Danh từ', 'Động từ', 'Đại từ'],
    ],
    openQuestion: ['Viết 1–2 câu nêu tình cảm của em với quê hương.', 'HS bày tỏ tình yêu, sự gắn bó với quê hương bằng câu văn rõ ý, có cảm xúc.'],
  },
  {
    grade: 4,
    semester: 2,
    title: 'Ước mơ của Linh',
    text: 'Linh rất thích ngắm sao. Tối nào, em cũng ra sân chỉ cho em trai tên từng chòm sao. Linh mơ ước sau này trở thành nhà khoa học nghiên cứu vũ trụ. Để thực hiện ước mơ, Linh chăm chỉ học Toán và Khoa học, thường xuyên đến thư viện tìm đọc sách về các hành tinh. Bố mẹ luôn động viên: “Ước mơ sẽ thành hiện thực nếu con kiên trì cố gắng.”',
    questions: [
      ['Linh thích làm gì vào buổi tối?', 'Ngắm sao', 'Xem phim', 'Đọc truyện tranh', 'Chơi điện tử'],
      ['Ước mơ của Linh là gì?', 'Trở thành nhà khoa học nghiên cứu vũ trụ', 'Trở thành bác sĩ', 'Trở thành ca sĩ', 'Trở thành giáo viên'],
      ['Linh đã làm gì để thực hiện ước mơ?', 'Chăm học Toán, Khoa học và đọc sách về các hành tinh', 'Xem nhiều phim hoạt hình', 'Đi du lịch khắp nơi', 'Tập hát mỗi ngày'],
      ['Bố mẹ khuyên Linh điều gì?', 'Kiên trì cố gắng thì ước mơ sẽ thành hiện thực', 'Nên từ bỏ ước mơ', 'Chỉ cần học Toán', 'Không cần đọc sách'],
    ],
    openQuestion: ['Viết 2–3 câu nói về ước mơ của em.', 'HS nêu được ước mơ, lí do và việc cần làm để đạt ước mơ.'],
  },
  {
    grade: 4,
    semester: 2,
    title: 'Hãy bảo vệ rừng',
    text: 'Rừng là lá phổi xanh của Trái Đất. Rừng cho ta gỗ quý, dược liệu và là ngôi nhà của biết bao loài động vật. Rừng còn giữ đất, giữ nước, ngăn lũ lụt. Thế nhưng, mỗi năm có nhiều cánh rừng bị chặt phá, cháy rụi. Mỗi chúng ta cần chung tay trồng cây, bảo vệ rừng để Trái Đất mãi xanh tươi.',
    questions: [
      ['Rừng được ví như gì?', 'Lá phổi xanh của Trái Đất', 'Ngôi nhà của con người', 'Kho báu dưới lòng đất', 'Tấm áo của núi'],
      ['Rừng có ích lợi gì?', 'Cho gỗ, dược liệu, giữ đất, giữ nước, ngăn lũ', 'Chỉ để ngắm cảnh', 'Làm đường giao thông', 'Xây nhà máy'],
      ['Vấn đề đáng lo ngại được nhắc đến trong bài là gì?', 'Nhiều cánh rừng bị chặt phá, cháy rụi', 'Rừng mọc quá nhiều', 'Động vật bỏ rừng đi', 'Rừng thiếu ánh nắng'],
      ['Bài đọc kêu gọi chúng ta làm gì?', 'Chung tay trồng cây, bảo vệ rừng', 'Khai thác thật nhiều gỗ', 'Săn bắt động vật', 'Đốt rừng làm nương'],
    ],
    openQuestion: ['Nêu hai việc làm của học sinh để bảo vệ môi trường.', 'Ví dụ: trồng và chăm sóc cây xanh; không xả rác bừa bãi; tiết kiệm điện, nước...'],
  },

  // ----------------------------- Lớp 5 -----------------------------
  {
    grade: 5,
    semester: 1,
    title: 'Món quà đặc biệt',
    text: 'Sắp đến ngày Nhà giáo Việt Nam 20 tháng 11, cả lớp 5B bàn nhau chuẩn bị quà tặng cô chủ nhiệm. Bạn đề nghị mua hoa, bạn muốn mua khăn. Cuối cùng, cả lớp quyết định cùng nhau làm một cuốn album. Mỗi trang là một bức thư nhỏ, một bức tranh hay một tấm ảnh kỉ niệm của từng bạn. Khi nhận món quà, cô giáo xúc động rơm rớm nước mắt. Cô nói đó là món quà quý giá nhất mà cô từng nhận được.',
    questions: [
      ['Lớp 5B chuẩn bị quà nhân dịp nào?', 'Ngày Nhà giáo Việt Nam 20 tháng 11', 'Tết Nguyên đán', 'Ngày Quốc tế Phụ nữ 8 tháng 3', 'Sinh nhật cô giáo'],
      ['Cuối cùng, cả lớp quyết định tặng cô món quà gì?', 'Một cuốn album do cả lớp tự làm', 'Một bó hoa', 'Một chiếc khăn', 'Một hộp bánh'],
      ['Mỗi trang album có những gì?', 'Thư nhỏ, tranh vẽ hoặc ảnh kỉ niệm của từng bạn', 'Những bài toán khó', 'Ảnh danh lam thắng cảnh', 'Bài hát về thầy cô'],
      ['Vì sao cô giáo xúc động?', 'Vì món quà chứa đựng tình cảm chân thành của học trò', 'Vì món quà rất đắt tiền', 'Vì cô sắp nghỉ hưu', 'Vì lớp được điểm cao'],
    ],
    openQuestion: ['Theo em, vì sao món quà tự làm lại có ý nghĩa?', 'HS nêu được: món quà tự làm thể hiện tấm lòng, công sức và tình cảm chân thành của người tặng.'],
  },
  {
    grade: 5,
    semester: 1,
    title: 'Vịnh Hạ Long',
    text: 'Vịnh Hạ Long là một kì quan thiên nhiên của Việt Nam và thế giới. Trên mặt nước xanh biếc, hàng nghìn hòn đảo lớn nhỏ nhô lên với muôn hình vạn trạng: hòn như con gà chọi, hòn như ông lão ngồi câu cá. Mỗi mùa, Hạ Long lại mang một vẻ đẹp riêng. Mùa xuân, vịnh mờ ảo trong sương. Mùa hè, nắng vàng rực rỡ, nước biển trong xanh. Du khách đến đây ai cũng trầm trồ trước cảnh sắc tuyệt vời này.',
    questions: [
      ['Vịnh Hạ Long được giới thiệu là gì?', 'Một kì quan thiên nhiên của Việt Nam và thế giới', 'Một thành phố lớn', 'Một khu vui chơi giải trí', 'Một con sông dài'],
      ['Các hòn đảo ở Hạ Long có hình dáng như thế nào?', 'Muôn hình vạn trạng', 'Giống hệt nhau', 'Đều tròn và nhỏ', 'Đều bằng phẳng'],
      ['Vào mùa xuân, vịnh Hạ Long trông như thế nào?', 'Mờ ảo trong sương', 'Nắng vàng rực rỡ', 'Sóng to gió lớn', 'Phủ đầy tuyết trắng'],
      ['Từ “trầm trồ” trong bài có nghĩa là gì?', 'Thốt lên lời khen ngợi, thán phục', 'Buồn bã, thất vọng', 'Lo lắng, sợ hãi', 'Im lặng, thờ ơ'],
    ],
    openQuestion: ['Viết 1–2 câu giới thiệu một cảnh đẹp của quê hương em.', 'HS giới thiệu được tên và nét đẹp nổi bật của cảnh, câu văn có hình ảnh.'],
  },
  {
    grade: 5,
    semester: 2,
    title: 'Chú bộ đội biên phòng',
    text: 'Đồn biên phòng nằm trên đỉnh núi cao, quanh năm mây phủ. Ngày ngày, các chú bộ đội vẫn kiên trì đi tuần tra, bảo vệ từng tấc đất của Tổ quốc. Không chỉ giữ biên cương, các chú còn dạy chữ cho trẻ em trong bản, giúp bà con trồng trọt, chăn nuôi. Mỗi khi mưa lũ, các chú lại có mặt đầu tiên để giúp dân. Bà con các dân tộc yêu quý gọi các chú là “bộ đội Cụ Hồ”.',
    questions: [
      ['Đồn biên phòng nằm ở đâu?', 'Trên đỉnh núi cao, quanh năm mây phủ', 'Giữa thành phố', 'Bên bờ biển', 'Trong khu rừng ngập mặn'],
      ['Nhiệm vụ chính của các chú bộ đội biên phòng là gì?', 'Tuần tra, bảo vệ biên giới của Tổ quốc', 'Xây dựng nhà cửa', 'Buôn bán hàng hóa', 'Dạy học ở thành phố'],
      ['Ngoài giữ biên cương, các chú còn làm những việc gì?', 'Dạy chữ cho trẻ em, giúp bà con trồng trọt, chăn nuôi', 'Tổ chức du lịch', 'Mở cửa hàng', 'Làm phim tài liệu'],
      ['Cụm từ “từng tấc đất” trong bài có ý nghĩa gì?', 'Mọi phần đất, dù nhỏ nhất, của Tổ quốc', 'Những mảnh vườn nhỏ', 'Đất để trồng lúa', 'Đất trên đỉnh núi'],
    ],
    openQuestion: ['Viết 1–2 câu bày tỏ tình cảm của em với các chú bộ đội.', 'HS bày tỏ được lòng biết ơn, kính yêu các chú bộ đội bằng câu văn có cảm xúc.'],
  },
  {
    grade: 5,
    semester: 2,
    title: 'Lũy tre làng',
    text: 'Đi khắp làng quê Việt Nam, đâu đâu ta cũng gặp những lũy tre xanh. Tre mọc thành bụi, thân thẳng, dẻo dai, chịu được mưa bão. Tre gắn bó với người nông dân như người bạn: tre làm nhà, làm nôi, làm đũa, làm rổ rá. Trong chiến tranh, tre còn được dùng làm vũ khí đánh giặc. Hình ảnh cây tre tượng trưng cho đức tính cần cù, kiên cường và đoàn kết của con người Việt Nam.',
    questions: [
      ['Cây tre có đặc điểm gì?', 'Thân thẳng, dẻo dai, chịu được mưa bão', 'Thân to, có nhiều gai', 'Lá rộng, hoa thơm', 'Thân mềm, dễ gãy'],
      ['Người nông dân dùng tre để làm gì?', 'Làm nhà, làm nôi, làm đũa, làm rổ rá', 'Làm thuốc chữa bệnh', 'Làm thức ăn cho gia súc', 'Làm vải may áo'],
      ['Hình ảnh cây tre tượng trưng cho điều gì?', 'Đức tính cần cù, kiên cường, đoàn kết của người Việt Nam', 'Sự giàu có', 'Sự yếu đuối', 'Sự lười biếng'],
      ['Từ nào đồng nghĩa với từ “kiên cường”?', 'Bất khuất', 'Yếu ớt', 'Nhút nhát', 'Hiền lành'],
    ],
    openQuestion: ['Viết một câu nói về ý nghĩa của cây tre đối với người Việt Nam.', 'HS nêu được ý nghĩa (gắn bó, hữu ích, biểu tượng phẩm chất) bằng câu văn đúng ngữ pháp.'],
  },
];

/** Đề Tập làm văn theo lớp và học kì. */
export const WRITING_PROMPTS: Record<Grade, Record<Semester, readonly string[]>> = {
  1: {
    1: [
      'Viết 1–2 câu giới thiệu về bản thân em (tên, tuổi, lớp).',
      'Viết 1–2 câu nói về con vật mà em yêu thích.',
      'Viết 1–2 câu nói về đồ dùng học tập em thích nhất.',
    ],
    2: [
      'Viết 2–3 câu kể về một người bạn của em.',
      'Viết 2–3 câu kể về một việc em đã làm để giúp đỡ bố mẹ.',
      'Viết 2–3 câu nói về một loài hoa em yêu thích.',
    ],
  },
  2: {
    1: [
      'Viết 3–4 câu kể về một việc tốt em đã làm ở trường.',
      'Viết 3–4 câu giới thiệu về một đồ dùng học tập của em.',
      'Viết 3–4 câu kể về một người thân trong gia đình em.',
    ],
    2: [
      'Viết 4–5 câu tả một đồ chơi mà em yêu thích.',
      'Viết 4–5 câu kể về một con vật nuôi trong nhà em.',
      'Viết 4–5 câu kể về một lần em được đi chơi cùng gia đình.',
    ],
  },
  3: {
    1: [
      'Viết đoạn văn (5–7 câu) kể về một người hàng xóm mà em quý mến.',
      'Viết đoạn văn (5–7 câu) kể về ngày đầu tiên em đi học.',
      'Viết đoạn văn (5–7 câu) nêu tình cảm, cảm xúc của em về một người thân.',
    ],
    2: [
      'Viết đoạn văn (5–7 câu) kể về một lễ hội hoặc một buổi biểu diễn văn nghệ mà em đã xem.',
      'Viết đoạn văn (5–7 câu) tả một cảnh đẹp ở quê hương em.',
      'Viết đoạn văn (5–7 câu) nêu lí do em thích một nhân vật trong câu chuyện đã đọc.',
    ],
  },
  4: {
    1: [
      'Viết bài văn kể lại một câu chuyện em đã đọc hoặc đã nghe về lòng trung thực.',
      'Viết đoạn văn nêu ý kiến của em về một câu chuyện mà em yêu thích.',
      'Viết đoạn văn tưởng tượng dựa vào một câu chuyện em đã đọc hoặc đã nghe.',
    ],
    2: [
      'Viết bài văn miêu tả một cây bóng mát hoặc một cây ăn quả mà em yêu thích.',
      'Viết bài văn miêu tả một con vật mà em yêu thích.',
      'Viết đoạn văn nêu tình cảm, cảm xúc của em về một cảnh vật thiên nhiên.',
    ],
  },
  5: {
    1: [
      'Viết bài văn tả cảnh trường em trước buổi học.',
      'Viết bài văn kể lại một câu chuyện em yêu thích bằng lời của một nhân vật trong truyện.',
      'Viết đoạn văn thể hiện tình cảm, cảm xúc của em về một người mà em yêu quý.',
    ],
    2: [
      'Viết bài văn tả một người thân trong gia đình em.',
      'Viết bài văn tả cảnh quê hương em vào một buổi sáng.',
      'Viết đoạn văn nêu ý kiến tán thành một việc làm tốt (ví dụ: phong trào trồng cây, giữ gìn vệ sinh trường lớp).',
    ],
  },
};

/** Gợi ý chấm phần Tập làm văn theo lớp. */
export const WRITING_RUBRICS: Record<Grade, string> = {
  1: 'Viết đúng yêu cầu, đủ số câu, câu đúng chính tả, chữ viết rõ ràng.',
  2: 'Đúng nội dung đề; đủ 3–5 câu, câu văn rõ ý, biết dùng dấu chấm; chữ viết sạch, ít lỗi chính tả.',
  3: 'Đoạn văn đúng chủ đề, đủ 5–7 câu, có câu mở đầu và câu kết; dùng từ phù hợp, có cảm xúc; ít lỗi chính tả.',
  4: 'Bài viết đủ bố cục (mở bài, thân bài, kết bài); nội dung đúng yêu cầu, có chi tiết, hình ảnh; câu văn đúng ngữ pháp, dùng từ hay; trình bày sạch đẹp.',
  5: 'Bài viết đủ bố cục, nội dung phong phú, có hình ảnh và cảm xúc; biết dùng biện pháp so sánh, nhân hóa; câu văn mạch lạc, ít lỗi chính tả.',
};
