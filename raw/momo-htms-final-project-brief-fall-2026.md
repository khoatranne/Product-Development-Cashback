# Hoàn Tiền Mua Sắm — Đề bài cho Final Project của sinh viên Fulbright

- **Source Type:** Official Project Brief PDF (15 pages, ingested from user upload)
- **Author:** David Dương · Business Head, Online Payment (MoMo)
- **Date:** 25/10/2026
- **Program:** Chương trình Product Development – Fall 2026 (Fulbright University Vietnam) × MoMo (Nhóm dự án 5 sinh viên, đa ngành)
- **Scope:** 3–6 tháng, Product Owner của Hoàn Tiền Mua Sắm (HTMS)

> **Lưu ý về số liệu:** Toàn bộ số liệu HTMS trong tài liệu được **mô phỏng (calibrated)** phục vụ đào tạo: hình dạng xu hướng phản ánh thực tế vận hành, nhưng mức tuyệt đối và các tỷ lệ đã được thay đổi. Không sử dụng hay trích dẫn các con số này như số liệu kinh doanh của MoMo.

---

## Thông tin chung & Mốc thời gian

Final Project yêu cầu mỗi nhóm nhận vai trò **Product Owner của Hoàn Tiền Mua Sắm (HTMS)** — sản phẩm cashback shopping trên MoMo — và giải một bài toán kinh doanh thật trong phạm vi 3–6 tháng. Đầu ra gồm: nghiên cứu người dùng & thị trường, giải pháp sản phẩm, **MVP chạy được** và số liệu kiểm chứng (kết quả thử nghiệm với người dùng, các chỉ số đo lường chính).

| Mốc thời gian | Nội dung |
| --- | --- |
| Tuần 30/10 – 6/11/2026 | Công bố đề bài Final Project cho các nhóm |
| T11 – T12/2026 | Nhóm triển khai: research → solution → MVP, coaching theo lịch môn học |
| 18/12 & 23/12/2026 | Thuyết trình cuối khoá trước hội đồng; buổi 23/12 tổ chức tại văn phòng MoMo |

---

## 01 — Bối cảnh

### Sản phẩm & cơ chế: HTMS đưa hoa hồng affiliate về Ví thành tiền thật

1. **Mở HTMS trên MoMo** — tìm "Hoàn Tiền Mua Sắm" trong app.
2. **Chọn sàn / thương hiệu** — bấm qua sàn e-commerce hoặc thương hiệu từ MoMo (luồng affiliate).
3. **Mua sắm như bình thường** — đặt hàng và thanh toán ngay trên sàn, không phải đổi thói quen mua.
4. **Nhận hoàn tiền về Ví** — tiền thật về Ví trong vài giờ đến 48h, tiêu được ngay cho mọi dịch vụ.

- **Cơ chế kinh tế:** Sàn / thương hiệu trả **hoa hồng affiliate** cho MoMo trên mỗi đơn hàng được ghi nhận. MoMo chia phần lớn hoa hồng lại cho user dưới dạng cashback; phần còn lại là doanh thu của sản phẩm.
- **Lợi thế cạnh tranh gốc:** Khác với app hoàn tiền độc lập, cashback của HTMS về thẳng Ví MoMo dưới dạng tiền tiêu được — nạp điện thoại, trả hoá đơn, chuyển tiền. Trong một thị trường mà nỗi sợ lớn nhất của người dùng cashback là *"liệu tôi có được trả tiền thật không"*, đây là lợi thế cạnh tranh gốc của sản phẩm. *(Nguồn: mô tả sản phẩm công khai của MoMo, Vietnamnet, 10/2025).*

### Thị trường Việt Nam: Shopee và TikTok Shop giữ 97% GMV sàn e-commerce

