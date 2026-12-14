# CỘI NGUỒN
## ĐẶC TẢ SẢN PHẨM — BẢN TIẾNG VIỆT DÀNH CHO FOUNDER
**Phiên bản tham chiếu:** Master V1.2-R1 + hiệu chỉnh G21-01 | 14/12/2026  
**MQ Studio · Independent Software Studio · Vietnam**  
*Những sản phẩm nhỏ. Những giá trị lớn.*

### Phạm vi và cách đọc
Tài liệu giúp Founder đọc toàn bộ sản phẩm bằng tiếng Việt, không cần đọc trước từng hợp đồng kỹ thuật. Được biên soạn từ hồ sơ đã ghim ở mục 12, không phải đặc tả kiến trúc mới và không thay thế Master hoặc Atlas. Các nhãn màn hình trong tài liệu là cách diễn giải/nhóm công việc đề xuất để phục vụ thiết kế, không phải danh sách route đã lập trình hay số lượng màn hình đã nghiệm thu. Không đưa thêm yêu cầu nghiệp vụ ngoài nguồn; tính năng nâng cao chưa đủ điều kiện vẫn giữ trong phạm vi dài hạn, không cam kết phát hành đồng thời. 
**Trạng thái:** ĐẶC TẢ ĐỂ FOUNDER DUYỆT. Master R1 đã qua R10 recheck AMBER; 7/7 phản ví dụ G19 được xử lý ở cấp đặc tả, 16/16 điều chỉnh được chấp nhận trong phạm vi kiểm định. G21-01 đã có erratum do Lead bàn giao, chưa có GREEN mới của R10. Lệnh “Chốt” tiếp sau đề xuất biên soạn bản tiếng Việt được hiểu là đồng ý lập hồ sơ này, không tự suy diễn thành quyết định phê duyệt công nghệ hoặc mở W3/W4. V1.1 vẫn có hiệu lực đến khi Founder phê duyệt đúng R1 + G21-01. 
Ký hiệu: **S0** nền an toàn bắt buộc; **S1** lát cắt gia phả/di sản/sự kiện thủ công; **S1b** vòng đời media đầy đủ trong từng ngữ cảnh phát hành; **S2** nghiệp vụ nâng cao có cổng riêng. Đây là thứ tự đề xuất, không phải trạng thái đã triển khai. **KHÓA** nghĩa chưa được phép bật; **ỨNG VIÊN** nghĩa phương án cần chốt/kiểm chứng. L0 tắt; L1 nội bộ mô phỏng, chưa hoàn chỉnh; L2 chỉ khi đủ phụ thuộc và nghiệm thu độc lập W5. Không có tuyên bố app thực tế đã L2.

---

## 1. Tầm nhìn và cấu trúc sản phẩm

Cội Nguồn là không gian văn hóa từ đường gia tộc trên môi trường số: nơi người trong gia đình tìm về nguồn cội, hiểu các mối quan hệ, lưu lại câu chuyện và tư liệu, cùng gìn giữ di sản, phong tục và những việc chung. Không chỉ vẽ một cây gia phả; cũng không phải mạng xã hội công khai hoặc phần mềm hành chính dành riêng cho trưởng họ. Tâm dược là giá trị kết nối, cảm giác thuộc về, không phải chức năng trị liệu hay y khoa.

**Từ đường số bao trùm sáu trụ cột có giá trị ngang nhau.**

| Trụ cột | Câu hỏi trung tâm | Giá trị |
|---|---|---|
| Gia phả | Tôi là ai, có quan hệ thế nào với người thân? | Huyết mạch, nhân thân, chi nhánh, thế hệ |
| Gia sử | Gia đình đã đi qua những gì? | Lịch sử, sự kiện, tiểu sử và nguồn chứng cứ |
| Gia ký | Người đi trước muốn kể lại điều gì? | Ký ức, nhật ký, lời nhắn, câu chuyện nhiều thế hệ |
| Gia bảo | Gia đình còn giữ những gì? | Kỷ vật, ảnh, tư liệu, tàng thư, tài sản và di sản |
| Gia lễ | Gia đình gìn giữ những dịp và nếp sống nào? | Nghi lễ, lịch, giỗ, cưới, tang, phong tục |
| Gia đình | Chúng ta kết nối và cùng lo việc chung thế nào? | Không gian riêng tư, cộng tác, quỹ, học hỏi và kế tục |

Nguồn cội, tìm kiếm, thông báo, trình soạn thảo, thư viện media, xuất sách, thiết lập và quản trị là lối vào hoặc năng lực dùng chung; không phải trụ cột thứ bảy. Một hồ sơ người, câu chuyện, kỷ vật, chứng từ hay tài liệu có một định danh chính, một nơi lưu trữ có thẩm quyền, có liên kết đến các gian liên quan nếu được phép. Không sao chép dữ liệu chỉ để hiển thị nhiều nơi.

## 2. Người sử dụng, điều hướng và trải nghiệm chung

### 2.1. Các vai trò sử dụng
- Thành viên được phép: tìm người, đọc lịch sử và ký ức, xem kỷ vật và sự kiện trong phạm vi được cấp; không mặc định thấy toàn bộ gia đình.
- Người đóng góp: bổ sung ký ức/tư liệu, đề xuất hồ sơ hoặc sửa thông tin, theo dõi trạng thái; đóng góp không đồng nghĩa công bố.
- Người kể chuyện, chủ thể, người hỗ trợ ghi chép: ba trách nhiệm có thể khác nhau; xin phép, ghi rõ nguồn, đọc lại cho người kể. Không dùng chung mật khẩu/OTP; có thể từ chối hoặc chọn bản giấy.
- Người rà soát và người công bố: xét đúng phiên bản và quyền độc lập; người đề xuất không tự biến thông tin chưa kiểm chứng thành kết luận gia phả.
- Người quản trị được ủy quyền: tiếp nhận thành viên, phân quyền, bàn giao, thu hồi; không tự có quyền xem mọi tư liệu vì chức danh hoặc vai vế.
- Người điều phối sự kiện, quản lý kỷ vật, phụ trách quỹ, người phê duyệt/ghi sổ/đối soát và kiểm tra: vai trò theo phạm vi riêng; một người có thể giữ nhiều vai nhưng không tự phê duyệt nghiệp vụ rủi ro cao bằng cách đổi vai. Một người quản lý duy nhất chỉ có thể thực hiện bản nháp riêng trong những quy trình cần người độc lập.
Không suy diễn quyền từ huyết thống, tuổi, giới, chi nhánh, vị trí trưởng họ hoặc giấy tờ. Hồ sơ tiền nhân, người không có tài khoản, dữ kiện không rõ vẫn có giá trị. Không mở luồng đăng ký trẻ em mới.

