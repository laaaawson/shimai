#!/usr/bin/env node
/* 诗脉 · 数据一致性校验
   用法：npm run check        错误阻断，警告提示
        npm run check:strict  警告也阻断（发布前建议）
   CI 与本地使用同一套逻辑，新增数据后请先跑这条命令。 */

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, read, scriptFiles, parseOnly, loadData, loadHighlighter, highlightTexts, yearNum } from './lib/data.mjs';

const STRICT = process.argv.includes('--strict');
const errors = [];   // 阻断：数据错误、引用失效
const warns = [];    // 严格模式下阻断：文本卫生、排版质量
const notes = [];    // 内容建议：已知的内容欠账，也是贡献入口
const err = m => errors.push(m);
const warn = m => warns.push(m);
const note = m => notes.push(m);

const POET_FIELDS = ['id', 'name', 'zi', 'dynasty', 'years', 'birthplace', 'quote', 'bio', 'tags', 'color', 'stages'];
const STAGE_FIELDS = ['year', 'age', 'title', 'event', 'detail', 'insight', 'mood', 'works'];
const WORK_FIELDS = ['id', 'title', 'poetId', 'year', 'dynasty', 'stage', 'form', 'theme', 'school', 'video', 'videoLabel', 'original', 'notes', 'translation', 'story', 'background', 'why'];
const ERA_FIELDS = ['id', 'name', 'years', 'subtitle', 'desc', 'poetIds', 'contrast', 'color'];
const PERSON_FIELDS = ['id', 'name', 'dynasty', 'role', 'bio'];
const required = (obj, fields, label) => fields.forEach(f => {
  if (obj[f] === undefined || obj[f] === null) err(`${label} 缺字段 ${f}`);
});

/* ---------- 1. 脚本清单与语法 ---------- */
const files = scriptFiles();
if (!files.length) err('index.html 中没有找到任何 <script src="js/...">');
const seen = new Set();
files.forEach(f => {
  if (seen.has(f)) err(`脚本重复加载：${f}`);
  seen.add(f);
  if (!fs.existsSync(path.join(ROOT, f))) { err(`脚本文件不存在：${f}`); return; }
  const msg = parseOnly(f);
  if (msg) err(`语法错误 ${f}：${msg}`);
});

let D;
try {
  D = loadData();
} catch (e) {
  err(`数据装载失败：${e.message}`);
  report();
}
const { POETS, WORKS, ERAS, POEM_SOURCES, PERSONS, TAXONOMY, SEASONS, ILLUSTRATIONS } = D;

/* ---------- 2. 诗人与生平 ---------- */
const poetIds = new Set();
let stageCount = 0, bioChars = 0, illusCount = 0;
POETS.forEach(p => {
  const label = `诗人 ${p.id || '(无 id)'}`;
  if (poetIds.has(p.id)) err(`诗人 id 重复：${p.id}`);
  poetIds.add(p.id);
  required(p, POET_FIELDS, label);
  if (!Array.isArray(p.stages) || !p.stages.length) { err(`${label} 的 stages 为空`); return; }
  let prev = -Infinity;
  p.stages.forEach((s, i) => {
    const sl = `${label} 生平节点 ${i + 1}`;
    stageCount++;
    required(s, STAGE_FIELDS, sl);
    const y = yearNum(s.year);
    if (!Number.isNaN(y)) {
      if (y < prev) err(`${sl} 年份逆序：${s.year} 在前一个 ${p.stages[i - 1].year} 之后`);
      prev = y;
    }
    if (Array.isArray(s.detail)) {
      if (s.detail.length < 3) note(`${sl} detail 只有 ${s.detail.length} 段（建议 3 段）`);
      bioChars += s.detail.join('').length;
    }
    bioChars += String(s.event || '').length + String(s.insight || '').length;
    if (!Array.isArray(s.works)) err(`${sl} works 不是数组`);
    else s.works.forEach(id => { if (!WORKS[id]) err(`${sl} 引用了不存在的作品：${id}`); });
  });
  const total = p.stages.reduce((n, s) => n + (Array.isArray(s.detail) ? s.detail.join('').length : 0)
    + String(s.event || '').length + String(s.insight || '').length, 0);
  if (total < 2000) note(`${label} 生平正文仅 ${total} 字（苏轼基准 2000 字，欢迎补充）`);
});

/* ---------- 3. 作品 ---------- */
let originalChars = 0;
Object.entries(WORKS).forEach(([key, w]) => {
  const label = `作品 ${key}`;
  required(w, WORK_FIELDS, label);
  if (w.id !== key) err(`${label} 的 id 与对象键不一致：${w.id}`);
  if (!poetIds.has(w.poetId)) err(`${label} poetId 失效：${w.poetId}`);
  if (!Array.isArray(w.original) || !w.original.length) { err(`${label} original 为空`); return; }
  const text = w.original.join('');
  originalChars += text.length;
  if (/节选|【节|省略|……|\.\.\./.test(text) || /节选/.test(w.title || '')) err(`${label} 仍是节选/含省略号，必须补全文`);
  w.original.forEach((l, i) => { if (typeof l !== 'string') err(`${label} original[${i}] 不是字符串`); });
  (w.famous || []).forEach(f => {
    if (!w.original.some(l => l.includes(f))) err(`${label} 名句未命中原文：${f}`);
  });
  if (!Array.isArray(w.notes)) err(`${label} notes 不是数组`);
  else w.notes.forEach(n => { if (!Array.isArray(n) || n.length < 2) err(`${label} notes 项不是 [词, 释义] 结构`); });
  ['translation', 'story', 'background', 'why'].forEach(f => {
    if (typeof w[f] !== 'string' || w[f].length < 10) err(`${label} ${f} 过短或缺失`);
  });
});

