// 生成全站背景用的星尘贴图（可平铺的 SVG），输出到 public/textures/stardust.svg
// 用法（在项目根目录）：node tools/make-stardust.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const SIZE = 640;
const COUNT = 70;
let seed = 20270101;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const dots = [];
for (let i = 0; i < COUNT; i++) {
  const x = (rand() * SIZE).toFixed(1);
  const y = (rand() * SIZE).toFixed(1);
  const big = rand() > 0.9;
  const r = (big ? 0.9 + rand() * 0.6 : 0.35 + rand() * 0.45).toFixed(2);
  const o = (big ? 0.55 + rand() * 0.3 : 0.18 + rand() * 0.34).toFixed(2);
  const fill = rand() > 0.8 ? '#9eeef1' : '#e8eeec';
  dots.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" fill-opacity="${o}"/>`);
}
mkdirSync('public/textures', { recursive: true });
writeFileSync('public/textures/stardust.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">${dots.join('')}</svg>\n`);
console.log(`stardust.svg: ${COUNT} stars`);
