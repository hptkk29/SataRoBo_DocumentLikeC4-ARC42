---
title: Quyết định kiến trúc (ADR)
description: Các Architecture Decision Record của Sata Robo — bối cảnh, quyết định, hệ quả, trạng thái.
sidebar:
  order: 3
---

Mỗi ADR: **Bối cảnh → Quyết định → Hệ quả → Trạng thái**. Nguồn gốc: Doc 15 (Blueprint) + hiện trạng code.

## ADR-01 — Modular monolith, không microservice
- **Bối cảnh**: 1 đội nhỏ, 1 codebase, cần tốc độ giao hàng; quy mô ~vài chục user nội bộ.
- **Quyết định**: modular monolith — `modules/*` + ESLint boundary, deploy 1 app Next.js.
- **Hệ quả**: ✅ đơn giản vận hành/transaction xuyên module; ⚠️ cần kỷ luật ranh giới module.
- **Trạng thái**: ✅ Accepted.

## ADR-02 — DB-backed queue + Vercel Cron, không message broker
- **Bối cảnh**: cần tác vụ nền (email, SLA, nhắc nợ) nhưng không muốn thêm hạ tầng broker.
- **Quyết định**: `EmailQueue`/`DomainEvent` trong Postgres + Vercel Cron kéo xử lý.
- **Hệ quả**: ✅ ít hạ tầng, dễ debug; ⚠️ throughput giới hạn, handler phải idempotent + retry.
- **Trạng thái**: ✅ Accepted.

## ADR-03 — Tổ chức = OrgUnit tree, HO độc lập
- **Bối cảnh**: nhiều cơ sở (HO, CS1, CS2…); mở cơ sở mới không nên sửa code.
- **Quyết định**: cây `OrgUnit` (ROOT → HO, CS1, CS2 **ngang hàng**); HO KHÔNG thuộc CS dù trùng địa chỉ; không hardcode danh sách center.
- **Hệ quả**: ✅ thêm cơ sở = thêm data; ⚠️ logic "HO xem cross-center" xử lý riêng trong actor.
- **Trạng thái**: ✅ Accepted. Xem [RBAC v2](/auth/rbac-v2/).

## ADR-04 — RBAC động trong DB, ALLOW thắng, flip sau shadow
- **Bối cảnh**: matrix tĩnh v1 (9 role — gồm PARENT, **152 action** trên production tính đến 12/07/2026, baseline 147; +1 action 🚧 nhánh TeachUI = 153) khó mở rộng theo cơ sở/phạm vi.
- **Quyết định**: `RoleDef` (14 role v2) + `RolePermission(action, scopeType)` + `UserOrgRole`; multi-role = union, **ALLOW thắng** (chưa DENY override); chạy **shadow** (so v1/v2 → `RbacShadowDiff`) trước khi flip; cổng `isSafeToEnableRbacV2` (7 ngày 0 lệch).
- **Hệ quả**: ✅ an toàn khi chuyển; ⚠️ `RBAC_V2_ENABLED` còn OFF — runtime vẫn v1.
- **Trạng thái**: 🟡 Shadow — **đèn xanh cổng lệch 10/07/2026** (lệch "CẦN XỬ LÝ" = 0, 15 lệch có chủ đích; seed v2 đã vá, runbook diễn tập rollback sẵn) → sẵn sàng flip. Xem [phân quyền v1](/auth/phan-quyen-v1/) · [v2](/auth/rbac-v2/).

