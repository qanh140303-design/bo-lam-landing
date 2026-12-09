# Landing page bán một sản phẩm (Polome và các shop tương tự)

Chủ shop yêu cầu: hero và chuyển động phải đẹp, bên dưới phải có lời người đã mua để tăng uy tín, có chỗ để lại số điện thoại để được tư vấn, tải nhanh nhất có thể, vì khách chủ yếu xem trên điện thoại.

Mọi trang bán sản phẩm phải có đủ các phần dưới đây trước khi gửi duyệt. Quy trình đầy đủ ở `docs/quy-trinh.md`, thông tin Polome ở `docs/polome.md`.

## Các phần bắt buộc

1. **Màn đầu** vừa một màn điện thoại: tên sản phẩm, công dụng, giá, nút mua. Sản phẩm là hình chính, nằm trong một khung cảnh có chiều sâu. Nền phẳng một màu từng bị chê xấu. Để yên thì tự đổi thông tin, có nút dừng.
2. **Công dụng, cách dùng, dùng được bao lâu, thành phần, ai không nên dùng.** Lấy theo hồ sơ công bố, không theo trang bán khi hai bên khác nhau.
3. **Lời người đã mua**, đặt ở nửa dưới, trước phần mua: điểm sao, rồi các thẻ lời khách vuốt ngang. **Không hiện tổng số lượt mua.**
4. **Giấy tờ**: số công bố và link mở PDF.
5. **Chọn mua.** Gói nào có món kèm thì món kèm phải có một phần riêng thấy ngay trên trang, đặt trước phần mua, không giấu trong mục bấm mới mở. Gọi món đó đúng tên khách quen gọi. Phần này gồm ảnh, công dụng, hàm lượng, cách dùng, độ tuổi, điểm đánh giá, số công bố. Hai món trùng hoạt chất thì nhắc khách hỏi bác sĩ hoặc dược sĩ.
6. **Để lại số điện thoại.** Chỉ hỏi số điện thoại. Tiêu đề nói đúng nỗi băn khoăn của sản phẩm đó, ví dụ "Chưa chắc size? Để shop gọi lại".
7. **Cam kết và công ty**: nhận hàng mới trả tiền, đổi trả 7 ngày, tên công ty, mã số thuế, địa chỉ, hotline.
8. **Thanh dính ở đáy màn** có hai nút: "Tư vấn" và "Mua".

## Lời khách: chỉ dùng của thật

- **Không bao giờ tự viết đánh giá**. Khách tin đó là người mua thật, nên đây là quảng cáo sai sự thật. Chưa có thì dùng bản 1b trong `mau/phan-uy-tin.html` (ô nhắc `data-cho` chỉ hiện ở bản xem thử), và soạn giúp chủ shop tin nhắn xin nhận xét của khách cũ.
- Dùng ngay: đánh giá trên Polome và lời khách chủ shop gửi. Muốn lấy thêm ở sàn của shop, trang cũ của shop, trang của hãng hay sàn nước ngoài bán đúng sản phẩm đó thì hỏi chủ shop trước.
- Chép nguyên văn, rút gọn tên khách. Nguồn và ngày ghi trong README của repo; trên trang chỉ cần một câu ngắn. Lời khách nói chung về hãng thì phải ghi là nói chung.
- Không lấy lời kể công dụng ngoài hồ sơ công bố, như tăng chiều cao, ngủ ngon, hết bệnh.
- Đối chiếu các con số trước khi dùng. Hai nguồn khác nhau thì dùng số kiểm được và báo chủ shop chỗ lệch.
- Không dùng ảnh mặt khách, trẻ em, người nổi tiếng hay ảnh chụp tin nhắn khi chưa có sự đồng ý của họ.

## Mã dùng lại

- `mau/phan-uy-tin.html`: khung HTML của phần lời khách, món kèm, form, cam kết, thanh dính. Giữ nguyên id và class.
- `mau/tu-van.js`: form gửi tới cổng "Gọi lại cho tôi" của Polome, và tự thêm đánh giá đã duyệt trên Polome. Chép vào `js/` của trang. Ngoài polome.vn, form không gửi số đi và báo rõ là bản xem thử.
- Trang hoàn chỉnh để xem: `du-an/_mau-d3k2/site/`.

## Nhẹ và nhanh trên điện thoại

| Đo bằng `node tools/do-tai.mjs <site>` (4G chậm, CPU chậm 4 lần, máy cắm sạc) | Mức cần đạt |
|---|---|
| Ảnh chính hiện ra | dưới 2 giây |
| Tổng tải lần đầu | dưới 400 KB, trang có thư viện 3D dưới 650 KB |
| Nhảy bố cục | 0 |

- Cắt font bằng `tools/cat-font.py`, nén ảnh bằng `tools/nen-anh.py`. Giữ bản gốc ở `design/goc-truoc-khi-nen/`.
- Cảnh 3D tự viết bằng WebGL2. Bắt buộc dùng three.js thì chỉ gom phần cần bằng esbuild.
- Chỉ tải ngay thứ thấy ở màn đầu. Cảnh, màu, ảnh khác tải sau khi màn đầu đã hiện. Ảnh phía dưới dùng `loading="lazy"`.
- Ảnh phẳng hiện trước, 3D hiện đè lên đúng chỗ. Không giảm độ nét theo số hình mỗi giây, vì iPhone tiết kiệm pin chạy 30 hình/giây.

## Trước khi gửi

Chạy đủ bốn lệnh ở bước 6 của `docs/quy-trinh.md`. Gửi bản xem thử, chủ shop duyệt rồi mới push.
