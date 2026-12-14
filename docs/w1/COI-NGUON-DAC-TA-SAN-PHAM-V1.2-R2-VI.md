# CỘI NGUỒN
## ĐẶC TẢ SẢN PHẨM — V1.2-R2-VI · BẢN ĐỌC DÀNH CHO FOUNDER VÀ THẦY
**Phiên bản sản phẩm tiếng Việt:** V1.2-R2-VI (14/12/2026), hiệu chỉnh bản VI-R1 theo Order 022 và góp ý dùng từ gần gũi của thầy. **Hợp đồng kỹ thuật vẫn là Master V1.2-R1 + G21-01 ứng viên**; không có Master kỹ thuật R2, không thay đổi thẩm quyền hay mở tính năng.  
**MQ Studio · Independent Software Studio · Vietnam**  
*Những sản phẩm nhỏ. Những giá trị lớn.*

### Phạm vi và cách đọc
Tài liệu giúp Founder đọc toàn bộ sản phẩm bằng tiếng Việt, không cần đọc trước từng hợp đồng kỹ thuật. Được biên soạn từ hồ sơ đã ghim ở mục 12, không phải đặc tả kiến trúc mới và không thay thế Master hoặc Atlas. Các nhãn màn hình trong tài liệu là cách diễn giải/nhóm công việc đề xuất để phục vụ thiết kế, không phải danh sách route đã lập trình hay số lượng màn hình đã nghiệm thu. Không đưa thêm yêu cầu nghiệp vụ ngoài nguồn; tính năng nâng cao chưa đủ điều kiện vẫn giữ trong phạm vi dài hạn, không cam kết phát hành đồng thời. 
**Trạng thái:** Bản đọc đã được Lead hiệu chỉnh để Founder duyệt. Claude022: ACCEPT WITH CORRECTIONS, 0 P0 / 8 P1 / 12 P2 ở cấp văn bản; 20/20 phát hiện có xử lý hoặc ghi quyết định còn mở ở §13. Không tự chứng nhận rằng Claude hay R10 đã nghiệm thu bản mới. R10 recheck Master R1 AMBER, 7/7 G19 đã xử lý cấp đặc tả; G21-01 có erratum. V1.1 vẫn có hiệu lực đến khi Founder phê duyệt đúng R1 + G21-01. Founder yêu cầu “Hoàn thiện” được hiểu là giao Lead hoàn chỉnh tài liệu và sử dụng mặc định an toàn trong thời gian chờ chốt bốn quyết định, không suy diễn phê duyệt đặc tả, chính sách, công nghệ hoặc mở W3/W4.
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

### Nơi lưu chính của từng loại nội dung (PR22-05)
| Nội dung | Nơi lưu chính | Liên kết được phép |
|---|---|---|
| Tên húy/tự/hiệu, tên khác, người và quan hệ | Gia phả | Các gian khác liên kết cùng người |
| Mốc, tiểu sử, lịch sử và bối cảnh địa phương | Gia sử | Gia phả, Gia ký, Gia bảo |
| Hồi ký, lời kể, vè, ca dao, tục ngữ, thơ, truyện | Gia ký | Gia bảo trưng bày tuyển chọn bằng tham chiếu |
| Bản gốc cổ thư, tư liệu gia huấn, thư pháp, nghề, kỷ vật, tàng thư | Gia bảo | Các gian khác đọc đúng bản được phép |
| Tục lệ, lịch pháp, văn khấn, lễ, tử vi/phong thủy tham khảo | Gia lễ | Gia bảo trưng bày bằng tham chiếu |
| Gia quy hiện hành, học hỏi chung, việc chung, tương tác riêng | Gia đình | Gia bảo giới thiệu lời dạy qua liên kết |
Không tạo hai bản chỉ vì có hai chỗ xem. Nơi lưu chính là ý nghĩa nghiệp vụ, không phải tự cấp quyền hoặc xác nhận kiểu dữ liệu đã mở. Xem Phụ lục C về loại nội dung và khóa DEC06; gia quy hiện hành khác bản tư liệu gia huấn lịch sử.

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
| Việc cần xem lại và đăng | Hàng việc được giao theo quyền, so sánh đúng phiên bản và nguồn, chấp nhận/tranh luận/từ chối; kích hoạt kết luận và công bố riêng, không tự duyệt đề xuất của mình | S1, mọi gian, điều kiện J03/J11 |
| Quyền riêng tư của tôi | Xem và quyết định đồng ý/từ chối/rút theo đúng mục đích; yêu cầu hạn chế/gỡ qua kênh xác minh, cả khi không có quyền xem bài hay tính năng liên quan chưa mở; không lộ dữ liệu ẩn | S0 bắt buộc, R1.2/A11.consent |
| Thiết lập cá nhân và quản trị | Tài khoản, quyền, phiên, liên hệ tùy chọn, hỗ trợ, bàn giao, khôi phục; công cụ quản trị theo ngữ cảnh | S0, CR19 |
Điện thoại ưu tiên bốn lối vào đề xuất của UX012: **Nguồn cội – Họ hàng – Tìm – Các gian** (Họ hàng là nhãn ứng viên cho Gia phả, chưa chốt với thầy). Lối tắt cây họ hàng không xếp hạng giá trị sáu gian. Các gian mở đủ sáu; thông báo và thiết lập qua header gọn, nút góp/thêm đặt ngay nơi có công việc thích hợp; mọi hành động chỉ hiện trong phạm vi quyền và tính năng đã mở. Desktop/tablet thích ứng, không biến màn hình đầu thành dashboard quản trị.

### 2.3. Bắt đầu một nhà mới — BOOT-01 / J10 (PR22-03)
Người yêu cầu đã xác thực → người có quyền cấp phép độc lập xét yêu cầu tạo không gian trống → người yêu cầu chấp nhận kích hoạt và nhận quyền giữ gìn tối thiểu → mời một người rà soát đủ điều kiện khác, đúng người/phạm vi → người đó chấp nhận → thực hiện các bước duyệt/kích hoạt/công bố riêng. Không có sẵn dữ liệu, không tự nâng quyền, không mượn tài khoản. Nếu mới chỉ có một người giữ gìn, vẫn có thể chuẩn bị bản nháp riêng đúng phạm vi; các bước bắt buộc người khác rà soát không được tự vượt qua. Màn hình ghi rõ “Bạn có thể viết nháp. Cần thêm người được phép xem lại trước khi đăng.” Không chặn việc đọc nội dung đã được phép, yêu cầu quyền riêng tư hoặc rút đồng ý. Không coi quy tắc hai người là hai tài khoản giả hoặc là yêu cầu đủ hai người cho mọi thao tác đọc/nhập nháp. Cách duyệt cho gia đình một người, nếu muốn thay đổi, phải là chính sách mới có R07/R10 phản biện; mặc định hiện tại giữ BOOT-01.

