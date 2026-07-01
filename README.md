# Sata Robo — Tài liệu kiến trúc (C4 + arc42)

Site tài liệu cho hệ thống **Sata Robo VN**, dựng bằng [Astro Starlight](https://starlight.astro.build/).
Tổ chức theo **tính năng** (Tổng quan → Login/Role → Admin → CRM → LMS → Portal), kèm lớp tham chiếu **C4** và **arc42**.

## Chạy local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # build tĩnh ra dist/
npm run preview  # xem bản build
```

> Yêu cầu: Node 18+ (đã test Node 26 / npm 11).

## Cấu trúc

```
src/content/docs/
├── index.mdx              # trang chủ
├── tong-quan/            # luồng tổng quát, bản đồ tính năng, bối cảnh C4
├── auth/                 # login routing, roles, RBAC động
├── admin/ crm/ lms/      # chi tiết theo phân hệ
├── portal/ sis-finance/
├── kien-truc/            # C4 (interactive), arc42, ADR (tham chiếu)
└── trien-khai/           # deployment Vercel, Docker
c4/satarobo.c4            # LikeC4 model — NGUỒN SỰ THẬT cho mọi sơ đồ C4
src/components/C4View.astro # nhúng 1 view C4 vào trang (<C4View view="context" />)
.github/workflows/docs.yml # CI deploy GitHub Pages
```

## Diagram

- **C4 (LikeC4)** — `c4/satarobo.c4` là model duy nhất (Context → Container → Component → drill-down + dynamic).
  Engine pure-npm (Graphviz-WASM, **không cần Java**). Render interactive (pan/zoom/drill-down) trong site.
  - `npm run diagrams` → sinh `public/likec4-views.js` (chạy tự động ở `prebuild`).
  - `npm run c4:dev` → mở studio LikeC4 để xem/sửa sơ đồ trực tiếp.
  - `npm run c4:validate` → kiểm tra cú pháp + ngữ nghĩa model.
- **Mermaid** — viết trực tiếp trong `.md`/`.mdx` cho luồng nghiệp vụ cấp cao (flow/sequence).

## Deploy GitHub Pages

1. Push lên branch `main` của repo này.
2. Repo Settings → Pages → Source = **GitHub Actions**.
3. Nếu là **project page** (`<org>.github.io/<repo>`): mở `astro.config.mjs`, bỏ comment và đặt:
   ```js
   site: "https://<org>.github.io",
   base: "/<repo>",
   ```
4. Workflow `.github/workflows/docs.yml` tự build + deploy.

## Trạng thái

Khung (skeleton) đã xong: navigation đầy đủ, build PASS, Mermaid hoạt động.
Đang bổ sung chi tiết từng tính năng (xem ô `🚧 TODO` trong từng trang).
