---
title: Giới thiệu hệ thống
description: Sata Robo VN là gì, ai dùng, gồm những phân hệ nào.
sidebar:
  order: 1
---

## Sata Robo VN là gì

Brand hub + Admin CMS + Portal phụ huynh + Site giáo viên cho **Công ty CP Công nghệ Giáo dục Sata Robo** (Đà Nẵng).
Một app **Next.js 16** phục vụ **4 site / 4 tên miền**:

| Site | Tên miền | Đối tượng |
|---|---|---|
| Public | `satarobo.vn` | Khách, phụ huynh tìm hiểu khóa học |
| Admin | `admin.satarobo.vn` | Nhân viên vận hành (8 vai trò staff) |
| Portal | `hocvien.satarobo.vn` | Phụ huynh đã đăng ký |
| Site Giáo viên | `giaovien.satarobo.vn` | Giáo viên — GV thuần đăng nhập admin được chuyển sang đây ([chi tiết](/teacher/tong-quan/)) |

> Ngoài ra còn host tĩnh `sale.satarobo.vn` (form nhập liệu Sale → MISA AMIS CRM, không auth) — xem [Định tuyến host × role](/auth/dinh-tuyen-host/).

## Các phân hệ chính

- **Public** — trang thương hiệu, khóa học, vinh danh, tin tức, tuyển dụng, liên hệ.
- **Admin (CMS)** — quản trị lead, học viên, lớp học, nhân sự, tài chính, marketing.
- **CRM** — tuyển sinh Messenger-first theo phễu SR.QD.217.
- **LMS** — vận hành đào tạo offline (Sata 1–8 + Combo 1&2), điểm danh, SCORM.
- **Portal phụ huynh** — hồ sơ con, bài thi, yêu cầu, lịch học.
- **Site Giáo viên** — khu làm việc riêng của GV: lịch dạy, điểm danh, nhận xét, giao bài & chấm, Trial, học bạ, bảng công.
- **SIS / Finance** — học viên, enrollment, hóa đơn, thanh toán.

:::tip[Nguồn sự thật kiến trúc]
Tài liệu này là **lớp trình bày trực quan**. Nguồn kiến trúc đúng nhất vẫn là Doc 15 — *Final Architecture Blueprint* trong repo `satarobo-vn`.
:::

> 🚧 **TODO:** bổ sung sơ đồ tổ chức (HO + CS1 + CS2) và mục tiêu sản phẩm.
