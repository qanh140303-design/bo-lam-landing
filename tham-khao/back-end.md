# Back-end: an toàn, ổn định, dễ vận hành

Cập nhật 20/10/2026. Viết cho site của khách nhỏ: shop có đơn hàng, giỏ, COD và chuyển khoản QR, voucher, điểm thưởng, trang quản trị, đăng nhập OTP, chat. Máy chủ thường là 1 VPS (Ubuntu, nginx, Node.js chạy bằng systemd), đôi khi dùng Google Apps Script hoặc Sheets. "(Suy luận)" là ý của mình.

## 1. Bảo mật

1. **OWASP Top 10:2025** ([owasp top10](https://owasp.org/Top10/2025/)):

   | # | Rủi ro |
   |---|---|
   | A01 | Kiểm soát truy cập hỏng |
   | A02 | Cấu hình sai |
   | A03 | Lỗi chuỗi cung ứng phần mềm (thư viện, gói npm) |
   | A04 | Lỗi mã hoá |
   | A05 | Injection |
   | A06 | Thiết kế không an toàn |
   | A07 | Lỗi xác thực |
   | A08 | Lỗi toàn vẹn phần mềm và dữ liệu |
   | A09 | Thiếu ghi log và cảnh báo |
   | A10 | Xử lý sai tình huống bất thường |

   Bản ASVS ổn định mới nhất là 5.0.0 (5/2025). [ASVS](https://github.com/OWASP/ASVS)
   (Suy luận) Dùng ASVS cấp 1 làm checklist trong hợp đồng.
2. **OWASP API Top 10 (2023)** ([api top10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)):
   - API1: hàm nào đọc dữ liệu theo ID do người dùng gửi lên đều phải kiểm tra quyền.
   - API4: chặn lạm dụng các dịch vụ tốn tiền như email, SMS, cuộc gọi.
   - API6: chặn lạm dụng các luồng nghiệp vụ, ví dụ mua hàng.
   - **Áp dụng:** kiểm tra chủ sở hữu trong mọi handler `/orders/:id`. Đặt hạn mức cho các API gửi OTP, áp voucher và checkout.
3. **Mật khẩu và chống dò mật khẩu** ([password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [NIST 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)):
   - Băm bằng Argon2id: bộ nhớ ≥19 MiB, 2 vòng lặp, song song 1.
   - Nếu không có Argon2id thì dùng scrypt (2^17, r=8, p=1), bcrypt (hệ số ≥10, chỉ đọc 72 byte đầu) hoặc PBKDF2-HMAC-SHA-256 (≥600.000 vòng).
   - NIST:
     - Mật khẩu dùng một mình tối thiểu 15 ký tự, có thêm lớp xác thực thứ hai thì tối thiểu 8.
     - Cho phép dài ít nhất 64 ký tự.
     - Khoá sau tối đa 100 lần sai liên tiếp.
   - Chặn mật khẩu đã bị lộ. Mọi lỗi đăng nhập trả cùng một thông báo, cùng mã và cùng thời gian phản hồi.
4. **OTP qua SMS và passkey** (NIST):
   - OTP gửi qua mạng điện thoại bị "hạn chế", nên có phương án khác.
   - Mã ≥6 số, hết hạn sau 10 phút, chỉ dùng được một lần, có giới hạn số lần thử.
   - Gửi mã mới **không** được xoá bộ đếm lần sai.
   - Đã có 5 tỷ passkey đang được dùng. [FIDO](https://fidoalliance.org/passkeypledge/)
   - **Áp dụng:** OTP theo đúng các quy tắc trên, có thời gian chờ trước khi gửi lại. (Suy luận) Cho chọn thêm passkey.
5. **Phiên đăng nhập và JWT** ([session](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [JWT](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html)):
   - Mã phiên:
     - Độ ngẫu nhiên ≥64 bit, cookie bắt buộc có `Secure` và `HttpOnly`.
     - `SameSite=Strict` (hoặc `Lax`), thêm tiền tố `__Host-`.
     - Tự hết hạn khi không hoạt động: 15–30 phút với ứng dụng rủi ro thấp, 2–5 phút với ứng dụng giá trị cao.
     - Tạo mã phiên mới khi đăng nhập.
   - JWT:
     - Từ chối `alg:none`. Khoá HMAC ≥160 bit và không bao giờ là một mật khẩu.
     - JWT mặc định không thu hồi được, nên dữ liệu nhạy cảm giữ ở server, client chỉ cầm mã tham chiếu.
   - (Suy luận) Shop dùng session lưu ở server.
6. **CSRF, CORS, kiểm tra dữ liệu vào** ([CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)):
   - CSRF: dùng token đồng bộ hoặc cookie gửi đôi có ký. `Sec-Fetch-Site` là tín hiệu chính, kèm Origin/Referer làm dự phòng. SameSite chỉ là lớp phụ.
   - CORS: không trả `*` khi có gửi kèm cookie. Trả đúng origin được phép và thêm `Vary: Origin`.
   - Kiểm tra dữ liệu vào theo danh sách cho phép, làm ở server. Chống SQL injection bằng truy vấn có tham số. Chống XSS bằng mã hoá khi xuất ra.
   - **Áp dụng:** kiểm tra mọi body request theo schema.
7. **Bí mật và chuỗi cung ứng** ([push protection](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection) · [npm](https://github.blog/security/supply-chain-security/our-plan-for-a-more-secure-npm-supply-chain/)):
   - GitHub chỉ tự chặn đẩy bí mật lên repo **công khai**. Repo riêng phải bật tay.
   - Sâu Shai-Hulud (9/2025) làm hơn 500 gói npm bị gỡ. npm chuyển sang token ngắn hạn, trusted publishing và 2FA bằng FIDO.
   - `npm ci` bắt buộc có lockfile và không sửa lockfile.
   - Dependabot có `cooldown` (mặc định 3 ngày), chỉ áp dụng cho bản cập nhật thường, không áp dụng cho bản vá bảo mật.
   - **Áp dụng:** deploy bằng `npm ci --ignore-scripts` khi được. Không để bí mật trong repo.
8. **Header bảo mật** ([OWASP headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html) · [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)):
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
   - `X-Content-Type-Options: nosniff`.
   - `Referrer-Policy: strict-origin-when-cross-origin`.
   - CSP có `frame-ancestors`. CSP chặt: `script-src 'nonce-…'; object-src 'none'; base-uri 'none'`. Chạy thử bằng `Content-Security-Policy-Report-Only` trước.
   - Không đặt `X-XSS-Protection`. Bỏ `X-Powered-By`.
   - **Áp dụng:** một file header nginx dùng chung cho mọi site.

## 2. API và dữ liệu

1. **Ý nghĩa các method HTTP** ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)):
   - GET và HEAD không làm thay đổi gì.
   - PUT và DELETE gọi lại nhiều lần vẫn cho cùng kết quả.
   - POST thì không, nên proxy không được tự gửi lại.
   - **Áp dụng:** `POST /orders` phải có idempotency key.
2. **Idempotency key (mã chống tạo đơn trùng)** ([Stripe](https://docs.stripe.com/api/idempotent_requests)):
   - Stripe dùng UUID v4, dài tối đa 255 ký tự, xoá sau 24 giờ. Server so tham số của request và lưu lại phản hồi đầu tiên, kể cả lỗi 500.
   - Bản nháp IETF (đã hết hạn) quy định:
     - Thiếu key: 400.
     - Dùng lại key với nội dung khác: 422.
     - Request đầu còn đang xử lý: 409.
   - (Suy luận) Lưu `(key, mã băm request, phản hồi)` với ràng buộc UNIQUE.
3. **Phân trang** ([Stripe](https://docs.stripe.com/api/pagination)):
   - Dùng con trỏ (`starting_after`/`ending_before`), `limit` từ 1 đến 100, có trường `has_more`.
   - **Áp dụng:** danh sách trong trang quản trị dùng con trỏ.
4. **Định dạng lỗi** ([RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html)):
   - Trả `application/problem+json` với các trường `type`, `title`, `status`, `detail`, `instance`.
   - Không để lộ stack trace.
5. **Nhận webhook** ([Stripe webhooks](https://docs.stripe.com/webhooks)):
   - Kiểm tra chữ ký trên body gốc, sai lệch thời gian tối đa 5 phút, so sánh trong thời gian không đổi.
   - Trả 2xx trước, việc nặng đẩy vào hàng đợi.
   - Lưu ID sự kiện để bỏ qua bản trùng.
   - Thứ tự đến không được đảm bảo, bên gửi có thể gửi lại trong 3 ngày.
6. **Chọn cơ sở dữ liệu**:
   - SQLite ổn với site dưới 100.000 lượt mỗi ngày, nhưng tại mỗi thời điểm chỉ có một tiến trình được ghi. [sqlite](https://www.sqlite.org/whentouse.html)
   - Nhiều tiến trình ghi cùng lúc hoặc nhiều máy chủ thì dùng Postgres.
   - Giới hạn Apps Script:
     - Mỗi lần chạy tối đa 6 phút, tối đa 30 lần chạy cùng lúc.
     - MailApp gửi tối đa 100 người nhận mỗi ngày với tài khoản thường, 1.500 với Workspace.
     - Dùng `LockService` để các lần chạy không chồng lên nhau.

     [quotas](https://developers.google.com/apps-script/guides/services/quotas)
7. **Chống bán vượt kho** ([Postgres isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [locking](https://www.postgresql.org/docs/current/explicit-locking.html)):
   - Ở mức cô lập mặc định (Read Committed), câu UPDATE phải chờ sẽ kiểm tra lại điều kiện WHERE trên dòng đã được cập nhật.
   - `SELECT … FOR UPDATE` khoá dòng đến hết transaction. Khoá các dòng theo cùng một thứ tự để tránh deadlock.
   - (Suy luận) Trừ kho bằng `UPDATE stock SET qty = qty - $n WHERE id = $1 AND qty >= $n` rồi kiểm tra số dòng bị ảnh hưởng. Bằng 0 nghĩa là hết hàng.
8. **Backup** ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)):
   - Quy tắc 3-2-1: 3 bản sao, trên 2 loại phương tiện, 1 bản để ngoài.
   - Có bản offline được mã hoá, và thử khôi phục định kỳ.
   - (Suy luận) Chạy `pg_dump` mỗi đêm lên kho lưu trữ ngoài, thử khôi phục mỗi tháng, migration để trong repo.

## 3. Vận hành VPS

1. **TLS** ([TLSRef](https://docs.tlsref.org/server-side-tls.html)): hướng dẫn của Mozilla nay chuyển sang TLSRef. Cấu hình "Intermediate":
   - Giao thức: TLS 1.2 và 1.3.
   - Bộ mã: AES-GCM và CHACHA20 (TLS 1.2 chỉ dùng ECDHE).
   - Nhóm khoá: X25519MLKEM768, X25519, P-256, P-384.
   - Chứng chỉ: ECDSA P-256 hoặc RSA 2048, nên có hạn 90 ngày.
2. **nginx** ([limit_req](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html)):
   - Giới hạn tần suất: `limit_req_zone $binary_remote_addr zone=one:10m rate=1r/s; limit_req zone=one burst=5;`. Vùng nhớ 10MB chứa khoảng 80.000 IP.
   - Reload bằng HUP: worker mới chạy, worker cũ làm xong request đang dở rồi mới tắt.
   - (Suy luận) Chạy 2 instance Node phía sau upstream rồi `nginx -s reload` để deploy không gián đoạn.
3. **Siết quyền service systemd** ([systemd.exec](https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html)):
   - Dùng `ProtectSystem=strict` (kèm `ReadWritePaths=` cho thư mục cần ghi), `ProtectHome=`, `PrivateTmp=`, `PrivateDevices=`.
   - `NoNewPrivileges=` là tuỳ chọn "đơn giản và hiệu quả nhất".
   - `systemd-analyze security` cho điểm phơi nhiễm từ 0 đến 10, càng thấp càng an toàn.
4. **Tự cập nhật bảo mật** ([ubuntu](https://ubuntu.com/server/docs/how-to/software/automatic-updates/)):
   - `unattended-upgrades` có sẵn, cài bản vá bảo mật hằng ngày, mặc định không tự khởi động lại.
5. **Tường lửa và fail2ban**:
   - ufw mặc định tắt. Chạy `ufw allow 22` rồi mới `ufw enable`.
   - fail2ban mặc định: cấm 10 phút sau 5 lần sai trong 10 phút. Sửa trong `jail.local`, không sửa `jail.conf`. Có sẵn các jail `sshd` và `nginx-limit-req`.
6. **Log của journald** ([journald.conf](https://www.freedesktop.org/software/systemd/man/latest/journald.conf.html)):
   - Mặc định dùng tối đa 10% ổ đĩa (tối đa 4GB), và chừa trống 15%.
7. **CI/CD bằng GitHub Actions** ([secure-use](https://docs.github.com/en/actions/reference/security/secure-use)):
   - Ghim action theo mã commit SHA đầy đủ.
   - `GITHUB_TOKEN` chỉ cấp quyền tối thiểu.
   - Không chạy code PR lạ dưới `pull_request_target`.
   - Đưa dữ liệu đầu vào không tin cậy qua biến môi trường, không chèn thẳng vào lệnh.
   - Môi trường production cần người duyệt.
8. **Cấu hình theo 12-factor** ([12factor](https://12factor.net/config)):
   - Cấu hình là mọi thứ thay đổi giữa các lần deploy, và lưu trong biến môi trường.
   - Phép thử: mở công khai code ngay bây giờ mà không lộ mật khẩu nào thì mới đạt.

## 4. Giám sát và độ tin cậy

1. **SLO** ([SRE book](https://sre.google/sre-book/service-level-objectives/)):
   - Dùng phân vị, không dùng trung bình. Ví dụ: "99% request trả về dưới 100ms".
   - Mục tiêu nội bộ chặt hơn mục tiêu cam kết với khách.
2. **Cảnh báo** ([monitoring](https://sre.google/sre-book/monitoring-distributed-systems/)):
   - 4 tín hiệu vàng: độ trễ, lưu lượng, lỗi, mức bão hoà.
   - Báo theo triệu chứng người dùng thấy, không theo nguyên nhân bên trong.
   - Mỗi cảnh báo phải cần đến người xử lý thật.
3. **Ghi log** ([logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)):
   - Ghi đăng nhập thành công và thất bại, lỗi phân quyền, lỗi kiểm tra dữ liệu.
   - Không ghi mật khẩu, token, khoá, chuỗi kết nối, số thẻ.
   - Mã phiên phải băm trước khi ghi. Bỏ ký tự xuống dòng trong dữ liệu người dùng.
   - (Suy luận) Mỗi request một dòng JSON, có request ID.
4. **Theo dõi lỗi** ([Sentry](https://docs.sentry.io/platforms/javascript/guides/node/data-management/sensitive-data/)):
   - Lọc dữ liệu nhạy cảm trong `beforeSend`, để dữ liệu đó không bao giờ rời server.
5. **Việc chạy nền** ([BullMQ](https://docs.bullmq.io/guide/retrying-failing-jobs)):
   - Đặt `attempts` lớn hơn 1. Thời gian chờ giữa các lần thử tăng theo cấp số nhân.
   - (Suy luận) Email, SMS và Zalo gửi qua hàng đợi, để nhà cung cấp chậm không làm treo checkout.
6. **Cache HTTP** ([caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)):
   - File có version: `public, max-age=31536000, immutable`.
   - HTML: `no-cache` kèm ETag.
   - Trang cá nhân: `private`.
   - `no-store` dùng ít thôi, vì nó làm hỏng bfcache.
7. **TTFB** ([ttfb](https://web.dev/articles/ttfb)):
   - Tốt: ≤0,8 giây. Kém: >1,8 giây.

## 5. Luật Việt Nam (tóm tắt, không phải tư vấn pháp lý; kiểm tra lại với luật sư)

1. **Tình trạng hiện tại:**
   - Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 ban hành 26/6/2025, hiệu lực từ 1/1/2026.
   - Nghị định 356/2025/NĐ-CP hướng dẫn chi tiết, đồng thời chấm dứt Nghị định 13/2023 từ 1/1/2026. [công báo](https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578/57730.htm)
2. **Đồng ý và chính sách quyền riêng tư:**
   - Sự đồng ý phải tự nguyện, rõ ràng, cụ thể, kiểm chứng được, và tách riêng cho từng mục đích. Im lặng không được coi là đồng ý. Người dùng rút lại được.
   - Chính sách quyền riêng tư phải có tối thiểu 8 nội dung, gồm: mục đích, thời gian lưu, ai được truy cập, biện pháp bảo vệ, cách xem/sửa/xoá dữ liệu và cách khiếu nại.
   - **Áp dụng:** mỗi mục đích một ô tick, mặc định không tick, có lưu nhật ký đồng ý.
3. **Báo cáo khi lộ dữ liệu:**
   - Thông báo cho Cục A05 (Bộ Công an) trong 72 giờ.
4. **Ưu đãi cho doanh nghiệp nhỏ:**
   - Doanh nghiệp nhỏ và khởi nghiệp được miễn đánh giá tác động và người phụ trách dữ liệu (DPO) trong 5 năm. Hộ kinh doanh và doanh nghiệp siêu nhỏ được miễn hẳn.
   - Ưu đãi không áp dụng khi xử lý dữ liệu nhạy cảm, khi làm dịch vụ xử lý dữ liệu, hoặc khi xử lý dữ liệu của từ 100.000 người trở lên.
5. **Chuyển dữ liệu ra nước ngoài:**
   - Dùng nền tảng ở nước ngoài để xử lý dữ liệu thu ở Việt Nam được tính là chuyển ra nước ngoài. Phải nộp hồ sơ cho A05 trong 60 ngày kể từ lần chuyển đầu tiên.
   - **Chưa rõ:** cloud nước ngoài, Sentry hay Google Sheets có tính không. Cần hỏi luật sư.
6. **Mức phạt** (Nghị định 330/2026, hiệu lực 19/8/2026):
   - Mua bán dữ liệu: tới 10 lần số tiền thu được.
   - Vi phạm khi chuyển dữ liệu ra nước ngoài: tới 5% doanh thu năm trước.
   - Vi phạm khác: tới 3 tỷ đồng.
7. **Thương mại điện tử:**
   - Luật Thương mại điện tử 122/2025/QH15 hiệu lực từ 1/7/2026. Nghị định 248/2026 thay Nghị định 52/2013 và 85/2021.
   - Web bán hàng có chức năng đặt hàng phải được UBND tỉnh xác nhận thông báo **trước khi hoạt động**. Có thay đổi thì báo trong 20 ngày làm việc.
   - Web đã thông báo trước 1/7/2026 được chạy đến 30/6/2027 để cập nhật hồ sơ.
   - **Chưa xác nhận:** địa chỉ cổng nộp hồ sơ mới. [văn bản](https://vanban.chinhphu.vn/?classid=1&docid=216503&orggroupid=1&pageid=27160)

## 6. Thanh toán ở Việt Nam (mẫu chung, không chọn hộ nhà cung cấp)

1. **VietQR** ([Napas](https://napas.com.vn/dich-vu-chuyen-tien-nhanh-napas-247)):
   - Theo chuẩn EMVCo QR.
   - Napas247 chạy 24/7, mỗi giao dịch dưới 500 triệu đồng.
2. **Tạo mã QR** ([vietqr quick link](https://www.vietqr.io/en/danh-sach-api/link-tao-ma-nhanh/)):
   - Link: `img.vietqr.io/image/<BANK>-<ACC>-<TEMPLATE>.png?amount=&addInfo=`.
   - Nội dung chuyển khoản tối đa 50 ký tự, qua API chỉ 25 ký tự, không có ký tự đặc biệt.
   - **Áp dụng:** mã đơn ngắn, không dấu, dạng `DH12345`.
3. **Webhook của các cổng báo có tiền về:**

   | Cổng | Ký | Phải phản hồi | Gửi lại |
   |---|---|---|---|
   | SePay ([docs](https://docs.sepay.vn/tich-hop-webhooks.html)) | HMAC-SHA256 hoặc API key | 200 kèm `success:true` trong 30s | tối đa 7 lần trong 5 giờ |
   | Casso V2 ([docs](https://developer.casso.vn/english-v2-new/webhook/thiet-lap-webhook-thu-cong)) | HMAC-SHA512, header `X-Casso-Signature` | 200 trong 5s | tối đa 17 lần trong 12 giờ |
   | payOS ([docs](https://payos.vn/docs/tich-hop-webhook/kiem-tra-du-lieu-voi-signature.md)) | HMAC-SHA256 trên các trường `data` xếp theo abc | | |

   Chống xử lý trùng bằng cột ID có ràng buộc UNIQUE.
4. **Khớp chuyển khoản với đơn (Suy luận):**
   - Chỉ đánh dấu "đã trả" từ webhook đã kiểm chữ ký. Khớp mã đơn và **đúng** số tiền, xử lý idempotent, cùng transaction với việc trừ kho.
   - Thiếu tiền, thừa tiền hoặc không có mã đơn thì đưa vào hàng chờ xử lý tay.
   - Đơn chưa trả thì tự hết hạn. Đối soát hằng ngày qua API của cổng.
   - Không bao giờ coi việc trình duyệt quay về trang "thành công" là bằng chứng đã trả tiền.

## Không đọc được
- ssl-config.mozilla.org giờ chỉ báo đã chuyển. Đã dùng docs.tlsref.org thay thế.
- thuvienphapluat.vn và dulieuphapluat.vn chặn truy cập (403). Nghị định 356 chỉ đọc được qua trích đoạn.
- payos.vn/docs/tich-hop-webhook/ trả về 404.
- Lời khuyên về Redis và giám sát uptime chưa có nguồn chính thức, nên là suy luận.