### 2.2. Bản đồ trải nghiệm (nhãn đề xuất, không phải route đã chạy)
| Màn hình/nhóm | Nội dung và hành động chính | Liên kết |
|---|---|---|
| Nguồn cội / Từ đường | Mở vào không gian gia đình; tìm người thân, đọc chuyện nhà, xem kỷ vật, góp ký ức; lối vào sáu gian; chỉ trưng bày được phép | Tất cả sáu gian |
| Tìm | Tìm theo tên, tên khác, người, chuyện, tư liệu, thể loại, từ khóa; kết quả phân nhóm, lọc, chọn, trở về đúng vị trí | Gia phả, Gia sử, Gia ký, Gia bảo, Gia lễ, Gia đình |
| Các gian | Danh mục sáu trụ cột, nhận diện rõ, không tạo menu riêng cho từng thể loại tri thức | Sáu gian |
| Hướng dẫn nhập môn | Năm chủ đề tùy chọn: chọn việc cần làm, tìm hiểu người thân, góp ký ức/hồ sơ, xem phong tục, kiểm soát chia sẻ/bàn giao | Chỉ mở chức năng được phép |
| Trung tâm thông báo | Trạng thái việc cần xử lý, tùy chọn thông báo; nhắc lịch và đẩy thiết bị có điều kiện | Gia lễ/Gia đình |
| Thiết lập cá nhân và quản trị | Tài khoản, quyền, phiên, liên hệ tùy chọn, hỗ trợ, bàn giao, khôi phục; công cụ quản trị theo ngữ cảnh | S0, CR19 |
Điện thoại ưu tiên bố cục bốn lối vào đề xuất của UX012: **Nguồn cội – Gia phả – Tìm – Các gian**. Đây là cách điều hướng, không thay cấu trúc sáu trụ cột. Desktop/tablet dùng bố cục thích ứng, có thể đặt danh mục hoặc bảng chi tiết cạnh nội dung khi đủ chỗ. Không biến màn hình đầu thành dashboard quản trị dày đặc.

## 3. GIA PHẢ — huyết mạch và nhân thân
**Mục tiêu:** tìm hiểu quan hệ gia đình rõ ràng, lưu được những trường hợp phức tạp và nguồn chưa chắc chắn. CR03/07/19, KN-S01; liên quan CR02/08/09/10/11/18.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Cây gia phả | Chế độ tổ tiên, hậu duệ, toàn cây, hình quạt; chọn gốc xem, phóng to/thu nhỏ/di chuyển, thu gọn nhánh, hướng dẫn đời, dấu quan hệ vợ chồng, danh sách tương đương để không bắt buộc dùng đồ thị; minimap/LOD là ứng viên | S1, chế độ nâng cao theo cổng |
| Danh bạ gia phả | Danh sách, tìm tên/tên khác, lọc chi/đời, sắp xếp; kết quả có phạm vi, không báo số lượng người bị ẩn; xem hồ sơ bằng thao tác rõ ràng | S1 |
| Hồ sơ người | Tên, tên húy/tự/hiệu/tên khác, ảnh, ngày sinh/mất nếu biết, tiểu sử và nguồn, nghề nghiệp/nơi ở nếu được phép, quan hệ và nhánh, liên kết sự kiện/chuyện/kỷ vật; không bắt buộc email, điện thoại, CCCD hoặc tài khoản | S1; media S1b |
| Thêm người thân | Thêm từ cây hoặc hồ sơ hiện tại, nhập dữ kiện tối thiểu, ngày đủ/thiếu/không rõ, chân dung tùy chọn; đề xuất và đọc lại trước rà soát; trạng thái chưa chắc chắn rõ ràng | S1 |
| Quan hệ và gia đình | Cha/mẹ/con, nhiều hôn phối/giai đoạn, quan hệ sinh học/nuôi/con riêng/chưa rõ; không tự đồng nhất loại quan hệ; kiểm soát vòng lặp dòng tổ tiên, quan hệ còn tranh luận không thành kết luận | S1 |
| Chi và thế hệ | Không gian chi nhánh theo quyền, đời/gốc xem, danh sách các thành viên có thể xem, liên kết hoạt động của chi; không tự cấp quyền theo chi hoặc loại trừ một người vì quan hệ chưa chắc | S1, tương tác S2 |
| Xưng hô | Tìm mối quan hệ tương đối theo người đang xem; khi mơ hồ hoặc có nhiều cách hiểu thì hỏi lại, không tự khẳng định một vai xưng hô | S1/ứng viên nâng cao |
| Đối chiếu nguồn, trùng và bất thường | Đề xuất chỉnh sửa, rà soát nguồn và xung đột, phát hiện bản ghi nghi trùng; hợp nhất chỉ theo phương án rõ ràng, không tự gộp vì giống tên/điện thoại; cảnh báo và hợp nhất nâng cao cần thử nghiệm | S1 rà soát, gộp nâng cao có cổng |
| Thống kê | Số liệu được phép về chi/đời, tuổi/thọ, còn sống/mất, mức độ đầy đủ, dữ kiện thiếu; ghi mẫu số và giới hạn, không chấm “điểm hiếu thảo” hoặc suy ra tuổi từ ngày không rõ | S1 cơ bản; nâng cao có cổng |
| Liên hệ và liên kết tài khoản | Liên hệ tùy chọn, email/Gmail/điện thoại/link xã hội do người dùng nhập; nguồn và trạng thái xác minh; yêu cầu nhận hồ sơ qua xét duyệt riêng, thu hồi, tranh chấp không tự gộp | S2 KHÓA |
| Hồ sơ xuất/print | Trích lục người, cây SVG/PDF/khổ lớn A0/A1 là ứng viên; bản in chỉ có dữ liệu được phép, phân biệt nguyên bản với bản phát sinh | Xuất chuyên biệt KHÓA |
**Hành trình:** tìm người → xem hồ sơ/cây → chuyển gốc hoặc xem nguồn liên quan → đề xuất thêm/sửa → rà soát độc lập → kích hoạt kết luận nếu đủ căn cứ → công bố riêng theo quyền. Trạng thái tranh chấp vẫn được giữ trong hồ sơ phù hợp, không tự chuyển thành fact.

## 4. GIA SỬ — lịch sử, tiểu sử và chứng cứ
**Mục tiêu:** gìn giữ lịch sử gia đình có nguồn, nhiều góc nhìn và bối cảnh. CR07/08/10/11/12/13/18, KN-S02.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Dòng thời gian | Mốc của gia tộc, chi, người hoặc sự kiện; lọc theo phạm vi, thời kỳ, người liên quan; ngày ghi nguyên văn, ngày xác định được, ngày thiếu hoặc chưa rõ tách biệt | S1 |
| Tiểu sử | Bài tiểu sử nhiều đoạn, ảnh và tư liệu hỗ trợ; gắn người từ Gia phả; nguồn, người ghi, phiên bản, trạng thái xác minh; không AI tự tạo tiểu sử xác thực | S1/S1b |
| Sự kiện lịch sử | Đề xuất mốc sinh/mất, cư trú, nghề nghiệp, di chuyển, thành tựu hoặc việc chung khi có nguồn phù hợp; lưu lời kể khác nhau; không tự xác nhận hôn nhân/tử vong từ lễ | S1 |
| Bối cảnh địa phương và di cư | Tư liệu lịch sử địa phương, dòng di cư, nơi chốn được phép, lời giải thích/nhận định; bản đồ di cư ứng viên có cổng quyền vị trí và egress, không tự công khai địa chỉ | S1 tư liệu, bản đồ nâng cao |
| Soạn thảo bài sử | Tiêu đề, nội dung có cấu trúc, mốc thời gian, nguồn/chú dẫn, người liên quan, media tùy chọn; lưu nháp và gửi rà soát; bản công bố ràng buộc phiên bản | S1/S1b |
| Đọc và đối chiếu chứng cứ | Xem bản gốc, nguồn, vị trí trích dẫn, tác giả/người kể, độ chắc chắn, các dị bản và giải thích; người có quyền đề xuất chỉnh sửa phiên bản, không ghi đè chứng cứ | S1/S1b |
| Biên soạn sử gia đình | Chọn mốc, tiểu sử, chương và tài liệu được phép để lập sách, kiểm tra thứ tự và nguồn; PDF/HTML/in chuyên biệt chỉ khi hợp đồng xuất đủ | Ứng viên; xuất chuyên biệt KHÓA |
Liên kết Gia bảo (nguồn vật chứng), Gia phả (người), Gia ký (lời kể), Gia lễ (ghi nhận sự kiện), Gia đình (mốc dự án đã xét duyệt). Một lời kể có thể rất có giá trị dù chưa được xác nhận là sự thật lịch sử.

