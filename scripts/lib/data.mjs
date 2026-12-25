/* 诗脉 · 数据装载公共模块
   浏览器按 index.html 里的 <script> 顺序依次执行各数据文件；这里用同样的方式合并装载，
   保证本地校验和线上渲染看到的是同一份数据。零依赖，只用 Node 内置模块。 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

/** 从 index.html 读取脚本加载顺序（唯一事实来源） */
export function scriptFiles() {
  const html = read('index.html');
  return [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]);
}

/** 只做语法解析，不执行（app.js 依赖 document，不能在 Node 里运行） */
export function parseOnly(rel) {
  try {
    // eslint-disable-next-line no-new-func
    new Function(read(rel));
    return null;
  } catch (e) {
    return e.message;
  }
}

/** 合并执行所有数据文件（排除 app.js），返回全局数据结构 */
export function loadData() {
  const files = scriptFiles().filter(f => path.basename(f) !== 'app.js');
  const src = files.map(f => read(f)).join('\n');
  // eslint-disable-next-line no-new-func
  return new Function(src + '\nreturn { POETS, WORKS, ERAS, POEM_SOURCES, PERSONS, TAXONOMY, SEASONS, SEASON_WORDS, NAV, VIDEO_LINK, ILLUSTRATIONS: typeof ILLUSTRATIONS !== \"undefined\" ? ILLUSTRATIONS : null };')();
}

/** 复用 app.js 里的名句与高亮逻辑，确保校验口径与页面一致 */
export function loadHighlighter(POEM_SOURCES) {
  const appjs = read('js/app.js');
  const from = appjs.indexOf('function famousFor');
  const to = appjs.indexOf('/* ---------- 水墨插画');
  if (from === -1 || to === -1) throw new Error('未在 app.js 中找到 famousFor / 水墨插画 锚点');
  const code = appjs.slice(from, to);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // eslint-disable-next-line no-new-func
  return new Function('POEM_SOURCES', 'esc', code + '\nreturn { famousFor, renderOriginalLines };')(POEM_SOURCES, esc);
}

/** 把 highlighter 渲染出的 HTML 里的高亮片段提取为纯文本 */
export function highlightTexts(html) {
  return [...html.matchAll(/<mark class="famous"[^>]*>(.*?)<\/mark>/g)].map(m =>
    m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  );
}

/** 年份字符串转可比较数字：'前340' → -340，'1037' → 1037 */
export function yearNum(v) {
  const s = String(v == null ? '' : v);
  const m = s.match(/\d+/);
  if (!m) return NaN;
  const n = Number(m[0]);
  return /前/.test(s) ? -n : n;
}
