import zh, { type Dict } from './zh';
import en from './en';

export type Lang = 'zh' | 'en';
export type Page = 'home' | 'join' | 'insights' | 'notfound';
export type { Dict };

const dicts: Record<Lang, Dict> = { zh, en };

export const getDict = (lang: Lang): Dict => dicts[lang];
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'zh' : 'en');
export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const joinPath = (lang: Lang) => (lang === 'en' ? '/en/join/' : '/join/');
export const insightsPath = (lang: Lang) => (lang === 'en' ? '/en/insights/' : '/insights/');
export const articlePath = (lang: Lang, slug: string) => `${insightsPath(lang)}${slug}/`;
export const pagePath = (lang: Lang, page: Page) =>
  page === 'join' ? joinPath(lang) : page === 'insights' ? insightsPath(lang) : homePath(lang);
export const htmlLangOf = (lang: Lang) => (lang === 'en' ? 'en' : 'zh-CN');

/** 页面里“联系我们”锚点：首页和招募页底部有联系区；其他页面跳回首页的联系区 */
export const contactHref = (lang: Lang, page: Page) =>
  page === 'home' || page === 'join' ? '#contact' : `${homePath(lang)}#contact`;