## 5. GIA KÝ — nhật ký, ký ức và câu chuyện tiếp nối
**Mục tiêu:** người lớn tuổi có thể truyền lại ký ức, người trẻ dễ khám phá và góp phần bảo tồn. CR11/12/16/17/18, KN-S03.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Nhật ký và kho câu chuyện | Danh sách bài viết theo người/chi/thời kỳ/chủ đề trong phạm vi được phép; tìm, lọc, đọc, xem tác giả/người kể/nguồn | S1 |
| Thư và lời nhắn | Viết thư, lời dặn, hồi ký, kỷ niệm; xác định người kể/người ghi/người nhận theo quyền; không phải hệ thống nhắn tin trực tiếp | S1 |
| Vè, ca dao, tục ngữ, thơ, truyện | Tư liệu văn học dân gian và câu chuyện gia đình, gắn thể loại, dị bản, vùng, tác giả/người sưu tầm/người kể nếu biết; ghi nguồn và quyền, không sao chép tác phẩm chưa được phép | S1 tư liệu; bộ sưu tập có cổng |
| Phỏng vấn và ghi âm | Chọn chủ đề, ghi lại lời kể/đọc vè/đọc thơ, ghi rõ vai trò, xin phép ghi và chia sẻ riêng, đọc lại nội dung cho người kể; bản giấy hoặc gõ chữ vẫn hợp lệ | S1b; ghi âm/định dạng có cổng |
| Trình đọc câu chuyện | Văn bản dài dễ đọc, ảnh/audio/video/tài liệu nếu được phép, phụ đề/bản chép lời; tăng chữ, nguồn và liên kết; không tự bật media hay buộc tương tác | S1/S1b |
| Trình viết | Soạn văn bản dạng khối, ảnh/âm thanh/video/tệp, chú thích, trích nguồn; tách nháp/gửi duyệt/công bố; lưu phiên bản và trạng thái ghi nhận | S1/S1b |
| Viết tiếp câu chuyện | Chọn đúng chương/phiên bản gốc; tạo bản nháp mới, tác giả mới, liên kết tập/chương và nguồn; không ghi đè bài gốc, không tự sao chép nội dung ẩn; rà soát và công bố riêng | S2 KHÓA |
| Tương tác dưới bài | Bình luận/trả lời/bày tỏ cảm xúc/báo cáo, đề xuất sửa tách khỏi lời bình, chia sẻ nội bộ có phạm vi; mỗi người một trạng thái cảm xúc cho đúng phiên bản, set/remove không toggle trên API | S2 KHÓA |
| Tập chuyện và sách ký ức | Sắp xếp chương, giữ đúng thứ tự và bản quyền, kiểm soát vòng tham chiếu, xuất sách khi đủ điều kiện; không tự cấp quyền do vào bộ sưu tập | S2/ứng viên xuất KHÓA |
**Hành trình góp ký ức:** chọn người/chủ đề → nhập lời kể hoặc ghi âm nếu được phép → kiểm tra nguồn và sự đồng ý → lưu nháp → đọc lại → gửi duyệt → công bố đúng phiên bản → người khác đọc/viết tiếp chỉ khi chức năng và quyền đã được mở.

## 6. GIA BẢO — di sản, tàng thư, bảo tàng số
**Mục tiêu:** số hóa có trách nhiệm những gì gia đình đang giữ và muốn truyền lại. CR01/08/09/11/12/13/14/18, KN-S04.

### 6.1. Không gian trưng bày
Giữ sáu loại phòng trưng bày RC2 cùng tuyến triển lãm theo chủ đề:
| Phòng/collection | Nội dung |
|---|---|
| Thư pháp và câu đối | Bản gốc, chữ Hán/Nôm/Quốc ngữ, cách đọc/nghĩa/phiên bản; khung Đỏ son, Giấy dó, Gỗ trầm, Tranh cuộn là bốn phương án kế thừa |
| Chân dung tiền nhân | Chân dung kèm nguồn, người, bối cảnh; hình minh họa phải phân biệt với ảnh thật |
| Ảnh gia tộc | Album ảnh, dịp chụp, người liên quan, chú thích, phiên bản/nguồn |
| Kỷ vật gia truyền | Mô tả vật, chất liệu/thời kỳ nếu có căn cứ, nguồn, lịch sử và người giữ |
| Gia phong và gia huấn | Gia huấn, gia quy, lời dạy, cổ thư/tư liệu; không ép người đọc tuân một hệ tư tưởng |
| Nghi lễ và phong tục | Tư liệu hình ảnh/văn bản về tục lệ; liên kết Gia lễ, không tạo lịch riêng |
| Triển lãm theo chủ đề | Bộ sưu tập tuyển chọn từ nội dung có quyền; không phải phòng thứ bảy có cơ sở dữ liệu riêng |
Danh mục này nằm trong trải nghiệm Từ đường số/Gia bảo, không thay đổi sáu trụ cột.

