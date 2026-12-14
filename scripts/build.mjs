#!/usr/bin/env node
/* 诗脉 · 零依赖构建：把站点运行所需文件组装到 dist/
 * Cloudflare Pages Git 集成的 Build command = npm run build，
 * Build output directory = dist。不安装任何依赖，构建只需 Node ≥ 18。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const assets = [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m => m[1]);

if (!assets.length) throw new Error('index.html 中未解析到 js/ 或 css/ 资源');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));
assets.forEach(a => {
  const dest = path.join(out, a);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (!fs.existsSync(path.join(root, a))) throw new Error('缺少资源：' + a);
  fs.copyFileSync(path.join(root, a), dest);
});

console.log(`构建完成：dist/ 共 ${assets.length + 1} 个文件（按 index.html 实际引用顺序）`);
