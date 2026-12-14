# CỘI NGUỒN — ORDER 023-A | TÊN SÁU GIAN THEO QUYẾT ĐỊNH CỦA THẦY
14/12/2026 · Research Lead · W2 bổ sung thiết kế, không thay đổi nghiệp vụ.
Founder truyền đạt nguyên văn bộ tên mới của thầy và xác nhận “thầy chốt ấy :)))”. Tiếp nhận đúng sáu tên dưới đây, không rút ngắn, không thay bằng phương án dung hòa của Lead. Không cần thêm bước trình thầy.
## 1. Danh mục tên hiển thị chính thức cho thiết kế
| Khóa bất biến | Tên nghiệp vụ giữ nguyên | Tên hiển thị đã chốt |
|---|---|---|
| B01 | Gia phả | Cội nguồn |
| B02 | Gia sử | Dòng chảy sự kiện |
| B03 | Gia ký | Đạo lý nhân sinh |
| B04 | Gia bảo | Di sản |
| B05 | Gia lễ | Lễ giáo |
| B06 | Gia đình | Cộng đồng đương đại |
Bảng này thay thế **chỉ** nhãn hiển thị cũ tại Order023 §3 và VI-R2 §10.1, tiêu đề/đường dẫn trải nghiệm liên quan và D23-01–08. Tên thương hiệu toàn ứng dụng vẫn **Cội Nguồn**. Tên cột nghiệp vụ, ID B01–06, CR01–19, route/DB/operation IDs, phân quyền, định danh và sáu trụ cột không đổi. Không suy ra rằng các tên mới hoàn toàn thuần Việt về từ nguyên; giữ lời văn giao diện gần gũi theo góp ý của thầy.
## 2. Hướng diễn giải UX (Lead đề xuất, không phải lời thầy hoặc phạm vi mới)
- Cội nguồn: cây họ hàng, hồ sơ người thân, xưng hô, chi nhánh, nguồn gốc. Không biến gian thành trang chủ ứng dụng. Để tránh trùng nghĩa, đề xuất nhãn trang đầu **Trang đầu**, mobile Trang đầu / Cội nguồn / Tìm / Các gian; R08 kiểm tra phân biệt bằng ngữ cảnh, không đổi tên gian.
- Dòng chảy sự kiện: giữ đủ lịch sử, tiểu sử, mốc thời gian, nguồn và bất đồng tư liệu; không thu hẹp vào lịch sự kiện.
- Đạo lý nhân sinh: giữ đủ nhật ký, thư, ký ức, lời kể, thơ/vè/ca dao/tục ngữ, phỏng vấn và các chương tiếp nối có điều kiện; đạo lý là chiều sâu văn hóa, không bắt buộc mọi bài phải dạy đạo lý.
- Di sản: giữ kho kỷ vật, thư pháp, tàng thư, bản gốc/dị bản, phòng trưng bày, tài sản/dự án theo cổng.
- Lễ giáo: giữ phong tục, ngày giỗ, cưới/tang, ngày lễ và tư liệu văn hóa có nguồn; lựa chọn tự nguyện, không áp đặt tín ngưỡng, vai vế hoặc chuẩn mực đạo đức, không biến thành công cụ đo hiếu thảo; lịch tự động vẫn OFF.
- Cộng đồng đương đại: giữ không gian gia đình riêng tư, cộng tác, việc chung, quỹ theo quyền; không mở mạng xã hội công khai, người ngoài, DM, thanh toán hoặc bỏ các cổng kiểm duyệt.
Mô tả phụ chỉ giúp hiểu nội dung. Không tự rút tên dài thành "Dòng chảy", "Chuyện đời", "Nếp nhà", "Cộng đồng" hay tên cũ. Bố cục mobile phải cho tiêu đề xuống dòng tự nhiên và đủ chỗ; không cắt dấu/chữ, thu nhỏ tùy tiện hoặc phụ thuộc tooltip. Có tên truy cập đầy đủ, kiểm tra 320px/200%/bàn phím/focus; chưa có bằng chứng thiết bị.
## 3. Chỉ thị bổ sung R08
Tiếp tục nhiệm vụ Order023 D23-01–08 trên nhánh đang làm. Dùng bảng tên mới trong tất cả màn hình, sơ đồ điều hướng, nội dung trợ giúp, annotation, index và artboard được sửa. Thay nhãn cũ có chủ đích, không tìm-thay toàn repo làm mất tên lịch sử/nguồn/ID. Nếu đã dựng theo tên cũ, chỉ chỉnh chữ, bố cục và đường dẫn nhận diện cần thiết; không vẽ lại toàn bộ. Ghi chính xác Order023-A trong manifest, bàn giao diff và bằng chứng hiển thị tên dài. Giữ nguyên các yêu cầu còn lại của [Order023](https://github.com/minhquanle3900/gia-pha/blob/6279b466dd6bb156d27216a59108777384d482c7/docs/w1/FOUNDATION-BASELINE-W2-TRANSITION-023.md), [VI-R2](https://github.com/minhquanle3900/gia-pha/blob/20aa99ef29c7af82880a6b5bc5f0fc9edc08d2b2/docs/w1/COI-NGUON-DAC-TA-SAN-PHAM-V1.2-R2-VI.md), Master R1 + G21. Không thay hợp đồng kỹ thuật, mở Lab, code, đổi stack hay mở W3/W4. R10 AMBER; bốn P0 kỹ thuật RED và các cổng kế thừa giữ nguyên; tất cả runtime NOT RUN. Việc phát lệnh không tự khởi chạy R08.
