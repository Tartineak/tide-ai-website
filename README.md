# Tide AI 官网（第一版）

中英双语公司官网：首页（业务、案例、技术、愿景、加入、联系）+ 数据贡献者招募页。

| 页面 | 中文 | 英文 |
|---|---|---|
| 首页 | `/` | `/en/` |
| 招募页 | `/join/` | `/en/join/` |

## 本地预览

需要 Node.js（已装在 `D:\ClaudeWork\tools\nodejs`，并已加入 PATH）。在本文件夹打开终端：

```powershell
npm run dev
```

然后浏览器打开 http://localhost:4321 。改完文件保存，页面会自动刷新。

## 最常改的地方

| 想改什么 | 改哪个文件 |
|---|---|
| 邮箱、电话、微信、飞书报名表链接 | `src/site.config.ts` |
| 中文文案 | `src/i18n/zh.ts` |
| 英文文案 | `src/i18n/en.ts`（结构要和中文保持一致） |
| 3D 案例图片 | `src/assets/cases/`（同名替换即可，构建时自动压缩） |
| 数据看板（真实数字） | `src/site.config.ts` 里的 `stats`，填了才显示 |
| 观点文章正文 | `src/pages/insights/*.astro`（英文在 `src/pages/en/insights/`）；标题和摘要在文案文件的 `insights.articles` |
| Logo | `src/components/Logo.astro`、`public/favicon.svg`（目前是临时标志） |
| 颜色、字体 | `src/styles/global.css` 顶部的 `:root` |

## 构建与上线

```powershell
npm run build
```

生成的 `dist/` 文件夹就是整个网站（纯静态文件）。正式域名：**https://tideai.com.cn**（写在 `astro.config.mjs` 的 `site` 和 `src/site.config.ts` 的 `url`，换域名时两处一起改，`public/robots.txt` 和 `deploy/Caddyfile` 里的域名也要改）。

### 部署到香港服务器（`deploy/` 文件夹）

- `Caddyfile`：网页服务器 Caddy 的配置，会自动申请和续期 HTTPS 证书；`www` 自动跳转到主域名
- `setup-server.sh`：服务器一次性初始化（装 Caddy、放配置、建网站目录），适用于 Ubuntu
- `deploy.ps1`：一键部署（本机构建 → 打包上传 → 整体替换线上文件）

准备：腾讯云控制台里 ① 域名解析加两条 A 记录（`@` 和 `www` 都指向服务器公网 IP）；② 服务器“防火墙”放行 TCP 80、443。

```powershell
# 第一次（会先装好 Caddy）
powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1 -Server 服务器IP -Key $HOME\.ssh\你的密钥.pem -Setup
# 以后每次改完网站
powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1 -Server 服务器IP -Key $HOME\.ssh\你的密钥.pem
```

## 待补充

- [ ] 邮箱 / 电话 / 微信（`src/site.config.ts`），目前页面显示“即将公布”
- [ ] 语言采集、后训练数据的业务细节（目前是通用描述，待对照资料修改）
- [ ] 数据看板的真实数字（`stats`），例如累计交付量、语音小时数、服务的模型团队数量、贡献者人数
- [ ] 确认“我们的故事”“五道质检关”和 3 篇观点文章的说法与实际一致
- [ ] 确认新增文案与实际一致：“合作流程”“客户常见问题”（计价方式、保密做法、能否小规模试点）、“行业场景”（覆盖的行业）、招募页新增的两个岗位要求
- [ ] 正式 Logo
- [ ] 愿景里的路线图（“2027 年初 成立”等）请确认是否对外公开
- [ ] 招募页的结算规则（“首个任务即正式任务”“未通过验收不计费”）请确认与实际一致
- [x] 域名 tideai.com.cn、站点地图（`/sitemap-index.xml`）、robots.txt
- [ ] 上线后：确认 HTTPS 生效；在百度搜索资源平台、Google Search Console 提交站点地图

## 已定的规则（别随手改）

- **客户名称**：只写“头部互联网大厂”和“多家 SOTA 级大模型公司”，不点名、不放 Logo（`showClientNames: false`）。需要客户书面同意才能改。
- **3D 案例图**：来自“户型 3D Blender 交付”，已确认可公开展示。
- **保密**：客户需求文档（含保密声明）里的数量、单价、模型名、项目代号等一律不上网站；网站只用通用描述。
- **招募页**必须保留“不收取任何费用”的承诺，以和网上的兼职骗局区分开。

## 技术构成

| 组件 | 用途 | 许可证 |
|---|---|---|
| [Astro](https://astro.build) 7 | 网站框架，输出纯静态页面 | MIT |
| [GSAP](https://gsap.com) 3 | 滚动与文字动效 | GSAP 标准免费许可（可商用） |
| [Lenis](https://github.com/darkroomengineering/lenis) | 平滑滚动 | MIT |
| Instrument Serif / Geist / Geist Mono / Noto Serif SC | 字体（本地托管，不依赖谷歌，国内可用） | SIL OFL 1.1 |
| Simplex noise（Ashima Arts） | 首屏潮汐着色器 | MIT |

动效都可以一键暂停（首屏右下角、页脚），并且尊重系统的“减少动态效果”设置。