## 3. HỌ HÀNG — Gia phả (B01, nhãn hiển thị đề xuất)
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
**Hành trình:** tìm người → xem hồ sơ/cây → chuyển gốc hoặc xem nguồn → đề xuất thêm/sửa → rà soát độc lập → kích hoạt kết luận nếu đủ căn cứ → công bố riêng theo quyền. Khi cần sửa, tạo đề xuất đúng nguồn/phiên bản; thu hồi hiển thị là thao tác riêng có quyền, không xóa lịch sử hoặc tự khôi phục quyền. Tranh chấp vẫn được giữ trong phạm vi thích hợp, không tự biến thành sự thật.

## 4. CHUYỆN XƯA — Gia sử (B02, nhãn hiển thị đề xuất)
**Mục tiêu:** gìn giữ lịch sử gia đình có nguồn, nhiều góc nhìn và bối cảnh. CR07/08/10/11/12/13/18, KN-S02.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Dòng thời gian | Mốc của gia tộc, chi, người hoặc sự kiện; lọc theo phạm vi, thời kỳ, người liên quan; ngày ghi nguyên văn, ngày xác định được, ngày thiếu hoặc chưa rõ tách biệt | S1 |
| Tiểu sử | Bài tiểu sử nhiều đoạn, ảnh và tư liệu hỗ trợ; gắn người từ Gia phả; nguồn, người ghi, phiên bản, trạng thái xác minh; không AI tự tạo tiểu sử xác thực | S1/S1b |
| Mốc lịch sử | Đề xuất mốc sinh/mất, cư trú, nghề nghiệp, di chuyển, thành tựu hoặc việc chung khi có nguồn phù hợp; giữ lời kể khác nhau; không tự xác nhận hôn nhân/tử vong từ lễ | S1 |
| Bối cảnh địa phương và di cư | Tư liệu lịch sử địa phương, dòng di cư, nơi chốn được phép, lời giải thích/nhận định; bản đồ di cư ứng viên có cổng quyền vị trí và egress, không tự công khai địa chỉ | S1 tư liệu, bản đồ nâng cao |
| Soạn thảo bài sử | Tiêu đề, nội dung có cấu trúc, mốc thời gian, nguồn/chú dẫn, người liên quan, media tùy chọn; lưu nháp và gửi rà soát; bản công bố ràng buộc phiên bản | S1/S1b |
| Đọc và đối chiếu chứng cứ | Xem bản gốc, nguồn, vị trí trích dẫn, tác giả/người kể, độ chắc chắn, các dị bản và giải thích; người có quyền đề xuất chỉnh sửa phiên bản, không ghi đè chứng cứ | S1/S1b |
| Biên soạn sử gia đình | Chọn mốc, tiểu sử, chương và tài liệu được phép để lập sách, kiểm tra thứ tự và nguồn; PDF/HTML/in chuyên biệt chỉ khi hợp đồng xuất đủ | Ứng viên; xuất chuyên biệt KHÓA |
Liên kết Gia bảo (nguồn vật chứng), Gia phả (người), Gia ký (lời kể), Gia lễ (ghi nhận sự kiện), Gia đình (mốc dự án đã xét duyệt). Một lời kể có thể rất có giá trị dù chưa được xác nhận là sự thật lịch sử.

## 5. LỜI KỂ — Gia ký (B03, nhãn hiển thị đề xuất)
**Mục tiêu:** người lớn tuổi có thể truyền lại ký ức, người trẻ dễ khám phá và góp phần bảo tồn. CR11/12/16/17/18, KN-S03.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Nhật ký và kho câu chuyện | Danh sách bài viết theo người/chi/thời kỳ/chủ đề trong phạm vi được phép; tìm, lọc, đọc, xem tác giả/người kể/nguồn | S1 |
| Thư và lời nhắn | Viết thư, lời dặn, hồi ký, kỷ niệm dưới dạng ký ức; ghi người kể/người ghi, người được nhắc đến nếu được phép; công bố theo phạm vi, không có chức năng gửi thư/DM hoặc nhắn tin S1 | S1 bản kể theo A03.memory |
| Vè, ca dao, tục ngữ, thơ, truyện | Tri thức có loại riêng, nguồn, dị bản, vùng, tác giả/người sưu tầm/người kể và quyền; không sao chép khi chưa được phép. KNOWLEDGE_ITEM chưa mở đến DEC06; chỉ đọc những bản đã được phép nếu hợp đồng đọc được duyệt, không nhập dữ liệu tri thức thật dưới loại ký ức để chờ | KHÓA tạo/sửa tri thức đến DEC06; bộ sưu tập có cổng |
| Phỏng vấn và ghi âm | Chọn chủ đề, ghi lại lời kể/đọc vè/đọc thơ, ghi rõ vai trò, xin phép ghi và chia sẻ riêng, đọc lại nội dung cho người kể; bản giấy hoặc gõ chữ vẫn hợp lệ | S1b; ghi âm/định dạng có cổng |
| Trình đọc câu chuyện | Văn bản dài dễ đọc, ảnh/âm thanh/video/tệp có quyền, phụ đề/bản chép lời, chữ lớn, nguồn và liên kết; đọc giọng nói trên thiết bị (RC2-F28) là ứng viên, phải kiểm tra quyền và dữ liệu gửi ra ngoài; không tự phát media | S1/S1b theo cổng |
| Trình viết | Soạn văn bản dạng khối, ảnh/âm thanh/video/tệp, chú thích, trích nguồn; tách nháp/gửi duyệt/công bố; lưu phiên bản và trạng thái ghi nhận | S1/S1b |
| Viết tiếp câu chuyện | Chọn đúng chương/phiên bản gốc; tạo bản nháp mới, tác giả mới, liên kết tập/chương và nguồn; không ghi đè bài gốc, không tự sao chép nội dung ẩn; rà soát và công bố riêng | S2 KHÓA |
| Tương tác dưới bài | Dùng cùng hợp đồng tương tác §9.4. Mỗi bình luận có bản nháp, rà soát và công bố riêng theo R1, không hiện ngay với gia đình; sửa/thu hồi theo quyền. Không có đường tắt từ lời bình sang kết luận gia phả | S2 KHÓA |
| Tập chuyện và sách ký ức | Sắp xếp chương, giữ đúng thứ tự và bản quyền, kiểm soát vòng tham chiếu, xuất sách khi đủ điều kiện; không tự cấp quyền do vào bộ sưu tập | S2/ứng viên xuất KHÓA |
**Hành trình góp ký ức:** chọn người/chủ đề → nhập lời kể hoặc ghi âm nếu được phép → kiểm tra nguồn và sự đồng ý → lưu nháp → đọc lại → gửi duyệt → công bố đúng phiên bản → người khác đọc/viết tiếp chỉ khi chức năng và quyền đã được mở.

## 6. CỦA ÔNG BÀ — Gia bảo (B04, nhãn hiển thị đề xuất)
**Mục tiêu:** số hóa có trách nhiệm những gì gia đình đang giữ và muốn truyền lại. CR01/08/09/11/12/13/14/18, KN-S04.