/* ---------- 3.1 分类口径（朝代 / 体裁筛选分组） ---------- */
if (!TAXONOMY || !Array.isArray(TAXONOMY.dynasties) || !Array.isArray(TAXONOMY.forms)) {
  err('未加载分类口径 TAXONOMY（请确认 index.html 已引入 js/data-taxonomy.js）');
} else {
  const dset = new Set(TAXONOMY.dynasties), fset = new Set(TAXONOMY.forms);
  POETS.forEach(p => { if (!dset.has(p.dynastyGroup)) err(`诗人 ${p.id} 的 dynastyGroup 不在分类口径内：${p.dynastyGroup}`); });
  Object.entries(WORKS).forEach(([key, w]) => {
    if (!dset.has(w.dynastyGroup)) err(`作品 ${key} 的 dynastyGroup 不在分类口径内：${w.dynastyGroup}`);
    if (!fset.has(w.formGroup)) err(`作品 ${key} 的 formGroup 不在分类口径内：${w.formGroup}`);
  });
}

/* ---------- 3.2 季节与意象标签（筛选与搜索） ---------- */
if (!Array.isArray(SEASONS) || !SEASONS.length) {
  err('未加载季节口径 SEASONS（请确认 index.html 已引入 js/data-tags.js）');
} else {
  const sset = new Set(SEASONS);
  Object.entries(WORKS).forEach(([key, w]) => {
    if (!Array.isArray(w.seasons)) err(`作品 ${key} 缺少 seasons 数组`);
    else w.seasons.forEach(s => { if (!sset.has(s)) err(`作品 ${key} 的季节不在口径内：${s}`); });
    if (!Array.isArray(w.tags)) err(`作品 ${key} 缺少 tags 数组`);
    else w.tags.forEach(t => { if (typeof t !== 'string' || !t) err(`作品 ${key} 的 tags 含空值`); });
  });
}

