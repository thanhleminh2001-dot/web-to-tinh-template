# Web tỏ tình 💌 (bản mẫu)

Website tỏ tình tương tác 12 chương, có nhạc, mini game, album ảnh, thư tay và nút trả lời gửi thẳng về email của bạn.
Đây là **bản mẫu**: mọi tên, lời nhắn và lá thư đều là chữ mẫu, bạn cần thay bằng lời của chính mình.

Công nghệ: Next.js 15 + TypeScript + Tailwind CSS 4 + Framer Motion. Lưu dữ liệu bằng **Supabase**, gửi email bằng **Resend**, đưa lên mạng bằng **Vercel**. Cả ba đều có gói miễn phí.

> 💡 Lời khuyên: đừng copy nguyên chữ mẫu. Người ấy cảm động vì lời thật lòng và kỷ niệm thật của hai người, chứ không phải vì hiệu ứng.

## Có gì trong website

| Chương | Nội dung |
|---

## Tổng quan các bước

1. Sửa nội dung cho đúng của bạn (bước 1)
2. Đưa mã nguồn lên GitHub của bạn, để **Private** (bước 2)
3. Tạo Supabase (bước 3)
4. Tạo Resend (bước 4)
5. Deploy lên Vercel và dán biến môi trường (bước 5)
6. Tải ảnh lên qua trang /admin (bước 6)
7. Tự test, rồi gửi link (bước 7, 8)

Không biết code cũng làm được, chỉ cần cẩn thận từng bước.

## 1. Sửa nội dung

Gần như toàn bộ chữ trên website nằm trong **một file duy nhất: `lib/content.ts`**.

- Thay mọi chỗ có **[ngoặc vuông]**, ví dụ `[Tên bạn]`, `[Tên người ấy]`, `[Chú thích ảnh 1]`.
- Viết lại 3 “trái tim” (`hearts`) và lá thư (`letter`) bằng lời của bạn. Mỗi dòng trong ngoặc kép là một đoạn.
- Chỉ sửa chữ **bên trong dấu ngoặc kép** `"..."`, giữ nguyên dấu phẩy, ngoặc vuông, ngoặc nhọn bên ngoài.
- Nếu trong chữ có dấu ngoặc kép, dùng ngoặc kép cong “ ” thay vì `"`.
- Nhạc: đổi 3 bài trong `music`. Mã YouTube là phần sau `v=` trong link (ví dụ `youtube.com/watch?v=bpOwZ68fcQE` → `youtube:bpOwZ68fcQE`).

Bản mẫu xưng **anh / em**. Nếu cần xưng khác (tớ / cậu, …), sửa trong `lib/content.ts` và tìm chữ “anh”, “em” trong thư mục `components/`.

Cách dễ nhất: sửa file ngay trên trang GitHub (mở file → bấm biểu tượng ✏️ → sửa → **Commit changes**). Vercel sẽ tự deploy lại.
Sau khi deploy, bạn cũng sửa được chữ trong trang `/admin` → tab **Nội dung** (bản sửa ở đây được ưu tiên hơn file).

## 2. Đưa mã nguồn lên GitHub của bạn

1. Bấm nút xanh **Use this template → Create a new repository** (hoặc tải ZIP về rồi tạo repo mới).
2. Chọn **Private**. Repo của bạn sẽ chứa lời tỏ tình, đừng để công khai.
3. **Không bao giờ** đưa ảnh, file `.env` hay `.env.local` lên GitHub. File `.gitignore` đã chặn sẵn.

## 3. Supabase (lưu câu trả lời, nội dung, ảnh)

1. Tạo tài khoản và project mới tại https://supabase.com (gói Free là đủ). Region nên chọn Singapore.
2. Vào **SQL Editor → New query** → dán **toàn bộ** file `supabase/schema.sql` → **Run**. Phải thấy “Success”.
   - File này tạo 2 bảng, bucket ảnh **private** tên `photos`, và dòng **cấp quyền cho service_role** ở cuối file. Đừng bỏ dòng cấp quyền, thiếu nó là không lưu được câu trả lời (lỗi “permission denied”).