### 6.1. Không gian trưng bày
Giữ sáu loại phòng trưng bày RC2 cùng tuyến triển lãm theo chủ đề:
| Phòng/collection | Nội dung |
|---|---|
| Thư pháp và câu đối | Bản gốc, chữ Hán/Nôm/Quốc ngữ, cách đọc/nghĩa/phiên bản; khung Đỏ son, Giấy dó, Gỗ trầm, Tranh cuộn là bốn phương án kế thừa |
| Chân dung tiền nhân | Chân dung kèm nguồn, người, bối cảnh; hình minh họa phải phân biệt với ảnh thật |
| Ảnh gia tộc | Album ảnh, dịp chụp, người liên quan, chú thích, phiên bản/nguồn |
| Kỷ vật gia truyền | Mô tả vật, chất liệu/thời kỳ nếu có căn cứ, nguồn, lịch sử và người giữ |
| Lời ông bà dạy (Gia phong và gia huấn) | Gia huấn, lời dạy, cổ thư/tư liệu lịch sử; gia quy hiện hành lưu chính ở Gia đình, chỉ tham chiếu khi được phép. Không ép người đọc tuân một hệ tư tưởng |
| Nghi lễ và phong tục | Tư liệu hình ảnh/văn bản về tục lệ; liên kết Gia lễ, không tạo lịch riêng |
| Triển lãm theo chủ đề | Bộ sưu tập tuyển chọn từ nội dung có quyền, phụ thuộc hợp đồng bộ sưu tập được duyệt; không phải phòng thứ bảy có kho dữ liệu riêng |
Danh mục này nằm trong trải nghiệm Từ đường số/Gia bảo, không thay đổi sáu trụ cột.

### 6.2. Các chức năng
| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Kho kỷ vật | Danh mục, tìm/lọc, hồ sơ kỷ vật, ảnh/chứng cứ, nguồn, ghi chú, liên kết người/sự kiện; người giữ hiện tại tách khỏi người được cho là sở hữu | S1 danh mục, S1b media |
| Phòng trưng bày | Xem theo phòng/chủ đề, chọn hiện vật, đọc toàn màn hình và nguồn; hiện vật ẩn không lộ thumbnail, tiêu đề hoặc số lượng | S1/S1b; mở rộng có cổng |
| Kho sách nhà mình (Tàng thư gia tộc) | Gia huấn, cổ thư, Nho học, thư pháp, nghề thủ công, tài liệu gia đình; theo loại/chủ đề/tác giả/ngôn ngữ/nguồn. S1 chỉ danh mục vật/tư liệu gốc theo A03.catalog đúng nghĩa và quyền; văn bản tri thức có cấu trúc dùng KNOWLEDGE_ITEM, chưa mở DEC06, không nhập tạm sai loại | S1 danh mục có điều kiện; tạo/sửa tri thức và collection KHÓA đến khi đủ điều kiện |
| Đọc nguyên bản và dị bản | Bản gốc, ảnh chữ, nguyên văn, phiên âm/phiên đọc, dịch, diễn giải và biến thể trình bày tách biệt; chữ chưa đọc được đánh dấu, không tự điền; quyền sử dụng/nguồn luôn rõ | S1/S1b |
| Bộ sưu tập | Thêm mục qua liên kết phiên bản, sắp xếp/chia phần, sửa thông tin; không nhân đôi bản gốc; lồng bộ sưu tập KHÓA khi chưa chốt chu trình/giới hạn | Ứng viên sau quyền và chính sách |
| Hồ sơ tài sản | Nhà thờ họ (tài sản vật lý, khác Từ đường số), hiện vật, mộ phần và tài sản chung theo phạm vi; tình trạng, nơi giữ/vị trí được phép, bảo dưỡng, chứng cứ và tranh chấp; ảnh không chứng minh quyền sở hữu | S2 KHÓA |
| Dự án bảo tồn/xây dựng | Đề xuất sửa chữa/xây dựng, kế hoạch/phạm vi, dự toán phiên bản, mốc tiến độ, chứng từ, ghi nhận nghiệm thu/bàn giao; liên kết quỹ và sự kiện, không nhập tiền hai lần | S2 KHÓA |
| Sách và in tư liệu | Chọn bản/hiện vật được phép, trình bày chữ và nguồn, bố cục đẹp, PDF/HTML/ấn phẩm giấy ứng viên; không sao chép tài liệu chưa rõ quyền | Xuất chuyên biệt KHÓA |
**Quy tắc:** bản gốc và bản dùng để hiển thị/phát lại khác nhau; sửa chú thích hoặc bỏ một liên kết không đồng nghĩa xóa tệp gốc dùng chung. Chỉ xóa theo quyền, nghĩa vụ lưu giữ và kiểm tra không còn liên kết hợp lệ. Không đưa bản gốc tư liệu riêng lên GitHub.

## 7. NẾP NHÀ — Gia lễ (B05, nhãn hiển thị đề xuất)
**Mục tiêu:** giúp gia đình ghi nhớ, hiểu và chuẩn bị các dịp theo truyền thống riêng, không áp đặt tập tục. CR05/06/12/13/14/15/18, CER-A01–07, KN-S05.

| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Lịch nhà mình | Danh sách các dịp đã ghi nhận với ngày nguyên văn; chỉ ngày dương thực tế đã xác định mới có thể đặt lên lịch tháng theo quyền. Ngày âm/thiếu để riêng có nhãn; không tự đổi âm-dương, không tạo lần lặp, không tính “giỗ sắp tới”, không sinh nhắc lịch | S1 A09.record thủ công; F02 HOLD |
| Ngày giỗ và kỷ niệm | Ghi ngày giỗ/sinh nhật/kỷ niệm/Tết/họp họ theo lời ghi và ngày thực tế nếu biết; ngày mất, ngày tang, chôn cất, giỗ tách biệt. Quy tắc lặp là đề xuất riêng; S1 không tính ra ngày lặp | S1 thủ công; tính lịch tự động KHÓA |
| Những dịp trong đời | Cưới/hỏi, tang/lễ tiễn biệt, đầy tháng/thôi nôi, mừng thọ, họp họ, về nhà mới, tốt nghiệp và dịp tùy chỉnh là ví dụ loại việc, không phải engine riêng. S1 ghi ngày nguyên văn, ngày thực tế tùy chọn và nguồn; ngày dự kiến chỉ là ghi chú có nhãn, không có xác nhận/mời/nhắc. Không tự tạo quan hệ hay sự kiện pháp lý | S1 A09.record; lifecycle S2 KHÓA |
| Chuẩn bị cho ngày lễ | Tư liệu về việc cần làm, văn khấn/phong tục được phép, lựa chọn theo nếp nhà và quyền từ chối. Danh sách việc được ghi như tư liệu, không tạo giao việc, người phụ trách, xác nhận hay nhắc tự động trong S1 | S1 tham khảo nếu hợp đồng đọc được phép; điều phối S2 KHÓA |
| Trang sự kiện | Lịch đề xuất/xác nhận/đổi lịch/hoàn thành/hủy, địa điểm/phạm vi/nguồn, chương trình và liên kết tư liệu; xác nhận độc lập khi mở nghiệp vụ | S2 KHÓA |
| Khách mời và tham dự | Mời người đã có quyền, tự trả lời tham dự/không tham dự, trạng thái riêng tư; không tự cấp quyền thành viên, không lộ địa điểm hay danh sách khách; lịch đổi làm vô hiệu lời mời/job cũ | S2 KHÓA |
| Thông báo nhắc dịp | Lựa chọn nhắc 0/1/3/7 ngày hoặc tùy chỉnh theo chính sách, nhắc trong app/đẩy PWA là ứng viên; nội dung màn hình khóa chung chung, chỉ gửi khi ngày/phạm vi/người nhận còn hiệu lực | S2 KHÓA; provider/range/license F02 HOLD |
| Tư liệu về nếp sống | Lịch pháp, tục lệ, tử vi, phong thủy, lời giải thích có nguồn; nhãn “quan niệm được ghi lại”, không phải sự thật lịch sử, không dự đoán hay thu giờ sinh để bói. Văn bản tri thức thuộc KNOWLEDGE_ITEM, chưa tạo/sửa đến DEC06; không nhập dưới loại lễ để né khóa | KHÓA tạo/sửa tri thức đến DEC06; chỉ đọc tư liệu đủ quyền nếu hợp đồng đọc được mở |
| Kết nối việc chung | Liên kết ký ức/ảnh, mốc lịch sử, dự toán và quyết toán được duyệt; quà cưới/phúng viếng riêng không mặc định thành thu quỹ; hủy sự kiện không tự ghi hay đảo sổ | S2 tài chính KHÓA |
**Ranh giới bắt buộc:** phiên bản R1 chỉ cho phép lát cắt S1 ghi nhận lễ thủ công (A09.record), rà soát độc lập và công bố có quyền; chưa xác nhận/đổi lịch/mời/RSVP/gửi nhắc tự động trong sản phẩm. Lịch âm tự động chỉ sau khi xác minh phạm vi năm, tháng nhuận, tháng thiếu, múi giờ và quyền sử dụng nguồn. Không hứa nhắc đúng mọi năm. Đặc biệt tang lễ: không tự gửi lời chia buồn, không ép tham gia hay công khai thông tin nhạy cảm.

## 8. NHÀ MÌNH — Gia đình (B06, nhãn hiển thị đề xuất)
**Mục tiêu:** một không gian riêng tư giúp các thế hệ cùng đóng góp và quản lý những gì thuộc phạm vi gia đình. CR12/14/15/16/17/18/19, KN-S06.

### 8.1. Cộng tác gia đình
| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Không gian gia đình/chi | Hoạt động được phép theo thời gian hoặc tuyển chọn; câu chuyện, mốc, kỷ vật, sự kiện liên kết chứ không sao chép; không tối ưu gây nghiện | S2 KHÓA |
| Bài viết gia đình | Soạn bài, chọn ngữ cảnh, phiên bản, media, nguồn và đối tượng; không tự công bố khi chưa duyệt | S2 KHÓA |
| Lời bình và cảm xúc | Dùng một hợp đồng chung §9.4. Mỗi lời bình cần rà soát và công bố riêng theo R1; không hiện ngay, thu hồi và kiểm duyệt theo quyền | S2 KHÓA; thiếu đường thu hồi an toàn không mở |
| Kiểm duyệt | Báo cáo, quyết định ẩn/hạn chế, khiếu nại và xét lại; không dùng kiểm duyệt để tự sửa sự thật lịch sử; khôi phục hiển thị cần quyền công bố hiện tại | S2 KHÓA |
| Nếp sống và cùng học | Nhà mình là nơi lưu chính gia quy hiện hành và học hỏi chung, lời dạy có thể tham chiếu tư liệu ở Gia bảo; không ép buộc/xếp hạng. Tạo/sửa văn bản tri thức đòi KNOWLEDGE_ITEM + DEC06, không lưu tạm; đọc chỉ trong phạm vi hợp đồng đọc được duyệt | Tri thức KHÓA đến DEC06; S2 tương tác KHÓA |
| Thành viên và quyền | Yêu cầu tham gia, lời mời đúng người, tiếp nhận, cấp quyền rõ phạm vi, xem lại/thu hồi, bàn giao; không tự có quyền vì được mời dự lễ hoặc có họ tên giống nhau | S0 an toàn; cộng tác S2 |
| Liên hệ và tài khoản | Năm lớp: hồ sơ gia phả, liên hệ riêng, tài khoản/đăng nhập, liên kết người-tài khoản, xác minh hạn chế; tùy chọn, không bắt buộc CCCD, không tự lấy danh bạ/link mạng xã hội, không tự chọn Google/Facebook | Liên hệ và link S2 KHÓA; xác minh riêng KHÓA |
### 8.2. Quỹ và đóng góp — ghi nhận, không thanh toán
| Nhóm màn hình | Chức năng và chi tiết nghiệp vụ | Phạm vi đề xuất |
|---|---|---|
| Tổng quan quỹ | Quỹ theo mục đích, kỳ, số dư đầu/thu/chi/chuyển nội bộ/đảo/cuối, mốc dữ liệu; số tiền đang dành cho khoản đã duyệt khác số dư tài khoản, không coi là số dư ngân hàng xác minh | S2 KHÓA |
| Sổ đóng góp | Thu thực tế theo quyền. Cam kết, đóng góp hiện vật là khái niệm ngoài sổ, chưa có hợp đồng thao tác được duyệt, KHÓA; không cộng thành tiền thực thu. Tự nguyện, danh tính có thể được bảo vệ | S2 KHÓA |
| Phiếu và chứng từ | Đề xuất thu/chi, gắn chứng cứ và mục đích, người độc lập duyệt, ghi sổ, đối soát; theo dõi trạng thái; không coi ảnh hóa đơn là phê duyệt hay thanh toán | S2 KHÓA |
| Nhật ký tài chính | Tiền VND nguyên, hai hay nhiều bút toán cân bằng, chứng từ một lần, số dư tài khoản và quỹ đều phải đủ, không sửa/xóa số đã ghi | S2 KHÓA |
| Đối soát | So sánh số ghi nhận với chứng từ/sao kê hoặc kiểm đếm được đưa vào theo quyền; khớp/chưa khớp/sai lệch; chặn đóng kỳ khi còn sai lệch chưa xử lý | S2 KHÓA |
| Dự toán và quyết toán | Dự toán đã duyệt, khoản dự trữ theo phiếu được duyệt nếu mở, chi thực tế, phân bổ đúng dịp/dự án; một khoản chi không cộng hai lần. Cam kết ngoài sổ chưa có thao tác được duyệt, KHÓA | S2 KHÓA |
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
| Lịch sử thay đổi | Xem các phiên bản và người thay đổi được phép theo V2-19; không lộ phiên bản, audit hay người bị ẩn. Không đồng nghĩa mọi audit đều cho người dùng đọc. |
| Nhắc sao lưu | RC2-F24 được giữ làm ứng viên; chỉ nhắc khi có chính sách và quyền phù hợp, không hứa sao lưu/khôi phục tự động đã chạy. |

