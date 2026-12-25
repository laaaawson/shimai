# 维护者手册

面向有合并权限的维护者。贡献者请看 [CONTRIBUTING.md](../CONTRIBUTING.md)。

---

## 合并标准

一个 PR 可以合并，当且仅当：

1. GitHub Actions 的 `Validate` 工作流通过（等价于 `npm run check` 错误 0）；
2. 内容符合 [README 的三条铁律](../README.md#内容铁律贡献前请先看)：全文不节选、出现的诗句都有完整解读、生平时序正确；
3. 新增/修改的篇目在浏览器里点得开：诗人页时间线 → 作品抽屉 → 正文诗句 → 人物卡，链路无断点；
4. 有明确出处或年表依据；存在争议时已在 `background` / `why` 里注明分歧，而不是替读者下结论；
5. 若新增了数据文件，`index.html` 的 `<script>` 顺序已同步（最常见遗漏）。

内容类 PR 优先合并，不必等"完美"：错字、措辞、分段都可以在后续 PR 迭代。

### 推荐的 PR 审校顺序

```
npm run check                    # 结构
npm run stats -- --md            # 规模是否变化，README 数字要不要更新
npm run serve                    # 人工点一遍新增篇目与相邻链路
→ 检查 famous 高亮是不是完整句
→ 检查诗人页「其余作品」区有没有出现未挂到时间线的孤儿作品
```

---

## 发布流程

本站是纯静态站，**没有构建与版本号发布动作**：推送到 `main` 即发布。

1. 合并 PR 到 `main`；
2. `Validate` 工作流跑 `npm run check` + `npm run stats`；
3. `Deploy Pages` 工作流把仓库根目录打包上传并部署到 GitHub Pages（约 1 分钟）；
4. 在线地址：<https://laaaawson.github.io/shimai/>；
5. 内容量有较大变化时，更新 `README.md` 的规模表与 `CHANGELOG.md`。

仓库设置里 Pages 的 Source 需为 **GitHub Actions**。首次部署前由维护者在 Settings → Pages 确认一次；`Deploy Pages` 工作流使用 `actions/configure-pages` 自动读取配置。

### Cloudflare Pages（控制台直连 GitHub，push 自动部署）

对外正式地址 **<https://shimai-poetry.pages.dev/>**，部署方式与同账号 [china_world_heritage](https://github.com/laaaawson/china_world_heritage) 一致：Cloudflare Pages 控制台直接连接本仓库，push `main` 由 Cloudflare 构建并发布 `dist/`，**不需要 GitHub Actions、secrets 或 API Token**（1.3.0 起已移除 `cloudflare-pages.yml` 与 `deploy:pages` 脚本）。配置步骤与验证命令见 [README 的部署章节](../README.md#部署与自动发布)。

要点：

- **创建入口**：Workers & Pages → Create application 页面底部「Looking to deploy Pages? Get Started」/ Continue to Pages，或直达链接 `https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages`；直接点 GitHub 卡片会进入 Workers Builds 创建页（带「部署命令」「预览命令」字段），那是 Worker 项目；
- **成功判据（可远程核验）**：Pages Git 集成部署成功后，GitHub commit 上会出现 GitHub App `cloudflare-workers-and-pages` 写入的 check-run `Cloudflare Pages: Deployed successfully`（同账号 `china_world_heritage` 每个 commit 都有）；本仓库所有 commit 目前只有 `github-actions` 的两条（数据一致性校验、部署到 GitHub Pages），说明尚未连上 Pages Git 集成；构建日志若出现 `Executing user deploy command: npx wrangler deploy` 也属于 Workers Builds 项目（Pages 项目无部署命令这一步）；
- 构建设置：Production branch = `main`，Build command = `npm run build`，Build output directory = `dist`；界面出现 **Deploy command 字段要留空**（填 `npx wrangler deploy` 会报 `Missing entry-point to Worker script or to assets directory`）；
- `wrangler.toml` 固定为 Pages 形态（`name = "shimai-poetry"` + `pages_build_output_dir = "./dist"`），**不要**加 `[assets]` 或 `main`，否则分配 `*.workers.dev`（带账户子域）；
- `scripts/build.mjs` 零依赖组装 `dist/`：`index.html` + 引用到的 64 个 JS/CSS + `assets/` 插图目录 + 5 个站点静态文件（`favicon.svg`、`robots.txt`、`sitemap.xml`、`404.html`、`_headers`），当前共 118 个文件；新增数据文件同步 `index.html` 后无需改脚本，插图直接放进 `assets/illus/` 并在 `js/data-illus.js` 登记；Node 由 `.node-version` 锁定 22；
- 项目名不要改：`shimai.pages.dev` 已被他人占用并启用 Cloudflare Access 登录保护，`shimai-poetry` 才对应本站；
- 同账号遗留的同名 Worker（Workers Builds）项目建议删除，否则 push 时会多出一条 `npx wrangler deploy` 的失败构建；旧地址 `https://shimai-poetry.chenzhangchao.workers.dev/` 随之停用；
- 两条对外渠道部署的是同一份内容，互不依赖：GitHub Pages（Actions，`https://laaaawson.github.io/shimai/`）与 Cloudflare Pages（控制台直连，`https://shimai-poetry.pages.dev/`）。

### 版本与 CHANGELOG

`package.json` 的 `version` 只表示**工程结构**的版本，内容增补不逐一发版。下列情况才升版本：

- 数据结构/字段变化 → 次版本号（如 1.1.0），并同步 `docs/DATA_FORMAT.md`；
- 校验规则或脚本加载机制变化 → 次版本号；
- 修脚本错误、文档修订 → 修订号。

`CHANGELOG.md` 按「新增 / 修正 / 工程」分组记录，内容批次可以合并成一条。

---

## Issue 与标签建议

| 标签 | 用途 |
| --- | --- |
| `content/add-work` | 补录篇目 |
| `content/add-poet` | 补诗人 / 生平 |
| `content/fix` | 史实、时序、引文、错字 |
| `content/good-first-issue` | 适合新贡献者的内容欠账 |
| `frontend` | 交互、样式、可访问性 |
| `tooling` | 校验脚本、CI、文档 |
| `discussion` | 归属争议、体例讨论 |

`.github/ISSUE_TEMPLATE/` 提供三种表单：补录篇目、内容纠错、功能建议。

---

## 争议处理原则

- **归属存疑**：保留篇目，在 `background` 中写明争议（现有范例：《辨奸论》）。
- **版本异文**：采用通行教材/别集版本，异文在 `notes` 里说明，不要自行拼接。
- **年份不确定**：写 `约1082`，不要为凑升序编造年份。
- **人物评价**：陈述史实与作品，避免给历史人物贴现代标签。

---

## 当前内容欠账（`npm run check` 的建议项）

以下是开放给社区的具体入口，改完请从本清单删除：

- 18 个生平节点 `detail` 只有 2 段（建议 3 段）：
  韩愈 #1 #2、柳宗元 #1 #2、欧阳修 #1 #2、苏辙 #1、
  王安石 #1 #2 #5 #6 #7 #8 #10 #13 #17、曾巩 #1 #3。
  这些节点在 `js/data-bajia.js`，可用 `js/data-stages.js` 的 `STAGE_PATCH` 按诗人覆盖，无需改原文件。
- 林逋生平正文约 1089 字，低于苏轼基准 2000 字，可补节点或扩写 `detail`。

---

## 工程维护注意

- `scripts/lib/data.mjs` 从 `index.html` 解析脚本顺序；调整顺序后无需改校验代码，但要重跑 `npm run check`。
- `loadHighlighter()` 从 `js/app.js` 截取 `function famousFor` 到 `/* ---------- 水墨插画` 之间的代码。若重构这段，请保留这两个锚点注释，或同步修改 `scripts/lib/data.mjs`。
- 不要引入 npm 运行时依赖与打包工具；`scripts/` 只用 Node 内置模块，保证 `git clone` 后即可运行。
- `.workbuddy/` 已加入 `.gitignore`，是本地工作区记忆，不入库、不要删除。
