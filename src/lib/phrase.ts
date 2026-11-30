import type { Lang } from '../i18n';

/**
 * 中文标题按“词”分组，避免把一个词拆到两行（例如“户型场｜景”）。
 * 在构建时运行（Node 自带中文分词），所以不依赖浏览器脚本，关掉动效也有效。
 * 英文原样返回：英文本来就只在单词之间换行。返回 HTML 字符串，配合 set:html 使用。
 */
const segmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('zh-CN', { granularity: 'word' }) : null;

// 句末标点粘在前一个词上，行首不会出现“，”“。”
const CLOSE = /^[、。，．：；！？」』】）—…”’.,:;!?]+$/;
// 开引号、开括号粘在后一个词上
const OPEN = /^[「『【（“‘]+$/;
const ASCII = /^[\x21-\x7E]+$/;
const SPACE = /^\s+$/;
// 单个汉字：分词器不认识的词（如“户型”）会被拆成单字，连续的单字合成一组（最多 4 字）
const CJK1 = /^[㐀-鿿豈-﫿]$/;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function phrase(text: string, lang: Lang): string {
  if (lang !== 'zh' || !segmenter) return esc(text);
  const parts: string[] = [];
  for (const { segment } of segmenter.segment(text)) {
    const prev = parts[parts.length - 1];
    const glue =
      prev !== undefined &&
      !SPACE.test(prev) &&
      !SPACE.test(segment) &&
      (CLOSE.test(segment) || OPEN.test(prev) || (ASCII.test(prev) && ASCII.test(segment)));
    if (glue) parts[parts.length - 1] = prev + segment;
    else parts.push(segment);
  }
  const groups: string[] = [];
  let run = 0;
  for (const p of parts) {
    if (CJK1.test(p) && run > 0 && run < 4) {
      groups[groups.length - 1] += p;
      run += 1;
    } else {
      groups.push(p);
      run = CJK1.test(p) ? 1 : 0;
    }
  }
  return groups
    .map((p) => (SPACE.test(p) ? ' ' : [...p].length > 1 ? `<span class="ph">${esc(p)}</span>` : esc(p)))
    .join('');
}