### 6.2. Các chức năng
| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Kho kỷ vật | Danh mục, tìm/lọc, hồ sơ kỷ vật, ảnh/chứng cứ, nguồn, ghi chú, liên kết người/sự kiện; người giữ hiện tại tách khỏi người được cho là sở hữu | S1 danh mục, S1b media |
| Phòng trưng bày | Xem theo phòng/chủ đề, chọn hiện vật, đọc toàn màn hình và nguồn; hiện vật ẩn không lộ thumbnail, tiêu đề hoặc số lượng | S1/S1b; mở rộng có cổng |
| Tàng thư gia tộc | Gia huấn, cổ thư, Nho học, thư pháp, tri thức nghề thủ công, tài liệu gia đình; theo loại/chủ đề/tác giả/ngôn ngữ/nguồn | S1 danh mục/đọc có quyền; collection nâng cao có cổng |
| Đọc nguyên bản và dị bản | Bản gốc, ảnh chữ, nguyên văn, phiên âm/phiên đọc, dịch, diễn giải và biến thể trình bày tách biệt; chữ chưa đọc được đánh dấu, không tự điền; quyền sử dụng/nguồn luôn rõ | S1/S1b |
| Bộ sưu tập | Thêm mục qua liên kết phiên bản, sắp xếp/chia phần, sửa thông tin; không nhân đôi bản gốc; lồng bộ sưu tập KHÓA khi chưa chốt chu trình/giới hạn | Ứng viên sau quyền và chính sách |
| Hồ sơ tài sản | Từ đường, hiện vật, mộ phần và tài sản chung theo phạm vi; tồn tại vật lý, tình trạng, nơi giữ/vị trí được phép, bảo dưỡng, chứng cứ và tranh chấp; ảnh không chứng minh quyền sở hữu | S2 KHÓA |
| Dự án bảo tồn/xây dựng | Đề xuất sửa chữa/xây dựng, kế hoạch/phạm vi, dự toán phiên bản, mốc tiến độ, chứng từ, ghi nhận nghiệm thu/bàn giao; liên kết quỹ và sự kiện, không nhập tiền hai lần | S2 KHÓA |
| Sách và in tư liệu | Chọn bản/hiện vật được phép, trình bày chữ và nguồn, bố cục đẹp, PDF/HTML/ấn phẩm giấy ứng viên; không sao chép tài liệu chưa rõ quyền | Xuất chuyên biệt KHÓA |
**Quy tắc:** bản gốc và bản dùng để hiển thị/phát lại khác nhau; sửa chú thích hoặc bỏ một liên kết không đồng nghĩa xóa tệp gốc dùng chung. Chỉ xóa theo quyền, nghĩa vụ lưu giữ và kiểm tra không còn liên kết hợp lệ. Không đưa bản gốc tư liệu riêng lên GitHub.

## 7. GIA LỄ — nghi lễ, lịch và nếp sống
**Mục tiêu:** giúp gia đình ghi nhớ, hiểu và chuẩn bị các dịp theo truyền thống riêng, không áp đặt tập tục. CR05/06/12/13/14/15/18, CER-A01–07, KN-S05.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Lịch gia đình | Xem ngày/tháng và danh sách dịp được phép; ngày dương đã xác định hiển thị dd/MM/yyyy, giữ nguyên ngày âm/ngày thiếu; không đoán ngày chuyển đổi | S1 thủ công |
| Ngày giỗ và kỷ niệm | Hồ sơ ngày giỗ, sinh nhật, kỷ niệm, Tết, họp họ; ngày mất, ngày tang, chôn cất và ngày giỗ là dữ kiện khác nhau; quy tắc lặp lại riêng | S1 thủ công; tính lịch tự động có cổng |
| Lễ vòng đời | Cưới/hỏi, tang/lễ tiễn biệt, đầy tháng/thôi nôi, mừng thọ, họp họ, về nhà mới, tốt nghiệp và dịp tùy chỉnh; ghi ngày dự kiến/thực tế và nguồn; không tự tạo quan hệ hay sự kiện pháp lý | S1 ghi nhận thủ công; lifecycle S2 KHÓA |
| Chuẩn bị nghi lễ | Danh sách việc cần làm, nội dung tham khảo, văn khấn/phong tục được phép, người phụ trách; lựa chọn theo truyền thống gia đình và quyền từ chối | S1 tham khảo; điều phối nâng cao có cổng |
| Trang sự kiện | Lịch đề xuất/xác nhận/đổi lịch/hoàn thành/hủy, địa điểm/phạm vi/nguồn, chương trình và liên kết tư liệu; xác nhận độc lập khi mở nghiệp vụ | S2 KHÓA |
| Khách mời và tham dự | Mời người đã có quyền, tự trả lời tham dự/không tham dự, trạng thái riêng tư; không tự cấp quyền thành viên, không lộ địa điểm hay danh sách khách; lịch đổi làm vô hiệu lời mời/job cũ | S2 KHÓA |
| Thông báo nhắc dịp | Lựa chọn nhắc 0/1/3/7 ngày hoặc tùy chỉnh theo chính sách, nhắc trong app/đẩy PWA là ứng viên; nội dung màn hình khóa chung chung, chỉ gửi khi ngày/phạm vi/người nhận còn hiệu lực | S2 KHÓA; provider/range/license F02 HOLD |
| Tư liệu văn hóa | Lịch pháp, tục lệ, tử vi, phong thủy, cách diễn giải nghi lễ có ghi nguồn; nhãn quan niệm/truyền thống, không phải sự thật lịch sử, không tạo dự đoán hay thu giờ sinh để bói | S1 tư liệu có quyền |
| Kết nối việc chung | Liên kết ký ức/ảnh, mốc lịch sử, dự toán và quyết toán được duyệt; quà cưới/phúng viếng riêng không mặc định thành thu quỹ; hủy sự kiện không tự ghi hay đảo sổ | S2 tài chính KHÓA |
**Ranh giới bắt buộc:** phiên bản R1 chỉ cho phép lát cắt S1 ghi nhận lễ thủ công (A09.record), rà soát độc lập và công bố có quyền; chưa xác nhận/đổi lịch/mời/RSVP/gửi nhắc tự động trong sản phẩm. Lịch âm tự động chỉ sau khi xác minh phạm vi năm, tháng nhuận, tháng thiếu, múi giờ và quyền sử dụng nguồn. Không hứa nhắc đúng mọi năm. Đặc biệt tang lễ: không tự gửi lời chia buồn, không ép tham gia hay công khai thông tin nhạy cảm.

## 8. GIA ĐÌNH — kết nối, cộng tác và gìn giữ việc chung
**Mục tiêu:** một không gian riêng tư giúp các thế hệ cùng đóng góp và quản lý những gì thuộc phạm vi gia đình. CR12/14/15/16/17/18/19, KN-S06.

