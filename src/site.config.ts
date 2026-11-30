/**
 * 站点全局配置：拿到真实信息后，只需要改这个文件。
 * 留空的字段，页面上会显示“即将公布”，或者自动隐藏对应按钮。
 */
export const site = {
  name: 'Tide AI',

  /** 正式域名，例如 'https://www.your-domain.com'（同时改 astro.config.mjs 里的 site） */
  url: '',

  contact: {
    /** 商务邮箱，例如 'hello@your-domain.com' */
    email: '',
    /** 电话，例如 '+86 138 0000 0000' */
    phone: '',
    /** 微信号 */
    wechat: '',
  },

  /**
   * 飞书表单链接（数据贡献者报名）。
   * 在飞书里创建表单 → 复制“分享链接”→ 粘贴到这里，报名按钮会自动启用。
   */
  joinFormUrl: '',

  /**
   * 是否公开客户名称。必须先取得客户的书面同意。
   * false：全站只写“头部互联网大厂”。
   */
  showClientNames: false,
};