**Hạn mức kiểm chứng media (PR22-16, chưa chốt giới hạn sản phẩm):** ảnh 10 MB, tài liệu 20 MB, audio 20 MB/5 phút, video 100 MB/2 phút; tối đa 8 đính kèm bài dài / 2 lời bình, tổng 100 MB / 25 MB; ứng viên 2 tải đồng thời mỗi người, 10 mỗi không gian. Video 100 MB không vừa envelope bình luận; thử nhỏ hơn hoặc ghi không hỗ trợ. Đây là cấu hình benchmark, không phải cam kết dung lượng miễn phí hoặc caps phát hành; phải có worker, quota vật lý, quyền và chính sách trước khi nhận tệp.

### 9.2. Bảo mật được nhìn thấy từ UX
- Trạng thái bản nháp, đang duyệt, tranh luận, đã duyệt, công bố, thu hồi là khác nhau; một người dùng không tự đẩy qua mọi bước.
- Quyền xem khác quyền đóng góp, rà soát, công bố, chia sẻ, tải và quản trị. Không tiết lộ sự tồn tại của dữ liệu bị ẩn qua tìm kiếm, số lượng, link, thumbnail, báo cáo.
- Người đang sống/chưa rõ tình trạng và người chưa thành niên được bảo vệ mặc định; không suy diễn đồng ý vì im lặng. Bản ghi người đã mất vẫn cần quyền và nguồn thích hợp. Không dùng số CCCD, điện thoại làm định danh chính.
- Người có thông tin trong bài hoặc đại diện đã xác minh có lối “Quyền riêng tư của tôi”, xin hạn chế/gỡ và rút đồng ý dù không có quyền đọc/sửa thông thường hoặc ngữ cảnh chưa mở. Cấp, từ chối, rút đồng ý tách theo mục đích; không mở quyền bằng im lặng. Rút/thu hồi chỉ giảm hiển thị, không lộ nội dung ẩn; quy trình xác minh đại diện còn phải cụ thể hóa ở W4, không tự tạo tài khoản cho họ.
- Khi lỗi mạng, ứng dụng báo chưa xác định trạng thái, xác thực lại và kiểm tra yêu cầu cũ; không tự tạo yêu cầu mới. Chỉ báo “đã lưu” khi có kết quả COMMITTED hợp lệ. Tài chính và hạn chế quyền cần thêm chứng cứ bền vững đúng lớp. Không cam kết hoạt động offline an toàn chỉ vì PWA/IndexedDB.
- Không lưu bền dữ liệu riêng tư, bản nháp nhạy cảm hoặc hàng đợi upload offline trong lát cắt hiện tại; giao diện báo rõ trước khi nhập, khóa/xóa trạng thái tạm nhạy cảm khi mất kết nối/phiên theo hợp đồng. PWA shell/hướng dẫn không nhạy cảm là ứng viên; không tự quảng cáo đồng bộ offline.
- QR nếu có chỉ là lời mời opaque đã duyệt, không lộ hồ sơ hay tự cấp quyền. PIN che màn hình không phải xác thực. AI viết tiểu sử xác thực không bật; không dùng AI suy ra quan hệ, tử vi, bệnh lý, tương hợp, sức khỏe hay đầu tư. Nhóm máu chỉ là đề xuất hoãn, không thu thập ở phạm vi này.

### 9.3. Trạng thái màn hình bắt buộc
Mọi màn hình phải thiết kế trạng thái phù hợp: rỗng, đang tải, có thể đọc, nhập thiếu, đang lưu, chờ kiểm tệp/cách ly, chưa rõ, xung đột, bị thu hồi quyền, lỗi, chưa mở và cảnh báo rời trang khi bản nháp chưa lưu. Không dùng 0 khi chưa biết/không có quyền. Đối với R1/G21, lời hiển thị và nghĩa bắt buộc như bảng sau; chỉ trả thông tin có quyền, không dùng thông báo để lộ đối tượng ẩn. Quay lại đúng ngữ cảnh được phép; mất quyền thì xóa ngữ cảnh bị ẩn.

| Trạng thái kỹ thuật / điều kiện | Câu giao diện gần gũi (ứng viên) | Hành động |
|---|---|---|
| PENDING, đã nhận bền vững nhưng chưa kết thúc | “Đã nhận, đang chờ xác nhận.” | Xem lại yêu cầu cũ, không gửi thêm |
| UNKNOWN, chưa đủ chứng cứ | “Chưa rõ việc này đã được lưu chưa.” | Kết nối lại, kiểm tra trước khi thử tiếp |
| Restriction applied, witness pending | “Đã hạn chế việc xem. Đang chờ xác nhận an toàn.” | Khóa phần đọc/gửi nhạy cảm; không hứa hoàn tất |
| COMMITTED + quyền và cửa sổ biên nhận hợp lệ | “Đã lưu.” | Xem kết quả được phép, không tạo hiệu lực lại |
| EXPIRED với người được phép biết | “Đã hết hạn xem kết quả lần trước. Hãy kiểm tra trước khi làm lại.” | Không suy ra chưa từng lưu; không tự gửi lại |
| FROZEN_KNOWN_GAP, UNAVAILABLE | “Tạm dừng vì chưa khôi phục đủ dữ liệu.” / “Tạm thời chưa xem được.” | Chỉ cho xem bản cũ có quyền, có nhãn thiếu; không ghi tiền/công bố giả |
| CONFLICT | “Nội dung đã thay đổi. Xem lại trước khi lưu.” | Tải phiên bản có quyền, giải quyết xung đột |
| DENIED/absent-equivalent | “Không xem được nội dung này.” | Không nêu lý do làm lộ người/bài bị ẩn |
| Worker thiếu/quota không an toàn | “Chưa thể nhận tệp này.” | Không nhận bytes mặc định, không tự bật worker |
| BYTES_COMPLETE/VALIDATING/QUARANTINED | “Đang kiểm tệp.” / “Tệp cần kiểm tra thêm.” | Chưa liên kết/công bố, hạn mức và thời hạn có kiểm soát |
| Dirty draft | “Bạn còn phần chưa lưu. Rời trang hay tiếp tục viết?” | Nút ở lại/rời có chủ đích; không hứa giữ nháp offline |
Đối chiếu TX-04 và erratum: quyền hiện tại được kiểm tra đến lần trả kết quả cuối; chỉ trả biên nhận lịch sử còn cửa sổ hợp lệ, dù đổi thế hệ, nếu hiệu lực/biên nhận còn chứng cứ; mất chứng cứ báo khoảng trống/UNKNOWN phù hợp. Không biến EXPIRED thành kết luận đã thất bại. 

