# CỘI NGUỒN — ORDER 022 | PHẢN BIỆN ĐẶC TẢ SẢN PHẨM V1.2-R1 (CLAUDE)
14/12/2026 | Người thực hiện: Claude, vai trò phản biện đóng góp (không phải R10, không chứng nhận độc lập, không phải Research Lead) | Phạm vi: độ trung thực và độ đầy đủ của bản đặc tả sản phẩm tiếng Việt so với nguồn có thẩm quyền | Chỉ là tài liệu, không mã, không DDL, không chọn công nghệ, không dữ liệu thật, không mở giai đoạn. V1.1 vẫn có hiệu lực / W1-R ACTIVE / W3 PAUSED / W4–W8 LOCKED. R10 AMBER được giữ nguyên. Bốn P0 kỹ thuật kế thừa I04-01/02/03/06 RED; F01/F02/F05 HOLD; IG/cộng đồng/R2 UNKNOWN; toàn bộ 74 tiêu chí bổ sung và mọi runtime/tải NOT RUN.

## 0. Kết luận điều hành
**Kết luận: CHẤP NHẬN CÓ HIỆU CHỈNH (ACCEPT WITH CORRECTIONS), chỉ xét độ trung thực của đặc tả sản phẩm.**
- Không phát hiện P0: bản tiếng Việt không hứa một quyền, một luồng hay một mức phát hành nào trái với R1 + G21-01. Sáu trụ cột đúng tên, đúng vị trí; Từ đường số bao trùm; Tâm dược phi y khoa; S0/S1/S1b/S2 và L0/L1/L2 được ghi rõ là thứ tự đề xuất, không phải cam kết phát hành (VI L10, L250, L328).
- Đã đối chiếu tự động **từng mã**: 19/19 CR có dòng; 33/33 RC2-F và 20/20 V2 có dòng trong phụ lục và **mã CR khớp chính xác 53/53** với Atlas §C/§D. Đây là kiểm tra ánh xạ, không phải lời khẳng định đủ chức năng chỉ vì đủ số lượng; độ đầy đủ ngữ nghĩa xem §2–§5.
- **8 vấn đề P1** cần sửa văn bản trước khi Founder dùng bản này làm cơ sở thiết kế W2: thiếu nơi rà soát/công bố; thiếu lối thực hiện quyền của chủ thể; thiếu hành trình khởi tạo không gian và hệ quả “phải có người thứ hai”; lịch S1 bị hiểu quá mức; chưa chỉ định nơi lưu chính cho tri thức, đặc biệt “gia quy”; chưa ánh xạ màn hình → vai trò nội dung bất biến (lỗi trong chính đề xuất 020 của Claude); bình luận cần duyệt từng cái nhưng văn bản không nói; thiếu các trạng thái UX bắt buộc của R1/G21 (chờ chứng thực, đã ẩn nhưng chưa xác nhận, hết hạn biên nhận, đóng băng sau phục hồi, từ chối nhận media).
- **12 vấn đề P2**: đặt tên trùng nghĩa, nhãn CR10 sai nghĩa, vài mục RC2/V2 chỉ có ở phụ lục, cam kết/hiện vật trong quỹ chưa có hợp đồng, tương tác mô tả hai nơi, vị trí thông báo/thiết lập trên điện thoại, hạn mức media, nguồn R04–R09 chưa ghim trực tiếp, câu hỏi tự rời không gian/xóa tài khoản, diễn đạt kỹ thuật, và nhân chứng độc lập là phụ thuộc của S0.
- Tất cả hiệu chỉnh là chỉnh sửa văn bản có giới hạn (§9). Không thêm trụ cột, CR, Lab hay phạm vi nghiệp vụ mới. Chỗ nào nguồn không có, tôi ghi UNKNOWN hoặc chuyển thành quyết định của Founder (§10).

