# UI/UX: nguyên tắc có bằng chứng

Cập nhật 20/10/2026. Mỗi mục gồm điều nguồn nói (giữ nguyên số liệu), link, và **Áp dụng**. "(Suy luận)" là ý của mình.

## 1. Nguyên tắc UX cốt lõi

1. **Cách mắt quét chữ.** NN/g xếp 4 kiểu quét, từ tệ nhất đến tốt nhất: chữ F, quét điểm, bánh nhiều tầng, đọc kỹ. Kiểu chữ F xảy ra khi trang là "bức tường chữ". Ngoài đọc hết từng chữ, kiểu bánh nhiều tầng (mắt nhảy từ tiêu đề này sang tiêu đề khác) là cách quét hiệu quả nhất. [text-scanning-patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/) · [f-shaped](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
   **Áp dụng:** chỉ đọc H2/H3 và chữ đậm. Nếu vậy mà chưa hiểu trang nói gì thì ghi lỗi.
2. **Màn hình đầu vẫn quan trọng.** 57% thời gian xem nằm ở màn đầu (năm 2010 là 80%), 74% ở 2 màn đầu. 20% phía trên của trang chiếm hơn 42% thời gian. [scrolling-and-attention](https://www.nngroup.com/articles/scrolling-and-attention/)
   **Áp dụng:** giá trị chính và CTA chính ở màn 1, bằng chứng tin cậy ở màn 2.
3. **Quy tắc 3 click là sai.** Không có dữ liệu nào ủng hộ. Nghiên cứu của Porter cho thấy tỉ lệ bỏ đi không tăng sau click thứ 3. Điều quan trọng là "mùi thông tin" (nhãn cho biết bấm vào sẽ thấy gì), định hướng (breadcrumb, menu con), và mega menu thay cho menu xổ nhiều tầng. [3-click-rule](https://www.nngroup.com/articles/3-click-rule/)
   **Áp dụng:** khi chấm U2, kiểm tra nhãn và định hướng thay vì chỉ đếm click.
4. **Menu ẩn làm chậm người dùng.** Menu ẩn làm khả năng tìm thấy giảm hơn 20%. Trên máy tính, làm việc chậm hơn ít nhất 39%. Trên điện thoại chậm hơn 15% so với menu vừa hiện vừa ẩn. Lời khuyên: máy tính không dùng hamburger, điện thoại hiện sẵn tối đa 4 link chính. [hamburger-menus](https://www.nngroup.com/articles/hamburger-menus/)
   **Áp dụng:** thấy hamburger trên máy tính là ghi lỗi.
5. **Tải nhận thức (sức nghĩ người dùng phải bỏ ra).**
   - Bỏ phần rối, dùng bố cục và nhãn quen thuộc, đặt mặc định thông minh. [minimize-cognitive-load](https://www.nngroup.com/articles/minimize-cognitive-load/)
   - Luật Jakob: người dùng muốn site của bạn chạy giống những site họ đã quen. [jakobs-law](https://lawsofux.com/jakobs-law/)
   - Luật Hick: càng nhiều lựa chọn càng lâu quyết định, nên làm nổi một lựa chọn gợi ý. [hicks-law](https://lawsofux.com/hicks-law/)
   - Luật Miller: đừng lấy "số 7 thần kỳ" để giới hạn vô lý, hãy chia nhóm nội dung. [millers-law](https://lawsofux.com/millers-law/)
   - Hiển thị dần (chỉ hiện tuỳ chọn nâng cao khi cần) cải thiện 3 trong 5 thành phần của tính dễ dùng. [progressive-disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
6. **Form và thông báo lỗi.**
   - Form làm theo hướng dẫn được 78% lần gửi đầu không lỗi, so với 42% (Seckler, CHI). [web-form-design](https://www.nngroup.com/articles/web-form-design/)
   - Baymard: 31% site không kiểm tra ngay khi nhập. Nên kiểm tra khi người dùng rời ô, xoá lỗi ngay khi sửa đúng, và báo cả ô đúng. [inline-form-validation](https://baymard.com/blog/inline-form-validation)
   - Lỗi đặt cạnh chỗ sai, không báo quá sớm, không chỉ dùng màu (khoảng 350 triệu người mù màu). [error-message-guidelines](https://www.nngroup.com/articles/error-message-guidelines/)
   - Lỗi phải nói rõ sai gì: "Số điện thoại cần 10 số, bắt đầu bằng 0", không phải "Không hợp lệ". 93% site không làm vậy. [mobile-ux-ecommerce](https://baymard.com/blog/mobile-ux-ecommerce)
   - Luôn có nhãn hiện rõ. Placeholder không thay được nhãn, và chữ xám của nó có tương phản kém. [web.dev forms](https://web.dev/articles/payment-and-address-form-best-practices) · [placeholders](https://www.nngroup.com/articles/form-design-placeholders/)
   **Áp dụng:** khi audit, gửi mọi form để trống và nhập sai.
7. **Trạng thái trống.** Phải cho biết tình trạng, dạy cách dùng tính năng và có bước tiếp theo. Hiện "Không có dữ liệu" trong lúc đang tải làm mất niềm tin. [empty-state](https://www.nngroup.com/articles/empty-state-interface-design/)
   **Áp dụng:** kiểm tra tìm kiếm không ra kết quả, giỏ trống, dashboard trống.
8. **Đẹp thì thấy dễ dùng hơn.** Kurosu 1995: 252 người chấm 26 bố cục ATM. Giao diện đẹp được tha thứ lỗi nhỏ, không phải lỗi lớn, và có thể che lỗi trong lúc test. [aesthetic-usability](https://www.nngroup.com/articles/aesthetic-usability-effect/)
   **Áp dụng:** khi test người dùng, tin vào việc họ làm hơn lời họ nói.

## 2. Tay nghề thị giác

1. **Thứ bậc.**
   - NN/g: khoảng 3 cỡ chữ (thân 14–16px, tiêu đề phụ 18–22px, tiêu đề tới 32px), 2 màu chính và 2 màu phụ, tối đa 3 mức tương phản. Thử nheo mắt nhìn trang. [visual-hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
   - Refactoring UI: tạo thứ bậc bằng độ đậm và màu, không chỉ bằng cỡ chữ. 2 độ đậm là đủ (400/500 và 600/700). Không dùng độ đậm dưới 400 trong UI. Không đặt chữ xám trên nền màu. [7 tips](https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886)
   **Áp dụng:** đếm số cỡ chữ và màu khác nhau trên mỗi mẫu trang.
2. **Thang chữ và khoảng cách.**
   - GOV.UK: thân 19px với dòng cao 25px. Tiêu đề 48px trên máy tính thu còn 32px trên điện thoại. [type-scale](https://design-system.service.gov.uk/styles/type-scale/)
   - WCAG 1.4.12: bố cục không được vỡ khi người dùng giãn dòng 1,5 lần, giãn đoạn 2 lần, giãn chữ 0,12 lần, giãn từ 0,16 lần. [text-spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
   - Chỉ dùng `clamp()` cho tiêu đề, cận trên và dưới tính bằng rem. Cỡ lớn nhất không quá 2,5 lần cỡ nhỏ nhất, vì trình duyệt không phóng chữ tính theo vw khi zoom. Thử zoom 200%. [Smashing 2022](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/) · [Smashing 2023](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/)
3. **Độ dài dòng.** Baymard: 50–75 ký tự mỗi dòng. WCAG 1.4.8: không quá 80. [line-length](https://baymard.com/blog/line-length-readability)
   **Áp dụng:** `max-width: 70ch` cho đoạn văn. Đoạn chữ trải hết bề ngang màn hình máy tính là lỗi.
4. **Font biến thiên và cách ghép font.**
   - Monotype gộp 48 font thành 1 font biến thiên, file nhỏ hơn 88%. Site chỉ dùng 1 kiểu chữ thì có thể không lợi gì. [variable-fonts](https://web.dev/articles/variable-fonts)
   - Material 3 dùng font "thương hiệu" cho chữ lớn và font "thường" cho thân bài.
   **Áp dụng:** 1 font tiêu đề có cá tính, 1 font thân dễ đọc. Có thể thêm 1 font nhãn nhỏ (mono hoặc viết tay) như các site đoạt giải ([awwwards.md](awwwards.md)).
5. **Bảng màu.**
   - Refactoring UI: 8–10 sắc xám và 5–10 sắc cho mỗi màu (100–900), định nghĩa sẵn từ đầu, không tạo bằng lighten/darken. [building-your-color-palette](https://www.refactoringui.com/previews/building-your-color-palette)
   - Radix: chọn tông xám ngả về màu nhấn (slate ngả xanh dương, mauve ngả tím, sage ngả xanh lá…). Thang 12 bước, mỗi bước một việc, bước 11/12 cho chữ chắc chắn đủ tương phản. [composing-a-palette](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette)
   - Quy tắc 60-30-10 chỉ là mẹo trên blog, chưa có nghiên cứu nào ủng hộ.
6. **Màu dễ đọc.**
   - OKLCH tính độ sáng theo cảm nhận của mắt, nên dựng bảng màu dễ đoán và dễ kiểm soát tương phản. Mọi trình duyệt hiện tại đều hỗ trợ. [oklch](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
   - WCAG: chữ thường 4,5:1, chữ lớn 3:1 (khoảng 24px, hoặc 18,5px đậm). Nút, viền ô nhập và icon cần để hiểu nội dung: 3:1 (1.4.11). [contrast-minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [non-text-contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
   - WebAIM 2026: 83,9% trang chủ có chữ tương phản thấp, trung bình 34 chỗ mỗi trang. [WebAIM Million](https://webaim.org/projects/million/)
   **Áp dụng:** màu pastel chỉ làm nền. Chữ và giá luôn dùng màu đậm.
7. **Khoảng cách và lưới.**
   - Atlassian dùng gốc 8px với các bước 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80. 0–8px bên trong thành phần nhỏ, 12–24px cho thành phần lớn, 32–80px cho bố cục. [spacing](https://atlassian.design/foundations/spacing)
   - IBM Carbon: 4 cột ở 320px, 8 cột ở 672px, khoảng cách cột 32px. [2x-grid](https://carbondesignsystem.com/elements/2x-grid/overview/)
   **Áp dụng:** giá trị khoảng cách nào nằm ngoài thang là ghi lỗi I1.
8. **Bóng đổ và viền.**
   - Material 3: dùng ít mức nổi. Có thể thể hiện chiều sâu bằng màu bề mặt thay vì bóng. [elevation](https://m3.material.io/styles/elevation/overview)
   - Josh Comeau: chỉ một nguồn sáng, độ lệch dọc gấp đôi độ lệch ngang, vật càng cao thì bóng càng mờ và nhạt. [designing-shadows](https://www.joshwcomeau.com/css/designing-shadows/)
   - Refactoring UI: bớt viền, tách khối bằng bóng, màu nền hoặc khoảng trống.
9. **Icon, ảnh, vùng chạm.**
   - Chỉ vài icon ai cũng hiểu (nhà, in, tìm kiếm). Icon khác phải có nhãn chữ. [icon-usability](https://www.nngroup.com/articles/icon-usability/)
   - Người dùng bỏ qua ảnh stock trang trí nhưng nhìn kỹ ảnh người thật. [photos-as-web-content](https://www.nngroup.com/articles/photos-as-web-content/)
   - WCAG 2.5.8: vùng chạm ít nhất 24×24px. NN/g khuyên khoảng 1×1cm. Chuẩn nội bộ của mình là 44px. [target-size-minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [touch-target-size](https://www.nngroup.com/articles/touch-target-size/)

## 3. Xu hướng 2025–2026 và rủi ro

1. **Material 3 Expressive (2025).** Dựa trên 46 nghiên cứu với hơn 18.000 người. Người dùng tìm thấy phần tử chính nhanh hơn tới 4 lần, và người trên 45 tuổi làm tốt ngang người trẻ. Nhưng khi phá mẫu quen hoặc bỏ nhãn thì dễ dùng giảm: "Không cảm xúc nào bù được sự thiếu rõ ràng." [expressive research](https://design.google/library/expressive-material-design-google-research)
   **Áp dụng:** "expressive" nghĩa là nút chính to, rõ, có khung, không phải bố cục lạ.
2. **Kính mờ quay lại** (Apple Liquid Glass, 6/2025). NN/g chê: phần trong suốt làm chữ khó đọc, chuyển động không mang ý nghĩa, vùng chạm nhỏ dưới mức 1×1cm. Nếu dùng: dùng ít, tăng độ mờ trên nền rối, đạt tương phản, có tuỳ chọn giảm trong suốt. [liquid-glass](https://www.nngroup.com/articles/liquid-glass/) · [glassmorphism](https://www.nngroup.com/articles/glassmorphism/)
3. **Kể chuyện bằng cuộn, chiếm quyền cuộn.** Đa số người thử bị mất phương hướng. Chỉ dùng để mở dần thông tin có giá trị, không đổi chiều cuộn, ít chữ, tránh trên điện thoại, đặt dưới màn đầu. [scrolljacking](https://www.nngroup.com/articles/scrolljacking-101/)
4. **Chuyển động.** Phần lớn nên dài 100–500ms: khoảng 100ms cho phản hồi đơn giản, 200–300ms cho cửa sổ bật lên. Hiện ra chậm hơn biến mất một chút, dùng ease-out khi hiện ra. Parallax và chiếm quyền cuộn có thể gây chóng mặt, buồn nôn, nên phải tôn trọng chế độ giảm chuyển động. [animation-duration](https://www.nngroup.com/articles/animation-duration/)
   Nguyên tắc của Apple: tránh thêm chuyển động cho thao tác lặp lại thường xuyên, không bắt người dùng chờ animation. Duolingo để dành animation "hoành tráng" cho ngày cột mốc. [Apple HIG motion](https://developer.apple.com/design/human-interface-guidelines/motion) · [Duolingo](https://blog.duolingo.com/streak-milestone-design-animation/)
5. **Danh sách xu hướng 2026 của Figma:** 3D/WebGL, điều hướng thử nghiệm, màu rực, chữ to đậm, dark mode, chuyển động, game hoá, neumorphism, retro-futurism, maximalism, collage, neo-brutalism, thiết kế bền vững. [figma trends](https://www.figma.com/resource-library/web-design-trends/)
   (Suy luận) Điều hướng thử nghiệm đi ngược luật Jakob và số liệu về menu ẩn.
   Dark mode: người mắt bình thường đọc tốt hơn trên nền sáng, nên dark mode là tuỳ chọn chứ không phải giao diện duy nhất. [dark-mode](https://www.nngroup.com/articles/dark-mode/)
6. **Webflow 2026, phản ứng với cảnh "web nào cũng giống nhau":** hiệu ứng riêng, trộn nghệ thuật với UI, ít chữ, "tóm tắt trước, chi tiết khi cần", hệ màu đầy đủ, chữ động, cuộn có dẫn dắt (có thanh tiến trình), canvas vô hạn. [webflow 2026](https://webflow.com/blog/web-design-trends-2026)
7. **UI tự sinh bằng AI.** NN/g coi đây là hướng tương lai, chưa phải mẫu dùng được hôm nay. [generative-ui](https://www.nngroup.com/articles/generative-ui/)
   (Suy luận) Hiện nay chỉ nên cá nhân hoá phần gợi ý sản phẩm và form.
8. **Bento grid.** Không tìm thấy nghiên cứu độc lập nào, chỉ có blog của các hãng.
   (Suy luận) Coi như một lựa chọn bố cục: giữ thứ tự đọc rõ ràng, trên điện thoại xếp ô theo thứ tự ưu tiên.

## 4. Tránh "trông như AI làm"

1. **Anthropic (11/2025).** Nếu không được hướng dẫn, mô hình AI mặc định chọn font Inter, gradient tím trên nền trắng và rất ít chuyển động. Lý do là chúng chọn những gì phổ biến nhất trong dữ liệu đã học. Cách sửa: font có cá tính, chênh độ đậm mạnh (100/200 đặt cạnh 800/900), cỡ chữ nhảy từ 3 lần trở lên, một màu chủ đạo với vài điểm nhấn sắc. [anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)
2. **Vì sao web AI hay màu tím.** Tháng 8/2025, Adam Wathan xin lỗi vì đã đặt `bg-indigo-500` cho mọi nút trong Tailwind UI. Những dấu hiệu thường gặp: hero căn giữa kèm CTA, 3 ô tính năng có icon, bo góc khắp nơi, bóng đổ mờ 0,1. Form do AI làm thường thiếu kiểm tra, trạng thái lỗi và dấu bắt buộc. Đây là bài blog quan điểm. [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
3. **Danh mục "slop" của Impeccable:**
   - viền nhấn một bên, card lồng card
   - ô icon trên mỗi tiêu đề, nhãn pill nhỏ phía trên hero
   - chữ gradient, kính mờ khắp nơi, Inter khắp nơi
   - thứ bậc chữ phẳng (các cỡ chênh nhau dưới 1,25 lần)
   - card bo góc từ 24px trở lên (nên khoảng 12–16px)
   - tiêu đề hero bằng serif nghiêng, giờ là "kiểu startup AI"

   [impeccable.style/slop](https://impeccable.style/slop)
4. **NN/g về làm prototype bằng AI (10/2025).** Không có yêu cầu hình ảnh cụ thể thì kết quả "phẳng và giống nhau", yếu về thứ bậc, nhóm, tương phản và khoảng cách, đôi khi chọn sai mẫu thiết kế. Prompt chi tiết kèm hình tham khảo cho kết quả tốt nhất. [ai-prototyping](https://www.nngroup.com/articles/ai-prototyping/)
5. **Checklist "khử AI" (Suy luận).** Dò từng dấu hiệu, gặp cái nào thì thay bằng lựa chọn riêng của thương hiệu:
   - font mặc định
   - gradient tím hoặc xanh
   - 3 card bằng nhau
   - căn giữa mọi thứ
   - nhãn pill trên tiêu đề
   - bo góc và bóng giống hệt nhau
   - chữ chung chung ("Mở khoá tiềm năng")
   - icon emoji
   - ảnh stock
   - form không chạy

## 5. Landing page và chuyển đổi

1. **10 giây đầu.** Người dùng thường rời trang trong 10–20 giây, và 99% trang có kiểu "rời nhanh hoặc ở lâu". Phải nói rõ giá trị trong 10 giây. [how-long-do-users-stay](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
2. **CTA cụ thể.** Trên một site giao đồ ăn, 6/8 người bấm "Get Started" rồi rơi vào form đăng ký mà chưa hiểu dịch vụ là gì. [get-started](https://www.nngroup.com/articles/get-started/)
   **Áp dụng:** CTA nói rõ kết quả người dùng nhận được, kèm đường xem "cách hoạt động" và giá.
3. **Chữ dễ hiểu (Unbounce 2024).**
   - Tỉ lệ chuyển đổi trung vị là 6,6% (3,8–12,3% tuỳ ngành).
   - Trang viết ở trình độ lớp 5–7 chuyển đổi 11,1%, gấp đôi chữ kiểu chuyên gia (5,3%). Ngành tài chính là ngoại lệ.
   - 83% lượt xem trên điện thoại. Máy tính chuyển đổi cao hơn 8%.

   [conversion-benchmark](https://unbounce.com/conversion-benchmark-report/)
4. **Bằng chứng xã hội (CXL, 2016).** Lời chứng bằng chữ giữ chú ý lâu nhất. Người xem nhớ logo nổi tiếng, lời chứng có ảnh và trích báo. [social-proof](https://cxl.com/research-study/social-proof/)
   **Áp dụng:** dùng logo đối tác lớn và lời chứng có ảnh, bỏ logo vô danh.
5. **Giá minh bạch.** NN/g gọi việc giấu giá là lỗi thiết kế web số 1 (2002, web B2B). Nên đưa giá mẫu cho tình huống phổ biến; bảng đơn giản thắng máy tính giá phức tạp. Giá đầu tiên người dùng thấy sẽ neo kỳ vọng. [show-prices](https://www.nngroup.com/articles/show-prices-for-common-scenarios/)
6. **Thanh toán (Baymard).**
   - Bỏ giỏ trung bình 70,22% (50 nghiên cứu).
   - Lý do bỏ giỏ: phí phát sinh quá cao 40%, không tin site 19%, bắt tạo tài khoản 18%, quá dài và rắc rối 17%, gặp lỗi 17%.
   - Thiết kế checkout tốt hơn có thể tăng chuyển đổi 35,26%.
   - Checkout trung bình 11,3 ô, đa số chỉ cần 8: gộp họ tên thành 1 ô, ẩn dòng địa chỉ 2 và ô mã giảm giá, không bắt tạo tài khoản.

   [cart-abandonment](https://baymard.com/lists/cart-abandonment-rate) · [checkout fields](https://baymard.com/blog/checkout-flow-average-form-fields)
7. **Tốc độ.** LCP ≤2,5s, INP ≤200ms, CLS ≤0,1, tính ở phân vị 75. Vodafone làm LCP tốt hơn 31% thì bán được thêm 8%. Luật Doherty: phản hồi trong vòng 400ms. [vitals](https://web.dev/articles/vitals) · [vodafone](https://web.dev/case-studies/vodafone)

## 6. Thương mại điện tử (Baymard, NN/g), dùng cho mọi shop

**Trang sản phẩm**
- **Ảnh dạng thumbnail, không dùng chấm.** 56% người dùng bắt đầu bằng việc xem ảnh. 76% site trên điện thoại không có thumbnail, và với các chấm nhỏ thì người dùng "hiếm khi" bấm trúng. [thumbnails](https://baymard.com/blog/always-use-thumbnails-additional-images)
- **Dùng mục thu gọn, không dùng tab ngang.** 29% site vẫn dùng tab, và người dùng hay bỏ sót nội dung nằm trong tab. Không mở sẵn mục đầu tiên; nội dung dài thì cho tiêu đề mục dính lại khi cuộn. [avoid-horizontal-tabs](https://baymard.com/blog/avoid-horizontal-tabs) · [mobile-accordions](https://www.nngroup.com/articles/mobile-accordions/)
- **Phiên bản và đơn giá.** Hiện phiên bản dạng nút bấm (57% site không làm). Ghi giá theo đơn vị (81% không làm). Có ảnh cho thấy kích thước thật (37% không có). [product-page-ux](https://baymard.com/blog/current-state-ecommerce-product-page-ux)
- **Phí ship và ngày giao ngay cạnh nút mua.** 64% người dùng tìm phí ship ngay trên trang sản phẩm, nhưng 43% site không ghi. 41% site không ghi ngày giao. Khung ngày giao rộng quá 5–7 ngày làm người mua do dự. [shipping-costs](https://baymard.com/blog/show-shipping-costs-on-product-pages)
- **Nút mua dính khi cuộn:** chừa đủ khoảng trống xung quanh, không làm nút tràn hết bề ngang. Nút "Thêm vào giỏ" có kiểu riêng, không nút nào khác giống. Chưa có nguồn miễn phí nào đo được tăng chuyển đổi, nên cần A/B test. [best-practices](https://baymard.com/blog/ecommerce-ux-best-practices)
- **Link chính sách đổi trả ngay trên trang sản phẩm.** 44% site không có. 13% người mua bỏ đi vì chính sách đổi trả không ổn.

**Danh sách và bộ lọc**
- Đưa bộ lọc quan trọng nhất ra ngoài, dạng chip cuộn ngang. 61% site không làm việc này. [promoting-filters](https://baymard.com/blog/promoting-product-filters)
- Thẻ sản phẩm phải có ảnh, tên, giá, sao kèm số lượt đánh giá, phiên bản và đặc tính quyết định mua (ví dụ độ tuổi). 50% site thiếu. Một sản phẩm 4,5★ với 57 lượt được chọn gần gấp đôi sản phẩm 5★ với 4 lượt. [list-item-info](https://baymard.com/blog/product-listing-information) · [ratings](https://baymard.com/blog/user-perception-of-product-ratings)
- Có đủ 4 kiểu sắp xếp: giá, đánh giá, bán chạy, mới nhất. 69% site trên điện thoại thiếu ít nhất một kiểu. [product-list](https://baymard.com/blog/current-state-product-list-and-filtering)
- Danh mục sản phẩm phải là mục cấp 1 trong menu. 33% site trên điện thoại không làm vậy. [main-navigation](https://baymard.com/blog/main-navigation-product-categories)

**Đánh giá và niềm tin**
- Cho người mua đăng ảnh, và gom ảnh của mọi đánh giá vào một bộ ảnh vuốt được. Tới 95% người dùng tìm đọc đánh giá; 34% site không cho đăng ảnh. [review-images](https://baymard.com/blog/allow-reviewers-to-upload-images)
- Spiegel Research Center:
  - Sản phẩm có 5 đánh giá được mua nhiều hơn 270% so với sản phẩm chưa có đánh giá nào.
  - Khả năng mua cao nhất ở mức 4,0–4,7 sao.
  - Huy hiệu "đã mua hàng" tăng khả năng mua thêm 15%.

  [spiegel](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/)
- Thông tin về người đánh giá (ví dụ tuổi, loại da) có khi quan trọng hơn số sao. 89% site không trả lời đánh giá xấu. [health-and-beauty](https://baymard.com/blog/health-and-beauty-ux-research)
- NN/g: lỗi chính tả và link hỏng làm mất uy tín rất nhanh. Phải công khai mọi thứ ảnh hưởng đến quyết định mua. Người dùng tin nguồn bên ngoài hơn lời của chính công ty. [trustworthy-design](https://www.nngroup.com/articles/trustworthy-design/)

**Hết hàng**
- 30% người dùng thấy hết hàng là bỏ đi luôn. Nút "Báo cho tôi khi có hàng" kém hiệu quả hơn hẳn việc gợi ý sản phẩm thay thế thật sự (không phải phụ kiện mua kèm). [out-of-stock](https://baymard.com/blog/handling-out-of-stock-products)

**Trang chủ**
- Trang chủ phải cho thấy ít nhất 40% các loại sản phẩm, vì người dùng điện thoại đoán site bán gì qua trang chủ. [inferring-catalog](https://baymard.com/blog/inferring-product-catalog-from-homepage)
- 52% site trên điện thoại có carousel tự chạy. NN/g: không tự chuyển slide trên điện thoại, và tối đa 5 slide. [carousels](https://www.nngroup.com/articles/designing-effective-carousels/)

**Thanh toán ở Việt Nam**
- Bộ Công Thương: 77,5% người mua online chọn thanh toán khi nhận hàng (COD), một phần vì sợ hàng giả. [vietnambiz](https://vietnambiz.vn/nghich-ly-tmdt-viet-nam-775-nguoi-tieu-dung-van-chon-thanh-toan-bang-tien-mat-khi-nhan-hang-2025615192910833.htm)
- Khảo sát TGM 2025 (khoảng 1.120 người) đo theo cách khác: 35% thích COD nhất, 49% đã từng dùng "mua trước trả sau". [tgm](https://tgmresearch.com/vietnam-ecommerce-payment-shift-2025.html)

**Áp dụng:** chọn sẵn COD, và đặt thông tin nhà phân phối hoặc hàng chính hãng gần nút mua.

## Không đọc được
- Trang Think with Google về "53% người rời trang sau 3 giây" giờ chuyển hướng sang trang khác, nên không dùng con số này.
- Các phần trả phí của Baymard.
- Trang hệ màu của Material 3 và trang Materials của Apple HIG chỉ hiện khi chạy JavaScript.
- Chưa tìm thấy nghiên cứu độc lập nào về bento grid.