### 9.4. Tương tác dùng chung — một hợp đồng cho mọi gian (PR22-07/14)
Sau khi CR16/17 và phụ thuộc được mở: đọc bài có quyền, viết lời bình/trả lời, sửa đúng bản của mình, gửi rà soát, công bố riêng, thu hồi có quyền, bày tỏ/đổi/gỡ cảm xúc, báo cáo, xét lại/khiếu nại, chia sẻ nội bộ đúng bản và phạm vi, viết tiếp thành bản độc lập. “Góp ý sửa thông tin” là đề xuất nghiệp vụ riêng, không biến lời bình thành kết luận. Một trạng thái cảm xúc theo người + đúng bản công bố; lệnh set/remove, mặc định phiên bản cũ xung đột, NO_CHANGE do hội tụ chỉ sau chính sách được duyệt. Không lộ số lượng bị ẩn hoặc mang phản ứng sang bản mới. Mỗi bình luận phải qua rà soát và công bố riêng theo R1 cho đến khi Founder phê duyệt thay đổi sau phản biện R07/R10. Không quảng cáo trò chuyện tức thời khi hợp đồng chưa cho phép; CR16/17 vẫn KHÓA.

## 10. Ngôn ngữ thiết kế và cách sử dụng
Giữ bản sắc RC2 kết hợp phương án A Từ đường đương đại đã chọn, không thiết kế lại trắng trang. Đề xuất thống nhất vai trò màu: xanh rừng #1B3B2B, nền ngà #FAF7F2 và giấy #FFFDF9, mực nâu #231C16, vàng đọc được #856428, vàng sáng #C5A059 chỉ trang trí, đỏ son #823F31 cho ngữ cảnh di sản; màu trạng thái không dùng thay quyền. Dark mode có hệ vai trò riêng, không đổi toàn bộ màu tùy tiện. Đây là palette ứng viên R08, chưa chốt cuối; A vẫn là tham chiếu thiết kế đã chọn. Typography Việt đầy đủ dấu và văn tự Hán/Nôm, lựa chọn Noto Serif/Sans hoặc các font RC2 được phép; kiểm tra quyền, glyph, in/zoom, không sao chép font chưa được cấp phép. Biểu tượng mầm cây trên lá khô và dấu ấn MQ Studio là hướng thương hiệu, tài sản chính xác và quyền còn cần kiểm tra.
 
### 10.1. Lời ăn tiếng nói của Cội Nguồn — góp ý của thầy
Nguyên tắc: nói như người trong nhà, dễ hiểu ngay lần đầu; ưu tiên từ và cụm từ gần gũi trong nút, menu, tiêu đề, thông báo, hướng dẫn. Không bắt buộc loại bỏ mọi từ gốc Hán đã quen thuộc hoặc từ chuyên môn khi cần chính xác. Giữ nguyên văn nguồn chữ Hán/Nôm, câu đối, tên tác phẩm, tên người, cách gọi truyền thống, chú giải; không “thuần Việt hóa” bằng cách sửa nguồn. Tên kỹ thuật và sáu khóa B01–B06 giữ nguyên. Các nhãn dưới là đề xuất để thầy/Founder duyệt, không khẳng định thuần Việt tuyệt đối theo từ nguyên; chưa đổi route/schema/ID hay công bố bộ tên cuối.
| Mã bất biến | Tên nghiệp vụ | Nhãn giao diện ứng viên | Dòng giải thích |
|---|---|---|---|
| B01 | Gia phả | Họ hàng | Tìm người thân, biết gốc gác |
| B02 | Gia sử | Chuyện xưa | Những năm tháng nhà mình đã đi qua |
| B03 | Gia ký | Lời kể | Viết lại điều muốn để dành cho mai sau |
| B04 | Gia bảo | Của ông bà | Những thứ người trước để lại và nhà mình cùng gìn giữ |
| B05 | Gia lễ | Nếp nhà | Ngày giỗ, ngày lễ và cách nhà mình gìn giữ |
| B06 | Gia đình | Nhà mình | Cùng nhau lo việc chung và giữ liên lạc |
B04 có thể thử “Của nhà” nếu thầy thấy “Của ông bà” quá hẹp với tài sản/dự án mới; chưa chọn thay Founder. B05 “Nếp nhà” dễ lẫn gia quy B06, nên mô tả ngày lễ rõ, gia quy lưu ở Nhà mình. Từ đường số là khái niệm bao trùm; nhãn mở đầu “Nguồn cội”. Tâm dược chỉ là ý niệm văn hóa, không dùng lời hứa chữa bệnh.
| Thay cách nói trang trọng/kỹ thuật | Cách viết để người dùng hiểu |
|---|---|
| Tiền nhân / hậu duệ / huyết mạch | Ông bà đi trước / con cháu / gốc gác, dòng họ |
| Gia huấn / tàng thư gia tộc | Lời ông bà dạy / Kho sách nhà mình |
| Biên soạn gia sử / lưu trữ di sản | Viết lại chuyện xưa / Gìn giữ cho mai sau |
| Khởi tạo không gian | Tạo chỗ riêng cho nhà mình |
| Thêm thành viên / người quản trị | Mời người nhà / Người được giao giữ gìn |
| Chứng cứ / nguồn gốc | Tư liệu và nguồn / Chuyện này được ghi từ đâu |
| Rà soát / công bố / thu hồi công bố | Xem lại / Đăng cho người được xem / Ngừng cho xem |
| Nháp / submit / version conflict | Bản viết dở / Gửi để xem lại / Nội dung đã thay đổi |
| Consent / quyền của chủ thể | Tôi đồng ý cho dùng thông tin này / Quyền riêng tư của tôi |
| Tàng thư, catalog, media, collection | Kho sách / Kho đồ lưu lại / Ảnh, tiếng, phim và tệp / Bộ sưu tập |
| Thông báo / sao lưu / khôi phục | Việc cần biết / Giữ một bản dự phòng / Lấy lại dữ liệu |
| Ledger/receipt | Sổ thu chi / Giấy xác nhận hoặc biên nhận (tùy đúng nghĩa) |
| Quỹ, dự toán, đối soát | Tiền chung / Khoản dự tính / So lại sổ và chứng từ |
Câu ngắn, động từ trước, không phán xét, không “bắt buộc hiếu thảo”, không từ kỹ thuật trên giao diện nếu câu nói thường đủ rõ. Từ chuyên biệt như giỗ, lễ tang, phong thủy, gia phả, số tiền, quyền và tên pháp lý có thể giữ khi quen thuộc hoặc cần chính xác, giải nghĩa khi cần. Không bỏ các khác biệt quan trọng chỉ để nói ngắn: “Đã nhận” khác “Đã lưu”; “Ngừng cho xem” khác xóa; “Xem lại” khác xác nhận sự thật; “Tiền chung” khác tiền ngân hàng. Không thay chữ nguyên bản, không tạo thêm từ Hán/Nôm giả.
W2 review ngôn ngữ: thử với thầy và người thuộc nhiều thế hệ có đồng ý, cho họ tự nói lại ý nghĩa sáu gian và thao tác ghi nháp/đăng/rút quyền/chờ lưu, đo khả năng hiểu bằng hành trình chứ không chỉ độ hay của tên. Thử chữ dài, 320px, zoom 200%, lỗi, cảnh báo, đọc bằng công cụ hỗ trợ; không sửa ý nghĩa bằng cách cắt chữ. Đây là kế hoạch kiểm chứng, chưa thực hiện.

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
| CR10 | Kế thừa danh mục RC2/V2, UX trước, phản hồi cộng đồng/thầy/Founder có nguồn | Thiếu nguồn gốc giữ UNKNOWN |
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
Một Backend có thẩm quyền, domain tách rõ, database quan hệ là hướng so sánh (chưa chọn engine), sổ ghi tài chính nhất quán theo từng không gian gia đình (businessSeq nghiệp vụ khác thứ tự bút toán), media dùng chung, quyền theo hành động/đối tượng/phiên bản/mục đích, bản gốc được bảo vệ, worker và cơ chế khôi phục. Không buộc microservices/Kubernetes/Redis/Kafka. S0 có mặt phẳng kiểm soát độc lập và nhân chứng bền vững cho hạn chế quyền: khi thiếu chứng thực, hạn chế vẫn áp dụng, khóa đọc/gửi nhạy cảm nếu cần; mở rộng quyền/cấp quyền phải từ chối theo R1; lời mời dẫn tới mở rộng quyền không được vượt cổng. Tài chính mọi hiệu lực liên tục cần FIN witness, hiệu lực hỗn hợp cần mọi chứng thực áp dụng trước COMMITTED. Không xác nhận chỉ vì ghi xong DB, không phục hồi quyền cũ hay tạo lại tiền. Chi phí/độ trễ và độc lập miền lỗi phải đo ở W4/W5, chưa chọn dịch vụ hoặc hứa miễn phí. G21-01 chi phối oracle và thời hạn biên nhận; không tự mở tính năng để chạy PASS.
 