/* ---------- 4. 诗句入口（知识图谱） ---------- */
Object.entries(POEM_SOURCES).forEach(([key, v]) => {
  if (v.work) {
    if (!WORKS[v.work]) err(`诗句入口「${key}」指向不存在的作品 ${v.work}`);
  } else {
    err(`诗句入口「${key}」只是出处卡，应补成完整作品解读`);
  }
});
// 文本级重复 key 检查：同一文件内后写会静默覆盖前者，属错误；
// 跨文件同名是合法的「出处卡 → 完整解读」升级（后加载的 Object.assign 覆盖）。
scriptFiles().filter(f => path.basename(f) !== 'app.js').forEach(f => {
  const local = new Map();
  read(f).split('\n').forEach((line, i) => {
    const m = line.match(/^\s*['"]([^'"]{2,})['"]\s*:\s*\{/);
    if (!m || !/[\u4e00-\u9fa5]/.test(m[1])) return;
    if (local.has(m[1])) err(`词典 key 在同一文件内重复：「${m[1]}」(${f}:${local.get(m[1])} 与 ${i + 1} 行)`);
    else local.set(m[1], i + 1);
  });
});

/* ---------- 5. 人物与时代现场 ---------- */
const personIds = new Set(PERSONS.map(p => p.id)); // 先全量建表，related 允许前向引用
if (personIds.size !== PERSONS.length) err(`人物 id 有 ${PERSONS.length - personIds.size} 处重复`);
PERSONS.forEach(p => {
  const label = `人物 ${p.id || '(无 id)'}`;
  required(p, PERSON_FIELDS, label);
  if (p.aliases !== undefined && !Array.isArray(p.aliases)) err(`${label} aliases 不是数组`);
  if (p.poetId && !poetIds.has(p.poetId)) err(`${label} poetId 失效：${p.poetId}`);
  (p.related || []).forEach(r => { if (!personIds.has(r)) err(`${label} related 指向未定义人物：${r}`); });
});
ERAS.forEach(e => {
  const label = `时代 ${e.id || '(无 id)'}`;
  required(e, ERA_FIELDS, label);
  if (!Array.isArray(e.poetIds)) { err(`${label} poetIds 不是数组`); return; }
  let prev = -Infinity;
  e.poetIds.forEach(id => {
    const p = POETS.find(x => x.id === id);
    if (!p) { err(`${label} poetIds 失效：${id}`); return; }
    const y = yearNum((p.years || '').split(/[—–-]/)[0]);
    if (!Number.isNaN(y)) {
      if (y < prev) warn(`${label} 内 ${id} 的排序早于前一位，请按生年排列`);
      prev = y;
    }
  });
});

/* ---------- 6. 名句高亮 ---------- */
let markedWorks = 0, markCount = 0;
const halfSentences = [];
try {
  const { famousFor, renderOriginalLines } = loadHighlighter(POEM_SOURCES);
  Object.values(WORKS).forEach(w => {
    const out = renderOriginalLines(w);
    const ms = highlightTexts(out);
    if (!ms.length) { warn(`作品 ${w.id}（${w.title}）没有可高亮的名句`); return; }
    markedWorks++;
    markCount += ms.length;
    ms.forEach(t => {
      if (/[。！？!?；;，,、]$/.test(t)) return;
      const line = w.original.find(l => l.includes(t));
      if (line && line.length > t.length + 4 && line.length <= 26) halfSentences.push(`${w.id} :: ${t}`);
    });
  });
  const famousTotal = Object.values(WORKS).reduce((n, w) => n + famousFor(w).length, 0);
  if (famousTotal < Object.keys(WORKS).length) warn('名句条数少于作品数，检查 famous 字段');
} catch (e) {
  err(`高亮逻辑校验失败：${e.message}`);
}
halfSentences.slice(0, 20).forEach(x => warn(`疑似半句高亮：${x}`));
if (halfSentences.length > 20) warn(`另有 ${halfSentences.length - 20} 条疑似半句高亮`);

/* ---------- 6.5 插图清单（AI 生成 · 艺术再现） ---------- */
try {
  const idSets = {
    poets: new Set(POETS.map(p => p.id)),
    persons: new Set(PERSONS.map(p => p.id)),
    works: new Set(Object.keys(WORKS))
  };
  if (ILLUSTRATIONS) {
    Object.entries(idSets).forEach(([kind, ids]) => {
      const dict = ILLUSTRATIONS[kind] || {};
      Object.entries(dict).forEach(([id, art]) => {
        illusCount++;
        if (!ids.has(id)) err(`插图 ${kind}/${id} 指向不存在的条目`);
        ['src', 'thumb', 'alt'].forEach(f => { if (!art[f]) err(`插图 ${kind}/${id} 缺少字段 ${f}`); });
        [art.src, art.thumb].filter(Boolean).forEach(rel => {
          if (!fs.existsSync(path.join(ROOT, rel))) err(`插图文件不存在：${rel}`);
        });
      });
    });
  }
} catch (e) {
  err(`插图清单校验失败：${e.message}`);
}

/* ---------- 7. 文本卫生（警告级） ---------- */
const LEFT_OVER = /\b(returned|human|familiar|water|inherits|Upper|position|former|friendship|contemporaries|incubation|fifth|calibrate|gradual|undefined|TODO|FIXME)\b/;
scriptFiles().filter(f => path.basename(f) !== 'app.js').forEach(f => {
  read(f).split('\n').forEach((line, i) => {
    if (LEFT_OVER.test(line) && /['"]/.test(line)) warn(`疑似英文残留 ${f}:${i + 1}`);
  });
});

/* ---------- 报告 ---------- */
function report() {
  const stat = D ? {
    诗人: POETS.length, 作品: Object.keys(WORKS).length, 时代现场: ERAS.length,
    人物: PERSONS.length, 插图: illusCount, 诗句入口: Object.keys(POEM_SOURCES).length,
    生平节点: stageCount, 生平字数: bioChars, 原文字数: originalChars,
    可高亮作品: markedWorks, 高亮片段: markCount
  } : {};
  console.log('诗脉 · 数据校验');
  console.log('─'.repeat(52));
  console.log(`脚本 ${files.length} 个 | ` + Object.entries(stat).map(([k, v]) => `${k} ${v}`).join(' | '));
  console.log('─'.repeat(52));
  if (warns.length) {
    console.log(`警告 ${warns.length} 条：`);
    warns.slice(0, 40).forEach(m => console.log('  ⚠ ' + m));
    if (warns.length > 40) console.log(`  … 另有 ${warns.length - 40} 条`);
  }
  if (notes.length) {
    console.log(`内容建议 ${notes.length} 条（不阻断，欢迎贡献）：`);
    notes.slice(0, 8).forEach(m => console.log('  · ' + m));
    if (notes.length > 8) console.log(`  … 另有 ${notes.length - 8} 条`);
  }
  if (errors.length) {
    console.log(`错误 ${errors.length} 条：`);
    errors.slice(0, 40).forEach(m => console.log('  ✗ ' + m));
    if (errors.length > 40) console.log(`  … 另有 ${errors.length - 40} 条`);
  }
  const bad = errors.length + (STRICT ? warns.length : 0);
  console.log('─'.repeat(52));
  console.log(bad ? `校验未通过（错误 ${errors.length}，警告 ${warns.length}，建议 ${notes.length}${STRICT ? '，严格模式' : ''}）`
                  : `校验通过（错误 0，警告 ${warns.length}，内容建议 ${notes.length}）`);
  process.exit(bad ? 1 : 0);
}
report();
