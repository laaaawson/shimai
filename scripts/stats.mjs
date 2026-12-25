#!/usr/bin/env node
/* 诗脉 · 规模统计（README 里的数字由这里生成）
   用法：npm run stats            人类可读
        npm run stats -- --md      Markdown 表格
        npm run stats -- --json    机器可读 */

import { loadData, loadHighlighter, highlightTexts } from './lib/data.mjs';

const { POETS, WORKS, ERAS, POEM_SOURCES, PERSONS, ILLUSTRATIONS } = loadData();
const { renderOriginalLines } = loadHighlighter(POEM_SOURCES);
const works = Object.values(WORKS);
const stages = POETS.flatMap(p => p.stages);

const data = {
  诗人: POETS.length,
  作品: works.length,
  时代现场: ERAS.length,
  人物: PERSONS.length,
  插图: ILLUSTRATIONS ? ['poets','persons','works'].reduce((n,k) => n + Object.keys(ILLUSTRATIONS[k]||{}).length, 0) : 0,
  诗句入口: Object.keys(POEM_SOURCES).length,
  生平节点: stages.length,
  生平字数: stages.reduce((n, s) => n + (s.detail || []).join('').length + String(s.event || '').length + String(s.insight || '').length, 0),
  原文字数: works.reduce((n, w) => n + w.original.join('').length, 0),
  高亮片段: works.reduce((n, w) => n + highlightTexts(renderOriginalLines(w)).length, 0),
  学段分布: works.reduce((a, w) => (a[w.school] = (a[w.school] || 0) + 1, a), {}),
  朝代分布: POETS.reduce((a, p) => (a[p.dynasty] = (a[p.dynasty] || 0) + 1, a), {})
};

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(data, null, 2));
} else if (process.argv.includes('--md')) {
  console.log('| 项目 | 数量 |\n| --- | ---: |');
  Object.entries(data).forEach(([k, v]) => {
    if (typeof v === 'number') console.log(`| ${k} | ${v.toLocaleString()} |`);
  });
  console.log('\n| 学段 | 篇数 |\n| --- | ---: |');
  Object.entries(data.学段分布).forEach(([k, v]) => console.log(`| ${k} | ${v} |`));
} else {
  console.log('诗脉 · 当前规模');
  Object.entries(data).forEach(([k, v]) => console.log(`  ${k.padEnd(6, '　')} ${typeof v === 'number' ? v.toLocaleString() : JSON.stringify(v)}`));
}
