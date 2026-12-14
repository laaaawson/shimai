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

### Cloudflare Pages（Git 集成，控制台一次性配置）

Cloudflare 直接连接本 GitHub 仓库，push `main` 由 Cloudflare 拉代码、构建、发布，**不需要 API Token、secrets 或仓库内工作流**。配置步骤与排错见 [README 的部署章节](../README.md#部署与自动发布)。

要点：

- 控制台入口必须走 **Continue to Pages / Get started → Import an existing Git repository**（传统 Pages），**不要**选 Workers Builds；
- 构建设置：Framework preset = None，Build command = `npm run build`，**Build output directory = `dist`**，Production branch = `main`；Node 版本由 `.node-version` 锁定为 22（实测 `nodejs@22.24.0`）；
- 项目名 `shimai-poetry` 决定地址 **https://shimai-poetry.pages.dev/**（`shimai.pages.dev` 已被他人占用且启用 Cloudflare Access 登录保护）；
- **名称冲突**：同账号下原 Workers Builds 项目也叫 `shimai-poetry`，新建 Pages 项目前须先在该项目 → Settings → General → Delete project 删除（或改名）；原地址 `https://shimai-poetry.chenzhangchao.workers.dev/` 随之停用；
- **判据**：构建日志出现 `Executing user deploy command: npx wrangler deploy` / `Deployed <项目名> triggers` / `*.workers.dev`，即为 Workers Builds 项目（2026-12-14 21:13Z 与 21:4x 两次部署日志均属此类）；地址由项目类型决定，改仓库配置或在旧项目上重试部署都无效。要删除的是那个 **Worker 项目**（不是 Pages 项目），再新建传统 Pages 项目；
- **Pages 项目 + 残留 Deploy command**（2026-12-14 22:00Z、22:12Z 两次日志完全相同）：wrangler 警告 `It seems that you have run wrangler deploy on a Pages project` 说明 Pages 项目已建对，但 Settings → Build 的 Deploy command 仍为 `npx wrangler deploy`，于是报 `Missing entry-point...` 失败。改为 **`npm run deploy:pages`**（package.json 已备好脚本）或清空 Deploy command，改完必须 Save 再触发新构建；不要加回 `[assets]`。日志 `Executing user deploy command:` 后的内容即当前生效值，可用来确认字段是否真的改了；
- **Git 集成判据（可代为核验）**：传统 Pages Git 集成项目连上本仓库后，每个 commit 会由 GitHub App `cloudflare-workers-and-pages` 写入 check-run `Cloudflare Pages: Deployed successfully`（对照 `china_world_heritage` 的 `7eef32a` 有，本仓库所有 commit 均无）。截至 1.2.4，本仓库仍只有 Workers Builds 的 CI 在跑，Pages 项目尚未以 Git 集成方式连接；
- **API token 权限（22:24Z 日志）**：Deploy command 改为 `npm run deploy:pages` 后报 `/pages/projects/shimai-poetry` 的 `Authentication error [code: 10000]`。官方 Workers Builds 自动生成 token 的权限为 Account Settings(read)、Workers Scripts(edit)、Workers KV Storage(edit)、Workers R2 Storage(edit)、Workers Routes(edit)、User Details/Memberships(read)，**无 Cloudflare Pages 权限**。需在 **My Profile → API Tokens** 补 `Cloudflare Pages: Edit`（Pages Write），或在 Settings → Build → API token 换成自建带该权限的 token；账号是 Super Administrator 也没用，因为受限的是 token；
- `wrangler.toml` 为 **Pages 形态**：`name = "shimai-poetry"` + `pages_build_output_dir = "./dist"`（与同账号 `china_world_heritage` 一致），不含 `[assets]`；1.2.4 起由 Workers Builds 形态改回，避免控制台把仓库识别为 Worker 项目而执行 `npx wrangler deploy`；
- `scripts/build.mjs` 零依赖，按 `index.html` 的 `<script>` / `<link>` 实际引用复制文件到 `dist/`（26 个文件），新增数据文件同步 `index.html` 后无需改构建脚本；
- **Git 集成项目不能改回 Direct Upload**，因此不要再加 `wrangler-action` 类工作流；
- 两条渠道部署的是同一份内容，互不依赖；任一渠道挂掉，另一条仍可对外服务；
- 同账号项目 `china_world_heritage` 是同类型的 Pages Git 集成（0 个 Actions 工作流，`china-world-heritage.pages.dev` 返回 200），可作为 push 触发部署的直接参照。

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
