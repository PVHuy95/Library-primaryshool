/**
 * Ngân hàng câu hỏi Tiếng Việt nâng cao theo từng khối lớp 1–5:
 * - Lớp 1: Giải câu đố, phân biệt thanh hỏi/ngã, vần khó.
 * - Lớp 2: Kiểu câu (Ai là gì/làm gì/thế nào), đặt câu hỏi cho bộ phận câu, dấu câu, câu đố.
 * - Lớp 3: Biện pháp so sánh, kiểu câu (kể, hỏi, cảm, khiến), dấu câu nâng cao.
 * - Lớp 4: Biện pháp nhân hóa, Chủ ngữ – Vị ngữ – Trạng ngữ, Từ ghép – Từ láy.
 * - Lớp 5: Từ đồng âm – Từ nhiều nghĩa, Câu ghép & cặp quan hệ từ, Phép liên kết câu.
 */
import type { Grade } from '../types';

/** [câu hỏi, đáp án đúng, phương án sai 1, sai 2, sai 3]. */
export type AdvancedVietnameseItem = readonly [string, string, string, string, string];

export const VIETNAMESE_ADVANCED_BANK: Record<Grade, readonly AdvancedVietnameseItem[]> = {
  1: [
    ['Giải câu đố: “Con gì mào đỏ, lông mượt óng ả, sáng sớm tinh mơ, gọi người thức dậy?”', 'Con gà trống', 'Con vịt bầu', 'Con mèo mướp', 'Con chim sẻ'],
    ['Giải câu đố: “Cây gì nhỏ bé, hạt trắng ngần ngần, nấu thành cơm dẻo, nuôi em lớn khôn?”', 'Cây lúa', 'Cây phượng', 'Cây bàng', 'Cây thông'],
    ['Giải câu đố: “Quả gì vỏ xanh, ruột đỏ hạt đen, ăn vào mát lịm, giữa trưa mùa hè?”', 'Quả dưa hấu', 'Quả chuối tiêu', 'Quả cam sành', 'Quả khế chua'],
    ['Giải câu đố: “Cái gì hai lưỡi, cắt giấy rất tài, bé dùng thủ công, nhớ cầm cẩn thận?”', 'Cái kéo', 'Thước kẻ', 'Cục tẩy', 'Bút chì'],
    ['Giải câu đố: “Con gì bốn chân, thích nằm sưởi nắng, kêu meo meo nhỏ, bắt chuột rất tài?”', 'Con mèo', 'Con chó', 'Con trâu', 'Con thỏ'],
    ['Từ nào dưới đây viết ĐÚNG chính tả?', 'Nghỉ ngơi', 'Ngỉ ngơi', 'Nghĩ ngơi', 'Nỉ ngơi'],
    ['Từ nào dưới đây viết ĐÚNG chính tả?', 'Quyển vở', 'Quyển vỡ', 'Quuyển vở', 'Quyền vở'],
    ['Từ nào dưới đây viết ĐÚNG chính tả?', 'Sạch sẽ', 'Sạch sẻ', 'Xạch sẽ', 'Xạch sẻ'],
    ['Từ nào dưới đây viết ĐÚNG chính tả?', 'Dũng cảm', 'Dủng cảm', 'Giũng cảm', 'Rũng cảm'],
    ['Từ nào dưới đây viết ĐÚNG chính tả?', 'Kể chuyện', 'Cể chuyện', 'Kễ chuyện', 'Cễ chuyện'],
    ['Chọn từ thích hợp điền vào chỗ chấm: “Bé vẽ ……… ngôi nhà thật đẹp.”', 'bức tranh', 'bức chanh', 'bứt tranh', 'bức danh'],
    ['Chọn từ thích hợp điền vào chỗ chấm: “Mặt trời ……… đằng đông.”', 'mọc ở', 'mộc ở', 'móc ở', 'mọt ở'],
  ],
  2: [
    ['Câu “Bố em là kĩ sư xây dựng.” thuộc kiểu câu nào?', 'Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'],
    ['Câu “Đàn chim sẻ đang hót ríu rít trên cành.” thuộc kiểu câu nào?', 'Ai làm gì?', 'Ai là gì?', 'Ai thế nào?', 'Câu cảm'],
    ['Câu “Mái tóc của bà bạc trắng như cước.” thuộc kiểu câu nào?', 'Ai thế nào?', 'Ai là gì?', 'Ai làm gì?', 'Câu khiến'],
    ['Bộ phận trong ngoặc kép của câu: “Hằng ngày, em tưới cây “ở ngoài vườn”.” trả lời cho câu hỏi nào?', 'Ở đâu?', 'Khi nào?', 'Làm gì?', 'Như thế nào?'],
    ['Bộ phận trong ngoặc kép của câu: ““Sáng sớm”, gà trống cất tiếng gáy vang.” trả lời cho câu hỏi nào?', 'Khi nào?', 'Ở đâu?', 'Ai?', 'Thế nào?'],
    ['Bộ phận trong ngoặc kép của câu: “Cơn gió mùa xuân thổi “nhẹ nhàng”.” trả lời cho câu hỏi nào?', 'Như thế nào?', 'Ở đâu?', 'Khi nào?', 'Làm gì?'],
    ['Cuối câu “Hôm nay cậu có đi thư viện không” cần điền dấu câu nào?', 'Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'],
    ['Cuối câu “Ôi, bông hoa hồng này đẹp quá” cần điền dấu câu nào?', 'Dấu chấm than (!)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu chấm phẩy (;)'],
    ['Trong câu “Lan, Mai và Hoa cùng nhau quét lớp.”, dấu phẩy có tác dụng gì?', 'Ngăn cách các từ cùng chỉ tên các bạn', 'Kết thúc câu hỏi', 'Bộc lộ cảm xúc ngạc nhiên', 'Báo hiệu lời nói trực tiếp'],
    ['Nhóm từ nào sau đây chỉ toàn các từ chỉ đặc điểm?', 'Xanh biếc, chăm chỉ, tròn xoe', 'Chạy nhảy, quyển vở, đỏ thắm', 'Bàn ghế, cô giáo, hiền hậu', 'Đọc sách, viết bài, tươi cười'],
    ['Từ nào dưới đây KHÔNG cùng nhóm với các từ còn lại?', 'Chăm chỉ', 'Bút mực', 'Thước kẻ', 'Hộp bút'],
    ['Giải câu đố: “Thân dài ruột trắng, vẽ lên bảng đen, giúp cô dạy chữ, trò ngoan học bài là gì?”', 'Viên phấn', 'Chiếc thước', 'Bút chì', 'Cục tẩy'],
  ],
  3: [
    ['Trong câu “Tán bàng xòe rộng như chiếc ô khổng lồ.”, hai sự vật nào được so sánh với nhau?', 'Tán bàng – chiếc ô khổng lồ', 'Tán bàng – sân trường', 'Chiếc ô – đám mây', 'Lá bàng – ngọn lửa'],
    ['Câu văn nào dưới đây có sử dụng biện pháp so sánh?', 'Mặt hồ phẳng lặng tựa một tấm gương lớn.', 'Em rất thích đi dạo quanh hồ mỗi chiều.', 'Nước hồ trong xanh và mát rượi.', 'Hàng cây ven hồ tỏa bóng râm mát.'],
    ['Trong câu “Trẻ em như búp trên cành.”, từ dùng để so sánh là từ nào?', 'như', 'trên', 'búp', 'cành'],
    ['Câu “Các em hãy giữ trật tự khi vào thư viện!” thuộc kiểu câu nào?', 'Câu khiến', 'Câu hỏi', 'Câu kể', 'Câu cảm'],
    ['Câu “Chao ôi, cảnh hoàng hôn trên biển mới rực rỡ làm sao!” thuộc kiểu câu nào?', 'Câu cảm', 'Câu hỏi', 'Câu khiến', 'Câu kể'],
    ['Dấu hai chấm trong câu: “Cô giáo dặn: “Các em nhớ chuẩn bị đồ dùng học vẽ.”” dùng để làm gì?', 'Báo hiệu lời nói trực tiếp của cô giáo', 'Ngăn cách các vế trong câu', 'Báo hiệu kết thúc câu kể', 'Đặt sau lời gọi đáp'],
    ['Dấu hai chấm trong câu: “Trong vườn có nhiều loài hoa: hoa hồng, hoa cúc, hoa huệ.” dùng để làm gì?', 'Báo hiệu phần liệt kê các loài hoa', 'Báo hiệu lời nói trực tiếp', 'Thể hiện sự ngạc nhiên', 'Tách chủ ngữ và vị ngữ'],
    ['Câu nào dưới đây có sử dụng biện pháp so sánh âm thanh với âm thanh?', 'Tiếng suối chảy rì rầm như tiếng đàn cầm.', 'Dòng suối uốn lượn như dải lụa mềm.', 'Mặt trăng tròn như chiếc đĩa bạc.', 'Cánh đồng lúa chín vàng óng như tấm thảm.'],
    ['Bộ phận trả lời cho câu hỏi “Bằng gì?” trong câu “Các bác nông dân gặt lúa bằng máy gặt.” là:', 'bằng máy gặt', 'Các bác nông dân', 'gặt lúa', 'máy gặt'],
    ['Cặp từ nào dưới đây là cặp từ có nghĩa trái ngược nhau?', 'Đoàn kết – chia rẽ', 'Chăm chỉ – siêng năng', 'Dũng cảm – gan dạ', 'Vui vẻ – phấn khởi'],
    ['Nhóm từ nào sau đây chỉ gồm các từ chỉ hoạt động của học sinh?', 'Đọc bài, viết chữ, phát biểu', 'Bàn học, sách vở, phấn trắng', 'Thông minh, lễ phép, ngoan ngoãn', 'Thầy giáo, bạn bè, lớp trưởng'],
    ['Trong câu “Bầu trời mùa thu xanh ngắt và cao vời vợi.”, các từ chỉ đặc điểm là:', 'xanh ngắt, cao vời vợi', 'bầu trời, mùa thu', 'mùa thu, xanh ngắt', 'bầu trời, cao'],
  ],
  4: [
    ['Câu văn nào dưới đây có sử dụng biện pháp nhân hóa?', 'Chị gió nhẹ nhàng lay gọi từng chồi non thức giấc.', 'Cơn gió thổi mạnh làm lá vàng rơi đầy sân.', 'Những chồi non có màu xanh mơn mởn.', 'Sân trường hôm nay rợp bóng cây xanh.'],
    ['Trong câu “Ông mặt trời tỏa ánh nắng ấm áp xuống cánh đồng.”, sự vật được nhân hóa bằng cách nào?', 'Gọi sự vật bằng từ dùng để gọi người (“ông”)', 'Tả sự vật bằng từ chỉ hình dáng', 'So sánh mặt trời với ngọn đèn', 'Dùng từ láy miêu tả ánh nắng'],
    ['Chủ ngữ trong câu “Những bông hoa phượng đỏ rực báo hiệu mùa hè đã về.” là bộ phận nào?', 'Những bông hoa phượng đỏ rực', 'báo hiệu mùa hè đã về', 'mùa hè đã về', 'hoa phượng'],
    ['Vị ngữ trong câu “Đàn cò trắng thong thả sải cánh bay trên cánh đồng.” là bộ phận nào?', 'thong thả sải cánh bay trên cánh đồng', 'Đàn cò trắng', 'trên cánh đồng', 'sải cánh'],
    ['Trạng ngữ trong câu “Vào mùa xuân, cây cối đâm chồi nảy lộc.” bổ sung ý nghĩa gì cho câu?', 'Chỉ thời gian', 'Chỉ nơi chốn', 'Chỉ nguyên nhân', 'Chỉ mục đích'],
    ['Trạng ngữ trong câu “Vì chăm chỉ luyện tập, Minh đã đạt giải Nhất cuộc thi bơi.” bổ sung ý nghĩa gì?', 'Chỉ nguyên nhân', 'Chỉ thời gian', 'Chỉ nơi chốn', 'Chỉ phương tiện'],
    ['Nhóm từ nào dưới đây chỉ gồm toàn TỪ LÁY?', 'Lấp lánh, rì rào, lung linh', 'Sách vở, bàn ghế, quần áo', 'Xe đạp, máy bay, tàu thủy', 'Tươi đẹp, học tập, vui chơi'],
    ['Nhóm từ nào dưới đây chỉ gồm toàn TỪ GHÉP?', 'Sách vở, hoa hồng, xe đạp', 'Lao xao, mênh mông, long lanh', 'Ríu rít, xào xạc, êm đềm', 'Nhẹ nhàng, rộn ràng, thênh thang'],
    ['Trong các từ sau, từ nào là danh từ chỉ khái niệm trừu tượng?', 'Lòng dũng cảm', 'Cái bàn', 'Con sông', 'Quyển sách'],
    ['Thành ngữ “Một nắng hai sương” ca ngợi đức tính nào của người lao động?', 'Sự cần cù, chịu thương chịu khó', 'Lòng dũng cảm nơi chiến trường', 'Sự thông minh, nhanh trí', 'Tình đoàn kết giữa anh em'],
    ['Câu “Em hãy đóng giúp cô cánh cửa sổ nhé!” dùng để làm gì?', 'Nêu yêu cầu, đề nghị một cách lịch sự', 'Hỏi thông tin về cánh cửa sổ', 'Kể lại việc em đã làm', 'Bộc lộ sự ngạc nhiên'],
    ['Trong câu “Tiếng cười nói rộn ràng vang khắp sân trường.”, từ “rộn ràng” thuộc từ loại nào?', 'Tính từ (từ láy)', 'Danh từ', 'Động từ', 'Quan hệ từ'],
  ],
  5: [
    ['Từ “chín” trong “lúa chín vàng” và từ “chín” trong “số chín” có quan hệ gì với nhau?', 'Từ đồng âm', 'Từ nhiều nghĩa', 'Từ đồng nghĩa', 'Từ trái nghĩa'],
    ['Từ “chân” trong “đau chân” và từ “chân” trong “chân núi” có quan hệ gì với nhau?', 'Từ nhiều nghĩa (nghĩa gốc – nghĩa chuyển)', 'Từ đồng âm khác hẳn nghĩa', 'Từ trái nghĩa', 'Từ láy'],
    ['Từ “mắt” trong trường hợp nào dưới đây được dùng theo NGHĨA GỐC?', 'Đôi mắt bé tròn xoe, đen láy.', 'Quả na đã mở mắt sắp chín.', 'Mắt lưới đánh cá đan rất đều.', 'Mắt tre nổi rõ từng đốt.'],
    ['Cặp quan hệ từ trong câu ghép “Vì trời mưa to nên đường bị ngập.” biểu thị quan hệ gì?', 'Nguyên nhân – kết quả', 'Tương phản', 'Điều kiện – kết quả', 'Tăng tiến'],
    ['Cặp quan hệ từ trong câu ghép “Tuy nhà xa trường nhưng bạn Hà luôn đi học đúng giờ.” biểu thị quan hệ gì?', 'Tương phản', 'Nguyên nhân – kết quả', 'Điều kiện – kết quả', 'Tăng tiến'],
    ['Cặp quan hệ từ trong câu ghép “Nếu chúng ta tích cực trồng cây thì môi trường sẽ ngày càng trong lành.” biểu thị quan hệ gì?', 'Điều kiện (giả thiết) – kết quả', 'Tương phản', 'Nguyên nhân – kết quả', 'Tăng tiến'],
    ['Cặp quan hệ từ trong câu ghép “Lan không chỉ học giỏi Toán mà bạn ấy còn vẽ rất đẹp.” biểu thị quan hệ gì?', 'Tăng tiến', 'Tương phản', 'Nguyên nhân – kết quả', 'Điều kiện – kết quả'],
    ['Hai câu “Bé Na có một chú mèo mướp. Chú mèo rất thích nằm sưởi nắng.” liên kết với nhau bằng phép nào?', 'Phép lặp từ ngữ (“chú mèo”)', 'Phép thế bằng đại từ', 'Phép nối bằng quan hệ từ', 'Không có phép liên kết'],
    ['Hai câu “Bác Hồ sống rất giản dị. Người luôn dành tình thương bao la cho thiếu nhi.” liên kết với nhau bằng phép nào?', 'Phép thế (“Người” thay cho “Bác Hồ”)', 'Phép lặp từ ngữ', 'Phép nối bằng quan hệ từ', 'Phép so sánh'],
    ['Hai câu “Mùa xuân đã về. Tuy nhiên, trời vẫn còn se lạnh.” liên kết với nhau bằng phép nào?', 'Phép nối (“Tuy nhiên”)', 'Phép thế', 'Phép lặp từ ngữ', 'Phép nhân hóa'],
    ['Câu nào dưới đây là CÂU GHÉP?', 'Mặt trời lên, sương mù tan dần trên sườn núi.', 'Buổi sáng, mặt trời lên rực rỡ sau rặng tre.', 'Sương mù trắng xóa phủ kín con đường làng.', 'Những tia nắng sớm làm bừng sáng cả khu vườn.'],
    ['Đại từ xưng hô “chúng ta” và “chúng tôi” khác nhau ở điểm nào?', '“Chúng ta” bao gồm cả người nghe, còn “chúng tôi” không bao gồm người nghe', '“Chúng tôi” dùng cho số ít, “chúng ta” dùng cho số nhiều', 'Hai từ hoàn toàn giống nhau, thay thế cho nhau trong mọi trường hợp', '“Chúng ta” chỉ dùng trong văn thơ cổ'],
  ],
};
