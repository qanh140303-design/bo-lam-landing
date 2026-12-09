# Front-end: làm web nhanh, dễ tiếp cận, dễ bảo trì

Cập nhật 20/10/2026. Mức hỗ trợ trình duyệt đúng tại ngày này và sẽ thay đổi. Trước khi dùng, kiểm tra lại trên [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/) hoặc [caniuse](https://caniuse.com).

Hai mức "Baseline" ([web.dev/baseline](https://web.dev/baseline)):
- **Mới khả dụng:** mọi trình duyệt chính (Chrome, Edge, Firefox, Safari, cả máy tính lẫn điện thoại) đều đã hỗ trợ.
- **Khả dụng rộng:** đã qua 30 tháng kể từ khi mới khả dụng.

## 1. CSS và HTML mới

**Dùng thoải mái (khả dụng rộng)**

| Tính năng | Khả dụng rộng từ |
|---|---|
| `clamp()` | 28/1/2023 |
| Cascade layers (`@layer`) và `<dialog>` | 14/9/2024 |
| Container query theo kích thước | 14/8/2025 |
| `color-mix()` và OKLCH | 9/11/2025 |
| Subgrid | 15/3/2026 |
| CSS nesting | 11/6/2026 |
| `:has()` | 19/6/2026 |
| AVIF | 25/7/2026 |

**Áp dụng:** bỏ Sass chỉ để lồng code, bỏ JS `matchMedia` cho từng thành phần, bỏ bảng màu hex rời rạc. Thay bằng nesting thật, `@container`, `:has()` và bảng màu OKLCH, dùng `color-mix()` để tạo sắc độ.

**Dùng được nếu có phương án dự phòng (mới khả dụng)**

| Tính năng | Mới khả dụng từ |
|---|---|
| `@property` | 9/7/2024 |
| `text-wrap: balance` (khả dụng rộng từ 13/11/2026) | 13/5/2024 |
| Popover | 27/1/2025 |
| View transitions trong cùng trang | 14/10/2025 |
| `command` và `commandfor` (nút điều khiển popover và dialog không cần JS) | 12/12/2025 |
| Container style queries | 19/5/2026 |
| `field-sizing` (ô nhập tự giãn) | 16/6/2026 |

**Áp dụng:** mọi tính năng trên chỉ là phần thêm, trang vẫn phải chạy khi trình duyệt không hỗ trợ. Ví dụ: `popover` và `commandfor` thay đoạn JS bật tắt; ô nhập không tự giãn thì vẫn dùng được với chiều cao cố định.

**Hỗ trợ chưa đều**
- **Anchor positioning:** MDN ghi "Baseline 2026, mới khả dụng". caniuse ghi Chrome và Firefox chỉ hỗ trợ một phần, độ phủ 87,36%. Chỉ dùng cho tooltip đơn giản, kèm phương án dự phòng.
- **Chưa có trên Firefox:** view transitions giữa các trang (`@view-transition { navigation: auto; }`, Chrome 126, Safari 18.2), scroll-driven animation (Chrome 115, Safari 26), `text-wrap: pretty`. Bọc trong `@supports` và `prefers-reduced-motion: no-preference`. Trình duyệt khác sẽ hiện trang tĩnh.
- **Chưa nên dùng:** `<select>` tuỳ biến (chưa có trên Firefox) và `interpolate-size` (chỉ có trên Chromium).

**Chữ co giãn theo màn hình**
- Trình duyệt không phóng to đơn vị vw khi người dùng zoom.
- Viết `clamp(rem, rem + vw, rem)`, với cỡ lớn nhất ≤ 2,5 lần cỡ nhỏ nhất. [Smashing](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/)

## 2. Hiệu năng

**Ngưỡng Core Web Vitals** ([vitals](https://web.dev/articles/vitals)), tính ở phân vị 75 của các lượt tải:

| Chỉ số | Tốt | Kém |
|---|---|---|
| LCP | ≤2,5s | |
| INP | ≤200ms | >500ms |
| CLS | ≤0,1 | >0,25 |

**Thực tế (Web Almanac 2025)**
- Chỉ 48% site trên điện thoại đạt cả 3 chỉ số (máy tính: 56%).
- Trên điện thoại, tỉ lệ đạt từng chỉ số: LCP 62%, INP 77%, CLS 81%.
- Thời gian luồng chính bị chặn (TBT) trung vị trên điện thoại là 1.916ms, tăng 58%.
- 62% trang có ít nhất 1 ảnh không khai báo kích thước.

[almanac performance](https://almanac.httparchive.org/en/2025/performance)

**Ảnh LCP (ảnh lớn nhất ở màn đầu)** ([optimize-lcp](https://web.dev/articles/optimize-lcp))
- Không bao giờ lazy-load ảnh này.
- Chỉ đặt `fetchpriority="high"` cho 1–2 ảnh.
- Dùng AVIF hoặc WebP, phục vụ từ cùng tên miền.
- Thực tế: ảnh LCP 57% là JPG, chỉ 0,7% là AVIF. Khoảng 17% site đặt `fetchpriority`, khoảng 16% lại lazy-load ảnh LCP.
- **Áp dụng:** hero dùng `<picture>` (AVIF → WebP → JPG) với `srcset`/`sizes`, khai báo width/height và đặt `fetchpriority="high"`.

**Font** ([font-best-practices](https://web.dev/articles/font-best-practices))
- WOFF2, cắt bớt ký tự bằng `unicode-range`, tự host.
- Font thương hiệu dùng `swap`. Font thân bài dùng `optional`, chặn hiển thị tối đa 100ms. Hiện chỉ khoảng 0,5% site dùng `optional`.
- Thêm font dự phòng khớp kích thước (`size-adjust`, `ascent-override`) để trang không nhảy.
- (Suy luận) Với tiếng Việt, giữ cả dải Latin và dải ký tự tiếng Việt.

**Ngân sách JavaScript** ([Alex Russell 2026](https://infrequently.org/2025/11/performance-inequality-gap-2026/))
- Máy chuẩn của người dùng phân vị 75: cỡ Galaxy A24, mạng 9 Mbps, độ trễ 100ms.
- Muốn tải xong trong 3 giây với trang ít JS: tổng khoảng 2,0 MiB, trong đó JS khoảng 0,3 MiB.
- Trung vị JS trên điện thoại hiện là 646 KB.
- **Áp dụng:** site giới thiệu và bán hàng giữ JS nén ≤300 KB, có kiểm tra trong CI.

**INP (phản hồi khi bấm)** ([optimize-inp](https://web.dev/articles/optimize-inp))
- Chia nhỏ việc dài bằng `setTimeout`/rAF, giữ hàm xử lý sự kiện nhẹ, DOM nhỏ, dùng `content-visibility`.
- Cập nhật giao diện ngay, phần việc nặng làm sau.
- `scheduler.yield()` mới chỉ có trên một số trình duyệt. Kiểm tra có hay không rồi mới dùng, không có thì dùng `setTimeout`.

**Script bên thứ ba** ([third-parties](https://almanac.httparchive.org/en/2025/third-parties))
- Hơn 90% trang dùng script bên thứ ba. Trên điện thoại, trung vị là 79 request mỗi trang.
- **Áp dụng:** YouTube và Google Maps chỉ tải khi người dùng bấm vào.

**Cache** ([http-cache](https://web.dev/articles/http-cache))
- File có mã băm trong tên: `max-age=31536000, immutable`.
- HTML: `no-cache` kèm ETag.

**bfcache** ([bfcache](https://web.dev/articles/bfcache))
- Lượt bấm quay lại hoặc tiến tới chiếm 1/10 lượt điều hướng trên máy tính và 1/5 trên điện thoại. bfcache giúp các lượt này hiện ra ngay.
- Không dùng sự kiện `unload`. Chỉ đặt `no-store` cho trang nhạy cảm.

**Speculation Rules** ([prerender](https://developer.chrome.com/docs/web-platform/prerender-pages))
- Tải sẵn trang trước khi người dùng bấm. Chỉ có trên Chrome và Edge 109+.
- Với mức `moderate`, trình duyệt bắt đầu tải sẵn sau 200ms rê chuột vào link.
- **Áp dụng:** thêm `{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}`. Chrome nhanh hơn, trình duyệt khác không bị ảnh hưởng gì.

## 3. Khả năng tiếp cận

**WCAG 2.2** (ban hành 5/10/2023) ([new-in-22](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)) thêm các tiêu chí:
- Mức A: 3.2.6 Trợ giúp nhất quán, 3.3.7 Không bắt nhập lại.
- Mức AA:
  - 2.4.11 Ô đang focus không bị che.
  - 2.5.7 Có cách làm thay cho kéo thả.
  - 2.5.8 Vùng chạm ≥24×24px.
  - 3.3.8 Đăng nhập không bắt nhớ hay giải đố.
- Bỏ tiêu chí 4.1.1.

**Áp dụng:** WCAG 2.2 AA là chuẩn mặc định cho mọi khách.

**Chi tiết cần nhớ**
- **2.5.8 Vùng chạm:** 24×24px, hoặc đủ khoảng trống xung quanh. Link nằm trong đoạn chữ được miễn. Chuẩn nội bộ của mình vẫn là 44px.
- **2.4.11 Không che ô đang focus:** header dính, footer dính và banner cookie không được che kín ô đang focus. Sửa bằng `scroll-padding-top` bằng chiều cao header. [focus-not-obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- **3.3.8 Đăng nhập:** cho phép trình quản lý mật khẩu và tự điền. Không chặn dán vào ô mật khẩu hay OTP. Dùng thuộc tính `autocomplete`. [accessible-authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)
- **ARIA:** quy tắc số 1 là có thẻ HTML gốc thì dùng thẻ gốc. Mọi điều khiển ARIA phải dùng được bằng bàn phím. Không đặt `aria-hidden` lên phần tử focus được. [using-aria](https://www.w3.org/TR/using-aria/)
  - Trang có ARIA trung bình 59,1 lỗi, trang không có ARIA 42 lỗi.
  - **Áp dụng:** dùng `<button>`, `<dialog>`, `popover`, `<details>` trước khi tự viết widget ARIA.

**Thực tế (WebAIM Million 2026)** ([WebAIM](https://webaim.org/projects/million/))
- 95,9% trang chủ trượt WCAG, trung bình 56,1 lỗi mỗi trang.
- Lỗi hay gặp nhất:

| Lỗi | Tỉ lệ trang |
|---|---|
| Chữ tương phản thấp | 83,9% |
| Ảnh thiếu alt | 53,1% |
| Ô nhập thiếu nhãn | 51% |
| Link rỗng | 46,3% |
| Nút rỗng | 30,6% |
| Thiếu `lang` | 13,5% |

- Theo Web Almanac 2025, 67% trang xoá viền focus, chỉ khoảng 25% dùng `:focus-visible`.

**Kiểm tra**
- Công cụ tự động (axe) chỉ bắt được trung bình 57% lỗi WCAG. Phần còn lại phải test tay.
- Người dùng trình đọc màn hình:
  - Máy tính: 40,5% dùng JAWS, 37,7% dùng NVDA.
  - Điện thoại: 34,7% dùng TalkBack.
  - 71,6% điều hướng bằng tiêu đề trước tiên.
- **Áp dụng:** chạy axe trong CI, sau đó thử tay bằng bàn phím, NVDA với Chrome và TalkBack trên Android.

**Đạo luật Hỗ trợ tiếp cận châu Âu (EAA)** ([EUR-Lex](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng))
- Áp dụng từ 28/6/2025 cho dịch vụ bán tới người tiêu dùng EU, trong đó có thương mại điện tử.
- Doanh nghiệp siêu nhỏ cung cấp dịch vụ được miễn: dưới 10 người và doanh thu hoặc tổng tài sản ≤2 triệu euro.
- (Suy luận) Chỉ liên quan khi khách Việt bán cho người mua ở EU.

## 4. Chọn kiến trúc

**Cách render** ([rendering-on-the-web](https://web.dev/articles/rendering-on-the-web))
- web.dev khuyên dùng render phía server hoặc tạo trang tĩnh, thay vì hydrate lại toàn bộ trang bằng JS. Gửi chủ yếu HTML với ít JS là ổn.
- **Áp dụng:** site giới thiệu mặc định là trang tĩnh (SSG). Chỉ render phía server (SSR) cho trang cá nhân hoá hoặc dữ liệu sống.

**Astro (islands)** ([islands](https://docs.astro.build/en/concepts/islands/))
- Mặc định không gửi JS. Thành phần nào cần JS thì bật riêng bằng `client:load`, `client:idle` hoặc `client:visible`.
- **Áp dụng:** hợp với site nhiều nội dung nhưng chỉ có vài widget tương tác.

**Framework hay HTML thuần** ([GOV.UK](https://www.gov.uk/service-manual/technology/using-progressive-enhancement))
- GOV.UK: lớp JavaScript dễ hỏng, nên chức năng cốt lõi phải chạy được bằng HTML trước.
- (Suy luận) Site nhỏ làm HTML/vanilla. Chỉ dùng framework khi có trạng thái ứng dụng thật.

**Design token** ([spec](https://www.designtokens.org/tr/2025.10/format/))
- Đặc tả DTCG 2025.10 ổn định từ 28/10/2025. Đây là báo cáo của nhóm cộng đồng W3C, chưa phải chuẩn W3C.
- Định dạng: `$value`/`$type`, tham chiếu dạng `{alias}`, file `.tokens.json`. Hỗ trợ OKLCH, Display P3 và theme.
- Công cụ: Style Dictionary, Tokens Studio, Terrazzo.
- **Áp dụng:** mỗi khách một file `.tokens.json`, sinh ra biến CSS từ đó.

**Tailwind v4** (22/1/2025) ([v4](https://tailwindcss.com/blog/tailwindcss-v4))
- Cấu hình bằng `@theme` ngay trong CSS. Bảng màu OKLCH.
- Cần Chrome 111, Safari 16.4, Firefox 128 trở lên.
- **Áp dụng:** xem analytics của khách trước khi chọn, nếu còn nhiều người dùng Safari cũ hoặc WebView cũ.

**CSS thuần**
- (Suy luận) Khung chuẩn: `@layer reset, tokens, base, components, utilities;`.

**Thư viện thành phần** ([shadcn](https://ui.shadcn.com/docs) · [radix](https://www.radix-ui.com/primitives/docs/overview/introduction))
- shadcn/ui chép code vào dự án, không phải thư viện cài sẵn.
- Radix chưa có giao diện, theo chuẩn WAI-ARIA, tự lo focus và bàn phím.
- **Áp dụng:** dự án React dùng hai cái này thay vì tự viết menu và dialog.

## 5. SEO kỹ thuật

**Render và JavaScript** ([js-seo-basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics))
- Google render trang theo hàng đợi. Link phải là `<a href>`. Không phải bot nào cũng chạy được JavaScript.
- **Áp dụng:** nội dung phải có sẵn trong HTML gửi về.

**Dữ liệu có cấu trúc** ([structured-data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data))
- Google khuyên dùng JSON-LD. Hiện 43% trang chủ có JSON-LD.
- **Áp dụng:** Organization/LocalBusiness, BreadcrumbList, Product. Kiểm tra bằng Rich Results Test.

**Core Web Vitals và xếp hạng** ([page-experience](https://developers.google.com/search/docs/appearance/page-experience))
- Google có dùng CWV khi xếp hạng, nhưng nội dung liên quan vẫn thắng.
- **Áp dụng:** coi CWV là lợi thế khi ngang điểm và là cải thiện trải nghiệm, không phải mẹo SEO.

**Tìm kiếm bằng AI** ([ai-features](https://developers.google.com/search/docs/appearance/ai-features))
- Không cần làm gì thêm để xuất hiện trong AI Overviews.
- llms.txt mới là đề xuất, không phải chuẩn. Google Search bỏ qua nó, và chỉ 2,1% site có.
- **Áp dụng:** không bán llms.txt như một dịch vụ SEO.

**Sitemap, canonical, Open Graph** ([sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [ogp](https://ogp.me/))
- **Sitemap:** tối đa 50MB hoặc 50.000 URL. Google chỉ dùng `lastmod` khi nó chính xác, và bỏ qua `priority` cũng như `changefreq`.
- **Canonical:** redirect và `rel=canonical` là tín hiệu mạnh. Không dùng `noindex` hay robots.txt để chọn trang chính.
- **Open Graph:** cần đủ `og:title`, `og:type`, `og:image`, `og:url`, `og:image:alt`.

## 6. Quy trình kiểm tra chất lượng

- **So ảnh giao diện (Playwright):** `expect(page).toHaveScreenshot()`. Ảnh mẫu tạo riêng cho từng trình duyệt và hệ điều hành. Ngưỡng mặc định là 0,2. [snapshots](https://playwright.dev/docs/test-snapshots)
  - (Suy luận) Tạo ảnh mẫu trong một container CI, test ở 360px và cỡ máy tính.
- **Kiểm tra khả năng tiếp cận trong CI:** `@axe-core/playwright` với tag `wcag2a`, `wcag2aa`, `wcag21aa`, thêm `wcag22aa`. Fail build khi có lỗi mới. [a11y testing](https://playwright.dev/docs/accessibility-testing)
- **Lighthouse CI:** `lhci autorun` trong GitHub Actions, mỗi PR có báo cáo đi kèm. Đặt ngân sách cho script và ảnh. Chạy nhiều lần để giảm sai số. [lighthouse-ci](https://github.com/GoogleChrome/lighthouse-ci)
- **Lint theo Baseline:**
  - `@eslint/css` có luật `use-baseline`.
  - Browserslist hỗ trợ `baseline widely available with downstream`, phủ cả Samsung Internet và Cốc Cốc (đều chạy nhân Chromium). [browserslist](https://github.com/browserslist/browserslist)
- **Xử lý ảnh khi build:** `srcset` có mô tả độ rộng (w) thì bắt buộc có `sizes`.
  - (Suy luận) Dùng Astro `<Image>`, sharp hoặc CDN ảnh để xuất AVIF, WebP và JPG ở khoảng 4 độ rộng.

## Không đọc được
- Web Almanac 2025 không có chương JavaScript, CSS hay Media (trả về 404).
- Số liệu dùng Speculation Rules trong Almanac mâu thuẫn nhau, nên không dùng.
- Trang `scheduler.yield` trên web-features không tìm thấy.
