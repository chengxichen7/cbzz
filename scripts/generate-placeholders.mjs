// Generates simple SVG placeholder product images into public/images/products/.
// 生成占位商品图。换成真实商品图后可以删除本脚本和 public/images/products/*.svg。
// Usage: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "public", "images", "products");
mkdirSync(out, { recursive: true });

const items = [
  ["linen-throw-blanket", "#e9e1d4", "#c9b79c", "throw"],
  ["ceramic-pour-over-set", "#ece8e1", "#8a7f72", "pour"],
  ["full-grain-leather-wallet", "#efe3d3", "#9b6a3f", "wallet"],
  ["soy-candle-cedar", "#e6e4dc", "#7b5b3a", "candle"],
  ["acacia-serving-board", "#efe7da", "#a47148", "board"],
  ["waxed-canvas-tote", "#e3e5dc", "#5f6b4e", "tote"],
  ["stoneware-mug-set", "#e8e6e3", "#6f7d86", "mug"],
  ["brass-key-ring", "#efe8d6", "#b08d3c", "key"],
];

const shapes = {
  throw: (c) => `<rect x="230" y="250" width="340" height="300" rx="18" fill="${c}"/><path d="M230 330h340M230 410h340M230 490h340" stroke="#fff" stroke-opacity=".35" stroke-width="6"/><rect x="230" y="250" width="340" height="300" rx="18" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="4"/>`,
  pour: (c) => `<path d="M300 260h200l-60 110h-80z" fill="${c}"/><rect x="290" y="380" width="220" height="190" rx="40" fill="${c}" fill-opacity=".55"/><rect x="290" y="470" width="220" height="100" rx="40" fill="${c}" fill-opacity=".8"/>`,
  wallet: (c) => `<rect x="250" y="300" width="300" height="210" rx="22" fill="${c}"/><rect x="250" y="300" width="300" height="80" rx="22" fill="#000" fill-opacity=".12"/><path d="M270 490h260" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-dasharray="10 8"/>`,
  candle: (c) => `<rect x="300" y="320" width="200" height="240" rx="26" fill="${c}"/><rect x="330" y="400" width="140" height="90" rx="8" fill="#fff" fill-opacity=".75"/><path d="M400 270c-18 22-18 38 0 48 18-10 18-26 0-48z" fill="#e0a44a"/><rect x="397" y="310" width="6" height="14" fill="#333"/>`,
  board: (c) => `<rect x="200" y="330" width="360" height="170" rx="40" fill="${c}"/><rect x="560" y="390" width="70" height="50" rx="20" fill="${c}"/><circle cx="605" cy="415" r="10" fill="#efe7da"/><path d="M240 380c80-15 200 15 290 0M240 440c80-15 200 15 290 0" stroke="#000" stroke-opacity=".1" stroke-width="4" fill="none"/>`,
  tote: (c) => `<path d="M330 330c0-90 140-90 140 0" stroke="#6b4a2e" stroke-width="16" fill="none"/><path d="M250 330h300l-20 250h-260z" fill="${c}"/><rect x="250" y="330" width="300" height="30" fill="#000" fill-opacity=".12"/>`,
  mug: (c) => `<rect x="210" y="320" width="170" height="210" rx="24" fill="${c}"/><path d="M380 370c55 0 55 110 0 110" stroke="${c}" stroke-width="20" fill="none"/><rect x="430" y="300" width="170" height="230" rx="24" fill="${c}" fill-opacity=".75"/><path d="M600 360c55 0 55 110 0 110" stroke="${c}" stroke-opacity=".75" stroke-width="20" fill="none"/>`,
  key: (c) => `<circle cx="400" cy="370" r="90" stroke="${c}" stroke-width="22" fill="none"/><rect x="385" y="460" width="30" height="120" rx="10" fill="${c}"/><rect x="415" y="530" width="40" height="18" rx="4" fill="${c}"/><rect x="415" y="558" width="28" height="18" rx="4" fill="${c}"/>`,
};

for (const [slug, bg, accent, shape] of items) {
  for (const [i, angle] of [[1, 0], [2, 1]]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
<defs><linearGradient id="g" x1="0" y1="${angle}" x2="1" y2="${1 - angle}"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
<rect width="800" height="800" fill="url(#g)"/>
<ellipse cx="400" cy="${i === 1 ? 600 : 610}" rx="${i === 1 ? 230 : 260}" ry="26" fill="#000" fill-opacity=".06"/>
<g transform="${i === 2 ? "translate(400 400) scale(1.18) rotate(-6) translate(-400 -400)" : ""}">${shapes[shape](accent)}</g>
<text x="400" y="740" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="4" fill="#000" fill-opacity=".25">PLACEHOLDER IMAGE</text>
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
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000"><defs><linearGradient id="h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#h)"/><circle cx="1180" cy="420" r="260" fill="#fff" fill-opacity=".18"/><rect x="980" y="560" width="420" height="260" rx="30" fill="#fff" fill-opacity=".14"/><circle cx="300" cy="860" r="180" fill="#000" fill-opacity=".05"/></svg>`,
  );
hero("hero.svg", "#cdbfa8", "#8d9a84");
hero("about.svg", "#b9a48a", "#e7dfd2");
console.log("Placeholders written to", out);