## 1. Vai trò, phương pháp và đầu vào
**Công khai vai trò:** Claude là tác giả bản đề xuất kiến trúc Order 020 ([9e08f92b](https://github.com/minhquanle3900/gia-pha/blob/9e08f92b6b24db6e28e04966c360889f960b7384/docs/w1/contributions/CLAUDE-ARCHITECTURE-CLOSURE-020.md)). R1 đã tiếp nhận có sửa đổi và G21-01 đã thay một số kỳ vọng của bản đó. Báo cáo này phản biện cả những giả định Claude còn giữ (§7). Mọi ví dụ cũ của Claude bị R1 hoặc G21 thay thế thì không được dùng làm căn cứ.

**Phương pháp:** đọc trọn 328 dòng bản tiếng Việt, gồm cả hai phụ lục; đọc trọn phần kiểm soát R1.1–R1.9 (R1 L1–L56), G21-01 (30 dòng) và R10 Recheck021 (67 dòng). Mở lại đúng điều khoản liên quan trong phần D01–D10 giữ lại ở R1 (dòng R1 = dòng V1.2 + 56), V1.1, Atlas §B/§C/§D/§F/§M/§N, R08 017/018-A, R02 018-A và UX012. Đối chiếu RC2/V2 bằng script so mã CR từng dòng. Đi qua 9 kịch bản (§5). Phân loại từng nhận định: **VERIFIED** (đọc được nguyên văn), **INFERRED** (suy ra để đề xuất, cần Lead/owner xác nhận), **UNKNOWN** (không có nguồn).

**Đầu vào bất biến.** Tôi xuất nội dung đúng commit và **tính lại blob thô** bằng `git hash-object`; tất cả khớp với manifest của Order 022 và mục §12 bản tiếng Việt:
| Tài liệu | Commit | Blob tính lại |
|---|---|---|
| Lệnh Order 022 | efd32928 | 3a6218ea (theo manifest) |
| Đặc tả sản phẩm tiếng Việt (đối tượng) | a6fa7d1d | e40a7a971b39d28c337a946d8bf20af648a02d07 ✓ |
| Master V1.2-R1 | c9f29cfd | ce5efe4ba30406c98ec1e41fb487c98f6d8ec7e5 ✓ |
| G21-01 erratum | ea1aee05 | 9560c0581063ae963709161695cbe406e993a639 ✓ |
| R10 Recheck021 | 842204e8 | cf03ecb54eb86adae3b2a183b2db17d65a68bea2 ✓ |
| R03 Atlas | 0d6bd1a2 | 7ba77187075a064e26c0368476638099a3b79e61 ✓ |
| R08 trải nghiệm 017 | 23b9f365 | f39944361fa7e9afe760f9026dec341b37766214 ✓ |
| R08 bản sắc 018-A | f1f36907 | 6bf81caf8d3e521c542cacb1f86102c50c38abfd ✓ |
| R02 hành trình 018-A | dda214ac | 3dcc7b61f3f1b98f8df21fb79746f388e75e4194 ✓ |
| R01 văn hóa 017 | 8e9b5af1 | 9f45620950349be3fc862e8501849a4b668766bb ✓ |
| UX012 | a844109c | 208222e3fd20ce4a15df3b76a0db58f8b36ee539 ✓ |
| V1.1 (đối chiếu) | e667515d | 721387706b400b1dd2f6a924e241f03fb84888f7 ✓ |
| V1.2 (đối chiếu dòng) | 196444f6 | ed314b48351c216e077044d6dbcbf1960c47eabb ✓ |
Issue #18: đã đọc lệnh 7683530440 (bình luận mới nhất lúc bắt đầu, tổng 170). Không mở dữ liệu gia đình riêng tư nào. Không dùng RC2/Stitch tĩnh để thay cho runtime R2 còn thiếu.

**Giới hạn:** các phụ lục R04/R05/R06/R07/R09 chỉ được mở lại ở các điều khoản liên quan trong lượt Order 020 trước đó, không đọc lại toàn bộ lần nữa. Không kiểm tra lịch sử mã nguồn. Không chạy gì.

## 2. Sáu trụ cột — độ đầy đủ theo công việc người dùng
| Trụ cột (VI) | KN-S (Atlas §M) | Công việc đã mô tả (VERIFIED) | Thiếu, mâu thuẫn |
|---|---|---|---|
| Gia phả §3 L53–69 | KN-S01 tên húy/tự/hiệu | cây 4 chế độ + danh sách tương đương, danh bạ không lộ số ẩn, hồ sơ không bắt buộc định danh, thêm người từ cây, quan hệ nhiều loại, chi/đời, xưng hô hỏi lại khi mơ hồ, nghi trùng không tự gộp, thống kê có mẫu số, liên hệ S2 KHÓA, xuất KHÓA | hành trình L69 dừng ở công bố, chưa có nhánh sửa/thu hồi kết luận (A05.correct) → PR22-14 (gộp); nơi rà soát → PR22-01 |
| Gia sử §4 L71–83 | KN-S02 | dòng thời gian tách ngày nguyên văn/xác định/thiếu, tiểu sử không AI, mốc có nguồn, nhiều lời kể, bối cảnh/di cư có cổng, soạn bài sử, đối chiếu chứng cứ, biên soạn sách KHÓA | chữ “Sự kiện lịch sử” trùng nghĩa với sự kiện Gia lễ → PR22-09 |
| Gia ký §5 L85–99 | KN-S03 vè/ca dao/tục ngữ/thơ/hồi ký | kho câu chuyện, thư/lời nhắn (không phải nhắn tin), văn học dân gian có dị bản/quyền, phỏng vấn có xin phép và đọc lại, trình đọc/viết, viết tiếp S2, tương tác S2, tập chuyện | “S1 tư liệu” cho vè/ca dao trong khi ô KNOWLEDGE_ITEM chưa bật → PR22-06; thư có “người nhận” mà S1 không có cơ chế gửi → PR22-13 (gộp) |
| Gia bảo §6 L101–128 | KN-S04 tàng thư, gia huấn, cổ thư | 6 phòng RC2 + triển lãm chủ đề (khớp Atlas CR01 “six typed rooms + theme collections”, R08 018-A L86), kho kỷ vật tách người giữ/người sở hữu, đọc nguyên bản/dị bản, bộ sưu tập ứng viên, tài sản/dự án S2 KHÓA, quy tắc bản gốc khác bản hiển thị | phòng “Gia phong và gia huấn” chứa cả “gia quy”, trái nơi lưu chính của R02 → PR22-05; “Triển lãm theo chủ đề” giữ nguyên trong khi “Bộ sưu tập” chỉ là ứng viên → PR22-05 |
| Gia lễ §7 L130–144 | KN-S05 lịch pháp/tử vi/phong thủy là tham khảo | lịch S1 thủ công, giỗ/kỷ niệm tách ngày mất/tang/chôn/giỗ, lễ vòng đời ghi nhận thủ công, chuẩn bị nghi lễ, trang sự kiện/khách mời/nhắc S2 KHÓA, tư liệu văn hóa nhãn quan niệm, ranh giới R1 L144 | lịch S1 không thể đặt ngày âm lên lưới dương → PR22-04; “ngày dự kiến” và “người phụ trách” trong S1 → PR22-13 |
| Gia đình §8 L146–171 | KN-S06 gia quy, học tập | không gian gia đình/chi, bài viết, bình luận/cảm xúc, kiểm duyệt, gia quy và học tập, thành viên/quyền, năm lớp liên hệ, quỹ 8 nhóm màn hình KHÓA, ví dụ giả lập (2.000.000 + 1.000.000 − 300.000 = 2.700.000 ✓; chuyển nội bộ không là thu/chi ✓), F-A chỉ fixture | duyệt từng bình luận không được nói → PR22-07; cam kết/hiện vật chưa có hợp đồng → PR22-12; tương tác mô tả trùng §5 → PR22-14 |
| Dùng chung §9–§10 | VIS, CAP | soạn thảo, vòng đời media, đọc/nghe/xem, nhập, xuất, sao lưu/khôi phục, bảo mật nhìn thấy được, trạng thái màn hình bắt buộc, palette ứng viên khớp R08 018-A (#1B3B2B, #FAF7F2/#FFFDF9, #231C16, #856428, #C5A059 chỉ trang trí, #823F31 không phải màu chính/lỗi) | thiếu trạng thái R1/G21 → PR22-08; thiếu nơi thực hiện quyền chủ thể → PR22-02 |
Tất cả đều VERIFIED: sáu tên trụ cột đúng, không có trụ cột thứ bảy; tiện ích dùng chung được ghi rõ không phải trụ cột (L29); một bản ghi có một định danh chính (L29). Riêng nguyên tắc “một nơi lưu chính” chưa được áp dụng xuống từng loại nội dung (PR22-05).

## 3. Truy vết 19 CR (công việc → nơi thể hiện → giai đoạn)
| CR | Công việc theo Atlas §B | Nơi thể hiện trong VI | Giai đoạn VI so với R1 | Đánh giá |
|---|---|---|---|---|
| CR01 | Từ đường, 7 điểm đến cũ = 6 phòng + chủ đề | §2.2, §6.1–6.2 | S1/S1b; collection có cổng = R1.4 | VERIFIED; PR22-05 |
| CR02 | overlay, IME, focus, back, dirty draft | §10 L199–203 | xuyên suốt | VERIFIED; chưa thấy cảnh báo rời trang khi bản nháp chưa lưu (Atlas “dirty draft”) → gộp PR22-08 |
| CR03 | cây, danh sách, xưng hô, minimap ứng viên | §3 | S1 | VERIFIED |
| CR04 | bố cục, chữ Việt, liên thế hệ, favicon/MQ | §10 | thiết kế; VIS cần chứng cứ | VERIFIED |
| CR05 | ngày âm/dương nguyên văn, lặp/nhuận, lễ vòng đời | §7 | S1 thủ công; S2 KHÓA = R1.5 | VERIFIED; PR22-04, PR22-13 |
| CR06 | trung tâm thông báo, 0/1/3/7, PWA push | §2.2 L49, §7 L141 | S2 có cổng | VERIFIED |
| CR07 | thống kê có mẫu số và dữ liệu thiếu | §3 L66 | S1 cơ bản | VERIFIED |
| CR08 | sách, PDF/SVG/HTML, A0/A1 | §3 L68, §4 L82, §6 L127, §9 L182 | xuất chuyên biệt KHÓA = R1.4 | VERIFIED |
| CR09 | CSV/TSV/JSON/GEDCOM, khôi phục | §9 L181, L183 | S0/S1 | VERIFIED |
| CR10 | giữ lại RC2/V2/UX cũ/tổng hợp cộng đồng | §11.1 L218 ghi “Kế thừa/tổng hợp chứng cứ” | — | nhãn sai nghĩa → PR22-10 |
| CR11 | media dùng chung, bản gốc/phát sinh | §9.1 L178–180 | S1b, worker chưa mở | VERIFIED; PR22-08, PR22-16 |
| CR12 | trình soạn dạng khối | §9.1 L177 | S1/S1b | VERIFIED |
| CR13 | Hán/Nôm/Quốc ngữ, bốn khung | §6.1 L108, §6.2 L123, §10 | quyền font chưa chứng minh | VERIFIED |
| CR14 | tài sản, dự án | §6.2 L125–126 | S2 KHÓA | VERIFIED; PR22-09 (tên Từ đường) |
| CR15 | quỹ, sổ cân bằng, báo cáo | §8.2 | S2 KHÓA, F-A = R1.6 | VERIFIED; PR22-12 |
| CR16 | bài, bình luận, cảm xúc, chia sẻ nội bộ, kiểm duyệt | §5 L97, §8.1 L152–155 | S2 KHÓA | PR22-07, PR22-14 |
| CR17 | viết tiếp chương | §5 L96 | S2 KHÓA | VERIFIED |
| CR18 | CRUD media trong mọi ngữ cảnh | §9.1, các bảng S1b | đủ vòng đời mới phát hành = R1.4 | VERIFIED |
| CR19 | liên hệ tùy chọn, tách người/tài khoản | §3 L67, §8.1 L158 | S0 tách; S2 KHÓA | VERIFIED |
KN/CER/VIS/CAP: KN-S01–06 có ở đầu mỗi trụ cột ✓; CER-A01–07 ở §7 L131 ✓; VIS-A01–04 chỉ được nói ngầm qua §10 (đề nghị ghi mã ở PR22-17); CAP có ở §11.2 ✓.

## 4. RC2-F01–33 và V2-01–20 — ngoại lệ theo mã
Đã VERIFIED: 53/53 dòng khớp mã CR với Atlas. Các ngoại lệ về **nơi thể hiện trong thân tài liệu**:
| Mã | Tình trạng | Phát hiện |
|---|---|---|
| RC2-F24 Sao lưu/phục hồi/nhắc | §9.1 L183 có sao lưu/khôi phục nhưng không có “nhắc sao lưu” | PR22-11 |
| RC2-F28 Đọc giọng nói trên thiết bị | chỉ có ở phụ lục; trình đọc §5 L94 không nhắc | PR22-11 |
| V2-12 Từ đường | Atlas: CR01/CR14, nhánh X/B04; VI dùng “Từ đường số” làm trải nghiệm bao trùm (L18, L45) và cũng là tài sản (L125) | PR22-09 |
| V2-16 Gia quy | Atlas nhánh B06 (Gia đình); VI đặt cả ở Gia bảo (L112) | PR22-05 |
| V2-17 Bảo tàng tùy biến | phụ thuộc bộ sưu tập (L124 chỉ là ứng viên) | ghi rõ phụ thuộc ở PR22-05 |
| V2-19 Lịch sử thay đổi (ưu tiên M theo Atlas) | không có nhóm màn hình nào trong thân tài liệu | PR22-11 |
| RC2-F27 Gemini, F29 PIN, F30 PWA, F26 QR | thể hiện đúng hướng thay thế/hoãn (§9.2 L188–190) | VERIFIED |

## 5. Đi qua kịch bản (tài liệu, NOT RUN)
| # | Kịch bản (nguồn) | Đi qua theo VI | Kết quả |
|---|---|---|---|
| S-01 | Gia đình mới khởi tạo không gian (V1.1 J10 L72, BOOT-01, AT17) | VI không có luồng yêu cầu → phê duyệt độc lập → kích hoạt → mời người rà soát; chỉ có câu L39 | **Đứt**: không công bố/kích hoạt được gì khi mới có một người → PR22-03 |
| S-02 | Người cao tuổi kể, người trẻ ghi (J02/J11; R1.2) | L36, L93, L99 đủ: xin phép, đọc lại, nháp, gửi duyệt, công bố | Người rà soát không có nơi làm việc → PR22-01; chọn loại nội dung là không đổi được về sau → PR22-06 |
| S-03 | Người còn sống thấy ảnh mình trong bài đã công bố, không phải thành viên (R1.2 SC-01 L27; V1.1 A11.consent) | VI không chỉ lối vào | **Đứt** → PR22-02 |
| S-04 | Ghi giỗ ngày 15 tháng 3 âm lịch, xem lịch (J06; V1.1 L50 B05-01/02, A09.record L149) | L135 “xem ngày/tháng” | Mơ hồ: S1 không chuyển âm→dương, không tính lặp, nên không có lưới tháng hay “giỗ sắp tới” → PR22-04 |
| S-05 | Viết bình luận dưới bài (S2; R1 L141, NA-08 R1 L56) | L154 mô tả như trò chuyện tức thì | Lệch hợp đồng: mỗi bình luận phải duyệt và công bố riêng → PR22-07 |
| S-06 | Steward ẩn bài khi nhân chứng độc lập gián đoạn (R1.3 L33; G21 §4) | L193 chỉ có “chưa rõ kết quả” | Thiếu trạng thái “đã ẩn, đang chờ xác nhận”, khóa đọc nhạy cảm → PR22-08 |
| S-07 | Phục hồi sau thảm họa khi có quỹ (R1.3 L34; G21 §3) | L183, L231 đúng ý “khóa phạm vi” | Người dùng không thấy trạng thái “đóng băng/không khả dụng/khoảng trống” → PR22-08 |
| S-08 | Thêm một bài vè ở S1 (KN-S03; R1.2 L25 KNOWLEDGE_ITEM OFF; DEC06 R1 L210) | L92 “S1 tư liệu” | Không có ô thao tác đã bật; lưu tạm dưới MEMORY thì sau này không đổi được → PR22-06 |
| S-09 | Tải ảnh kỷ vật khi worker kiểm định chưa mở (G21 hàng G19-02.N1) | L178 “chỉ lưu khi cổng mở” | Đúng hướng; nên nói rõ từ chối ngay từ lúc tiếp nhận, trước khi gửi bytes → PR22-08 |

## 6. Phát hiện chi tiết
Mức độ chỉ là rủi ro ở cấp tài liệu: P1 là sai lệch làm thiết kế/đánh giá đi sai nếu giữ nguyên; P2 là thiếu rõ ràng hoặc thiếu nhất quán.

### P1
**PR22-01 — Thiếu không gian rà soát và công bố.** VI L37, L69, L99, L185 nói phải rà soát độc lập, nhưng §2.2 L42–50 và các bảng trụ cột không có nhóm màn hình cho người rà soát/công bố; L49 chỉ có “trạng thái việc cần xử lý”. Nguồn: V1.1 J03 L65 (so sánh nguồn → chấp nhận/tranh luận/từ chối; rà soát không công bố), J11 L73 (duyệt → lệnh kích hoạt/công bố riêng với phạm vi hiện hành); thao tác frozen A04.review/A04.activate/A05.publish. Phản ví dụ: người rà soát nhận đề xuất sửa quan hệ nhưng không có chỗ so sánh phiên bản/nguồn, không có chỗ chọn phạm vi công bố; thiết kế W2 sẽ tự chế. Hiệu chỉnh: §9 P-01. Owner: R08/R02, Lead. Cổng: W2. INFERRED (cách nhóm màn hình); VERIFIED (văn bản đang thiếu).

**PR22-02 — Thiếu lối thực hiện quyền của chủ thể, dù R1 coi đây là quyền luôn mở.** VI L36, L48 (“kiểm soát chia sẻ” chỉ là chủ đề nhập môn), L187. Nguồn: R1.2 SC-01 L27 (rút đồng ý A11 không bị chặn bởi cổng tính năng; kênh quyền đã xác minh có thể nhận yêu cầu mà không lộ đối tượng; giảm hiển thị được ngay cả khi không có quyền đọc/sửa); V1.1 A11.consent L153 (chủ thể hoặc người đại diện đã xác minh; cấp/từ chối/rút tách biệt). Phản ví dụ: S-03. Hiệu chỉnh: P-02. Owner R07/R08. Cổng: S0 (thao tác frozen V1.1). Còn UNKNOWN: quy trình xác minh người đại diện cho người không có tài khoản (R07).

**PR22-03 — Thiếu hành trình khởi tạo không gian và hệ quả “ít nhất hai người đủ điều kiện”.** VI L39, L48. Nguồn: V1.1 J10 L72 (yêu cầu → người cấp phép độc lập duyệt → kích hoạt/steward đầu tiên → mời người rà soát khác chấp nhận; một steward chỉ được soạn nháp), BOOT-01, AT17; R08 017 L21 (giữ tách vai kể cả khi chỉ có một người giữ); R1.5 L39 (không ngoại lệ một steward). Phản ví dụ: S-01. Một gia đình nhỏ chỉ có một người dùng thì S1 không có gì được công bố, kích hoạt kết luận hay ghi nhận lễ. Founder cần biết điều này trước khi duyệt. Hiệu chỉnh: P-03. Quyết định: FD-022-01. Owner R07/R02/R08.

**PR22-04 — Lịch S1 bị diễn đạt quá khả năng hợp đồng.** VI L135 “Xem ngày/tháng”, L136 “S1 thủ công”. Nguồn: V1.1 L50 B05-01 (ngày nguyên văn + buổi họp thực tế do gia đình xác nhận, không tính lặp), B05-02 (chuyển đổi, tự động hóa quy tắc, thông báo OFF); A09.record L149 (ngày nguyên văn/ngày dương thực tế tùy chọn, không sinh lần diễn ra hay job); F02 HOLD. Phản ví dụ: S-04. Ở S1 không thể đặt giỗ âm lịch lên lưới tháng dương năm nay, cũng không thể liệt kê “giỗ sắp tới”. Hiệu chỉnh: P-04. Owner R05/R08. UNKNOWN: phạm vi năm và nguồn lịch (F02).

**PR22-05 — Chưa chỉ định nơi lưu chính cho tri thức xuất hiện ở nhiều gian; mâu thuẫn ở “gia quy”.** VI L29 đặt nguyên tắc, nhưng L112 (phòng “Gia phong và gia huấn: gia huấn, **gia quy**, lời dạy”), L122 (tàng thư “gia huấn”), L156 (“Gia quy và học tập”), L113/L138/L142 (phong tục, văn khấn ở cả Gia bảo và Gia lễ), L92/L122 (văn học dân gian và tàng thư). Nguồn: R02 018-A §3 L20 (nơi lưu chính: Gia bảo giữ tàng thư, gia huấn, cổ thư; Gia đình giữ gia quy và học tập chung; Gia lễ giữ lịch/nghi lễ/tử vi như tham khảo có nguồn; Gia ký giữ vè/ca dao/tục ngữ/thơ/hồi ký); Atlas §M KN-S04/S06; Atlas §D V2-16 nhánh B06. Phản ví dụ: một bản gia quy hiện hành được tạo ở Gia bảo rồi lại tạo ở Gia đình → hai định danh, hai bản công bố, trái L29. Hiệu chỉnh: P-05 (bảng nơi lưu chính + sửa L112). “Triển lãm theo chủ đề” giữ nguyên tầm nhìn nhưng ghi phụ thuộc vào bộ sưu tập (L124). Owner R01/R04/R08. VERIFIED.

**PR22-06 — Chưa ánh xạ nhóm màn hình → vai trò nội dung bất biến; nguy cơ khóa cứng dữ liệu S1 (tự phản biện Claude 020).** VI không có ánh xạ, nhưng R1.2 L25 quy định vai trò nội dung bất biến và quyết định thẩm quyền; ô KNOWLEDGE_ITEM, POST, sửa CHAPTER đều OFF; DEC06 (R1 L210) yêu cầu chốt quyền nguồn. Trong khi đó VI ghi “S1” cho vè/ca dao (L92), tàng thư (L122), tư liệu văn hóa (L142), gia quy (L156). Phản ví dụ: S-08. Hoặc S1 không có đường tạo hợp lệ, hoặc nội dung bị lưu tạm dưới MEMORY/CATALOG_DESCRIPTION và vĩnh viễn không thành KNOWLEDGE_ITEM có cấu trúc nguyên văn/dị bản/quyền. Ngoài ra mô tả tài sản, dự án, chứng từ (CR14/15) chưa có vai trò nào trong bảng 020 §2.4; khi mở cần ORE riêng. Hiệu chỉnh: P-06 (phụ lục C ánh xạ, đánh dấu INFERRED) + quyết định FD-022-02. Owner R04/R07/Lead.

**PR22-07 — Bình luận phải duyệt và công bố riêng từng cái, nhưng bản tiếng Việt không nói.** VI L97, L153–154. Nguồn: R1 L141 (A03.comment.create/edit: “content revision, separate review/publication”); R1 L56 NA-08 (“every comment review remains conservative”). Phản ví dụ: S-05. Founder duyệt văn bản và hình dung bình luận hiện ngay, W2 vẽ luồng tức thì, trái hợp đồng. Hiệu chỉnh: P-07 + quyết định FD-022-03 (giữ duyệt trước hay đề nghị R07/R10 thẩm định chính sách khác; mặc định giữ). Owner R07/R08.

**PR22-08 — Danh sách trạng thái màn hình bắt buộc thiếu các trạng thái hợp đồng của R1/G21.** VI L193 có “chưa rõ kết quả”, L188 nói chung. Nguồn: R1.3 L32 (WITNESS_PENDING nội bộ; bên ngoài là PENDING hoặc UNKNOWN; không COMMITTED giả), L33 (hạn chế áp dụng ngay, khóa đọc/gửi nhạy cảm khi nhân chứng gián đoạn; từ chối mở rộng quyền), L34 (FROZEN_KNOWN_GAP, UNAVAILABLE, khoảng trống phục hồi, EXPIRED); G21 §3 thứ tự (a)–(e); R1.4 L37 và G21 hàng G19-02.N1 (thiếu worker thì từ chối tiếp nhận trước bytes; có thể cách ly); Atlas CR02 “dirty draft”. Phản ví dụ: S-06, S-07, S-09. Hiệu chỉnh: P-08. Owner R08/R09/R07. VERIFIED (nguồn), INFERRED (lời hiển thị).

### P2
**PR22-09 — Tên trùng nghĩa.** (a) “Sự kiện” vừa là mốc lịch sử/dữ kiện (VI L78) vừa là dịp Gia lễ (L139); R1 L116 tách chuỗi DateEvidence → RitualRule → Occurrence khỏi FamilyEvent/ActualObservance. (b) “Từ đường” vừa là trải nghiệm bao trùm (L18, L45) vừa là tài sản vật lý (L125); Atlas V2-12 thuộc CR01+CR14. Hiệu chỉnh P-09.

**PR22-10 — Nhãn CR10 sai nghĩa.** VI L218 “Kế thừa/tổng hợp chứng cứ”; Atlas §B L34: giữ lại RC2 F01–33, V2 20, UX trước đó, tổng hợp cộng đồng và Founder/giáo viên không định danh. “Chứng cứ” dễ bị hiểu là tính năng nguồn ở Gia sử. Hiệu chỉnh P-10.

**PR22-11 — Ba mục RC2/V2 chỉ có ở phụ lục.** RC2-F24 nhắc sao lưu, RC2-F28 đọc giọng nói, V2-19 lịch sử thay đổi (Atlas ưu tiên M). Hiệu chỉnh P-11.

**PR22-12 — Cam kết và hiện vật trong “Sổ đóng góp”, khoản “đã cam kết” trong dự toán chưa có hợp đồng thao tác.** VI L163, L167. R1.6 L41 chỉ có OPENING/RECEIPT/EXPENSE/TRANSFER_SAME_FUND/REVERSAL; Atlas §F L151 ghi Pledge/Contribution “conceptual only”. Hiệu chỉnh P-12: ghi “khái niệm, ngoài sổ, chưa có thao tác; KHÓA”.

**PR22-13 — Các mục S1 vượt quá A09.record.** “Ghi ngày dự kiến” (VI L137), “người phụ trách” trong chuẩn bị nghi lễ (L138), “thư có người nhận” (L91) đều ngụ ý lập kế hoạch, phân công hoặc gửi, trong khi S1 chỉ có ghi nhận thủ công và công bố có phạm vi (V1.1 L149; R1.5 L39). Hiệu chỉnh P-13.

**PR22-14 — Tương tác được mô tả hai nơi và không trùng khớp; hành trình Gia phả thiếu nhánh sửa/thu hồi.** §5 L97 có “đề xuất sửa, chia sẻ nội bộ”, §8.1 L154 có “thu hồi”, L155 có kiểm duyệt. R08 017 §5 L70 coi đây là một tập hành động dùng chung. Hành trình L69 không có A05.correct/A05.unpublish. Hiệu chỉnh P-14.

**PR22-15 — Trên điện thoại chưa rõ vị trí của Thông báo, Thiết lập và hành động “Góp/Thêm”.** VI L51. UX012 L15 có header gọn/back/tìm, “menu reaches all six”. Gia phả có tab riêng trong khi sáu gian “ngang nhau” (L18): đây là đề xuất UX012 được chấp nhận, chỉ cần ghi lý do. Hiệu chỉnh P-15.

**PR22-16 — Chưa nêu hạn mức media ứng viên.** R1 L177: ảnh 10MB, tài liệu 20MB, audio 20MB/5 phút, video 100MB/2 phút; tổng 100MB/25MB (bài dài/bình luận); 2 upload đồng thời mỗi người, 10 mỗi không gian; video 100MB không vừa bình luận. Đây là ứng viên, chưa chốt. Hiệu chỉnh P-16.

**PR22-17 — §12 chưa ghim trực tiếp R04/R05/R06/R07/R09 và VIS-A01–04,** dù §7–§9 mô tả lịch, quỹ, media, bảo mật. Hiệu chỉnh P-17: dẫn manifest phụ lục của R1 (không cần đọc lại).

**PR22-18 — Tự rời không gian, xóa tài khoản, tải dữ liệu của mình: không có trong nguồn.** Đã tìm trong V1.1/V1.2: 0 kết quả. Không thêm phạm vi; ghi UNKNOWN và đưa thành quyết định FD-022-04.

**PR22-19 — Diễn đạt kỹ thuật.** “Một sổ cái” (L231) dễ hiểu thành một sổ toàn hệ thống; R1.3 L31 là luồng nghiệp vụ theo từng không gian (businessSeq tách khỏi số thứ tự bút toán). Bảng L233 bỏ sót nhóm tri thức 20% của CAP (R1.8 L45). Hiệu chỉnh P-19.

**PR22-20 — Nhân chứng độc lập là phụ thuộc của S0, nhưng chưa được nói ra.** R1.3 L33: mọi hạn chế cần chứng thực SEC trước COMMITTED, mở rộng quyền (cấp quyền, lời mời) bị từ chối khi nhân chứng gián đoạn; V1.1 REC-02 đã yêu cầu nhân chứng độc lập. Hệ quả sản phẩm: mời thành viên, cấp quyền và mọi ghi tài chính phụ thuộc vào tính sẵn sàng của mặt phẳng kiểm soát độc lập; đây là chi phí vận hành thường trực. Hiệu chỉnh P-20; đo theo CAP-A06.

## 7. Tự phản biện đề xuất kiến trúc Claude 020
| # | Giả định của Claude 020 | Tình trạng | Hệ quả |
|---|---|---|---|
| C-01 | MED-L4: link yêu cầu nguồn LIVE trước khi thăng cấp | R1.4 sửa (thăng LIVE khi link lần đầu) | lỗi vòng lặp của Claude |
| C-02 | TB02/TB10 (ẩn bài, hủy sự kiện) không cần nhân chứng; TB07 (duyệt có giữ chỗ) không cần nhân chứng | R1.3/R1.6, G21 §4 thay | Claude đánh giá thấp lớp C-SEC/C-FIN |
| C-03 | W-2 chỉ chứa bản ghi giao dịch sổ | R1.3 L31 đòi toàn bộ hiệu lực nghiệp vụ | thiếu khả năng phục hồi giữ chỗ/phiếu/kỳ |
| C-04 | RXN-02 luôn NO_CHANGE khi trùng trạng thái mong muốn | R1.7/G21: mặc định CONFLICT nghiêm | Claude làm yếu CAS |
| C-05 | Worker tắt vẫn nhận bytes đến BYTES_COMPLETE | G21: mặc định từ chối tiếp nhận | rủi ro tích tụ bytes |
| C-06 | RS-13 nhập lại khoảng trống bằng phiếu mới | R1.3: đóng băng vô thời hạn | rủi ro ghi trùng |
| C-07 | A03.draft.create cho HISTORY song song với A03.history frozen | R1.2: giữ route frozen, alias OFF | hai khóa cho cùng một hiệu lực |
| C-08 | SC-01 đòi media.link/quyền tác giả khi đọc, rút | R1.2 thay | có thể chặn quyền chủ thể, trái GX-10 của chính Claude |
| C-09 | RS-11 cũ: phiên cũ luôn EXPIRED | G21 §3 cửa sổ biên nhận hữu hạn | sai thông tin cho người dùng |
| C-10 | Tái dùng chứng từ sau khi đảo | R1.6 thắt chặt | rủi ro trùng |
| **C-11 (mới)** | Vai trò nội dung bất biến được coi là thuần an toàn | **chưa ai nêu**: gây khóa cứng dữ liệu S1 khi KNOWLEDGE_ITEM còn OFF, và không có đường “tạo bản mới có nguồn gốc” khi chọn sai loại | PR22-06, FD-022-02 |
| **C-12 (mới)** | Bảng vai trò 020 §2.4 bỏ sót mô tả tài sản/dự án/chứng từ/báo cáo và thư có người nhận | chưa ai nêu | PR22-06, PR22-13 |
| **C-13 (mới)** | Mọi hạn chế và mọi ghi tài chính đi qua nhân chứng ngoài: chấp nhận được ở quy mô gia đình nhưng gánh nặng vận hành và độ trễ không được nêu | chưa ai nêu ở cấp sản phẩm | PR22-08, PR22-20 |
| **C-14 (mới)** | Đòi duyệt từng bình luận (020 giữ theo M85) | được R1 giữ thận trọng; trải nghiệm trò chuyện bị ảnh hưởng mạnh | PR22-07, FD-022-03 |
| **C-15 (mới)** | Các tên ⟨NEW-NAME⟩ (xác nhận/hoàn thành/mời sự kiện, khởi tạo quỹ) mở rộng bề mặt thao tác | đúng là OFF; cần tránh để W2 vẽ như đã có | ghi chú thiết kế |
Claude không coi các mục C-01–C-10 là đã đóng theo nghĩa runtime. Chúng chỉ là các chỗ R1/G21 đã sửa đề xuất của Claude.

## 8. Mức sẵn sàng cho lập kế hoạch W2/W3/W4 (không phải cho phép bắt đầu)
| Lĩnh vực | Rõ ràng đến đâu | Loại việc còn lại |
|---|---|---|
| Domain/dữ liệu | R1 D03 + 020 §9 (đã được R1.8 tiếp nhận có sửa) đủ làm đầu vào logic | Nghĩa vụ W4: lược đồ vật lý, ràng buộc; Quyết định: ánh xạ vai trò (FD-022-02) |
| API/thẩm quyền | mô hình ORE rõ; danh mục ORE chưa đủ (G21-W4-B) | Nghĩa vụ W4; Quyết định FD-020-01 |
| Bảo mật/phục hồi | quy tắc rõ; chứng minh nhân chứng độc lập chưa có (G21-W4-A) | Nghĩa vụ W4/W5; Quyết định FD-020-04/05/06 |
| Giao dịch/khóa | thứ tự khóa ứng viên | Nghĩa vụ W4 (mức cô lập, chứng minh song song) |
| Worker/media | trạng thái rõ; tên worker/quyền OFF | Quyết định R07; chứng cứ W5 |
| Chỉ mục/tài nguyên | khóa truy cập logic ứng viên | Nghĩa vụ W4; ngưỡng CAP chưa duyệt (FD-020-07) |
| UX/màn hình | khung trụ cột tốt; còn thiếu như PR22-01/02/03/08/15 | Văn bản (bản vá §9) rồi W2 |
| Tính toán CAP (VERIFIED) | T1/T2/T3 tổng 10.000/100.000/1.000.000 = 9.700+300 / 97.000+3.000 / 970.000+30.000 ✓; 60/600/6.000 GB cơ sở ✓; 137,5/1.375/13.750 GB mở rộng ✓; T2 450 GB = 300 gốc giữ lại + 150 phát sinh, ở 100 Mbps = 10 giờ lý tưởng ✓; p95 ≤500ms đọc / ≤1s ghi khớp R1 L178 ✓ | runtime NOT RUN; ngưỡng chưa duyệt |
Phân loại: bất nhất văn bản = PR22-04/05/07/09/10/13/14/19; nghĩa vụ thực thi = G21-W4-A/B, PR22-20; quyết định người dùng = FD-022-01–04; thiếu chứng cứ = IG/R2/cộng đồng/F01/F02/F05 (giữ UNKNOWN/HOLD).

## 9. Bản vá văn bản đề xuất (Lead áp dụng nếu chấp nhận; không sửa trực tiếp bản gốc)
| Mã | Vị trí VI | Văn bản đề xuất |
|---|---|---|
| P-01 | §2.2 sau L49, thêm hàng | “Rà soát và công bố \| Hàng đợi việc được giao theo quyền; so sánh đúng phiên bản và nguồn, chấp nhận/tranh luận/từ chối; kích hoạt kết luận và công bố là các lệnh riêng với phạm vi hiện hành; không tự duyệt bài của mình \| Mọi gian; S1” |
| P-02 | §2.2 thêm hàng; §9.2 thêm gạch đầu dòng | “Quyền riêng tư và đồng ý của tôi \| Xem/cấp/từ chối/rút đồng ý theo mục đích; yêu cầu gỡ/hạn chế qua kênh đã xác minh, kể cả khi không có quyền đọc bài hay chức năng liên quan chưa mở; người đại diện được xác minh \| S0, luôn mở” — §9.2: “Rút đồng ý và yêu cầu quyền của chủ thể không bị khóa bởi giai đoạn; chỉ có thể giảm hiển thị, không tiết lộ nội dung ẩn.” |
| P-03 | thêm §2.3 | “Khởi tạo không gian: người yêu cầu đăng nhập → người cấp phép độc lập duyệt → kích hoạt không gian trống và steward đầu tiên → mời ít nhất một người rà soát khác chấp nhận. Khi chỉ có một người đủ điều kiện, mọi nội dung dừng ở bản nháp riêng và màn hình phải nói rõ ‘cần người rà soát thứ hai’.” |
| P-04 | §7 L135 | “Lịch gia đình (S1): danh sách các dịp đã ghi nhận với ngày nguyên văn; chỉ những ngày dương đã xác định mới đặt lên lịch tháng. Ngày âm, ngày thiếu được liệt kê kèm nhãn, không tự đổi sang ngày dương, không tính ‘sắp tới’. Lịch giỗ tự động chỉ sau cổng F02.” |
| P-05 | §1 sau L29 thêm bảng; L112 sửa | Bảng “Nơi lưu chính”: tên húy/tự/hiệu → Gia phả; lịch sử, bối cảnh → Gia sử; vè/ca dao/tục ngữ/thơ/hồi ký/lời kể → Gia ký; tàng thư, gia huấn, cổ thư, Nho học, thư pháp, nghề → Gia bảo; lịch pháp, nghi lễ, văn khấn, tử vi/phong thủy (tham khảo) → Gia lễ; gia quy hiện hành, học tập chung → Gia đình (R02 018-A §3). L112: “Gia phong và gia huấn — gia huấn, cổ thư, lời dạy của tiền nhân (tư liệu); gia quy hiện hành lưu ở Gia đình và liên kết sang.” L114 thêm: “phụ thuộc bộ sưu tập đã được duyệt”. |
| P-06 | thêm Phụ lục C (INFERRED, chờ R04/R07) | Ánh xạ: tiểu sử/bài sử → HISTORY qua A03.history; ký ức/thư/lời nhắn → MEMORY qua A03.memory; kỷ vật/cổ thư (vật thể) → CATALOG_DESCRIPTION qua A03.catalog; vè/ca dao/tàng thư dạng văn bản tri thức → KNOWLEDGE_ITEM (**OFF đến DEC06**); bài viết gia đình → POST (OFF); bình luận → COMMENT (OFF); viết tiếp → CHAPTER (OFF); ghi nhận lễ → A09.record; tài sản/dự án/chứng từ → chưa có vai trò (OFF). Ghi chú: “Loại nội dung không đổi được sau khi tạo; không lưu tạm tri thức dưới loại khác để chờ.” |
| P-07 | §8.1 L154 và §5 L97 | thêm: “Mỗi bình luận là một bản nội dung riêng, cần rà soát và công bố riêng theo hợp đồng hiện hành; không hiển thị ngay cho gia đình.” |
| P-08 | §9.3 L193 | thêm các trạng thái: “đang chờ chứng thực (PENDING)”, “đã áp dụng hạn chế, đang chờ xác nhận — nội dung nhạy cảm tạm khóa”, “hết hạn tra cứu biên nhận (EXPIRED) — không có nghĩa là chưa từng thực hiện”, “phạm vi đóng băng hoặc không khả dụng sau phục hồi, có khoảng trống được ghi rõ”, “tải lên bị từ chối vì chức năng kiểm định chưa sẵn sàng”, “đang kiểm định/cách ly”, “cảnh báo rời trang khi bản nháp chưa lưu”. |
| P-09 | L78; L125 | “Mốc lịch sử” thay cho “Sự kiện lịch sử”; L125 “nhà thờ họ (tài sản vật lý)”, giữ “Từ đường số” cho trải nghiệm. |
| P-10 | L218 | “CR10 — Kế thừa inventory RC2/V2, UX trước và tổng hợp cộng đồng; nguồn gốc thiếu giữ UNKNOWN.” |
| P-11 | §9.1; §5 L94; thêm hàng | “nhắc sao lưu có cổng (RC2-F24)”; “đọc giọng nói trên thiết bị là ứng viên, kiểm tra egress (RC2-F28)”; hàng “Lịch sử thay đổi: xem các phiên bản và ai thay đổi trong phạm vi được phép (V2-19)”. |
| P-12 | L163, L167 | thêm: “Cam kết, đóng góp hiện vật và khoản đã cam kết là khái niệm ngoài sổ, chưa có thao tác; KHÓA.” |
| P-13 | L137, L138, L91 | “ghi ngày nguyên văn và ngày thực tế (S1); ngày dự kiến chỉ là ghi chú, không có xác nhận/mời/nhắc”; “người phụ trách: S2”; “thư có người nhận: công bố theo phạm vi, không có cơ chế gửi ở S1”. |
| P-14 | §9 thêm “Tương tác dùng chung”; §5/§8 dẫn chiếu; L69 | Một mô tả duy nhất cho bình luận/trả lời/cảm xúc/báo cáo/đề xuất sửa/chia sẻ nội bộ/kiểm duyệt/thu hồi; L69 thêm “→ sửa/thu hồi bằng đề xuất và lệnh riêng”. |
| P-15 | L51 | “Thông báo và thiết lập ở header; hành động góp/thêm theo ngữ cảnh; menu Các gian tới đủ sáu gian; tab Gia phả là lối tắt điều hướng, không xếp hạng giá trị.” |
| P-16 | §9.1 L178 | thêm hạn mức ứng viên theo R1 L177, ghi “chưa chốt”. |
| P-17 | §12 | thêm dòng dẫn manifest phụ lục R04/R05/R06/R07/R09 trong R1 và VIS-A01–04. |
| P-19 | L231; bảng L233 | “sổ ghi theo từng không gian gia đình, có số thứ tự nghiệp vụ riêng”; thêm “tập con tri thức 20%” theo R1.8. |
| P-20 | §11.2 | “Nền S0 gồm mặt phẳng kiểm soát và nhân chứng độc lập; khi gián đoạn, hạn chế vẫn áp dụng nhưng mời thành viên, cấp quyền và ghi tài chính tạm dừng.” |
(P-18 là quyết định, không vá văn bản.)

## 10. Quyết định cho Founder (không có phạm vi nghiệp vụ mới)
| Mã | Câu hỏi | Mặc định an toàn nếu chưa quyết |
|---|---|---|
| FD-022-01 | Giữ nguyên quy tắc “ít nhất hai người đủ điều kiện” cho mọi bước công bố/kích hoạt ở S1? | Giữ nguyên; giao diện nói rõ “cần người rà soát thứ hai” |
| FD-022-02 | Tri thức (vè, tàng thư, tư liệu văn hóa) ở S1: chờ KNOWLEDGE_ITEM + DEC06, hay chỉ nhận cổ thư dạng vật thể qua danh mục và chấp nhận không chuyển loại về sau? | Chờ; không lưu tạm dưới loại khác |
| FD-022-03 | Bình luận: giữ duyệt từng cái, hay yêu cầu R07/R10 thẩm định một chính sách khác (kiểm duyệt sau công bố có giới hạn)? | Giữ duyệt từng cái; CR16 vẫn KHÓA |
| FD-022-04 | Tự rời không gian/xóa tài khoản/tải dữ liệu của mình có thuộc phạm vi không? | UNKNOWN; không thêm |
| (kế thừa) | DEC01–10, FD-020-01–07, chấp nhận R1 + G21-01 đúng hai SHA | Không suy diễn phê duyệt |

## 11. Giới hạn và trạng thái giữ nguyên
Đây là phản biện đóng góp, không phải chứng nhận độc lập. Báo cáo không đóng G21 và không thay R10 AMBER. Không sửa Master, bản tiếng Việt hay phụ lục nào; chỉ thêm tệp này. Sáu trụ cột giữ nguyên; 74 mã tiêu chí cơ sở và AT01–25/C/BOOT/PUB/TX/REC/DOC/CAL/ALG/EV/I04/F/P/U/IG/G10 giữ nguyên, NOT RUN. Bốn P0 kỹ thuật kế thừa RED; F01/F02/F05 HOLD, F04/F06 còn tồn; tài sản cộng đồng gốc, R2 ZIP/hash, IG01–10 UNKNOWN. Research Lead phản biện và hợp nhất; R10 chỉ cần xem lại nếu hiệu chỉnh làm thay đổi hợp đồng/tiêu chí nghiệm thu; Founder quyết định bản đặc tả cuối cùng. V1.1 normative / W1-R ACTIVE / W3 PAUSED / W4–W8 LOCKED.
