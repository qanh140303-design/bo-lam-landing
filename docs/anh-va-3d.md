# Ảnh sản phẩm, ảnh nền AI và 3D

## Nguyên tắc

- **Sản phẩm phải là sản phẩm thật**: ảnh của shop đã tách nền, hoặc khối 3D dán nhãn thật. Không nhờ AI vẽ sản phẩm, vì chữ trên nhãn sẽ sai.
- AI chỉ vẽ khung cảnh, ánh sáng, vật phụ. Người trong ảnh là người mẫu AI thì trang ghi "ảnh minh hoạ".
- Ánh sáng trên sản phẩm và trên nền phải cùng hướng, sản phẩm có bóng đổ.

## Tách nền

```bash
python -X utf8 tools/tach-nen.py anh-goc.jpg san-pham.png --cat 200,180,440,660 --to 2
```

Mở ảnh xem viền. Viền còn màu nền cũ thì cắt sát hơn rồi tách lại.

## Ảnh nền bằng Google Flow

Ảnh bằng model Nano Banana tốn **0 tín dụng** và tải bản 2K miễn phí khi kiểm tra tháng 12/2026. Video có tốn tín dụng: phải báo giá và được đồng ý trước. Giá có thể đổi, nên luôn đọc số tín dụng trên màn hình trước khi bấm.

**Chuẩn bị một lần**

1. Cài tiện ích [Claude in Chrome](https://claude.com/chrome), đăng nhập. Hướng dẫn: https://code.claude.com/docs/en/chrome
2. Tự đăng nhập https://flow.google.com/ trong chính Chrome đó. Google chặn đăng nhập qua trình duyệt do máy điều khiển, nên không làm bước này bằng MCP.
3. Trong Chrome, cho phép `https://flow.google.com` tự tải nhiều file (Cài đặt, Quyền riêng tư và bảo mật, Cài đặt trang web, Tự động tải xuống). Chưa cho phép thì thường chỉ một, hai ảnh đầu về máy.

**Mỗi lần làm**

1. Viết prompt theo `mau/flow-prompt.md`, lưu vào `du-an/<slug>/design/flow/prompt.md`.
2. Chép `tools/flow/mau-job.txt` ra file riêng, điền các chỗ trong ngoặc nhọn.
3. Mở terminal, chạy `claude --chrome` trong thư mục này và giao file việc. Hoặc để phiên đang chạy giao giúp:

```bash
python -X utf8 tools/flow/anh-flow.py dang-chay      # phải in ra "khong"
python -X utf8 tools/flow/anh-flow.py chay "<file việc>.txt"
```

Kinh nghiệm: 12 đến 16 ảnh mất khoảng 15 đến 20 phút.

- Prompt viết một dòng. Dấu xuống dòng có thể làm Flow gửi sớm.
- Tắt Tác nhân Flow trước khi tạo.
- Thêm một ảnh tham chiếu và ghi "The same photograph, pixel-identical, with only one change: …" thì giữ được dáng và khung hình khi đổi màu.
- Ghi rõ phần trống: "The centre of the frame is open and calm. The lower 40 percent is a plain smooth floor".
- Xem ảnh ở cỡ lớn: bàn tay, chữ lạ, dấu "AI" ở góc.
- Báo "Browser extension is not connected": mở Chrome, đúng hồ sơ người dùng đã cài tiện ích Claude, và đăng nhập tiện ích bằng cùng tài khoản với Claude Code. Rồi chạy lại.
- Flow báo "hoạt động bất thường", từ chối vì chính sách hay hỏi quyền dùng ảnh thì dừng, để chủ máy quyết định.

## Dựng hộp và lọ 3D

Có ba mức, chọn mức thấp nhất đủ đẹp:

| Mức | Khi nào | Nặng thêm |
|---|---|---|
| Ảnh tách nền và lớp nền chạy lệch nhau | Sản phẩm mềm, áo, túi | Gần như không |
| Dãy ảnh dựng sẵn bằng Blender | Hộp giấy cần ánh sáng thật | Vài chục đến vài trăm KB |
| WebGL2 tự viết | Lọ tròn, bàn xoay, khách tự xoay được | Vài KB mã và ảnh nhãn |

three.js chỉ dùng khi thật cần, và chỉ gom phần dùng tới bằng esbuild. Trang Hexacare giảm còn 137 KB sau nén.

**Blender**: cài từ https://www.blender.org/download rồi chạy không cần mở cửa sổ:

```bash
blender -b --factory-startup -P du-an/<slug>/design/hop.py -- <tham số>
```

Windows có thể phải ghi đủ đường dẫn, ví dụ `"C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"`. Đọc skill `blender-core` trước, `blender-asset-qa` sau khi dựng.

**Blender MCP** chỉ cần khi muốn Claude điều khiển Blender đang mở. Dùng bản chính thức (https://www.blender.org/lab/mcp-server/):

```bash
python -m venv tools/blender-mcp
tools/blender-mcp/Scripts/python -m pip install "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp"
claude mcp add blender -- "<đường dẫn đầy đủ>/tools/blender-mcp/Scripts/python.exe" -m blmcp
```

Trong Blender, thêm kho `https://lab.blender.org/` ở Preferences, Extensions, rồi cài và bật add-on MCP. Mở Blender trước khi mở Claude. Máy chủ này chạy mã Python trong Blender không có rào chắn, nên lưu file trước và không chạy mã lấy từ nơi lạ.

## Luật cho cảnh 3D trên điện thoại

- **Chọn độ nét một lần trước khi hiện**, bằng cách vẽ thử và đo. Không đổi giữa chừng theo số hình mỗi giây: iPhone bật tiết kiệm pin luôn chạy 30 hình/giây dù máy khoẻ, và mỗi lần đổi khách thấy sản phẩm nhảy. Kiểm tra bằng `tools/thu-30-hinh.mjs`.
- Ảnh phẳng hiện trước, cảnh 3D hiện đè đúng chỗ, cùng nhãn, cùng cỡ.
- Cảnh đứng yên hoặc ra khỏi màn hình thì không vẽ lại.
- Tự chạy thì có nút dừng. Máy đặt giảm chuyển động thì đứng yên.
- Vuốt ngang xoay sản phẩm, vuốt dọc vẫn cuộn trang.
- Dãy ảnh xoay: lúc đứng yên phải nằm đúng một ảnh, nếu không chữ trên hộp bị bóng.
- Không có WebGL thì vẫn còn ảnh phẳng và nút mua.
