// Generates simple SVG placeholder product images into public/images/products/.
// 生成占位商品图。换成真实商品图后可以删除本脚本和 public/images/products/*.svg。
// Usage: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "public", "images", "products");
mkdirSync(out, { recursive: true });

const items = [
  ["suzhou-silk-embroidery-koi", "#2a2219", "#c8553d", "embroidery"],
  ["miao-indigo-batik-table-runner", "#171c26", "#3f6ea8", "batik"],
  ["nantong-blue-calico-scarf", "#181e28", "#4a79b8", "calico"],
  ["jingdezhen-blue-white-tea-cups", "#1a1d24", "#2a4f8f", "cups"],
  ["longquan-celadon-tea-bowl", "#1a221d", "#8fb3a0", "bowl"],
  ["jian-ware-tenmoku-tea-bowl", "#221a14", "#4a3328", "jian"],
  ["chinese-paper-cut-art", "#261a16", "#b3261e", "papercut"],
  ["fenshui-oil-paper-umbrella", "#261c16", "#c0392b", "umbrella"],
  ["beijing-cloisonne-vase", "#161f21", "#1b8a8f", "vase"],
  ["cloisonne-bangle", "#1f1d17", "#1b8a8f", "bangle"],
];

const shapes = {
  embroidery: (c) => `<circle cx="400" cy="400" r="190" fill="#fffaf2" stroke="#8a6a45" stroke-width="16"/><path d="M330 430c40-60 120-60 150-10-40 10-60 40-150 10z" fill="${c}"/><path d="M470 420l45-30v60z" fill="${c}"/><circle cx="350" cy="420" r="5" fill="#222"/><path d="M380 330c20-40 60-40 70 0-30-10-50-10-70 0z" fill="#e8a0a8"/><path d="M300 500q100 30 200 0" stroke="#7fa88b" stroke-width="6" fill="none"/>`,
  batik: (c) => `<rect x="160" y="300" width="480" height="200" rx="6" fill="${c}"/><g fill="none" stroke="#f3f5f8" stroke-width="5"><circle cx="270" cy="400" r="50"/><circle cx="270" cy="400" r="25"/><circle cx="530" cy="400" r="50"/><circle cx="530" cy="400" r="25"/><path d="M360 400c20-40 60-40 80 0s60 40 80 0"/></g><path d="M160 320h480M160 480h480" stroke="#f3f5f8" stroke-width="3" stroke-dasharray="6 8"/>`,
  calico: (c) => `<path d="M220 240h360v360c-60-30-120 30-180 0s-120 30-180 0z" fill="${c}"/><g fill="#f3f5f8">${[0,1,2].map(r=>[0,1,2].map(k=>`<circle cx="${290+k*110}" cy="${310+r*100}" r="16"/><circle cx="${290+k*110}" cy="${285+r*100}" r="8"/><circle cx="${290+k*110}" cy="${335+r*100}" r="8"/><circle cx="${265+k*110}" cy="${310+r*100}" r="8"/><circle cx="${315+k*110}" cy="${310+r*100}" r="8"/>`).join("")).join("")}</g>`,
  cups: (c) => `<path d="M200 380h170l-20 150h-130z" fill="#fbfcfe" stroke="#d6dbe3" stroke-width="3"/><path d="M430 380h170l-20 150h-130z" fill="#fbfcfe" stroke="#d6dbe3" stroke-width="3"/><path d="M215 420c30-25 60 25 90 0s40-10 50 5M445 420c30-25 60 25 90 0s40-10 50 5" stroke="${c}" stroke-width="7" fill="none"/><circle cx="285" cy="470" r="18" fill="${c}"/><circle cx="515" cy="470" r="18" fill="${c}"/><path d="M200 395h170M430 395h170" stroke="${c}" stroke-width="3"/>`,
  bowl: (c) => `<path d="M220 380h360c0 110-80 180-180 180s-180-70-180-180z" fill="${c}"/><ellipse cx="400" cy="380" rx="180" ry="30" fill="#a9c8b6"/><ellipse cx="400" cy="380" rx="150" ry="20" fill="#7ea590"/><rect x="350" y="555" width="100" height="22" rx="6" fill="#b99b7a"/>`,
  jian: (c) => `<path d="M230 370h340c0 120-70 190-170 190s-170-70-170-190z" fill="${c}"/><ellipse cx="400" cy="370" rx="170" ry="30" fill="#2a1d17"/><g stroke="#b07a4a" stroke-width="2" opacity=".7">${Array.from({length:14},(_,i)=>`<path d="M${250+i*22} 385 l${8 - i} 120"/>`).join("")}</g><path d="M230 370c10-12 330-12 340 0" stroke="#7a4a2a" stroke-width="6" fill="none"/><rect x="355" y="555" width="90" height="20" rx="5" fill="#8a6a55"/>`,
  papercut: (c) => `<rect x="230" y="230" width="340" height="340" fill="#fff8ee" stroke="#6b4a2e" stroke-width="18"/><g fill="${c}"><circle cx="400" cy="400" r="110"/></g><g fill="#fff8ee"><circle cx="400" cy="400" r="30"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<ellipse cx="${400+65*Math.cos(a)}" cy="${400+65*Math.sin(a)}" rx="22" ry="12" transform="rotate(${i*45} ${400+65*Math.cos(a)} ${400+65*Math.sin(a)})"/>`}).join("")}</g>`,
  umbrella: (c) => `<path d="M170 420a230 230 0 0 1 460 0z" fill="${c}"/><g stroke="#f6d7b0" stroke-width="2" opacity=".8">${Array.from({length:9},(_,i)=>`<path d="M400 190L${170+i*57.5} 420"/>`).join("")}</g><circle cx="320" cy="330" r="14" fill="#f7c6cf"/><circle cx="350" cy="300" r="10" fill="#f7c6cf"/><circle cx="480" cy="350" r="12" fill="#f7c6cf"/><path d="M400 190v400" stroke="#6b4a2e" stroke-width="10"/><path d="M400 590q0 30-25 30" stroke="#6b4a2e" stroke-width="10" fill="none"/>`,
  vase: (c) => `<path d="M360 220h80v40c0 30 90 60 90 170s-50 150-130 150-130-40-130-150 90-140 90-170z" fill="${c}"/><rect x="350" y="210" width="100" height="18" rx="4" fill="#c9a440"/><rect x="330" y="570" width="140" height="16" rx="4" fill="#c9a440"/><g fill="none" stroke="#c9a440" stroke-width="4"><circle cx="400" cy="440" r="55"/><path d="M345 440c20-30 90-30 110 0M345 440c20 30 90 30 110 0"/></g><circle cx="400" cy="440" r="18" fill="#c8553d"/>`,
  bangle: (c) => `<ellipse cx="400" cy="420" rx="180" ry="120" fill="none" stroke="#c9a440" stroke-width="56"/><ellipse cx="400" cy="420" rx="180" ry="120" fill="none" stroke="${c}" stroke-width="40"/><g fill="#c8553d">${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<circle cx="${400+180*Math.cos(a)}" cy="${420+120*Math.sin(a)}" r="9"/>`}).join("")}</g>`,
};

