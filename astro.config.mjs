// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // 正式域名：用于生成规范链接（canonical）和站点地图。换域名时这里和 src/site.config.ts 的 url 一起改
  site: 'https://tideai.com.cn',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  // 站点地图（sitemap-index.xml），方便百度、谷歌收录；404 页不收录
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // 首屏 3D（three.js）是单独按需加载的文件，体积大是预期的
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
