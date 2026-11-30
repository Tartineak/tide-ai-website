// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // 域名确定后填写，例如 'https://www.your-domain.com'（用于生成规范链接和站点地图）
  // site: 'https://www.your-domain.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