| Chỉ dấu thị trường (2025–2026) | Số liệu | Ý nghĩa với HTMS |
| --- | --- | --- |
| GMV 4 sàn e-commerce 2025 | 458 nghìn tỷ đồng, +26% | Thị trường lớn, vẫn tăng hai chữ số |
| Thị phần sàn | Shopee 57,5% + TikTok Shop 39,6% | Nguồn hoa hồng phụ thuộc đúng 2 nền tảng |
| Hoa hồng affiliate cơ bản của Shopee | Giảm còn 0–3,68% (2025), thêm phí 0,98% | "Nhiên liệu" của cashback đang bị siết |
| Gen Z coi promo / cashback là yếu tố quyết định | 84% | Cầu rất nhạy khuyến mãi |
| Mức chi online phổ biến | 300.000–500.000đ/tháng | Cashback tuyệt đối trên mỗi user mỏng |

**Nhận xét:**
- Người dùng Việt được "huấn luyện" bằng khuyến mãi dày đặc, nhưng thói quen đi vòng qua một trung gian cashback trước khi mua chưa phổ biến — đây vừa là rào cản vừa là dư địa.
- Các mức "hoàn đến 30–35%" là best-case theo SKU do seller tài trợ. Mức hoàn blended thực tế chỉ ở một chữ số thấp.
- Một thay đổi chính sách hoa hồng của Shopee hoặc TikTok Shop có thể viết lại bài toán chỉ sau một đêm.
*(Nguồn: YouNet ECI · Metric · Decision Lab · chính sách affiliate công bố của Shopee 2025. Số liệu công khai).*

### Benchmark quốc tế: Toàn cầu — cashback sống nhờ hệ sinh thái lớn hơn

| Player | Vị thế | Kết cục & bài học |
| --- | --- | --- |
| Rakuten Rewards (Mỹ) | Trong hệ sinh thái Rakuten | Đã trả 4,6 tỷ USD cashback. Sống tốt nhờ P&L quảng cáo – thương mại lớn hơn nuôi. |
| Honey → PayPal (Mỹ) | Gắn vào nền tảng payment | Bê bối attribution 2024 làm mất ~8 triệu user. Minh bạch cách ghi nhận đơn là sống còn. |
| ShopBack (Singapore) | Độc lập, 13 thị trường | GMV 5,5 tỷ USD nhưng FY2025 vẫn lỗ hoạt động 23,1 triệu USD. |
| Cashrewards (Úc) | Thuộc ngân hàng, đo như P&L riêng | Bị đóng cửa 9/2025. Đo cashback bằng thước "tự có lãi" là tự kết án. |
| Paytm (Ấn Độ) | Super-app, cashback mở | Rút trợ giá: doanh số một số ngành rơi ~90%. Nhu cầu mua bằng cashback là "nhu cầu đi thuê". |

**Nhận xét:**
- Không player nào sống bằng chênh lệch hoa hồng thuần tuý. Giá trị của cashback là engagement, dữ liệu và cross-sell cho hệ sinh thái đứng sau.
- Nghiên cứu hành vi: mỗi 1 USD cashback được chi trả kéo theo **+0,32 USD** chi tiêu tương lai qua nền tảng (Vana, Lambrecht & Bertini, *Journal of Marketing Research*, 2018). Khoảnh khắc "tiền về ví" là điểm chạm retention rẻ nhất mà nền tảng có.

### Hiện trạng · người dùng: MOU tăng 47 lần, nhưng tăng theo từng đợt campaign (T4/2025 – T9/2026, số mô phỏng)

- **Hình 1 (MOU, nghìn user):** T4/25 (~4k) → tăng đều đến T10/25 → bump 11.11 (`+80%`, T11/25: `141k`) → T12/25 (`174k`) → T1/26 → trũng Tết (`-19%`, T2/26: `170k`) → đi ngang 4 tháng quanh `170–235k` → sóng campaign hè (`+26% / +38% / +15%`) kéo lên `470k` (T8/26) và `474k` (T9/26).
- **Nhận xét:**
  - Ramp phóng sản phẩm: từ ~4 nghìn lên 174 nghìn MOU trong 9 tháng đầu.
  - Sau mỗi đợt kéo, đường cong không tự chạy tiếp — T9/2026 gần như đi ngang. Tăng trưởng hiện phụ thuộc chiến dịch, chưa phải thói quen.