| Kịch bản kiểm chứng (giả định) | T1 | T2 | T3 stress |
|---|---:|---:|---:|
| Bài viết đã từng công bố (tổng seed) | 10.000 | 100.000 | 1.000.000 |
| Tập con tri thức (20% của tổng, không cộng thêm) | 2.000 | 20.000 | 200.000 |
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
- [Claude phản biện Order 022](https://github.com/minhquanle3900/gia-pha/blob/ce0b42b04c752b069616496b8f27bf73fde47774/docs/w1/contributions/CLAUDE-PRODUCT-SPECIFICATION-REVIEW-022.md) · blob 3116c7663809c88921bdce6494e5f2facec36e64.
- [Bản đọc VI-R1 gốc](https://github.com/minhquanle3900/gia-pha/blob/a6fa7d1dbd8bcf505a5b83b63ce0114e9ceee507/docs/w1/COI-NGUON-DAC-TA-SAN-PHAM-V1.2-R1-VI.md) · blob e40a7a971b39d28c337a946d8bf20af648a02d07.
- R04/R05/R06/R07/R09 và VIS-A01–04: dùng manifest ghim chính xác trong Master R1 §0, D03–D09, R08 018-A; không lấy bản nhánh mới tùy ý. Đã đối chiếu nguồn điều khiển R1, V1.1 BOOT/TX/calendar và đề xuất Claude022; các phụ lục khác giữ ghim, không tuyên bố đọc lại toàn bộ.
Các nguồn chính R1, Atlas, G21, R08, R02, R01 và UX012 đã mở lại tại thời điểm biên soạn, đối chiếu các đoạn nghiệp vụ và thiết kế liên quan; không tự chứng nhận toàn bộ tài liệu phụ lục hay lịch sử code. R1 và erratum là hợp đồng kiểm soát đề xuất; R03 Atlas là bảng trace bắt buộc, các phụ lục kỹ thuật giữ ghim chính xác trong R1. Bản đọc tiếng Việt không thay quy tắc hoặc thêm quyền khi mô tả đơn giản hóa. Nếu mâu thuẫn, áp dụng R1.1–R1.9 + G21-01; thiếu điều kiện thì khóa và ghi lý do.
 
---

## 13. Đối chiếu Order 022 và bốn quyết định Founder
Bản đọc này tiếp thu phản biện của Claude theo phạm vi văn bản; không thay Master R1/G21. “Hoàn thiện” là giao hoàn chỉnh bản đọc và ghi đề xuất mặc định, không phê duyệt ngầm. 20 phát hiện đều có disposition, 19 có chỉnh/ghi chú văn bản; P-18 là câu hỏi phạm vi, ghi riêng. Các bước/chính sách bị khóa không trở thành tính năng đã chạy.
| Finding | Lead disposition | Vị trí |
|---|---|---|
| PR22-01 | Bổ sung hàng việc xem lại, đăng tách biệt | §2.2 |
| PR22-02 | Bổ sung lối quyền riêng tư, quyền rút không khóa theo gian | §2.2, 9.2 |
| PR22-03 | Làm rõ J10/BOOT, một người viết nháp, không tự duyệt; FD-022-01 mở | §2.3 |
| PR22-04 | S1 ngày ghi nguyên văn/thực tế, không chuyển âm-dương/lặp/sắp tới | §7 |
| PR22-05 | Chỉ nơi lưu chính, gia quy hiện hành Gia đình, chủ đề là tham chiếu | §1, 6 |
| PR22-06 | Phụ lục C ánh xạ loại, tri thức DEC06 OFF, không khóa cứng do nhập sai | §5–8, C |
| PR22-07 | Duyệt từng bình luận và công bố riêng, chưa thay chính sách | §5, 8, 9.4 |
| PR22-08 | Thêm trạng thái chờ/không rõ/hết hạn/đóng băng/thu hồi/dirty/upload | §9.3 |
| PR22-09 | Tách mốc lịch sử, dịp lễ, nhà thờ họ, Từ đường số | §4, 6, 7 |
| PR22-10 | Sửa nhãn CR10 đúng inventory và nguồn | §11.1 |
| PR22-11 | Đọc bằng giọng nói, nhắc sao lưu, lịch sử thay đổi theo quyền | §5, 9.1 |
| PR22-12 | Cam kết/hiện vật ngoài sổ, chưa có thao tác | §8.2 |
| PR22-13 | Không gửi thư/giao việc/nhắc/lập lịch tự động ở S1 | §5, 7 |
| PR22-14 | Một hợp đồng tương tác, sửa/thu hồi riêng | §3, 9.4 |
| PR22-15 | Vị trí thông báo, thiết lập, góp/thêm; Họ hàng là lối tắt | §2.2 |
| PR22-16 | Caps benchmark chưa chốt | §9.1 |
| PR22-17 | Dẫn manifest R04–09/VIS ghim trong R1 | §12 |
| PR22-18 | Ghi UNKNOWN và phương án quyết định, không thêm quyền | FD-022-04 dưới |
| PR22-19 | Sổ theo workspace, tập con tri thức 20% | §11.2 |
| PR22-20 | Chứng thực độc lập, phụ thuộc S0, đo chi phí/độ trễ | §11.2 |

### 13.1. Bốn lựa chọn — đề xuất của Lead để Founder phê duyệt
| Quyết định | Mặc định giữ nguyên cho baseline hiện tại | Định hướng đề nghị, không phải quyền mới |
|---|---|---|
| FD-022-01 | Đúng J10/BOOT: người độc lập duyệt bước cần rà soát/kích hoạt/công bố; một người được viết nháp riêng theo quyền, không giả vai, quyền rút luôn được bảo vệ | Giữ quy tắc với sự thật gia phả và công bố chính thức; nghiên cứu có giới hạn cách giữ ký ức riêng dễ dùng, không biến nháp thành công bố. Nếu muốn ngoại lệ chia sẻ một người, cần R07/R10 thẩm định chính sách trước khi bật. |
| FD-022-02 | Chờ DEC06 và ORE KNOWLEDGE_ITEM; cho phép danh mục vật thể/tư liệu đúng nghĩa ở đường A03.catalog đã được duyệt; không nhập tạm ca dao/vè/cổ thư văn bản sai loại | Ưu tiên xây mô hình tri thức đúng ngay từ đầu và chốt nguồn/quyền, tận dụng corpus có quyền. Không bỏ tri thức, không chờ rồi ép đổi role. |
| FD-022-03 | Giữ duyệt/công bố riêng từng bình luận theo R1; CR16 KHÓA | Trải nghiệm về sau nên tự nhiên, xem xét một chính sách bình luận giới hạn trong phạm vi riêng, với quyền hiện tại, chủ thể rút, báo cáo, thu hồi, xử lý lạm dụng, kiểm thử độc lập. Không tự cho xuất hiện ngay cho đến khi R07/R10 và Founder phê duyệt. |
| FD-022-04 | Tự rời nhà, xóa tài khoản, tải dữ liệu riêng chưa có hợp đồng đầy đủ, UNKNOWN/OFF; quyền rút đồng ý và thu hồi đã có không bị mất | Nên xem như nhu cầu cần chốt trước pilot, tách rời thành viên khỏi xóa tài khoản, quyền dữ liệu của mình khỏi dữ liệu chung và nghĩa vụ lưu giữ. Phải thiết kế riêng quyền/retention/bàn giao/xuất/thu hồi có xét dữ liệu người khác; không xóa hàng loạt dữ liệu gia phả, không mặc định cấp quyền xuất. |
Không tạo Lab hay giai đoạn mới cho bốn câu hỏi. Khi Founder chọn thay quy tắc nghiệp vụ đang ghim, lập amendment đúng phạm vi và kiểm định độc lập lại; các mặc định giữ nguyên trước đó. Chưa có lựa chọn cụ thể của Founder cho từng FD, không ghi APPROVED. Góp ý ngôn ngữ được tiếp nhận ở §10.1; tên sáu gian là ứng viên, thầy/Founder duyệt cuối.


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

## Phụ lục C — Nhóm màn hình và kiểu nội dung bất biến (PR22-06)
Ánh xạ dưới đây là diễn giải thiết kế, không tạo thêm thao tác/cell. Đối chiếu R1.2, R1.4, D03/D05, DEC06, V1.1 registry và R04/R07; phê duyệt đúng ORE/phase trước mở. Mỗi kiểu chỉ dùng đúng mục đích; không dùng generic draft.create/edit song song với frozen route HISTORY/MEMORY; không dùng tên màn hình hoặc nhãn tiếng Việt để chọn quyền.
| Công việc | Kiểu/đối tượng logic | Đường ứng viên và khóa |
|---|---|---|
| Hồ sơ người, quan hệ | PERSON, CLAIM, CONCLUSION, typed union | Frozen V1.1 typed A03.person/claim, review/activate riêng; không phải ContentIdentity chung |
| Bài sử/tiểu sử | HISTORY | A03.history frozen, nguồn/review/publication riêng |
| Lời kể/thư/hồi ký | MEMORY | A03.memory frozen; không gửi thư/DM |
| Kỷ vật, hồ sơ vật thể/cổ thư như vật được lưu | CATALOG_DESCRIPTION | A03.catalog/link frozen đúng nghĩa; không nhập văn bản tri thức dưới role này |
| Vè, ca dao, cổ thư dạng văn bản, gia huấn/gia quy văn bản, tri thức về lễ | KNOWLEDGE_ITEM | DEC06, rights và ORE chưa duyệt: KHÓA tạo/sửa, chỉ đọc theo hợp đồng được phép; không dùng HISTORY/MEMORY/CATALOG làm chỗ tạm |
| Bài đăng gia đình | POST | S2 OFF, quyền chuyên biệt còn chốt |
| Lời bình / trả lời | COMMENT | A03.comment.create/edit typed, S2 OFF; review/publish/withdrawal/moderation theo closure |
| Viết tiếp | CHAPTER | A03.continuation.create typed, S2 OFF, edit OFF đến exact cell |
| Chia sẻ lại nội bộ | RESHARE_REF | S2 OFF; tham chiếu đúng publication, không sao chép media |
| Ghi ngày lễ thủ công / điều phối nâng cao | Manual observance A09.record; FAMILY_EVENT/EVENT_DESCRIPTION khi được duyệt | S1 chỉ manual frozen; confirm/invite/RSVP/reschedule/complete S2 OFF |
| Bộ sưu tập / media | COLLECTION/CollectionItem, SourceObject/ContentMediaLink | S1b/DEC06 theo closure; không biến thành role nội dung thay thế |
| Tài sản, dự án, chứng từ, quỹ, báo cáo | SharedAsset/Project/Voucher/Fund/LedgerTransaction/ReportEdition typed non-content aggregates | S2 OFF, không ép thành vai trò ContentIdentity; ORE riêng; mô tả đính kèm nếu cần phải có role/cell được duyệt, không tự tạo subtype |
R1 bảo toàn role bất biến. Nếu nhập sai loại: không đổi role lặng lẽ; đề xuất một bản đúng loại mới với nguồn/provenance và đường sửa/thu hồi riêng chỉ khi thao tác được duyệt, chưa có migration tự động. R04/R07 xác nhận exact operation/role mapping và quyền trước bật; thiếu cell = OFF. Không có executable complete registry ở W1.
 
**Kết luận trình Founder:** hoàn thiện bản đọc tiếng Việt V1.2-R2-VI trên cơ sở phản biện Claude, giữ nguyên sáu trụ cột và hợp đồng Master R1 + G21. Tên gọi là ứng viên gần gũi theo góp ý thầy. Chưa có lựa chọn rõ từng FD; mặc định an toàn giữ nguyên. Không mở Lab, không sửa Master/erratum, không lập trình, không chọn stack, không tự phát hành. Founder duyệt đúng hai SHA kỹ thuật bằng quyết định riêng; không suy diễn mở W3/W4.
