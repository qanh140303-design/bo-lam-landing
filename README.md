# Bộ làm landing page bán hàng bằng Claude

Tải thư mục này về máy khác, cài một lần, mở Claude Code trong đó là làm được landing page theo đúng quy trình đã dùng cho D3K2, áo lót MaBelle và Hexacare.

## Cài trên máy mới (Windows)

**1. Cài và đăng nhập Claude Code.** Hướng dẫn: https://code.claude.com/docs/en/setup. Dùng trong VS Code cũng được.

**2. Tải bộ này.** Vào trang GitHub của bộ, bấm **Code**, chọn **Download ZIP**, giải nén vào nơi có đường dẫn ngắn, ví dụ `Desktop\bo-lam-landing`. Máy có sẵn Git và đã đăng nhập GitHub thì chạy:

```bash
gh repo clone qanh140303-design/bo-lam-landing
```

Repo này để riêng tư, nên phải đăng nhập đúng tài khoản GitHub mới thấy.

**3. Chạy cài đặt.** Mở PowerShell trong thư mục vừa giải nén:

```powershell
powershell -ExecutionPolicy Bypass -File .\cai-dat.ps1
```

Lệnh này chỉ cài thứ còn thiếu: Node, Git, Python, GitHub CLI, Chrome, rồi các thư viện. Cuối cùng máy tải trang mẫu D3K2 và tự chạy thử. Thấy dòng **"Đủ đồ"** là xong.

**4. Đăng nhập GitHub**, nếu máy này sẽ push code:

```bash
gh auth login
```

**5. Mở Claude Code trong thư mục này.** Claude hỏi có dùng hai MCP `playwright` và `chrome-devtools` không thì bấm đồng ý. Đó là phần giúp Claude lướt web.

Máy Mac: xem đầu file [docs/cong-cu.md](docs/cong-cu.md).

Ngại gõ lệnh thì làm bước 1 và 2, mở Claude trong thư mục rồi nhắn: *"Đọc README.md và cài đặt giúp tôi"*.

## Bắt đầu một trang

Nhắn cho Claude, thay link của bạn:

> Làm landing page cho sản phẩm này: https://polome.vn/san-pham/... Theo đúng docs/quy-trinh.md. Gửi tôi 3 phương án xem trên điện thoại trước.

Claude sẽ dừng hai lần chờ bạn: lúc chọn phương án và lúc duyệt trước khi push.

## Trong này có gì

| Chỗ | Nội dung |
|---|---|
| [docs/quy-trinh.md](docs/quy-trinh.md) | Chín bước từ link sản phẩm đến lúc deploy |
| [docs/cong-cu.md](docs/cong-cu.md) | Từng công cụ: để làm gì, cài thế nào, lướt web bằng gì |
| [docs/anh-va-3d.md](docs/anh-va-3d.md) | Tách nền, ảnh AI bằng Google Flow, 3D |
| [docs/polome.md](docs/polome.md) | Giỏ hàng, form, đánh giá, thông tin công ty Polome |
| [CLAUDE.md](CLAUDE.md) | Luật Claude phải theo, tự đọc khi mở |
| `tools/` | Công cụ đọc trang, xử lý ảnh, thử trang |
| `mau/` | Mẫu brief, README, prompt ảnh, phần lời khách và form |
| `.claude/skills/` | 15 skill thiết kế và kiểm tra |
| `tham-khao/` | Số liệu và nguyên tắc UI/UX có nguồn |
| `du-an/` | Nơi chứa các trang bạn làm |

## Không có trong này

- Mật khẩu, mã đăng nhập, dữ liệu khách. Máy mới phải tự đăng nhập lại.
- Code của từng landing page. Mỗi trang có repo riêng, xem cuối [docs/polome.md](docs/polome.md).
- Quyền sửa các link xem thử cũ. Tài khoản Claude khác sẽ tạo link mới.

## Gặp lỗi

| Lỗi | Cách xử lý |
|---|---|
| Không thấy lệnh `node` hoặc `python` sau khi cài | Đóng PowerShell, mở cửa sổ mới, chạy lại lệnh cài |
| Claude không thấy skill | Mở Claude đúng thư mục có file `CLAUDE.md`. Khi giải nén ZIP, đừng bỏ sót thư mục ẩn `.claude` |
| Claude không thấy MCP | Gõ `/mcp` trong Claude để xem và bật. Lần đầu máy cần mạng để tải |
| Trang đo ra chậm bất thường | Cắm sạc laptop rồi đo lại |
| Còn lỗi khác | Chạy `node kiem-tra.mjs`, gửi kết quả cho Claude |