### 8.1. Cộng tác gia đình
| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Không gian gia đình/chi | Hoạt động được phép theo thời gian hoặc tuyển chọn; câu chuyện, mốc, kỷ vật, sự kiện liên kết chứ không sao chép; không tối ưu gây nghiện | S2 KHÓA |
| Bài viết gia đình | Soạn bài, chọn ngữ cảnh, phiên bản, media, nguồn và đối tượng; không tự công bố khi chưa duyệt | S2 KHÓA |
| Bình luận và cảm xúc | Trả lời theo luồng, sửa của chính mình, thu hồi, cảm xúc tôn trọng, xem số lượng được phép; không hiển thị tương tác bị ẩn | S2 KHÓA; thiếu comment withdrawal không mở |
| Kiểm duyệt | Báo cáo, quyết định ẩn/hạn chế, khiếu nại và xét lại; không dùng kiểm duyệt để tự sửa sự thật lịch sử; khôi phục hiển thị cần quyền công bố hiện tại | S2 KHÓA |
| Gia quy và học tập | Gia quy/lời dạy, thảo luận văn hóa, truyền nghề, đọc và trao đổi giữa thế hệ; tự nguyện, không xếp hạng hay ép buộc | S1 đọc có quyền; S2 tương tác |
| Thành viên và quyền | Yêu cầu tham gia, lời mời đúng người, tiếp nhận, cấp quyền rõ phạm vi, xem lại/thu hồi, bàn giao; không tự có quyền vì được mời dự lễ hoặc có họ tên giống nhau | S0 an toàn; cộng tác S2 |
| Liên hệ và tài khoản | Năm lớp: hồ sơ gia phả, liên hệ riêng, tài khoản/đăng nhập, liên kết người-tài khoản, xác minh hạn chế; tùy chọn, không bắt buộc CCCD, không tự lấy danh bạ/link mạng xã hội, không tự chọn Google/Facebook | Liên hệ và link S2 KHÓA; xác minh riêng KHÓA |
### 8.2. Quỹ và đóng góp — ghi nhận, không thanh toán
| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Tổng quan quỹ | Quỹ theo mục đích, kỳ, số dư đầu/thu/chi/chuyển nội bộ/đảo/cuối, mốc dữ liệu; số tiền đang dành cho khoản đã duyệt khác số dư tài khoản, không coi là số dư ngân hàng xác minh | S2 KHÓA |
| Sổ đóng góp | Thu thực tế, cam kết, đóng góp hiện vật tách biệt; đóng góp tự nguyện, tên người có thể được bảo vệ với người đọc thông thường | S2 KHÓA |
| Phiếu và chứng từ | Đề xuất thu/chi, gắn chứng cứ và mục đích, người độc lập duyệt, ghi sổ, đối soát; theo dõi trạng thái; không coi ảnh hóa đơn là phê duyệt hay thanh toán | S2 KHÓA |
| Nhật ký tài chính | Tiền VND nguyên, hai hay nhiều bút toán cân bằng, chứng từ một lần, số dư tài khoản và quỹ đều phải đủ, không sửa/xóa số đã ghi | S2 KHÓA |
| Đối soát | So sánh số ghi nhận với chứng từ/sao kê hoặc kiểm đếm được đưa vào theo quyền; khớp/chưa khớp/sai lệch; chặn đóng kỳ khi còn sai lệch chưa xử lý | S2 KHÓA |
| Dự toán và quyết toán | Dự toán đã duyệt, khoản dự trữ/đã cam kết, chi thực tế, phân bổ đúng sự kiện/dự án; một khoản chi không cộng hai lần | S2 KHÓA |
| Báo cáo và kiểm tra | Kỳ, phạm vi, phiên bản, chứng từ được quyền xem, tổng đầu-cuối và dòng biến động; nếu ẩn chi tiết gây suy ra danh tính hoặc sai tổng thì chỉ tổng hợp được phép hoặc từ chối | S2 KHÓA, xuất chuyên biệt KHÓA |
| Điều chỉnh có kiểm soát | Đảo giao dịch gốc đủ điều kiện đúng một lần, không đảo giao dịch đảo; hoàn tiền, chuyển khác quỹ, mở lại kỳ, điều chỉnh kỳ đã đóng KHÓA khi chưa chốt chính sách | S2 KHÓA |
**Ví dụ giả lập để hiểu nghiệp vụ:** đầu kỳ 2.000.000đ, thu thực tế 1.000.000đ, chi 300.000đ, chuyển 200.000đ từ tiền mặt sang tài khoản ghi nhận cùng quỹ; cuối kỳ 2.700.000đ. Cam kết 500.000đ hoặc hiện vật trị giá 200.000đ không được cộng thành tiền thực thu. Chuyển giữa hai tài khoản cùng quỹ không phải thu hoặc chi. Đây là minh họa từ R08, không phải sổ quỹ thật. 
R1 chỉ cho phép cấu hình fixture tài chính giả lập F-A trong môi trường kiểm thử đã được duyệt. Tài khoản/quỹ/mục đích thực tế, sơ đồ tài khoản, vai trò, ngưỡng, biểu mẫu, hoàn tiền, xác minh pháp lý cần quyết định riêng. Không có ví, thanh toán, giữ tiền, kết nối ngân hàng hoặc quyên góp công khai.

## 9. Năng lực dùng chung xuyên sáu gian
### 9.1. Soạn thảo, media và xuất tài liệu
| Năng lực | Hành vi sản phẩm |
|---|---|
| Trình soạn thảo | Gõ văn bản tiếng Việt đầy đủ dấu, tiêu đề/đoạn, khối nội dung, danh sách, trích dẫn; bảng và chức năng Word-like phức tạp là ứng viên. Dán nội dung an toàn, không chạy mã/đối tượng nhúng nguy hiểm. Trình viết dài toàn màn hình, bình luận dạng gọn nếu được bật. |
| Thêm media | Chọn ảnh/audio/video/tài liệu, chú thích, alt text, phụ đề/bản chép lời, nguồn, quyền và đồng ý; chỉ lưu dữ liệu thực khi cổng mở. Thứ tự media và văn bản cùng phiên bản; một trình xử lý dùng chung, không làm sáu bộ upload. |
| Vòng đời media | Tiếp nhận có hạn mức → nhận bytes → kiểm định → stage hợp lệ → liên kết vào bản nháp → rà soát/công bố → xem đúng quyền. Chưa kiểm định không được báo lưu thành công. Hủy trước link khác bỏ link sau lưu. Thay media tạo phiên bản, giữ bản gốc theo quyền và nghĩa vụ lưu trữ. |
| Đọc/nghe/xem | Trình đọc và media viewer có điều khiển, phụ đề/alt text, không autoplay, quyền hiện tại kiểm tra trước thumbnail, tải, range, cache và in. Đọc nguồn/phiên bản chỉ nếu được phép. |
| Dữ liệu nhập | CSV/TSV/JSON/GEDCOM là các nhóm được đặc tả; Excel/XLSX/Word/PDF là ứng viên cần kiểm định; mẫu nhập, ánh xạ, xem trước, nhận diện lỗi/trùng và cách ly; không tự hợp nhất, không tuyên bố nhập GEDCOM không mất dữ liệu. |
| Bản xuất và sách | PDF/SVG/HTML/báo cáo/sách và in khổ lớn là các đầu ra định hướng; xác định đúng phạm vi và phiên bản, rõ trường bị loại; phân biệt bản đọc/chia sẻ với bản sao lưu phục hồi. Export chuyên biệt KHÓA. |
| Sao lưu/khôi phục | Kiểm tra manifest và bytes thực, dữ liệu liên kết nhất quán, quyền/thu hồi hiện tại, giao dịch và dấu mốc. Không khôi phục lại quyền đã thu hồi, phiên đăng nhập hay thông báo cũ. Thiếu chứng cứ thì báo không thể phục hồi phạm vi đó. |
### 9.2. Bảo mật được nhìn thấy từ UX
- Trạng thái bản nháp, đang duyệt, tranh luận, đã duyệt, công bố, thu hồi là khác nhau; một người dùng không tự đẩy qua mọi bước.
- Quyền xem khác quyền đóng góp, rà soát, công bố, chia sẻ, tải và quản trị. Không tiết lộ sự tồn tại của dữ liệu bị ẩn qua tìm kiếm, số lượng, link, thumbnail, báo cáo.
- Người đang sống/chưa rõ tình trạng và người chưa thành niên được bảo vệ mặc định; không suy diễn đồng ý vì im lặng. Bản ghi người đã mất vẫn cần quyền và nguồn thích hợp. Không dùng số CCCD, điện thoại làm định danh chính.
- Khi lỗi mạng, ứng dụng báo chưa xác định trạng thái, xác thực lại và kiểm tra yêu cầu cũ; không tự tạo yêu cầu mới. Chỉ báo “đã lưu” khi có kết quả COMMITTED hợp lệ. Tài chính và hạn chế quyền cần thêm chứng cứ bền vững đúng lớp. Không cam kết hoạt động offline an toàn chỉ vì PWA/IndexedDB.
- Không lưu bền dữ liệu riêng tư, bản nháp nhạy cảm hoặc hàng đợi upload offline trong lát cắt hiện tại; giao diện báo rõ trước khi nhập, khóa/xóa trạng thái tạm nhạy cảm khi mất kết nối/phiên theo hợp đồng. PWA shell/hướng dẫn không nhạy cảm là ứng viên; không tự quảng cáo đồng bộ offline.
- QR nếu có chỉ là lời mời opaque đã duyệt, không lộ hồ sơ hay tự cấp quyền. PIN che màn hình không phải xác thực. AI viết tiểu sử xác thực không bật; không dùng AI suy ra quan hệ, tử vi, bệnh lý, tương hợp, sức khỏe hay đầu tư. Nhóm máu chỉ là đề xuất hoãn, không thu thập ở phạm vi này.

