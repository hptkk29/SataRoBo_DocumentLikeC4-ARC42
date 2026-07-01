/**
 * Validate mọi sơ đồ Mermaid trong docs (er/flowchart/sequence/state...).
 * Mermaid render client-side nên `astro build` KHÔNG bắt lỗi cú pháp diagram —
 * script này parse headless (jsdom + mermaid.parse) để chặn lỗi trước khi deploy.
 *   npm run check:mermaid
 */
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!DOCTYPE html><body></body>", { pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;

const { default: mermaid } = await import("mermaid");
mermaid.initialize({ startOnLoad: false });

const root = "src/content/docs";
function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(d, e.name);
    return e.isDirectory() ? walk(p) : (/\.(mdx?|md)$/.test(e.name) ? [p] : []);
  });
}

let total = 0, failed = 0;
for (const f of walk(root)) {
  const rel = f.split("docs")[1].slice(1).split(path.sep).join("/");
  const blocks = [...fs.readFileSync(f, "utf8").matchAll(/```mermaid\n([\s\S]*?)```/g)].map((m) => m[1]);
  for (let i = 0; i < blocks.length; i++) {
    total++;
    try {
      await mermaid.parse(blocks[i]);
    } catch (e) {
      failed++;
      console.error(`✗ ${rel} (mermaid block #${i + 1}): ${String(e.message || e).split("\n")[0]}`);
    }
  }
}

console.log(`\nMermaid: ${total} block, ${failed} lỗi.`);
process.exit(failed > 0 ? 1 : 0);