3. Lấy 2 giá trị:
   - **Project URL** (dạng `https://xxxx.supabase.co`) → `SUPABASE_URL`
   - **service_role key KIỂU CŨ, bắt đầu bằng `eyJ...`** → `SUPABASE_SERVICE_ROLE_KEY`.
     Vào **Project Settings → API Keys → tab “Legacy API Keys”** → dòng `service_role` → Reveal → Copy.

> ⚠️ Đừng dùng key mới dạng `sb_secret_...`: phần tải ảnh sẽ báo lỗi “Invalid Compact JWS”. Phải dùng key `eyJ...`.
> Key này như chìa khóa nhà: không gửi cho ai, không dán vào code, chỉ dán vào Vercel.

## 4. Resend (gửi email câu trả lời cho bạn)

1. Đăng ký https://resend.com **bằng chính email bạn muốn nhận câu trả lời**, rồi vào hộp thư bấm link **xác nhận tài khoản**. Chưa xác nhận là không gửi được.
2. Vào **API Keys → Create API Key** (quyền Sending access) → copy ngay (chỉ hiện một lần). Key bắt đầu bằng **`re_`** → `RESEND_API_KEY`.
3. `EMAIL_FROM=Web to tinh <onboarding@resend.dev>` (giữ nguyên).
4. `EMAIL_TO=` email của bạn.

> ⚠️ Địa chỉ gửi `onboarding@resend.dev` **chỉ gửi được tới đúng email đã đăng ký Resend**. Vì vậy `EMAIL_TO` phải trùng email tài khoản Resend.
> Muốn gửi tới email khác thì phải có tên miền riêng: Resend → Domains → Add domain → làm theo hướng dẫn DNS → Verify, rồi đổi `EMAIL_FROM`.

Lần đầu nhớ xem cả hộp thư **Spam / Quảng cáo** và bấm “Không phải spam”.

## 5. Deploy lên Vercel

1. Vào https://vercel.com, đăng nhập bằng GitHub → **Add New → Project** → chọn repo của bạn → Framework: Next.js (tự nhận).
2. Mở mục **Environment Variables**, thêm **đủ 9 biến** (tên viết đúng y chang, giá trị dán không có khoảng trắng thừa):

| Tên biến | Giá trị |
|---|---|
| `SITE_ACCESS_KEY` | Mã bí mật để mở web, tự nghĩ chuỗi dài khó đoán (chữ + số, không dấu) |
| `ADMIN_PASSWORD` | Mật khẩu trang /admin |
| `AUTH_SECRET` | Một chuỗi ngẫu nhiên dài khác |
| `SUPABASE_URL` | `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Key `eyJ...` (kiểu cũ) |
| `SUPABASE_PHOTO_BUCKET` | `photos` |
| `RESEND_API_KEY` | Key `re_...` |
| `EMAIL_FROM` | `Web to tinh <onboarding@resend.dev>` |
| `EMAIL_TO` | Email của bạn (trùng email Resend) |

3. Bấm **Deploy**.

> ✅ Kiểm tra lại từng biến: lỗi hay gặp nhất là **quên dán một biến**, dán nhầm key này vào ô kia, hoặc `RESEND_API_KEY` không bắt đầu bằng `re_`.
> Mỗi lần sửa biến môi trường phải vào **Deployments → ⋯ → Redeploy** thì mới có hiệu lực.

## 6. Tải ảnh lên

Repo này **không có ảnh nào**. Ảnh được tải thẳng lên Supabase (kho private), không đi qua GitHub.

1. Mở `https://<tên-miền>/admin`, đăng nhập bằng `ADMIN_PASSWORD`.
2. Tab **Ảnh album → Thêm ảnh**, chọn ảnh từ máy/điện thoại.
3. Đặt tên ảnh `01.jpg`, `02.jpg`, … để sắp thứ tự. Ba ảnh đầu đi kèm ba dòng chú thích trong `album.captions`.

Người xem chỉ nhận link ảnh tạm thời 2 giờ, và chỉ khi đã mở web bằng link bí mật.

## 7. Tự kiểm tra trước khi gửi

