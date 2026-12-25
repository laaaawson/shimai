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
// 站点级静态文件（与参考站点 china_world_heritage 的 public/ 等价）
const staticFiles = ['favicon.svg', 'robots.txt', 'sitemap.xml', '404.html', '_headers'];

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
staticFiles.forEach(f => {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) throw new Error('缺少静态文件：' + f);
  fs.copyFileSync(src, path.join(out, f));
});

// 插图目录（人物画像、诗意图）：整目录原样复制，HTML 里用相对路径引用，不在 script/css 清单里
const countFiles = dir => fs.readdirSync(dir, { withFileTypes: true })
  .reduce((n, e) => n + (e.isDirectory() ? countFiles(path.join(dir, e.name)) : 1), 0);
let illusCount = 0;
const illusRoot = path.join(root, 'assets');
if (fs.existsSync(illusRoot)) {
  fs.cpSync(illusRoot, path.join(out, 'assets'), { recursive: true });
  illusCount = countFiles(path.join(out, 'assets'));
}

console.log(
  `构建完成：dist/ 共 ${assets.length + staticFiles.length + illusCount + 1} 个文件` +
  `（index.html + ${assets.length} 个引用资源 + ${staticFiles.length} 个静态文件 + ${illusCount} 个插图文件）`
);