### 9.3. Trạng thái màn hình bắt buộc
Mọi màn hình phải có trạng thái rỗng, đang tải, đọc được, nhập thiếu, đang lưu/kiểm định, thành công có chứng cứ, chưa rõ kết quả, xung đột phiên bản, bị thu hồi quyền, lỗi dịch vụ, và chức năng chưa mở phù hợp. Không giả lập số liệu “0” khi dữ liệu không có quyền xem hoặc chưa tải; không hứa hết lỗi. Người dùng quay lại được ngữ cảnh đã phép; nếu mất quyền thì không khôi phục màn hình chứa nội dung đã ẩn.

## 10. Ngôn ngữ thiết kế và cách sử dụng
Giữ bản sắc RC2 kết hợp phương án A Từ đường đương đại đã chọn, không thiết kế lại trắng trang. Đề xuất thống nhất vai trò màu: xanh rừng #1B3B2B, nền ngà #FAF7F2 và giấy #FFFDF9, mực nâu #231C16, vàng đọc được #856428, vàng sáng #C5A059 chỉ trang trí, đỏ son #823F31 cho ngữ cảnh di sản; màu trạng thái không dùng thay quyền. Dark mode có hệ vai trò riêng, không đổi toàn bộ màu tùy tiện. Đây là palette ứng viên R08, chưa chốt cuối; A vẫn là tham chiếu thiết kế đã chọn. Typography Việt đầy đủ dấu và văn tự Hán/Nôm, lựa chọn Noto Serif/Sans hoặc các font RC2 được phép; kiểm tra quyền, glyph, in/zoom, không sao chép font chưa được cấp phép. Biểu tượng mầm cây trên lá khô và dấu ấn MQ Studio là hướng thương hiệu, tài sản chính xác và quyền còn cần kiểm tra.
 
**Thiết bị và hành vi:**
- Mobile ưu tiên nội dung, header gọn, bottom navigation ổn định; editor/tìm kiếm/viewer phức tạp toàn màn hình, sheet/dialog cho lựa chọn ngắn; tránh modal chồng modal.
- Một vùng cuộn chính trên một bề mặt; khi Back khôi phục người/mục đang xem, bộ lọc, vị trí đọc hoặc camera cây gia phả theo quyền hiện tại. Màn hình mới bắt đầu đúng ngữ cảnh, không tự nhảy cuộn. Có nút Back/đóng nhìn thấy; vuốt là tùy chọn, không bắt buộc.
- Hỗ trợ bàn phím tiếng Việt/IME, safe area, phóng chữ 200%, reflow 320px, ưu tiên vùng chạm 44px, focus và tương phản WCAG 2.2 AA mục tiêu. Kiểm tra thiết bị thực; chưa có chứng nhận AA.
- Nội dung dài có khoảng đọc, nhóm trường hợp lý, chữ không tràn hoặc bị thu nhỏ để nhét vào khung. Danh sách 0/1/5/10/50/100 và dữ liệu lớn được kiểm tra, không nạp tất cả bài viết/media/cây.
- Người lớn tuổi có thể đọc chữ lớn, nhờ người hỗ trợ có ghi nhận, hoặc chọn giấy/đọc trực tiếp; người trẻ tìm nhanh và góp ký ức. Không gán tuổi thành quyền, không streak/điểm hiếu thảo. 

## 11. Bản đồ phạm vi kỹ thuật, mức hoàn thiện và nghiệm thu
### 11.1. 19 nhóm năng lực CR (không bổ sung CR20)
| Mã | Nội dung | Giai đoạn dự kiến, còn điều kiện |
|---|---|---|
| CR01 | Từ đường/trưng bày | S1/S1b, bộ sưu tập có cổng |
| CR02 | UX mobile/overlay | Xuyên suốt, thiết bị thực chưa kiểm |
| CR03 | Đồ thị, hồ sơ, quan hệ | S1 |
| CR04 | Design system/bản sắc/liên thế hệ | S1 thiết kế, VIS/R2 cần chứng cứ |
| CR05 | Lịch, nghi lễ, lễ vòng đời | S1 thủ công; S2 nâng cao KHÓA |
| CR06 | Thông báo/nhắc lịch | S2 có cổng provider/quyền |
| CR07 | Thống kê/độ đầy đủ | S1 gia phả; tài chính S2 KHÓA |
| CR08 | Sách và xuất/in | Bản đọc có quyền; xuất chuyên biệt KHÓA |
| CR09 | Nhập/trao đổi/khôi phục | S0/S1 hợp đồng; định dạng theo cổng |
| CR10 | Kế thừa/tổng hợp chứng cứ | Thiếu nguồn gốc giữ UNKNOWN |
| CR11 | Media | S1b, worker chưa mở |
| CR12 | Trình soạn thảo | S1/S1b; nâng cao có cổng |
| CR13 | Chữ Hán/Nôm/Quốc ngữ/thư pháp | S1/S1b; quyền font/in cần chứng minh |
| CR14 | Tài sản/dự án | S2 KHÓA |
| CR15 | Quỹ và minh bạch | S2 KHÓA, F-A fixture |
| CR16 | Mạng gia đình riêng | S2 KHÓA |
| CR17 | Chương tiếp nối | S2 KHÓA |
| CR18 | CRUD media theo từng ngữ cảnh | S1b/S2, đủ toàn vòng đời mới phát hành |
| CR19 | Liên hệ và định danh | S0 tách tài khoản/người; S2 tùy chọn KHÓA |
KN, CER, VIS, CAP là yêu cầu xuyên các CR trên, không thêm trụ cột. 33 chức năng RC2 và 20 ứng viên V2 xem phụ lục A/B. Các nhóm M/L/N cũ của Atlas là đề xuất; R1.4 và G21-01 chi phối điều kiện mở.

