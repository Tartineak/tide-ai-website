// 把 assets-src/textures 里的原始星空贴图压缩成网页用的尺寸，输出到 public/textures
// 用法（在项目根目录）：node tools/prepare-textures.mjs
// 贴图来源：Solar System Scope（https://www.solarsystemscope.com/textures/），CC BY 4.0（页脚已署名）
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = 'assets-src/textures';
const out = 'public/textures';
mkdirSync(out, { recursive: true });

const jobs = [
  { from: '8k_stars_milky_way.jpg', to: 'sky-8k.jpg', width: 8192, quality: 86 },
  { from: '8k_stars_milky_way.jpg', to: 'sky-4k.jpg', width: 4096, quality: 84 },
];

for (const j of jobs) {
  const target = join(out, j.to);
  await sharp(join(src, j.from))
    .resize({ width: j.width })
    .jpeg({ quality: j.quality, progressive: true, mozjpeg: true })
    .toFile(target);
  console.log(`${j.to}  ${(statSync(target).size / 1024).toFixed(0)} KB`);
}
