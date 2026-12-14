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

### Cloudflare Pages（Direct Upload + GitHub Actions）

控制台改版后，「创建应用程序 → 来自 Git 仓库 → 使用 GitHub 继续」直达 Workers Builds（`*.workers.dev`），传统 Pages Git 集成入口不再提供。因此由仓库内 `.github/workflows/cloudflare-pages.yml` 在 push `main` 时构建并发布到 **Pages Direct Upload** 项目，仍然是通过 GitHub 自动部署。配置步骤与排错见 [README 的部署章节](../README.md#部署与自动发布)。

**对外地址定为 `https://shimai-poetry.pages.dev/`（1.2.6）**：workers.dev 的路由格式固定为 `<项目名>.<账户子域>.workers.dev`，账户子域无法省略或由仓库改动，只有 Pages 的 `<项目名>.pages.dev` 不含账户信息，因此用它替换带用户名的旧地址。仓库配置无需变动。

要点：

- 一次性凭据：My Profile → API Tokens 新建带 **`Account | Cloudflare Pages | Edit`** 的自定义 token（明文只显示一次），连同 Account ID（`a3bb63a0a6c32d7d9ddf4507342a5d41`）写入仓库 secrets `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`；未配置时工作流安全跳过。**当前状态（1.2.6）**：两个 secrets 尚未配置，部署步骤全部 `skipped`，短域名还没有第一次成功部署；配好后手动 Run workflow 或 push `main` 即生效；
- 工作流：检查凭据 → `npm run build` → 首次 `pages project create shimai-poetry --production-branch=main`（`continue-on-error`，项目已存在时忽略）→ `pages deploy dist --project-name=shimai-poetry --branch=main`，用 `cloudflare/wrangler-action@v4` 注入凭据；`workflow_dispatch` 可手动触发；
- 项目名 `shimai-poetry` 决定地址 **https://shimai-poetry.pages.dev/**（`shimai.pages.dev` 已被他人占用且启用 Cloudflare Access 登录保护）；
- `npm run deploy:pages`（`npx wrangler pages deploy dist --project-name=shimai-poetry --branch=main`）供本地或控制台备用，与工作流命令一致；
- `wrangler.toml` 保持 **Pages 形态**（`name` + `pages_build_output_dir`），**不含 `[assets]`**；加上 `[assets]` 会让部署被识别为 Worker 项目、分配 `*.workers.dev`；
- `scripts/build.mjs` 零依赖，按 `index.html` 的 `<script>` / `<link>` 实际引用复制文件到 `dist/`（26 个文件），新增数据文件同步 `index.html` 后无需改构建脚本；Node 由 `.node-version` 与工作流 `setup-node` 锁定为 22；
- **清理遗留 Worker 项目**：同账号下旧 Workers Builds 项目也叫 `shimai-poetry`，建议 Settings → General → Delete project 删除，否则 push 时它仍会尝试 `npx wrangler deploy` 并产生失败构建；旧地址 `https://shimai-poetry.chenzhangchao.workers.dev/` 随之停用；
- 两条渠道部署的是同一份内容，互不依赖；任一渠道挂掉，另一条仍可对外服务；
- 同账号 `china_world_heritage` 是**旧版控制台创建的传统 Pages Git 集成**（0 个 Actions 工作流、每 commit 有 `Cloudflare Pages: Deployed successfully` check-run、`china-world-heritage.pages.dev` 返回 200），证明 `<项目名>.pages.dev` 可用，但新版控制台已无法复现该创建入口。

**控制台 Git 集成构建失败的判据（1.2.7 实测）**：日志出现 `It seems that you have run wrangler deploy on a Pages project` + `Missing entry-point...`，说明 Pages 项目已建对、但 Deploy command 残留 `npx wrangler deploy`；到该项目 Settings → Build **清空 Deploy command**（或填 `npm run deploy:pages` 并配好带 Pages 权限的 token）、确认 Build output directory = `dist`，点 Save 后重新部署。不要给 `wrangler.toml` 加 `[assets]`，那会退回 `*.workers.dev`。详见 [README 排错章节](../README.md#排错)。

**为何 `china_world_heritage` 能「直接部署」**：该项目仓库创建于 2026-10-04，是旧版控制台创建的**存量 Pages Git 集成项目**（0 个 Actions、每 commit 有 `Cloudflare Pages` check-run）；Cloudflare 继续支持存量项目，但新版控制台新建 Git 项目一律导向 Workers Builds（官方 Git integration 文档首句 "For new Git-connected web applications, use Workers Builds"）。差异是创建时间与项目类型，不是仓库内容或权限。若想复刻，可用仍为 GA 的 Pages API：`POST /accounts/{account_id}/pages/projects`（`Pages Write`）建项目 + `POST /accounts/{account_id}/pages/projects/{project_name}/source`（Connect a Git repository，`Pages Write`）连仓库，完整 curl 见 [README](../README.md#可选：用-api-复刻传统-pages-git-集成)；`owner_id=151591035`、`repo_id=1495915117`。走该路线时**不要**配那两个 secrets（Git 集成与 Direct Upload 互斥）。

历史排查记录（1.2.0–1.2.4 的 Git 集成路线）：日志出现 `Executing user deploy command: npx wrangler deploy` / `Deployed <项目名> triggers` / `*.workers.dev` 即 Workers Builds 项目；`It seems that you have run wrangler deploy on a Pages project` + `Missing entry-point...` 说明 Pages 项目已建对但 Deploy command 残留；`Authentication error [code: 10000]` 说明 Workers Builds 自动生成 token 无 Cloudflare Pages 权限（其权限为 Account Settings/Workers Scripts/Workers KV/Workers R2/Workers Routes/User Details），账号是 Super Administrator 也无效，受限的是 token。地址由**项目类型**决定，改仓库文件或在旧项目上重试部署都不会变成 `pages.dev`。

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
