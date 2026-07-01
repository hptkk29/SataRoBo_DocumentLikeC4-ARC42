// Rehype plugin: tự thêm `base` vào mọi link/asset nội bộ tuyệt đối trong Markdown.
//
// Vì sao cần: Astro/Starlight chỉ tự thêm `base` cho link do nó sinh ra (nav, logo…),
// KHÔNG đụng tới link tuyệt đối viết tay trong Markdown như [x](/crm/tong-quan/).
// Khi deploy GitHub Pages dạng project page (site nằm trong /<repo>/), các link đó
// trỏ về gốc domain → 404. Plugin này quét AST HTML sau khi render Markdown và
// thêm tiền tố base cho href/src bắt đầu bằng "/" (bỏ qua "//", link ngoài, đã có base).
//
// Idempotent: chạy nhiều lần không nhân đôi tiền tố.

/** @param {{ base?: string }} [opts] */
export default function rehypeBaseLinks(opts = {}) {
  const raw = opts.base || "/";
  // Chuẩn hoá: bỏ dấu "/" cuối để ghép chuỗi sạch. "/" (root) → "" (không cần thêm gì).
  const prefix = raw === "/" ? "" : raw.replace(/\/+$/, "");
  const attrs = ["href", "src"];

  return (tree) => {
    if (!prefix) return; // deploy ở gốc: không cần làm gì
    walk(tree);
  };

  function walk(node) {
    if (node && node.type === "element" && node.properties) {
      for (const attr of attrs) {
        const val = node.properties[attr];
        if (
          typeof val === "string" &&
          val.startsWith("/") &&
          !val.startsWith("//") &&           // bỏ qua protocol-relative (//cdn...)
          !val.startsWith(prefix + "/") &&   // đã có base rồi
          val !== prefix
        ) {
          node.properties[attr] = prefix + val;
        }
      }
    }
    if (node && node.children) {
      for (const child of node.children) walk(child);
    }
  }
}
