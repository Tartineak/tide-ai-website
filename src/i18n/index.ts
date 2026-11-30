import zh, { type Dict } from './zh';
import en from './en';

export type Lang = 'zh' | 'en';
export type Page = 'home' | 'join';
export type { Dict };

const dicts: Record<Lang, Dict> = { zh, en };

export const getDict = (lang: Lang): Dict => dicts[lang];
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'zh' : 'en');
export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const joinPath = (lang: Lang) => (lang === 'en' ? '/en/join/' : '/join/');
export const pagePath = (lang: Lang, page: Page) => (page === 'home' ? homePath(lang) : joinPath(lang));
export const htmlLangOf = (lang: Lang) => (lang === 'en' ? 'en' : 'zh-CN');