### Hiện trạng · unit economics: HTMS — gần 4 đồng cashback đổi 1 đồng doanh thu (số mô phỏng)

- **Cashback trên mỗi MOU:** ổn định quanh **28 nghìn đồng/tháng** — chi phí biến đổi bám sát số người mua.
- **12 tháng gần nhất:** **86,6 tỷ đồng** cashback đổi lấy **22,2 tỷ đồng** doanh thu (**~3,9 : 1**). HTMS hiện là khoản đầu tư acquisition & engagement, không phải trung tâm lợi nhuận.
- **Doanh thu trên mỗi MOU:** nhảy bậc từ T8/2026 (~6,5 lên ~10,5 nghìn đồng) sau khi mô hình monetization với đối tác được điều chỉnh — biên phụ thuộc đàm phán, không chỉ volume.

### Hiện trạng · funnel: Nút thắt là giữ chân — 62% người từng mua đã dừng mua (trên 15 triệu MAU mô phỏng)

| Nhóm người dùng | Quy mô | Trạng thái |
| --- | --- | --- |
| **Active MOU** — có mua trong tháng | 474.000 (3,2%) | Đang tạo doanh thu; 38% quay lại mua ở tháng kế tiếp |
| **Lapsed** — từng mua, không mua tháng này | 1.230.000 (8,2%) | Đã vượt rào cản đầu tiên nhưng chưa thành thói quen |
| **Aware** — biết nhưng chưa từng mua | 5.100.000 (34%) | Biết qua truyền thông / banner; chưa có lý do đủ mạnh để thử |
| **Unaware** — chưa biết HTMS | 8.196.000 (54,6%) | Chưa từng tiếp cận thông tin về sản phẩm |

**Nhận xét:**
- Cứ 100 người từng mua qua HTMS, **62 người chỉ mua trong đúng một tháng rồi dừng** (số mô phỏng).
- Trung bình một MOU đặt **1,6 đơn/tháng** — hành vi "săn deal theo đợt" nhiều hơn mua sắm định kỳ.
- Văn liệu khuyến mãi: khách thu nạp bằng ưu đãi sâu có lifetime value thấp hơn (Lewis, *JMR* 2006). Tăng trưởng bằng hero rate sẽ tự chọn đúng tệp deal-hunter kém gắn bó.

### Bốn thách thức HTMS phải giải trong 6–12 tháng tới

| Thách thức | Biểu hiện | Câu hỏi đặt ra |
| --- | --- | --- |
| **1 · Tăng trưởng theo đợt** | MOU chỉ nhảy khi có campaign; đi ngang khi ngừng kéo | Làm sao biến cú hích chiến dịch thành thói quen mua hằng tháng? |
| **2 · Deal-hunter & retention** | 62% người từng mua chỉ mua một tháng; 1,23 triệu user lapsed | Giữ chân bằng gì ngoài việc tăng cashback? |
| **3 · Nguồn hoa hồng bị siết** | 97% GMV ở 2 sàn; hoa hồng cơ bản giảm còn 0–3,68% | Mô hình nào bớt phụ thuộc chính sách của 2 nền tảng? |
| **4 · Niềm tin payout** | Đơn chờ xác nhận và có thể bị từ chối do lỗi ghi nhận | Trải nghiệm nào tạo cảm giác "chắc chắn được trả tiền"? |

*(Bốn thách thức không độc lập với nhau: một giải pháp tốt thường chạm 2–3 thách thức cùng lúc. Đề bài yêu cầu nhóm chọn một điểm tựa chính và nói rõ vì sao.)*

---

## 02 — Đề bài & yêu cầu

### Đề bài: Tăng MOU bền vững mà không tăng cashback

Với vai trò Product Owner của Hoàn Tiền Mua Sắm, trong phạm vi 3–6 tháng, nhóm cần đề xuất giải pháp sản phẩm giúp HTMS **tăng trưởng người mua hằng tháng (MOU) một cách bền vững**. Cụ thể là biến người dùng MoMo chưa từng mua thành người mua, và biến người mua một lần thành người mua lặp lại. **Giải pháp không dùng việc tăng tỷ lệ cashback trên mỗi đơn làm đòn bẩy chính.**

