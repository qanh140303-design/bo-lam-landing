# Polome: thông tin để nối landing page

Ghi ngày 09/12/2026. Web đổi thì xem lại trên trang sản phẩm trước khi dùng.

## Shop

- Web: https://polome.vn · Hotline và Zalo: **0393 266 266**
- Công ty Cổ phần Sản xuất và Thương mại Polo Me, mã số thuế 0111720758, số 2A, đường 3.7/1 khu đô thị Gamuda Yên Sở, Phường Hoàng Mai, Hà Nội
- Nhận hàng mới trả tiền, đổi trả trong 7 ngày nếu hàng lỗi. Giá trên landing ghi "chưa gồm phí giao".
- Không mang tên, logo, hotline hay địa chỉ của shop khác sang trang Polome.

## Giỏ hàng

Landing nằm cùng tên miền nên ghi thẳng vào giỏ, rồi mở `/gio-hang`:

```js
// id: mã sản phẩm, v: thứ tự phân loại từ 0, q: số lượng. Giữ món khách đã có trong giỏ, chỉ cộng thêm
const L = JSON.parse(localStorage.getItem('cart') || '[]'), co = L.find((x) => x.id == id && x.v == v);
if (co) co.q += q; else L.push({ id: String(id), v, q });
localStorage.setItem('cart', JSON.stringify(L)); location.href = '/gio-hang';
```

Cách làm đầy đủ ở `du-an/_mau-d3k2/site/js/site.js`. Ngoài polome.vn, nút mua mở trang sản phẩm.

Mã sản phẩm: `tools/doc-trang.mjs` in ra ở dòng "Mã sản phẩm" (lấy từ `sku` trong JSON-LD của trang). `v` là thứ tự phân loại trên trang sản phẩm, đếm từ 0; trang không có phân loại thì `v` là 0.

| Sản phẩm | Mã |
|---|---|
| D3K2 Pure Vitality | 15 (v 0: 1 lọ, 1: 2 lọ, 2: combo váng sữa canxi) |
| Canxi Calciumore | 24 |
| Hexacare | 66 (người lớn), 67 (bé gái) |
| Áo lót MaBelle | 42, 43, 44, 45, 46 |

## Form và đánh giá

| Việc | Cổng |
|---|---|
| Để lại số | `POST /api/cskh/callback` với `{ phone, productId, page }`, trả về `{ ok, msg }` |
| Đánh giá đã duyệt | `GET /api/cskh/reviews?productId=<mã>`, trả về `{ ok, count, avg, list }` |

`mau/tu-van.js` đã nối sẵn cả hai, chỉ gọi khi trang nằm trên polome.vn. Không gửi số thử vào web thật từ máy làm việc; việc đó để chủ shop làm sau khi deploy.

Shop khác thì sửa tên miền, hai đường dẫn và hotline trong `mau/tu-van.js`, rồi thêm `--sdt "<hotline>"` khi chạy `thu-landing`. Công cụ này giả lập tên miền polome.vn, nên tên miền khác phải sửa cả trong `tools/thu-landing.mjs`.

## Trang đã làm

| Trang | Repo | Đường dẫn chạy |
|---|---|---|
| D3K2, lọ 3D xoay | https://github.com/qanh140303-design/d3k2-landing | polome.vn/d3k2/ |
| 5 áo lót MaBelle, bàn xoay | https://github.com/qanh140303-design/ao-lot-mabelle | polome.vn/mabelle/ |
| 4 chai Hexacare, bàn xoay three.js | https://github.com/qanh140303-design/hexacare-landing | polome.vn/hexacare/ |
