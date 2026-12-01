// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // 域名确定后填写，例如 'https://www.your-domain.com'（用于生成规范链接和站点地图）
  // site: 'https://www.your-domain.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  // 首屏 3D（three.js）是单独按需加载的文件，体积大是预期的
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