1. /admin → **Nhạc & cài đặt** → bật **Chế độ kiểm thử** → Lưu.
2. Mở link bí mật trên điện thoại, đi hết câu chuyện, thử cả 3 câu trả lời.
3. Kiểm tra email về đủ (tiêu đề có chữ [THỬ NGHIỆM]). Không thấy email: xem Spam, rồi xem lại bước 4.
4. /admin → **Phản hồi** → **Xóa mọi phản hồi thử nghiệm**.
5. **Tắt chế độ kiểm thử**, đăng xuất /admin. Trên điện thoại đã test: menu ⋯ → “Xem lại từ đầu”.

Lưu ý: trình duyệt đang đăng nhập /admin thì mọi câu trả lời gửi từ đó tự động là thử nghiệm.

## 8. Link gửi cho người ấy

```
https://<tên-miền>/?k=<SITE_ACCESS_KEY>
```

Mở link một lần là trình duyệt nhớ quyền (180 ngày). Ai không có mã chỉ thấy trang “Bí mật này có chủ rồi”. Web đã chặn Google tìm thấy.

Câu trả lời **chỉ hiện “đã gửi” khi đã lưu thật vào Supabase**. Nếu email lỗi, hệ thống tự thử lại 3 lần; vẫn lỗi thì vào /admin bấm “Gửi lại email”.

## Gặp lỗi thường gặp

| Hiện tượng | Cách sửa |
|---|---|
| Trả lời xong báo chưa lưu được, “permission denied” | Chạy lại **toàn bộ** `supabase/schema.sql` (có dòng `grant ... to service_role`) |
| Tải ảnh lỗi “Invalid Compact JWS” | Đang dùng key `sb_secret_`. Đổi sang key `eyJ...` (Legacy API Keys), rồi Redeploy |
| Không nhận được email | Xác nhận tài khoản Resend chưa? `RESEND_API_KEY` có bắt đầu bằng `re_`? `EMAIL_TO` có trùng email Resend? Xem Spam |
| Sửa biến môi trường mà không thấy đổi | Phải **Redeploy** |
| Vercel không cho deploy vì “vulnerable Next.js” | Giữ `next` bản mới nhất trong `package.json` |
| Nhạc không phát | Trình duyệt điện thoại chặn tự phát: bấm đĩa nhạc góc dưới. Một số video YouTube cấm nhúng, đổi bài khác |

## Chạy thử ở máy (không bắt buộc)

Cần Node.js 20 trở lên.

```bash
npm install
cp .env.example .env.local     # để trống cũng chạy được, chỉ là chưa gửi câu trả lời được
npm run dev
```

Mở http://localhost:3000. Khi chạy ở máy, ảnh album lấy từ thư mục `private/photos/` (thư mục này bị chặn khỏi git).

## Trang quản trị `/admin`

- **Phản hồi:** xem kết quả, lời nhắn, trạng thái email; gửi lại email nếu lỗi; xóa phản hồi thử nghiệm.
- **Nội dung:** sửa mọi câu chữ của website (dạng JSON, chỉ sửa phần chữ trong ngoặc kép).
- **Ảnh album:** thêm, thay, xóa ảnh.
- **Nhạc & cài đặt:** đổi 3 bài hát, gắn link ghi âm giọng nói, bật/tắt chế độ kiểm thử.

Ghi âm giọng nói: tải file .mp3/.m4a lên một bucket **public** riêng trong Supabase Storage (ví dụ `voice`), copy link công khai, dán vào /admin → Nhạc & cài đặt.

## Sửa giao diện (cho người biết code)

- Câu chữ mặc định: `lib/content.ts`
- Các chương: `components/chapters1.tsx` (01–04), `chapters2.tsx` (05–09), `chapters3.tsx` (10–13)
- Nhân vật gấu, thỏ, cảnh nền: `components/art.tsx`
- Trình phát nhạc: `components/MusicPlayer.tsx`
- Lưu câu trả lời + gửi email: `app/api/respond/route.ts`, `lib/email.ts`

## An toàn

- Nút từ chối không chạy trốn: tôn trọng câu trả lời của người ấy.
- Chống spam: ô bẫy bot, phải mở trang ít nhất 3 giây, tối đa 5 câu trả lời / 10 phút / IP (IP chỉ lưu dạng băm).
- Không theo dõi, không analytics.
- Supabase bật RLS, không có policy công khai: chỉ server đọc ghi được.
