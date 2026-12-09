# Landing page <tên sản phẩm>

Trang bán <tên sản phẩm> trên polome.vn. <Một câu: màn đầu làm gì.>

Đây là **trang tĩnh**: HTML, CSS, JavaScript và ảnh. Không cần build, không có máy chủ.

## Lấy code

```bash
git clone https://github.com/<tài khoản>/<repo>.git <slug>
```

Hoặc trên GitHub: bấm **Code**, chọn **Download ZIP**.

## Đưa lên polome.vn

Đường dẫn dự kiến: **https://polome.vn/<slug>/**

1. Chép `index.html`, `css/`, `js/`, `img/`, `fonts/` vào thư mục `<slug>` trong thư mục file tĩnh của web. Cập nhật bản mới thì chép đè toàn bộ.
2. Đường dẫn phải có dấu `/` ở cuối, vì trang dùng đường dẫn tương đối.

Express (đặt trước route 404):

```js
app.use('/<slug>', express.static('/duong/dan/toi/<slug>'));
```

Nginx:

```nginx
location = /<slug> { return 301 /<slug>/; }
location /<slug>/ { alias /duong/dan/toi/<slug>/; index index.html; }
```

## Nút mua và form

- **Trên polome.vn:** nút mua cho đúng gói vào giỏ (`localStorage`, khoá `cart`, dạng `[{ id, v, q }]`) rồi mở `/gio-hang`. Form gửi số tới `POST /api/cskh/callback`.
- **Ở nơi khác:** nút mua mở trang sản phẩm, form báo là bản xem thử và không gửi gì.

## Kiểm tra sau khi deploy

- Mở bằng điện thoại thật: màn đầu, vuốt, nút dừng.
- Bấm mua từng gói, xem giỏ có đúng gói, số lượng, giá.
- Gửi thử một số điện thoại của shop, xem có vào mục gọi lại trong quản trị không.
- Mở link hồ sơ công bố.
- Dán link vào Zalo hoặc Facebook để xem ảnh xem trước.

## Sửa nội dung

- **Giá:** <ở đâu>
- **Chữ:** <ở đâu>
- Sửa file CSS hoặc JS xong, tăng số `?v=` của file đó trong `index.html`.

## Lưu ý về nội dung

- Tuổi, liều, công dụng, hàm lượng lấy theo hồ sơ <số>.
- Lời khách lấy từ <nguồn>, đọc ngày <ngày>, chép nguyên văn, rút gọn tên. Không thêm lời tự viết.
- Font <tên> dùng giấy phép SIL Open Font License 1.1.