Nhóm xây dựng MVP và thử nghiệm với người dùng thật để đánh giá hướng đi đã chọn. Nhóm tự chọn **North Star Metric** cho giải pháp và bảo vệ lựa chọn đó.

### Ràng buộc & guardrails

- Giải pháp nằm trong **hệ sinh thái MoMo**. Không giả định sàn thay đổi chính sách hoa hồng theo hướng có lợi.
- Tăng cashback chỉ được dùng như chiến thuật phụ ở một phân khúc hẹp, không phải cơ chế tạo tăng trưởng chính.
- Tôn trọng quy định hiện hành: khấu trừ thuế với hoa hồng cá nhân, KYC affiliate, quy định khuyến mại. Giải pháp chạm ranh giới nào thì phải nêu rõ.
- Mọi phát biểu về hành vi user cần **bằng chứng**: phỏng vấn, khảo sát, thử nghiệm hoặc dữ liệu mô phỏng được cung cấp. Không suy diễn từ trải nghiệm cá nhân của nhóm. Số liệu nhóm tự thu thập phải kèm phương pháp và tài liệu minh chứng.

### Yêu cầu đầu ra (Slides + Link MVP + Tài liệu minh chứng)

1. **Product proposal:**
   - *Người dùng và cơ hội ưu tiên:* Phân khúc, JTBD, vấn đề trọng tâm; chọn 1 trong 4 thách thức làm điểm tựa chính và giải thích vì sao.
   - *Value prop và định vị:* Giá trị HTMS mang lại ngoài mức cashback; lý do quay lại mua qua HTMS thay vì mua thẳng trên sàn/kênh khác; cách tận dụng lợi thế **tiền hoàn về Ví MoMo**.
   - *Hướng giải pháp:* Quá trình từ problem statement → sàng lọc ý tưởng → concept & feature set, giả định & trade-off.
   - *Giá trị cho MoMo & GTM:* Tác động lên MOU, chi phí cashback/user giữ chân, mức phụ thuộc 2 sàn, tính khả thi, nhóm ra mắt đầu tiên & điểm tiếp cận.
2. **MVP (Trải nghiệm cốt lõi):**
   - *Phạm vi MVP:* Giả định cần kiểm chứng, ưu tiên (ví dụ MoSCoW), phân biệt capability hiện có của HTMS với phần đề xuất bổ sung.
   - *Luồng trải nghiệm:* Core journey qua màn hình/hình minh họa.
   - *Sản phẩm để trải nghiệm:* Link MVP / interactive prototype, hướng dẫn sử dụng, nêu rõ phần hoạt động thực tế vs. mô phỏng và giới hạn.
   - *Kế hoạch phát triển:* User stories, backlog ưu tiên, roadmap, phụ thuộc chính.
3. **Validation report:**
   - *Thiết kế thử nghiệm:* Giả thuyết, đối tượng, phương pháp, nhiệm vụ, chỉ số đo và ngưỡng thành công (xác định trước khi thực hiện).
   - *Kết quả thực tế:* Số liệu, hành vi quan sát, phản hồi, số người tham gia, cách tính chỉ số và giới hạn.
   - *Cải tiến sau thử nghiệm:* Thay đổi trong value prop / giải pháp / MVP dựa trên bằng chứng (kèm trước & sau).
   - *Đánh giá và quyết định tiếp theo:* Điều đã kiểm chứng vs. chưa rõ, đề xuất tiếp tục/điều chỉnh, **North Star Metric** + sub-metrics + cách tracking, phân biệt kết quả đã đo với tác động kỳ vọng.
4. **Phụ lục:** Nghiên cứu người dùng, tài liệu thử nghiệm, phân tích hỗ trợ (journey map, đối thủ/benchmark, Business/Lean Canvas, backlog).

### Định hướng tư duy cho Final Project

> **"Sản phẩm cashback tốt nhất là sản phẩm sống sót qua ngày nguồn hoa hồng bị cắt."**