for (const [slug, bg, accent, shape] of items) {
  for (const [i, angle] of [[1, 0], [2, 1]]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
<defs><linearGradient id="g" x1="0" y1="${angle}" x2="1" y2="${1 - angle}"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#0d0c0a"/></linearGradient></defs>
<rect width="800" height="800" fill="url(#g)"/>
<ellipse cx="400" cy="${i === 1 ? 600 : 610}" rx="${i === 1 ? 230 : 260}" ry="26" fill="#000" fill-opacity=".45"/>
<g transform="${i === 2 ? "translate(400 400) scale(1.18) rotate(-6) translate(-400 -400)" : ""}">${shapes[shape](accent)}</g>
<text x="400" y="740" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="4" fill="#f1ebdf" fill-opacity=".25">PLACEHOLDER IMAGE</text>
</svg>`;
    writeFileSync(join(out, `${slug}-${i}.svg`), svg);
  }
}

// Hero / about imagery
const imgDir = join(process.cwd(), "public", "images");
mkdirSync(imgDir, { recursive: true });
const hero = (name, a, b) =>
  writeFileSync(
    join(imgDir, name),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000"><defs><linearGradient id="h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#h)"/><circle cx="1180" cy="420" r="260" fill="#c9a553" fill-opacity=".12"/><rect x="980" y="560" width="420" height="260" rx="30" fill="#8fb3a0" fill-opacity=".1"/><circle cx="300" cy="860" r="180" fill="#000" fill-opacity=".05"/></svg>`,
  );
hero("hero.svg", "#e8d9c4", "#a8322d");
hero("about.svg", "#1f2a24", "#3b2e22");
console.log("Placeholders written to", out);
