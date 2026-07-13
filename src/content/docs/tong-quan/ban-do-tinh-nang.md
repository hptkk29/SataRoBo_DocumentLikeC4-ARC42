---
title: Bản đồ tính năng
description: Liệt kê các tính năng theo phân hệ, mỗi tính năng trỏ tới trang chi tiết.
sidebar:
  order: 3
---

Bảng điều hướng nhanh tới từng tính năng. Ô **🚧** = trang skeleton, sẽ bổ sung chi tiết.

## Theo phân hệ

| Phân hệ | Tính năng | Trạng thái |
|---|---|---|
| **Auth** | Login chung + định tuyến host × role | [🚧 trang](/auth/dinh-tuyen-host/) |
| **Auth** | 9 Roles & ma trận quyền (147 action) | [🚧 trang](/auth/phan-quyen-v1/) |
| **Auth** | RBAC động (OrgUnit + scopedDb) | [🚧 trang](/auth/rbac-v2/) |
| **Admin** | Dashboard, leads, honors, nhân sự… | [🚧 trang](/admin/tong-quan/) |
| **CRM** | Phễu lead SR.QD.217 | [🚧 trang](/crm/phieu-lead/) |
| **LMS** | Lớp offline, điểm danh, học bù, SCORM | [🚧 trang](/lms/luong-hoc/) |
| **Portal** | Hồ sơ, bài thi, yêu cầu, lịch học | [🚧 trang](/portal/tong-quan/) |
| **Site Giáo viên** | `giaovien.satarobo.vn` — lịch dạy, điểm danh 6 nhãn, nhận xét, chấm bài, học bạ, bảng công (**13 trang trên production**, flag `TEACHER_SITE_ENABLED` mặc định ON; 🚧 reskin TeachUI + Trial rubric 8.0 + Giao bài trên nhánh chưa merge) | [trang](/teacher/tong-quan/) |
| **SIS/Finance** | Enrollment, invoice, payment | [🚧 trang](/sis-finance/tong-quan/) |

## Kiến trúc tham chiếu

| Chủ đề | Trang |
|---|---|
| C4 Model (Context → Code) | [/kien-truc/c4/](/kien-truc/c4/) |
| arc42 (12 chương) | [/kien-truc/arc42/](/kien-truc/arc42/) |
| Quyết định kiến trúc (ADR) | [/kien-truc/adr/](/kien-truc/adr/) |
| Deployment (Vercel) | [/trien-khai/deployment/](/trien-khai/deployment/) |
| Docker & Container | [/trien-khai/docker/](/trien-khai/docker/) |