### 11.2. Nền kỹ thuật tóm tắt cho Founder
Một Backend có thẩm quyền, domain tách rõ, database quan hệ là hướng so sánh (chưa chọn engine), một sổ cái, hệ thống media dùng chung, quyền truy cập theo từng hành động/đối tượng/phiên bản/mục đích, kho bản gốc được bảo vệ, worker tách tải khỏi tương tác và cơ chế khôi phục. Không buộc microservices, Kubernetes, Redis/Kafka; chọn công nghệ sau bằng chứng. Dữ liệu tài chính và hiệu lực thu hồi quyền phải chứng thực đầy đủ theo lớp trước COMMITTED. Thiếu chứng cứ sau sự cố thì khóa phạm vi, không dùng bản sao lưu cũ để làm sống lại quyền hay tạo lại tiền. Điều chỉnh G21-01 chi phối các kỳ vọng kiểm thử và thời hạn biên nhận; không tự mở tính năng để chạy PASS.
 
| Kịch bản kiểm chứng (giả định) | T1 | T2 | T3 stress |
|---|---:|---:|---:|
| Bài viết đã từng công bố (tổng seed) | 10.000 | 100.000 | 1.000.000 |
| Đang hoạt động 97% / đã thu hồi 3% | 9.700/300 | 97.000/3.000 | 970.000/30.000 |
| Bình luận | 50.000 | 500.000 | 5.000.000 |
| Cảm xúc | 200.000 | 2.000.000 | 20.000.000 |
| Phiên hoạt động đồng thời | 100 | 500 | 1.000 |
| Request API/giây giả định | 20 | 100 | 200 |
| Media mô hình cơ sở, gồm 1 bản backup | 60 GB | 600 GB | 6 TB |
| Media mô hình mở rộng, gồm lịch sử, media bình luận, 2 backup và stage | 137,5 GB | 1.375 GB | 13,75 TB |
Các con số là khối lượng kiểm thử tổng hợp, không phải người dùng/dung lượng thực đã phục vụ. Chưa tính đủ DB/index/audit/nguồn độc lập và chi phí vận hành. T2 450 GB media hoạt động, đường truyền 100 Mbps cần ít nhất 10 giờ truyền lý tưởng chưa kiểm tra/khôi phục. T1/T2 p95 đọc ≤500ms, ghi ≤1s không tính xử lý media và lỗi kỹ thuật <1% là mục tiêu ứng viên; cần điều kiện đo, tỷ lệ thành công của yêu cầu hợp lệ, tải hỗn hợp, chi phí, RPO/RTO theo lớp và W5 độc lập. Không benchmark bằng cách từ chối tất cả yêu cầu.
### 11.3. Chưa được chứng nhận
- 74 tiêu chí bổ sung FND/FIN/NET/MED/ID/CER/CAP/KN/VIS là mã đặc tả; tất cả NOT RUN. Các cổng kế thừa AT, C, BOOT, PUB, TX, REC, DOC, CAL, ALG, EV, I04, F, J/P/U/IG/G10 giữ nguyên. NET-A03 dùng phiên bản R1 và erratum, không đếm thêm thành test thứ 75.
- Bốn P0 kỹ thuật I04-01/02/03/06 RED (đề xuất tự vượt review, undo lặp, khôi phục claims/audit/quyền, thu hồi/recipient/send). F01 nguồn mật HOLD, F02 lịch pháp/provider/range/license HOLD, F05 thực địa/accessibility HOLD; các phần F04/F06 còn lại chưa đóng. G21-W4-A/B bắt buộc chứng minh witness độc lập và đủ cả các quyền/hợp đồng trước khi bật tính năng.
- Tài sản nghiên cứu cộng đồng gốc (9 ảnh/17 nhu cầu), exact R2 ZIP/hash và định nghĩa chi tiết IG01–10 chưa thu hồi được đầy đủ; không tuyên bố bao phủ mọi nhu cầu hoặc source app hiện tại. 33 RC2 là chức năng được ghi nhận/inventory, 20 V2 là ứng viên; không phải 53 chức năng đã chạy trong R2.
- Không có sản phẩm mới được lập trình hoặc kiểm thử trong bản đặc tả này. Không chứa dữ liệu gia đình thật. Không chốt giá, nhà cung cấp, chính sách tài chính, định danh đặc biệt, font/bảng màu cuối.
### 11.4. Lộ trình sau quyết định Founder
W0 nghiên cứu → W1-R đặc tả → Founder duyệt đúng Master R1 + G21-01 → W2 bổ sung thiết kế có giới hạn, kế thừa A/RC2 → W3 chỉ prototype dữ liệu giả lập sau khi có source chính xác và lệnh riêng → W4 xây dựng Backend/Database/Frontend theo hợp đồng → W5 kiểm định độc lập → W6 pilot có kiểm soát → W7 phát hành → W8 tiến hóa. Không có bước nào tự mở khi bước trước được duyệt. Đề xuất S0 rồi S1, S1b, S2 là chia lát cắt, không giảm phạm vi sáu trụ cột. Các quyết định DEC01–10, FD-020-01–07 còn nguyên.
 
