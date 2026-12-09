# Tài liệu tham khảo thiết kế web (cập nhật 20/10/2026)

Bộ tài liệu dùng chung cho mọi khách: audit, redesign, thiết kế mới, cả front-end lẫn back-end. Mỗi điều đều có link nguồn mà agent đã mở và đọc thật. Ghi "(Suy luận)" là ý kiến của mình, không phải của nguồn.

Các mã U1–U4 (trải nghiệm), I1–I4 (giao diện), K1–K5 (kỹ thuật) trong tài liệu là mã tiêu chí chấm website, chỉ để phân loại. Làm landing page thì bỏ qua mã, đọc nội dung.

| File | Dùng khi |
|---|---|
| [ui-ux.md](ui-ux.md) | Chấm U1–U4, I1–I4, K2: nguyên tắc UX có số liệu, quy tắc chữ/màu/khoảng cách, xu hướng 2025–2026, cách tránh "trông như AI làm", landing page, thương mại điện tử (Baymard) |
| [front-end.md](front-end.md) | Chấm K1, K3, K4 và khi code: CSS mới dùng được chưa, Core Web Vitals, ảnh và font, WCAG 2.2, chọn kiến trúc, SEO kỹ thuật, test tự động |
| [back-end.md](back-end.md) | Khi làm hoặc kiểm tra phần máy chủ: bảo mật (OWASP 2025), API và dữ liệu, chống bán vượt kho, vận hành VPS, giám sát, luật dữ liệu cá nhân và thương mại điện tử Việt Nam 2026, thanh toán VietQR |
| [awwwards.md](awwwards.md) | Tìm cảm hứng hình ảnh: 14 site đoạt giải 2025–2026, các mẫu dùng lại được, và những điều site đoạt giải làm hại người dùng |

## 12 điều quan trọng nhất

1. **Quy tắc 3 click không có cơ sở.** NN/g: không có dữ liệu nào ủng hộ. Người dùng không bỏ đi nhiều hơn sau click thứ 3. Điều quyết định là nhãn có cho biết bấm vào sẽ thấy gì không ("mùi thông tin") và người dùng có biết mình đang ở đâu không. ([ui-ux.md](ui-ux.md) mục 1.3)
2. **Màn hình đầu vẫn ăn 57% thời gian xem**, 2 màn đầu 74%. Giá trị chính và CTA ở màn 1, bằng chứng ở màn 2.
3. **Không giấu menu trên máy tính.** Menu ẩn làm khả năng tìm thấy giảm hơn 20%. Trên điện thoại hiện sẵn tối đa 4 link chính.
4. **Form theo đúng hướng dẫn: 78% lần gửi đầu không lỗi, so với 42%.** Checkout chỉ cần khoảng 8 ô. Mỗi ô thừa là một lý do bỏ giỏ (bỏ giỏ trung bình 70,22%).
5. **Chữ dễ hiểu bán được gấp đôi.** Unbounce: trang viết ở trình độ lớp 5–7 chuyển đổi 11,1%, chữ kiểu chuyên gia chỉ 5,3%.
6. **WCAG 2.2 AA là chuẩn mặc định.** 95,9% trang chủ trên thế giới vẫn trượt WCAG. Lỗi số 1 là chữ tương phản thấp (83,9%).
7. **Chỉ một nửa số site trên điện thoại đạt cả 3 chỉ số Core Web Vitals** (48%). Hay trượt nhất là LCP và JavaScript chạy quá lâu. Ngân sách JS cho máy Android tầm trung: khoảng 300 KB.
8. **Không lazy-load ảnh hero.** Ảnh LCP dùng `fetchpriority="high"`, định dạng AVIF/WebP, có sẵn width/height.
9. **Chuyển động: nhỏ cho thao tác thường xuyên, lớn cho dịp hiếm** (Apple, Duolingo). 100–500ms, chỉ animate transform và opacity, luôn có bản giảm chuyển động.
10. **Tránh trông như AI làm:** font mặc định, gradient tím, 3 card bằng nhau, nhãn pill trên hero, bo góc và bóng giống hệt nhau, chữ chung chung. ([ui-ux.md](ui-ux.md) mục 4)
11. **Back-end:** OWASP Top 10:2025 đã có bản mới, xếp "chuỗi cung ứng phần mềm" lên hạng 3. Đơn hàng và thanh toán phải có idempotency key (mã chống tạo trùng). Trừ kho bằng một câu UPDATE có điều kiện để không bán vượt.
12. **Luật Việt Nam đã đổi:** Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 có hiệu lực từ 1/1/2026, thay Nghị định 13/2023. Luật Thương mại điện tử có hiệu lực từ 1/7/2026, thay Nghị định 52/2013 và 85/2021. Web bán hàng đã thông báo theo luật cũ được chạy đến 30/6/2027 để cập nhật hồ sơ. Đây là tóm tắt, không phải tư vấn pháp lý.

## Độ tin cậy

- Các agent mở từng trang được trích. Trang nào không đọc được thì ghi ở cuối mỗi file.
- Số liệu Baymard lấy từ các bài công khai. Cùng một hướng dẫn có thể ra % khác nhau giữa các bài vì mẫu khác nhau.
- Phần luật Việt Nam đọc qua bản tóm tắt và trích đoạn (một số trang luật chặn truy cập). Trước khi tư vấn cho khách, kiểm tra lại với luật sư.
- Các chi tiết công nghệ có ngày (hỗ trợ trình duyệt, bản phát hành) đúng tại 20/10/2026 và sẽ cũ dần. Kiểm tra lại trên web-features explorer hoặc caniuse trước khi dùng.
