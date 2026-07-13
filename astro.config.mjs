// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import mermaid from "astro-mermaid";
import rehypeBaseLinks from "./scripts/rehype-base-links.mjs";

// Deploy GitHub Pages dạng project page: https://hptkk29.github.io/SataRoBo_DocumentLikeC4-ARC42/
// → PHẢI đặt site + base khớp đúng tên repo (phân biệt hoa/thường) để CSS/JS load đúng đường dẫn.
const BASE = "/SataRoBo_DocumentLikeC4-ARC42";

export default defineConfig({
  site: "https://hptkk29.github.io",
  base: BASE,
  // Link tuyệt đối viết tay trong Markdown ([x](/crm/...)) không được Astro tự thêm base
  // → dùng rehype plugin thêm base cho chúng, tránh 404 khi deploy trong subpath.
  markdown: {
    rehypePlugins: [[rehypeBaseLinks, { base: BASE }]],
  },
  integrations: [
    // astro-mermaid PHẢI đứng trước starlight
    mermaid({ theme: "default", autoTheme: true }),
    starlight({
      title: "Sata Robo — Tài liệu kiến trúc",
      description:
        "Tài liệu hệ thống Sata Robo VN theo mô hình C4 + arc42: luồng tổng quát, login phân quyền, Admin, CRM, LMS, Portal.",
      locales: {
        root: { label: "Tiếng Việt", lang: "vi" },
      },
      social: [
        // { icon: "github", label: "GitHub", href: "https://github.com/..." },
      ],
      sidebar: [
        {
          label: "🏠 Tổng quan",
          items: [
            { label: "Giới thiệu hệ thống", slug: "tong-quan/gioi-thieu" },
            { label: "Luồng tổng quát hệ thống", slug: "tong-quan/luong-tong-quat" },
            { label: "Luồng chạy hệ thống (DB→BE→API→FE)", slug: "tong-quan/luong-chay-he-thong" },
            { label: "Bản đồ tính năng", slug: "tong-quan/ban-do-tinh-nang" },
            { label: "Bối cảnh hệ thống (C4 L1)", slug: "tong-quan/boi-canh" },
          ],
        },
        {
          label: "📊 Scope & Tiến độ dự án",
          items: [
            { label: "Bảng điều khiển tiến độ", slug: "scope/tong-quan" },
            { label: "Tiến độ theo module", slug: "scope/tien-do-module" },
            { label: "Tồn đọng & Rủi ro", slug: "scope/ton-dong-rui-ro" },
            { label: "Kế hoạch triển khai", slug: "scope/ke-hoach" },
            { label: "Chi phí & Ngân sách", slug: "scope/chi-phi" },
          ],
        },
        {
          label: "🔐 Đăng nhập & Phân quyền",
          items: [
            { label: "Tổng quan Auth & RBAC", slug: "auth/tong-quan" },
            { label: "Xác thực & Phiên", slug: "auth/xac-thuc-phien" },
            { label: "Định tuyến host × role", slug: "auth/dinh-tuyen-host" },
            { label: "Phân quyền v1 (matrix tĩnh)", slug: "auth/phan-quyen-v1" },
            { label: "RBAC động v2 (OrgUnit)", slug: "auth/rbac-v2" },
            { label: "scopedDb — Cách ly cơ sở", slug: "auth/scoped-db" },
          ],
        },
        {
          label: "🛠️ Admin (CMS)",
          items: [
            { label: "Tổng quan Admin", slug: "admin/tong-quan" },
            { label: "CRM & Tuyển sinh", slug: "admin/crm-tuyen-sinh" },
            { label: "Học viên (vòng đời)", slug: "admin/hoc-vien" },
            { label: "Lớp học & Lịch học", slug: "admin/lop-lich-hoc" },
            { label: "LMS / Học liệu", slug: "admin/lms-hoc-lieu" },
            { label: "CSKH & Phụ huynh", slug: "admin/cskh-phu-huynh" },
            { label: "Nhân sự & Giáo viên", slug: "admin/nhan-su-giao-vien" },
            { label: "Sản phẩm & Kho", slug: "admin/san-pham-kho" },
            { label: "Tài chính", slug: "admin/tai-chinh" },
            { label: "Website & Marketing", slug: "admin/website-marketing" },
            { label: "Hệ thống & Cấu hình", slug: "admin/he-thong-cau-hinh" },
            { label: "Báo cáo", slug: "admin/bao-cao" },
          ],
        },
        {
          label: "🖥️ Giao diện & UX (Admin)",
          items: [
            { label: "Tổng quan UI/UX", slug: "ux/tong-quan" },
            { label: "Đăng nhập & Dashboard", slug: "ux/login-dashboard" },
            { label: "Luồng CRM", slug: "ux/crm-flow" },
            { label: "Luồng LMS", slug: "ux/lms-flow" },
            { label: "Luồng CMS (Bảng/Form/Modal)", slug: "ux/cms-flow" },
          ],
        },
        {
          label: "🌐 Website công khai",
          items: [
            { label: "Trang & Marketing", slug: "public/tong-quan" },
            { label: "SEO & Tracking", slug: "public/seo-tracking" },
          ],
        },
        {
          label: "📞 CRM — Tuyển sinh",
          items: [
            { label: "Tổng quan CRM", slug: "crm/tong-quan" },
            { label: "Phễu SR.QD.217 & Vòng đời Lead", slug: "crm/phieu-lead" },
            { label: "Nguồn lead, Webhook & Chống trùng", slug: "crm/nguon-lead" },
            { label: "Chia & Bàn giao Lead", slug: "crm/chia-ban-giao" },
            { label: "Học thử (Trial)", slug: "crm/hoc-thu" },
            { label: "Convert → Enrollment", slug: "crm/convert" },
            { label: "Commission & Marketing ROAS", slug: "crm/commission-roas" },
          ],
        },
        {
          label: "🎓 LMS — Đào tạo",
          items: [
            { label: "Tổng quan LMS", slug: "lms/tong-quan" },
            { label: "Luồng học end-to-end", slug: "lms/luong-hoc" },
            { label: "Chương trình & Buổi học", slug: "lms/chuong-trinh-buoi-hoc" },
            { label: "Điểm danh & Học bù", slug: "lms/diem-danh-hoc-bu" },
            { label: "Bài tập, Kỹ năng & Rubric", slug: "lms/bai-tap-ky-nang" },
            { label: "SCORM Runtime & Ingest", slug: "lms/scorm" },
            { label: "Đánh giá năng lực & Học bạ", slug: "lms/danh-gia-hoc-ba" },
            { label: "Hoàn thành, Chứng chỉ & Tiến độ", slug: "lms/hoan-thanh-tien-do" },
          ],
        },
        {
          label: "👨‍👩‍👧 Portal phụ huynh",
          items: [
            { label: "Tổng quan Portal", slug: "portal/tong-quan" },
            { label: "Bảo mật & Ownership", slug: "portal/bao-mat-truy-cap" },
            { label: "Học tập (bài tập, bài thi)", slug: "portal/hoc-tap" },
            { label: "Học bạ & Tiến độ", slug: "portal/hoc-ba-tien-do" },
            { label: "Lịch học & Học phí", slug: "portal/lich-hoc-phi" },
            { label: "Yêu cầu & Tương tác", slug: "portal/yeu-cau-tuong-tac" },
            { label: "Hình ảnh & Consent", slug: "portal/hinh-anh-consent" },
          ],
        },
        {
          label: "👨‍🏫 Site Giáo viên",
          items: [
            { label: "Tổng quan Site GV", slug: "teacher/tong-quan" },
          ],
        },
        {
          label: "💰 SIS / Finance",
          items: [
            { label: "Tổng quan SIS/Finance", slug: "sis-finance/tong-quan" },
            { label: "Học viên & Sinh mã", slug: "sis-finance/hoc-vien-codegen" },
            { label: "Enrollment & Định giá", slug: "sis-finance/enrollment-pricing" },
            { label: "Đơn hàng & Trả góp", slug: "sis-finance/don-hang" },
            { label: "Thanh toán & Biên lai", slug: "sis-finance/thanh-toan-bien-lai" },
            { label: "Hoàn phí & Công nợ", slug: "sis-finance/hoan-phi-cong-no" },
          ],
        },
        {
          label: "🗄️ Cơ sở dữ liệu (ERD)",
          collapsed: true,
          items: [
            { label: "Tổng quan ERD", slug: "co-so-du-lieu/tong-quan" },
            { label: "Người dùng, Tổ chức & Nhân sự", slug: "co-so-du-lieu/erd-auth-org" },
            { label: "CRM (Lead, Trial, Commission)", slug: "co-so-du-lieu/erd-crm" },
            { label: "SIS & Finance", slug: "co-so-du-lieu/erd-sis-finance" },
            { label: "LMS (Đào tạo)", slug: "co-so-du-lieu/erd-lms" },
            { label: "Vận hành & Hệ thống", slug: "co-so-du-lieu/erd-vanhanh-hethong" },
          ],
        },
        {
          label: "🏗️ Kiến trúc tham chiếu",
          collapsed: true,
          items: [
            { label: "C4 Model (L1–L4)", slug: "kien-truc/c4" },
            { label: "arc42 (12 chương)", slug: "kien-truc/arc42" },
            { label: "Quyết định kiến trúc (ADR)", slug: "kien-truc/adr" },
          ],
        },
        {
          label: "🚀 Triển khai & Docker",
          collapsed: true,
          items: [
            { label: "Deployment (Vercel)", slug: "trien-khai/deployment" },
            { label: "Docker & Container", slug: "trien-khai/docker" },
          ],
        },
      ],
    }),
  ],
});