## 12. Hồ sơ nguồn và thẩm quyền
- [Master V1.2-R1 — c9f29cfd](https://github.com/minhquanle3900/gia-pha/blob/c9f29cfd88908475adeb4923b6e34733d71a1499/docs/w1/MASTER-PRODUCT-SYSTEM-SPECIFICATION-V1.2-R1.md) · blob ce5efe4ba30406c98ec1e41fb487c98f6d8ec7e5
- [G21-01 erratum — ea1aee05](https://github.com/minhquanle3900/gia-pha/blob/ea1aee055ca90655bee8872d119fc69c45ed8e23/docs/w1/MASTER-V1.2-R1-G21-01-EFFECTIVE-ORACLE-ERRATUM.md) · blob 9560c0581063ae963709161695cbe406e993a639
- [R03 Atlas — 0d6bd1a2](https://github.com/minhquanle3900/gia-pha/blob/0d6bd1a27820fc46a7e0619094644689afea7bfd/docs/w1/contributions/R03-MASTER-CAPABILITY-ATLAS-017.md) · blob 7ba77187075a064e26c0368476638099a3b79e61
- [R08 trải nghiệm — 23b9f365](https://github.com/minhquanle3900/gia-pha/blob/23b9f365e90a658bd9053b2d1b24bfb7f7481021/docs/w1/contributions/R08-W1-R-EXPERIENCE-INTERACTION-017.md) · blob f39944361fa7e9afe760f9026dec341b37766214
- [R08 bản sắc RC2/A — f1f36907](https://github.com/minhquanle3900/gia-pha/blob/f1f36907376eb809567a8ba597b28c6b72e57a7b/docs/w1/contributions/R08-FOUNDATION-VISUAL-INHERITANCE-018-A.md) · blob 6bf81caf8d3e521c542cacb1f86102c50c38abfd
- [R02 hành trình — dda214ac](https://github.com/minhquanle3900/gia-pha/blob/dda214ac1fd46677f8f244ed6ff568372fb29fec/docs/w1/contributions/R02-FOUNDATION-CULTURAL-JOURNEYS-018-A.md) · blob 3dcc7b61f3f1b98f8df21fb79746f388e75e4194
- [R01 văn hóa — 8e9b5af1](https://github.com/minhquanle3900/gia-pha/blob/8e9b5af10d46bf5953840d1e639ff6a0836ecdde/docs/w1/contributions/R01-W1R-CULTURAL-RECONCILIATION-017.md) · blob 9f45620950349be3fc862e8501849a4b668766bb
- [UX012 — a844109c](https://github.com/minhquanle3900/gia-pha/blob/a844109c44d074305811b8cdbc46630909b6082f/docs/w3/SYSTEM-WIDE-UX-CLOSURE-012.md) · blob 208222e3fd20ce4a15df3b76a0db58f8b36ee539
- [R10 recheck 021 — 842204e8](https://github.com/minhquanle3900/gia-pha/blob/842204e881b8a145cfd1a453cbe5e33b4be8f21d/docs/w1/R10-MASTER-V1.2-R1-INDEPENDENT-RECHECK-021.md) · blob cf03ecb54eb86adae3b2a183b2db17d65a68bea2
Các nguồn chính R1, Atlas, G21, R08, R02, R01 và UX012 đã mở lại tại thời điểm biên soạn, đối chiếu các đoạn nghiệp vụ và thiết kế liên quan; không tự chứng nhận toàn bộ tài liệu phụ lục hay lịch sử code. R1 và erratum là hợp đồng kiểm soát đề xuất; R03 Atlas là bảng trace bắt buộc, các phụ lục kỹ thuật giữ ghim chính xác trong R1. Bản đọc tiếng Việt không thay quy tắc hoặc thêm quyền khi mô tả đơn giản hóa. Nếu mâu thuẫn, áp dụng R1.1–R1.9 + G21-01; thiếu điều kiện thì khóa và ghi lý do.
 
---

## Phụ lục A — 33 chức năng RC2 được giữ trong phạm vi đánh giá
Các dòng được diễn giải tiếng Việt từ Atlas §C; không phải kết quả kiểm thử.
| RC2 | Nội dung | Nơi thể hiện / CR |
|---|---|---|
| RC2-F01 | Tổng quan | Nguồn cội / CR01,04 |
| RC2-F02 | Cây tổ tiên/hậu duệ/toàn cây/quạt | Gia phả / CR03 |
| RC2-F03 | Danh sách, tìm/lọc/sắp xếp | Gia phả / CR03,04 |
| RC2-F04 | Hồ sơ người | Gia phả / CR03,19 |
| RC2-F05 | CRUD người, ngày linh hoạt, chân dung | Gia phả / CR03,11,19 |
| RC2-F06 | Cha con, chống vòng lặp | Gia phả / CR03 |
| RC2-F07 | Nhiều hôn phối | Gia phả / CR03 |
| RC2-F08 | Quan hệ sinh học/nuôi/con riêng/chưa rõ | Gia phả / CR03 |
| RC2-F09 | Chi/nhánh/đời | Gia phả / CR03,07 |
| RC2-F10 | Xưng hô | Gia phả / CR03 |
| RC2-F11 | Trùng và hợp nhất có kiểm soát | Gia phả / CR03,09 |
| RC2-F12 | Nhật ký | Gia ký / CR12,17,18 |
| RC2-F13 | Mốc lịch sử/dòng thời gian | Gia sử / CR12,18 |
| RC2-F14 | Kỷ vật/ảnh/ghi âm | Gia bảo và media / CR11,18 |
| RC2-F15 | Giỗ, văn khấn, tục lệ và chuẩn bị | Gia lễ / CR05 |
| RC2-F16 | Thống kê, tuổi thọ, di sản (thay điểm xếp hạng bằng độ đầy đủ trung tính) | Gia phả/Gia sử / CR07 |
| RC2-F17 | Di cư/bản đồ có quyền | Gia sử / CR07,10 |
| RC2-F18 | Sách, PDF, HTML, in | Gia sử/Gia ký/Gia bảo / CR08 |
| RC2-F19 | PDF hồ sơ người | Gia phả / CR08 |
| RC2-F20 | SVG cây | Gia phả / CR03,08 |
| RC2-F21 | JSON trao đổi/backup có bảo vệ | Dùng chung / CR09 |
| RC2-F22 | CSV mẫu, xem trước, nhập | Gia phả / CR09 |
| RC2-F23 | GEDCOM 5.5.1 có thể mất dữ liệu | Dùng chung / CR09 |
| RC2-F24 | Sao lưu, phục hồi, nhắc | Dùng chung / CR06,09 |
| RC2-F25 | Tìm toàn app | Dùng chung / CR02,03,04 |
| RC2-F26 | QR (thay chia sẻ không an toàn bằng lời mời nếu duyệt) | Gia đình / CR10,19 |
| RC2-F27 | Tiểu sử Gemini | HOÃN/không tự tạo facts / CR10 |
| RC2-F28 | Đọc giọng nói trên thiết bị | Gia sử/Gia ký / CR04,11, ứng viên |
| RC2-F29 | PIN/privacy shield | Thay bằng xác thực có thẩm quyền, che màn hình chỉ hỗ trợ / CR02,10 |
| RC2-F30 | PWA/offline/cài đặt | Shell không nhạy cảm; offline nhạy cảm không cho phép / CR04,06,09 |
| RC2-F31 | Sáng/tối | Design system / CR04 |
| RC2-F32 | Onboarding | Nguồn cội/Gia đình / CR04,19 |
| RC2-F33 | Nhắc ngày giỗ | Gia lễ / CR06 có cổng |

## Phụ lục B — 20 định hướng V2 giữ trong phạm vi
| V2 | Nội dung | CR |
|---|---|---|
| V2-01 | Trang chủ theo việc người dùng cần làm | CR01,04 |
| V2-02 | Nhập môn không gian gia tộc | CR04,19 |
| V2-03 | Thêm người thân từ cây | CR03 |
| V2-04 | Hồ sơ cuộc đời | CR03,19 |
| V2-05 | Không gian gia đình | CR16 |
| V2-06 | Không gian chi | CR03,16 |
| V2-07 | Dòng thời gian liên kết | CR12,17 |
| V2-08 | Tìm kiếm nhiều loại dữ liệu | CR02,03,10 |
| V2-09 | Tiến độ/độ đầy đủ hồ sơ | CR07 |
| V2-10 | Chứng cứ/tư liệu | CR09,11 |
| V2-11 | Cảnh báo bất thường | CR03,07 |
| V2-12 | Từ đường số | CR01,14 |
| V2-13 | Mộ phần | CR14 |
| V2-14 | Lịch sự kiện | CR05,06 |
| V2-15 | Phỏng vấn | CR11,18 |
| V2-16 | Gia quy | CR12,16 |
| V2-17 | Bảo tàng tùy biến | CR01,13 |
| V2-18 | Biên tập sách | CR08,12,17 |
| V2-19 | Lịch sử thay đổi | CR10,18 |
| V2-20 | Cộng tác | CR16,19 |

**Kết luận trình Founder:** giữ nguyên sáu trụ cột, dùng các lớp kỹ thuật chung để hỗ trợ chiều sâu nội dung. Đây là bản đặc tả sản phẩm tiếng Việt để đọc và duyệt; không mở thêm Lab, không lựa chọn stack, không bổ sung trụ cột, không thay Master R1 hoặc G21-01, không phát hành. Quyết định chính thức về Foundation Baseline phải chỉ định đúng hai SHA của R1 và G21-01 và tách riêng quyền mở giai đoạn.
