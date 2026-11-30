import type { Lang } from '../i18n';

/**
 * 中文标题按“词”分组，避免把一个词拆到两行（例如“户型场｜景”“样｜例”）。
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
// 单个汉字：分词器不认识的词（如“户型”“样例”）会被拆成单字
const CJK1 = /^[㐀-鿿豈-﫿]$/;
const CJK_START = /^[㐀-鿿豈-﫿]/;
// 句末的单字加标点，如“室，”“者。”“线，”：通常是前一个词的后缀
const TAIL = /^[㐀-鿿豈-﫿][、。，．：；！？」』】）…”]+$/;
const MAX_RUN = 4;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function phrase(text: string, lang: Lang): string {
  if (lang !== 'zh' || !segmenter) return esc(text);
  const segments = Array.from(segmenter.segment(text), (s) => s.segment);

  // 第 1 步：连续的单字合成一组（最多 4 字），避免把不认识的词拆开
  const runs: string[] = [];
  let run = 0;
  for (const s of segments) {
    if (CJK1.test(s) && run > 0 && run < MAX_RUN) {
      runs[runs.length - 1] += s;
      run += 1;
    } else {
      runs.push(s);
      run = CJK1.test(s) ? 1 : 0;
    }
  }

  // 第 2 步：孤立的单字（如“可”）并入后面的中文词，避免“可｜复现”
  const words: string[] = [];
  for (let i = 0; i < runs.length; i += 1) {
    const s = runs[i];
    const next = runs[i + 1];
    if (CJK1.test(s) && next !== undefined && CJK_START.test(next) && !CLOSE.test(next)) {
      runs[i + 1] = s + next;
      continue;
    }
    words.push(s);
  }

  // 第 3 步：标点、开引号、连续的英文数字粘在一起
  const glued: string[] = [];
  for (const s of words) {
    const prev = glued[glued.length - 1];
    const glue =
      prev !== undefined &&
      !SPACE.test(prev) &&
      !SPACE.test(s) &&
      (CLOSE.test(s) || OPEN.test(prev) || (ASCII.test(prev) && ASCII.test(s)));
    if (glue) glued[glued.length - 1] = prev + s;
    else glued.push(s);
  }

  // 第 4 步：句末“单字+标点”、以及整句最后一个单字，并入前一个中文词，避免“实验｜室，”“供应｜链”
  const groups: string[] = [];
  for (let i = 0; i < glued.length; i += 1) {
    const s = glued[i];
    const prev = groups[groups.length - 1];
    const isTail = TAIL.test(s) || (CJK1.test(s) && i === glued.length - 1);
    if (prev !== undefined && isTail && CJK_START.test(prev) && !CLOSE.test(prev.slice(-1))) {
      groups[groups.length - 1] = prev + s;
    } else {
      groups.push(s);
    }
  }

  return groups
    .map((p) => (SPACE.test(p) ? ' ' : [...p].length > 1 ? `<span class="ph">${esc(p)}</span>` : esc(p)))
    .join('');
}