## ADR-05 — scopedDb ép cách ly cơ sở
- **Bối cảnh**: CS1 không được xem dữ liệu CS2 (rủi ro IDOR theo center).
- **Quyết định**: `scopedDb(actor)` = Prisma Client Extension chèn `centerId IN [...]` cho các read method + `passesScope` chống IDOR; ngoại lệ hẹp `withMakeupException`; portal phụ huynh dùng `portalDb` (ownership-scope theo `parentUserId`, #03).
- **Hệ quả**: ✅ cách ly mặc định + test CI bắt buộc; ✅ **#03 ĐÓNG 10/07/2026** — allowlist `@/lib/db` trần từ ~209 còn **3 file**, `ReportCard`/`ConversationMessage`/`EvaluationRound`/`Attendance` đã vào `SCOPED_MODELS`; ⚠️ chiều GHI chưa auto-scope (extension chỉ chặn method đọc).
- **Trạng thái**: 🟡 Accepted — chiều đọc enforce gần trọn; còn nợ write-scope. Xem [scopedDb](/auth/scoped-db/).

## ADR-06 — Atomic cho tiền/enrollment; DomainEvent cho side-effect
- **Bối cảnh**: thao tác "dính chùm" inline gây bug khó lần.
- **Quyết định**: tiền/invoice/enrollment/kho → `$transaction`; thông báo/stats/đồng bộ ngoài → `DomainEvent` outbox (handler idempotent). External call chỉ qua `modules/integration`.
- **Hệ quả**: ✅ nhất quán dữ liệu, tách rõ; ⚠️ cần dedupeKey cho mọi handler.
- **Trạng thái**: ✅ Accepted.

## ADR-07 — Login chung + định tuyến host×role tập trung
- **Bối cảnh**: 4 tên miền (public/admin/portal/giáo viên — xem ADR-14), redirect theo vai trò.
- **Quyết định**: cổng `/login` chung; rule host×role CHỈ ở `decideRoute()` (+ test), không sửa `proxy.ts`.
- **Hệ quả**: ✅ một chỗ thay đổi rule, test phủ; ⚠️ phải nhớ "đừng đụng proxy.ts".
- **Trạng thái**: ✅ Accepted. Xem [định tuyến host](/auth/dinh-tuyen-host/).

## ADR-08 — PHƯƠNG ÁN A: học sinh không có account
- **Bối cảnh**: học sinh nhỏ tuổi; phụ huynh là người dùng thực.
- **Quyết định**: chỉ phụ huynh (PARENT) đăng nhập, chọn "con" qua cookie HMAC; `studentId` không lên URL; mọi truy cập verify `parentUserId` server-side.
- **Hệ quả**: ✅ đơn giản + an toàn IDOR; ⚠️ cách ly portal theo `parentUserId` (không center-scope).
- **Trạng thái**: ✅ Accepted. Xem [ownership portal](/portal/bao-mat-truy-cap/).

## ADR-09 — Idempotency cho webhook, payment, convert
- **Bối cảnh**: webhook bị gửi lại; double-click confirm/convert.
- **Quyết định**: bảng `IdempotencyKey` (ghi trong cùng transaction) + race guard `updateMany where status=PENDING`.
- **Hệ quả**: ✅ chống nhân đôi tiền/lead; ⚠️ FE phải gửi key ổn định.
- **Trạng thái**: ✅ Accepted. Xem [thanh toán](/sis-finance/thanh-toan-bien-lai/) · [convert](/crm/convert/).

## ADR-10 — Sổ cái tài chính bất biến
- **Bối cảnh**: cần vết kiểm toán tiền không thể sửa.
- **Quyết định**: `Payment` không sửa — điều chỉnh/hoàn tạo bản ghi mới `adjustmentOfId` (Payment âm); biên lai `VOID` khi REJECTED; optimistic lock `updatedAt`.
- **Hệ quả**: ✅ audit-friendly; ⚠️ tổng hợp phải cộng cả bản ghi điều chỉnh.
- **Trạng thái**: ✅ Accepted. Xem [hoàn phí & công nợ](/sis-finance/hoan-phi-cong-no/).

## ADR-11 — Snapshot bất biến lúc "chốt"
- **Bối cảnh**: giá khoá học & học bạ có thể đổi sau; cần giá trị tại thời điểm cam kết.
- **Quyết định**: ghi snapshot giá (4 field) vào `Enrollment` lúc convert; ghi `publishedSnapshot` vào `ReportCard` lúc PUBLISHED (portal đọc snapshot, không tính lại).
- **Hệ quả**: ✅ ổn định, chống đổi-ngược; ⚠️ thay đổi nguồn không tự cập nhật bản đã chốt.
- **Trạng thái**: ✅ Accepted.

## ADR-12 — Tách thư viện UI theo site
- **Bối cảnh**: marketing cần "wow" animation; admin cần gọn + nhanh.
- **Quyết định**: Magic UI + Framer Motion **client-only**; Recharts **admin-only**; ESLint chặn cross-import.
- **Hệ quả**: ✅ giữ performance budget mỗi site; ⚠️ không workaround ESLint.
- **Trạng thái**: ✅ Accepted.

## ADR-13 — Vô hiệu phiên tức thì (tokenVersion)
- **Bối cảnh**: disable/xóa user phải có hiệu lực ngay, không chờ token hết hạn.
- **Quyết định**: kiểm `isActive` + `tokenVersion` + `deletedAt` mỗi request `/admin/*`; bump `tokenVersion` để đá toàn bộ phiên.
- **Hệ quả**: ✅ kiểm soát phiên realtime; ⚠️ 1 DB query/request admin (chấp nhận được).
- **Trạng thái**: ✅ Accepted. Xem [xác thực & phiên](/auth/xac-thuc-phien/).

## ADR-14 — Site giáo viên riêng `giaovien.satarobo.vn` (đảo quyết định Doc 15 §0)
- **Bối cảnh**: Doc 15 §0 từng **loại** "teacher domain riêng" khỏi scope (GV làm việc trên admin theo role). Phiếu BGĐ **câu 7** (ký 04/07/2026) duyệt lại: làm site giáo viên riêng.
- **Quyết định**: **đảo quyết định cũ** — route group `app/(teacher)/teacher/` phục vụ host `giaovien.satarobo.vn`, định tuyến qua `decideRoute()` (không sửa `proxy.ts` rule); rollout **2-phase** bằng flag `TEACHER_SITE_ENABLED` (OFF = hành vi cũ y nguyên). **Flip mặc định ON 10/07/2026** sau khi site GV đủ ~13+ route dữ liệu thật (lịch dạy, điểm danh 6 nhãn, bảng công, giao bài, tài liệu, học bạ, Trial…).
- **Hệ quả**: ✅ GV thuần đăng nhập `admin.satarobo.vn` được chuyển sang site GV (GV kiêm nhiệm vẫn ở admin); UI production = bản port batch 1–4 (🚧 reskin TeachUI nằm trên nhánh `feat/teacher-ui-teachui`, chưa merge); có job CI `e2e-teacher` gác. ⚠️ Rollback = đặt env `TEACHER_SITE_ENABLED="false"` trên Vercel + redeploy (không cần revert code).
- **Trạng thái**: ✅ Accepted — flip ON 10/07/2026. Xem [định tuyến host](/auth/dinh-tuyen-host/).

## ADR-15 — Vercel Git auto-deploy là nguồn deploy duy nhất (bỏ job deploy Actions)
- **Bối cảnh**: tồn tại 2 đường deploy song song (Vercel Git-integration + job `deploy` trong GitHub Actions dùng `vercel build/deploy --prebuilt`) → deploy trùng, khó lần vết; 02/07/2026 dính deploy Error transient.
- **Quyết định**: **gỡ job deploy khỏi Actions** (03/07/2026, commit `de3484d`) — deploy code do **Vercel Git-integration** tự lo khi push `main`. GitHub Actions chỉ còn: CI (`ci.yml`, 7 job) + `deploy.yml` thu gọn thành **migrate-only** (`prisma migrate deploy` lên Supabase prod, guard fail sớm khi thiếu secret `PROD_DATABASE_URL`/`PROD_DIRECT_URL`) + các workflow vận hành DB chạy tay (migrate-status read-only, seed RolePermission v2, seed EmailTemplates, shadow-report, patch UserOrgRole). Feature flag set trong **Vercel Project env**, không inject từ Actions.
- **Hệ quả**: ✅ một nguồn deploy duy nhất, hết deploy trùng; schema prod luôn migrate trước khi bản build mới chạy. ⚠️ Actions không còn kiểm soát thời điểm deploy — rollback code = revert/redeploy qua Vercel.
- **Trạng thái**: ✅ Accepted (03/07/2026). Xem [Deployment](/trien-khai/deployment/).
