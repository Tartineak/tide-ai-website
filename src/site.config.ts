/**
 * 站点全局配置：拿到真实信息后，只需要改这个文件。
 * 留空的字段，页面上会显示“即将公布”，或者自动隐藏对应按钮。
 */
export const site = {
  name: 'Tide AI',

  /** 正式域名，例如 'https://www.your-domain.com'（同时改 astro.config.mjs 里的 site） */
  url: 'https://tideai.com.cn',

  contact: {
    /** 商务邮箱，例如 'hello@your-domain.com' */
    email: 'tideaicn@outlook.com',
    /** 电话，例如 '+86 138 0000 0000'（留空时整行隐藏） */
    phone: '',
    /** 微信号 */
    wechat: 'VossLeo723',
  },

  /**
   * 飞书表单链接（数据贡献者报名）。
   * 在飞书里创建表单 → 复制“分享链接”→ 粘贴到这里，报名按钮会自动启用。
   */
  joinFormUrl: 'https://scndoh78o3dq.feishu.cn/share/base/shrcnzJy3yrGSKEpth84RZKzj9d?theme=dark',

  /** 开源项目 SceneGuard 的链接（GitHub 或项目主页）。填上后，技术板块的获奖卡片会出现“查看项目”按钮 */
  sceneguardUrl: 'https://github.com/Regulus-24/SceneGuard',

  /**
   * 数据看板：只有填了真实数字才会在首页显示（为空时整块隐藏）。
   * 不要填估计或编造的数字——客户会核实，《反不正当竞争法》也禁止虚假宣传。
   * 示例：
   *   { value: '120 万+', zh: '累计交付数据（条）', en: 'Data items delivered' },
   *   { value: '3,000+', zh: '语音数据（小时）', en: 'Hours of speech' },
   */
  stats: [] as { value: string; zh: string; en: string }[],

  /**
   * 是否公开客户名称。必须先取得客户的书面同意。
   * false：全站只写“头部互联网大厂”。
   */
  showClientNames: false,
};
