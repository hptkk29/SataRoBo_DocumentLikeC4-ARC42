---
title: Luồng tổng quát hệ thống
description: Bức tranh end-to-end — từ khách truy cập, lead, tuyển sinh, học tập đến cổng phụ huynh.
sidebar:
  order: 2
---

Trang này cho **bức tranh tổng quát**. Mỗi khối sẽ được đào sâu ở các mục tính năng riêng
(Login, Admin, CRM, LMS, Portal).

## Luồng end-to-end (high level)

```mermaid
flowchart LR
    Visitor([Khách truy cập]) -->|xem khóa học| Public[Site Public<br/>satarobo.vn]
    Public -->|Messenger / form| Lead[(Lead)]

    Lead -->|CRM tuyển sinh| Admin[Admin CMS<br/>admin.satarobo.vn]
    Admin -->|convert| Enroll[(Enrollment + Học viên)]
    Enroll -->|xếp lớp| LMS[LMS — Lớp offline<br/>điểm danh / SCORM]
    Enroll -->|hóa đơn| Finance[(Finance — Invoice / Payment)]

    Parent([Phụ huynh]) -->|đăng nhập| Portal[Portal<br/>hocvien.satarobo.vn]
    LMS -->|tiến độ / điểm| Portal
    Finance -->|công nợ / biên lai| Portal

    Admin -.thông báo.-> Email[(Resend Email)]
    Admin -.sự kiện.-> Events[[DomainEvent outbox]]
```

## Diễn giải nhanh

1. **Khách → Lead:** khách vào site public, nhắn Messenger Page HO hoặc điền form → tạo **Lead**.
2. **Lead → Enrollment:** đội Sales/CSM chăm theo phễu **SR.QD.217 (L1→L2→L3)** trong Admin, convert thành **học viên + enrollment** (chặn convert nếu chưa thanh toán).
3. **Enrollment → LMS:** học viên được xếp lớp offline; giáo viên điểm danh, ghi tiến độ, đánh giá buổi (`SESSION_EVAL`); giáo án mỗi buổi là **SCORM hoặc slide PDF** trên khung trình chiếu chung (theo dõi việc **giáo viên giảng** — delivery tracking, **không** chấm điểm/nối học bạ học viên).
4. **Enrollment → Finance:** sinh hóa đơn, ghi nhận thanh toán (atomic trong transaction).
5. **Phụ huynh → Portal:** đăng nhập cổng phụ huynh xem tiến độ, điểm, công nợ, lịch học.
6. **Side-effect:** thông báo/stats/đồng bộ ngoài đi qua **DomainEvent outbox** (idempotent), không "dính chùm" inline.

:::note
Sơ đồ trên là **Mermaid** — dùng cho luồng nghiệp vụ cấp cao. Sơ đồ **C4 chính tông** (interactive, sinh từ model LikeC4) xem ở [C4 Model](/kien-truc/c4/) và [Bối cảnh hệ thống](/tong-quan/boi-canh/).
:::

:::tip[Người mới bắt đầu từ đây]
Muốn hiểu **1 request chạy qua các tầng thế nào** (DB → Backend → API → Frontend) kèm ví dụ end-to-end có thật, xem [Luồng chạy hệ thống (DB → Backend → API → Frontend)](/tong-quan/luong-chay-he-thong/).
:::
