# 诗脉 · 读懂诗人，再读他的诗

> 一个**以人读诗**的古诗文学习图谱：顺着一个人的一生，读懂他写下的每一首诗。
> 从小学到大学课本里的古诗文词赋，先讲清楚「是什么意思」，再讲清楚「为什么会有这一首」。

[![License: MIT](https://img.shields.io/badge/代码许可-MIT-blue.svg)](LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/内容许可-CC%20BY--SA%204.0-orange.svg)](LICENSE-CONTENT.md)
[![Validate](https://github.com/laaaawson/shimai/actions/workflows/validate.yml/badge.svg)](https://github.com/laaaawson/shimai/actions/workflows/validate.yml)

**在线预览**：<https://laaaawson.github.io/shimai/>（运行在 GitHub Pages 上，公网可访问，不依赖任何本地电脑；推送到 `main` 后约 1 分钟自动更新）

备用分发：<https://shimai-poetry.pages.dev/>（Cloudflare Pages 短域名，**不含账户名**，由 `cloudflare-pages.yml` 工作流在 push 时自动部署；首次生效需配置两个 secrets，见[部署与自动发布](#部署与自动发布)）

---

## 为什么要有这个项目

课本把《赤壁赋》《登高》《岳阳楼记》拆成一课一课，注释、翻译、背诵都很完备，唯独少了一件事：**这首诗为什么会出现在这个人生命的这一刻**。

诗脉把顺序倒过来：

1. **诗人** —— 先看完整生平（10～15 个节点，含具体年份、事件、心境、同期作品）；
2. **作品** —— 再点开七层解读：原文 / 注释与译文 / 人物故事 / 创作背景 / 为什么会有这首 / 延伸视频；
3. **时代现场** —— 同一时代的诗人横向并置，看他们如何在同一段历史里写出完全不同的句子。

正文里出现的**每一句诗、每一个人名**都可以点开：诗句跳到对应的完整解读，人物先弹简介卡、再进入该人物的生平线。像翻一本会互相牵连的辞典。

---

## 快速开始

无需安装任何依赖，Node.js ≥ 18 即可。

```bash
git clone https://github.com/laaaawson/shimai.git
cd shimai
npm run serve          # 启动本地预览，默认 http://127.0.0.1:8899/
npm run check          # 数据一致性校验，改完内容务必跑一次
npm run stats          # 查看当前收录规模
```

也可以直接用浏览器打开 `index.html`（纯静态 + hash 路由），但用 `npm run serve` 更接近线上环境。

---

## 站里有什么

| 页面 | 内容 |
| --- | --- |
| 首页 | 项目理念、入口与规模概览 |
| 诗人谱 | 全部诗人，按朝代筛选，进入各自的生平时间线 |
| 时代现场 | 14 段文学史现场，同代诗人并列对照 |
| 作品库 | 按学段、体裁、主题筛选全部篇目 |
| 右侧抽屉 | 点任意作品 / 诗句 / 人名，统一在右侧展开，不下钻新页 |

**内容铁律**（贡献前请先看 [CONTRIBUTING.md](CONTRIBUTING.md)）：

- **原文一律完整，不节选**。长篇如《离骚》《琵琶行》《滕王阁序》《正气歌》也是全文；出名的句子用浅金底 `<mark class="famous">` 高亮，并按句读对齐成完整一句。
- **正文里出现过的诗句都要有完整解读**，不能只留一张「出处卡」。
- **生平按年份升序**，年份、年龄、事件、心境、同期作品互相对得上；公元前用负数比较。

---

## 当前规模

数据由 `npm run stats -- --md` 生成，提交内容后可更新本节。

| 项目 | 数量 |
| --- | ---: |
| 诗人 | 64 |
| 作品 | 292 |
| 时代现场 | 14 |
| 人物 | 133 |
| 诗句入口 | 577 |
| 生平节点 | 722 |
| 生平字数 | 201,168 |
| 原文字数 | 47,725 |
| 高亮片段 | 831 |

| 学段 | 篇数 |
| --- | ---: |
| 高中 | 113 |
| 小学 | 49 |
| 初中 | 75 |
| 大学 | 55 |

---

## 目录结构

```
shimai/
├── index.html              # 唯一入口；<script> 顺序即数据加载顺序
├── css/style.css           # 全部样式（水墨风、抽屉、原文高亮）
├── js/
│   ├── data.js             # 核心数据：POETS / WORKS / ERAS / NAV / VIDEO_LINK
│   ├── data-bajia.js       # 唐宋八大家等分批扩充
│   ├── data-extra*.js      # 课本常见诗人扩充（4 批）
│   ├── data-stages.js      # 生平补丁：覆盖偏简的 stages 为详版
│   ├── data-fulltext*.js   # 全文补丁：把节选篇目补成完整原文 + famous
│   ├── entities.js         # POEM_SOURCES（诗句入口）/ PERSONS（人物）/ buildMatchers()
│   ├── data-sourceworks*.js# 出处卡篇目升级为完整解读（4 批）
│   ├── data-moreworks*.js  # 生平里点名、未成解读的篇目补全（6 批）
│   ├── data-morepoems.js   # 新增作品的名句入口
│   └── app.js              # 渲染层：hash 路由、页面、抽屉、linkify、名句高亮
├── scripts/
│   ├── lib/data.mjs        # 公共装载模块（与浏览器同序合并执行）
│   ├── build.mjs           # npm run build：零依赖组装 dist/（Cloudflare 构建用）
│   ├── validate.mjs        # npm run check
│   ├── stats.mjs           # npm run stats
│   └── serve.mjs           # npm run serve
├── docs/
│   ├── DATA_FORMAT.md      # 数据字典与新增数据规范
│   └── MAINTAINERS.md      # 维护与发布流程
├── wrangler.toml           # Cloudflare Pages 项目名与产物目录
├── .node-version           # 构建环境 Node 版本
├── .github/                # Issue / PR 模板、Actions（校验 + GitHub Pages 部署）
├── CONTRIBUTING.md         # 贡献指南
├── CHANGELOG.md
├── LICENSE                 # 代码：MIT
└── LICENSE-CONTENT.md      # 解读文字：CC BY-SA 4.0
```

技术栈：**零依赖、零构建**。原生 JavaScript + CSS，hash 路由，数据以浏览器全局常量形式按 `index.html` 顺序加载，后加载的文件用 `POETS.push()` / `Object.assign(WORKS, ...)` 增量追加或覆盖。这样做的取舍是：任何人 fork 之后改一个 `.js` 文件、刷新浏览器就能看到效果，不需要 npm install 或打包工具。

---

## 如何贡献

最欢迎的是**内容贡献**，不需要会写代码：

| 想做的事 | 从哪开始 |
| --- | --- |
| 补一篇课本篇目的完整解读 | [贡献指南 · 补一篇作品](CONTRIBUTING.md#补一篇作品) |
| 补一位诗人或丰富某人的生平 | [贡献指南 · 补诗人与生平](CONTRIBUTING.md#补一位诗人--丰富生平) |
| 纠正史实、时序、引文、错字 | 开 [内容纠错 Issue](https://github.com/laaaawson/shimai/issues/new/choose) 或直接改数据文件 |
| 加诗句入口 / 人物关系 | [数据字典 · 知识图谱](docs/DATA_FORMAT.md#知识图谱poem_sources--persons) |
| 改前端交互与排版 | `js/app.js`、`css/style.css`，同样走 PR |

通用流程：

```bash
git checkout -b add/<篇目或功能名>
# 改数据 → 本地 npm run serve 看效果
npm run check        # 必须 0 错误
git commit -m "补录：《XXX》完整解读"
git push origin add/<篇目或功能名>   # 然后开 Pull Request
```

`npm run check` 会检查字段完整性、失效引用、生平年份逆序、节选残留、名句是否命中原文、重复 id 与重复词典 key。CI 会在每个 PR 上跑同一条命令。

---

## 部署与自动发布

本站是纯静态站，推送到 `main` 即发布，**不需要本地电脑常开**。仓库里有三条 GitHub Actions 工作流：

| 工作流 | 作用 |
| --- | --- |
| `Validate`（`validate.yml`） | 每次 PR / push 跑 `npm run check` 与规模统计 |
| `Deploy Pages`（`pages.yml`） | 组装 `_site`（index.html + css/ + js/）并部署到 **GitHub Pages**，地址固定为 `https://laaaawson.github.io/shimai/` |
| `Deploy Cloudflare Pages`（`cloudflare-pages.yml`） | 配置两个 secrets 后，构建 `dist/` 并发布到 **Cloudflare Pages**，地址 `https://shimai-poetry.pages.dev/` |

### Cloudflare：通过 GitHub Actions 自动部署（Pages Direct Upload）

**为什么换地址能去掉内嵌的账户名**：Cloudflare 的 workers.dev 路由格式固定为 `<项目名>.<账户子域>.workers.dev`，`<账户子域>` 是账号级设置，仓库改不了、也**不能省略**（不存在 `<项目名>.workers.dev` 这种地址）；控制台的 Workers & Pages → Your subdomain → Change 只能把它换成另一个字符串，且会影响该账号下所有 Worker。因此本项目把对外备用地址固定为 **<https://shimai-poetry.pages.dev/>** —— Cloudflare Pages 分配的 `<项目名>.pages.dev` 不含任何账户信息。代价是发布必须由 Pages 项目承担。

Cloudflare 控制台改版后，「创建应用程序 → 来自 Git 仓库 → **使用 GitHub 继续**」只会进入 **Workers Builds** 创建页（有「部署命令」「预览命令」，分配 `<项目名>.<账户子域>.workers.dev`），传统 **Pages Git 集成**入口（Continue to Pages / Get started）已不再提供。为拿到 `https://shimai-poetry.pages.dev/`，本项目改用 **Pages Direct Upload 项目 + GitHub Actions**：push `main` 由工作流构建并发布，仍然是通过 GitHub 自动部署，不依赖本地电脑。

仓库侧准备：

- `npm run build` → `scripts/build.mjs`（零依赖，按 `index.html` 的实际引用把入口与 25 个 JS/CSS 复制到 `dist/`，共 26 个文件）；
- `.node-version`：构建环境锁定 Node 22；`wrangler.toml` 保持 **Pages 形态**（`name = "shimai-poetry"` + `pages_build_output_dir = "./dist"`），**不要**改回 `[assets]`（Workers Builds 形态）；
- `npm run deploy:pages`：`npx wrangler pages deploy dist --project-name=shimai-poetry --branch=main`，供本地或控制台备用；
- `.github/workflows/cloudflare-pages.yml`：检查凭据 → `npm run build` → 首次自动执行 `pages project create shimai-poetry --production-branch=main` → `pages deploy dist`。**未配置 secrets 时安全跳过**，不影响 GitHub Pages。

**当前状态（1.2.6 核验）**：仓库侧已就绪并同步到 GitHub；但仓库 secrets 数为 0，`Deploy Cloudflare Pages` 里的 `构建 dist/`、首次创建项目、`部署到 shimai-poetry.pages.dev` 三步均 `skipped`，短域名还没有**第一次成功部署**，暂时是空壳。GitHub Pages 那条渠道不受影响，始终可用。下面 4 步是唯一剩余的一次性动作，配完即长期自动生效。

一次性操作（约 3 分钟）：

1. **My Profile → API Tokens → Create Token**：新建自定义 token，权限 **`Account | Cloudflare Pages | Edit`**（新权限体系为 Pages Write），创建后**复制明文**（只显示一次）；
2. 记下 **Account ID**（控制台 Zone Overview 右侧 API 区；本项目为 `a3bb63a0a6c32d7d9ddf4507342a5d41`）；
3. GitHub 仓库 **Settings → Secrets and variables → Actions** 新建两个 secrets：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`；
4. push `main`（或在 Actions 里手动 **Run workflow**）→ 工作流首次自动创建 `shimai-poetry` Pages 项目并发布 `dist/` 的 26 个文件，日志出现部署成功与 `shimai-poetry.pages.dev` 即上线；之后每次 push 自动更新。

> **为什么必须新建 token**：Workers Builds 自动生成的 token 权限固定（不含 Cloudflare Pages），且其明文无法复制给 GitHub Secrets；因此要单独创建一个带 `Cloudflare Pages: Edit` 的 token。账号是 Super Administrator 也不影响这一点，受限的是 token 本身。

> 建议删除同账号下遗留的 **Worker（Workers Builds）项目** `shimai-poetry`（Settings → General → Delete project），否则 push 时它仍会尝试 `npx wrangler deploy` 并产生失败构建；旧地址 `https://shimai-poetry.chenzhangchao.workers.dev/` 随之停用。**地址由项目类型决定**：Worker 项目分配 `*.workers.dev`，Pages 项目分配 `<项目名>.pages.dev`。

验证部署是否生效：

```bash
npm run build                                                   # 本地先确认 dist/ 产出 26 个文件
curl -I https://shimai-poetry.pages.dev/                         # 200 且 server: cloudflare
curl -s https://shimai-poetry.pages.dev/ | grep '<title>'        # 诗脉 · 读懂诗人，再读他的诗
```

> 项目名不要填 `shimai`：`shimai.pages.dev` 已被他人占用且启用 Cloudflare Access 登录保护。
> 早期版本曾把 Direct Upload 换成 Pages Git 集成（官方规定 Git 集成项目不能切回 Direct Upload）；现因控制台不再提供 Git 集成入口，恢复 Direct Upload 由 Actions 承担。两条渠道（GitHub Pages / Cloudflare Pages）互不依赖，部署的是同一份内容。

### 为什么 `china_world_heritage` 能直接部署

`china_world_heritage` 仓库创建于 **2026-10-04**，是旧版控制台创建的**存量 Pages Git 集成项目**：0 个 GitHub Actions 工作流，但每个 commit 都有 GitHub App `cloudflare-workers-and-pages` 写入的 `Cloudflare Pages` 检查，`china-world-heritage.pages.dev` 返回 200。Cloudflare 继续支持存量项目，所以它能一直「push 即部署」。

`shimai` 创建于 **2026-12-14**（改版后），新建的 Git 连接项目一律走 Workers Builds——官方 [Git integration 文档](https://developers.cloudflare.com/pages/get-started/git-integration/) 开头即写明「For new Git-connected web applications, use Workers Builds」。差异是**项目创建时间与类型**，不是仓库内容、不是构建命令、也不是账号权限。

### 可选：用 API 复刻传统 Pages Git 集成

控制台不给入口，但 **Pages REST API 的 Git 集成端点仍是 GA**：`POST /accounts/{account_id}/pages/projects`（`Pages Write`）与 `POST /accounts/{account_id}/pages/projects/{project_name}/source`（Connect a Git repository，`Pages Write`）。用它们可以建出与 `china_world_heritage` 完全同型的项目，push 自动部署、不需要 secrets、不需要仓库内工作流。

前提：GitHub 账号已连接 Cloudflare（`china_world_heritage` 的 check-run 已证明 GitHub App `cloudflare-workers-and-pages` 已授权该账号）；若 App 的仓库访问范围是「仅选定仓库」，需在 GitHub → Settings → Applications → Cloudflare Pages → Configure 里把 `shimai` 加进去。再准备一个带 **`Pages Write`** 权限的 API Token。

```bash
export CF_TOKEN="<带 Pages Write 的 API Token>"
export CF_ACCOUNT="a3bb63a0a6c32d7d9ddf4507342a5d41"

# 1) 创建 Pages 项目（构建设置与控制台一致）
curl -sS -X POST "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT/pages/projects" \
  -H "Authorization: Bearer $CF_TOKEN" -H "Content-Type: application/json" \
  --data '{"name":"shimai-poetry","production_branch":"main","build_config":{"build_command":"npm run build","destination_dir":"dist","build_caching":true}}'

# 2) 连接 GitHub 仓库，启用 Git 集成部署
curl -sS -X POST "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT/pages/projects/shimai-poetry/source" \
  -H "Authorization: Bearer $CF_TOKEN" -H "Content-Type: application/json" \
  --data '{"type":"github","config":{"owner":"laaaawson","owner_id":"151591035","repo_name":"shimai","repo_id":"1495915117","production_branch":"main","deployments_enabled":true,"production_deployments_enabled":true,"pr_comments_enabled":true,"preview_deployment_setting":"all","preview_branch_includes":[],"preview_branch_excludes":[],"path_includes":[],"path_excludes":[]}}'
```

`owner_id` / `repo_id` 来自 GitHub API（`users/laaaawson` 与 `repos/laaaawson/shimai` 的 `id`），上面已填好。`source` 的 13 个 `config` 字段在 API 中均为必填（`deployments_enabled` 已废弃但仍需给出）。若第 1 步返回项目已存在，跳过第 1 步直接执行第 2 步；若占用名字的是 Worker（Workers Builds）项目，先在控制台删掉它。

成功后 push `main` 由 Cloudflare 直接构建并发布 `dist/`，`https://shimai-poetry.pages.dev/` 生效，commit 上出现 `Cloudflare Pages: Deployed successfully` 检查——与 `china_world_heritage` 完全一致。

> **两条路线互斥**：走 API Git 集成就不要配置 `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` 这两个 secrets，否则 `cloudflare-pages.yml` 会尝试 Direct Upload 到同一个 Git 集成项目。当前 secrets 未配，工作流安全跳过，两者不冲突；任选其一即可。

### 背景实证：同账号已跑通的 Pages 项目

`china_world_heritage`（<https://github.com/laaaawson/china_world_heritage>）是同一账号下已上线的 Cloudflare Pages 项目，说明 `<项目名>.pages.dev` 这条短地址确实可用：

- 仓库里 **0 个 GitHub Actions 工作流**（`actions/runs` 返回 `total_count: 0`），但 `https://china-world-heritage.pages.dev/` 返回 200、响应头 `server: cloudflare`；
- 每个 commit 都有 GitHub App `cloudflare-workers-and-pages` 写入的 check-run `Cloudflare Pages: Deployed successfully`，`wrangler.toml` 为 `name` + `pages_build_output_dir` + `compatibility_date`，无 `[assets]`；
- 它是**旧版控制台创建的传统 Pages Git 集成项目**，因此还能继续用；但新版控制台「使用 GitHub 继续」已直接导向 Workers Builds，新项目无法再复现这个入口。本仓库因此改由 `cloudflare-pages.yml` 工作流发布到同名形态的 Pages 项目（同样使用 `npm run build` / `dist`）。

### 排错

**Cloudflare 控制台 Git 集成构建（1.2.7 实测日志判据）**：

- 日志出现 `shimai@1.2.6 build`、`Success: Build command completed`、`dist/ 共 26 个文件`：代码与构建都没问题；出现 `It seems that you have run wrangler deploy on a Pages project, wrangler pages deploy should be used instead` 说明 **`shimai-poetry` Pages 项目已经建对**（wrangler 通过 API 识别到项目类型）。失败点只在控制台 **Settings → Build 的 Deploy command 仍是 `npx wrangler deploy`**（Workers Builds 残留）：本仓库 `wrangler.toml` 是 Pages 形态（无 `[assets]`），所以 `wrangler deploy` 报 `Missing entry-point to Worker script or to assets directory`。
- 修复：**清空 Deploy command**（优先，Pages 按 Build output directory 直接发布 `dist/`，不需要 API token），并确认 Build command = `npm run build`、Build output directory = `dist`，点 **Save** 保存后再 Retry deployment 或 push `main`；只点 Retry 而不保存不会生效。若改填 `npm run deploy:pages`，则要求该项目 API token 带 **`Account | Cloudflare Pages | Edit`**，否则会报 `Authentication error [code: 10000]`。
- **不要**照错误提示给 `wrangler.toml` 加 `[assets]` 或 `main`：那会回到 Worker 形态、分配 `<项目名>.<账户子域>.workers.dev`，与「去掉账户名」的目标相反。仓库配置无需改动。
- 验证：新日志不再出现 `Executing user deploy command`，且 `curl -I https://shimai-poetry.pages.dev/` 返回 200 且 `server: cloudflare`；在此之前该地址是 0 次成功部署的空壳。
- 与 Direct Upload 互斥：走这条 Git 集成路线就**不要**配 `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`（当前 secrets 仍为 0），否则 `cloudflare-pages.yml` 会向同一个 Pages 项目重复发布。

**当前方案（Direct Upload + Actions）**：

- **「改掉地址名之后就访问不了」**：地址由 Cloudflare 的**项目类型 + 项目名**分配，仓库里 README / `wrangler.toml` 写的地址只是记录，改它不会改变线上路由。一个域名要能访问，必须同时满足：① 存在对应类型的项目；② 该项目有**至少一次成功部署**（把 `dist/` 的 26 个文件传上去）；③ Cloudflare 已自动配好路由。删掉原 Worker 项目后 `*.workers.dev` 立即失效，而新建的 Pages 项目若 0 次部署，`*.pages.dev` 同样是空壳。核验：看 commit 的 check-runs 是否有 `cloudflare-workers-and-pages` App（Git 集成项目是否存在），以及 Actions 里 `部署到 shimai-poetry.pages.dev` 步骤是否 `skipped`（secrets 未配 → 没有部署）；两者都指向「没有一次成功部署」，而不是配置写错了。GitHub Pages 那条渠道不依赖 Cloudflare，始终可用。
- `Deploy Cloudflare Pages` 工作流显示跳过、日志出现 `未配置 CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID`：两个 secrets 没配齐，回到上面的第 3 步；配好后手动 Run workflow 即可，不必改代码。
- 部署报 `Authentication error [code: 10000]` / `A request to the Cloudflare API (/pages/projects/shimai-poetry) failed`：token 缺少 **`Account | Cloudflare Pages | Edit`** 权限，或 `CLOUDFLARE_ACCOUNT_ID` 填错（本项目为 `a3bb63a0a6c32d7d9ddf4507342a5d41`）。在 My Profile → API Tokens 检查该 token 权限，不要用 Workers Builds 自动生成的那个。
- 报 `Missing entry-point to Worker script or to assets directory`：说明部署误用了 `npx wrangler deploy`（Worker 形态）。工作流里用的是 `pages deploy dist`，**不要**照日志建议加回 `[assets]`，那会回到 `*.workers.dev`。
- push 后同时出现一条失败的 Workers Builds 构建：遗留的 Worker 项目还在，按上文建议删除。

**历史排查记录（1.2.0–1.2.4 的 Git 集成路线，现仅作参考）**：

- 若日志出现 `It seems that you have run wrangler deploy on a Pages project, wrangler pages deploy should be used instead` 并报 `Missing entry-point to Worker script or to assets directory`：**Pages 项目已建对**（wrangler 已通过 API 识别到它是 Pages 项目），但 **Settings → Build 里的 Deploy command 仍是 `npx wrangler deploy`**（Workers Builds 残留）。把它改成 **`npm run deploy:pages`**，或清空 Deploy command 让 Pages 按 Build output directory 直接发布 `dist`；**不要**加回 `[assets]`。
  - 改完必须点 **Save / Save changes 保存构建设置**，再触发一次新构建（push 或 Retry deployment）；只点 Retry 而不保存不会生效。
  - **验证改动已生效**：新构建日志的 `Executing user deploy command:` 后面应变成你填的新命令；若仍是 `npx wrangler deploy`，说明字段没保存成功或改错了项目。
- 若 Deploy command 已改为 `npm run deploy:pages`，却报 `A request to the Cloudflare API (/pages/projects/shimai-poetry) failed` + `Authentication error [code: 10000]`：这是 **API token 权限不足**，不是账号权限问题（账号本身可以是 Super Administrator）。Workers Builds 自动生成的 token 只带 Account Settings(read)、Workers Scripts(edit)、Workers KV/R2 Storage(edit)、Workers Routes(edit)，**不含 Cloudflare Pages 权限**。两条解法：
  1. 到 **My Profile → API Tokens** 给该 token 增加 `Account | Cloudflare Pages | Edit`（新权限体系为 Pages Write），或新建一个带此权限的 token 后在项目 **Settings → Build → API token** 中选中它，再重新部署；
  2. 走零凭据路线：删除 Worker 项目，从 **Continue to Pages → Import an existing Git repository** 真正连上仓库（Pages 由 Cloudflare 内部发布 `dist`，不需要 API token）——该入口在新版控制台已移除，故 1.2.5 起改用上面的 Actions 方案。
- 若构建日志出现 `Success: Build command completed` 后报 `✘ [ERROR] Missing entry-point to Worker script or to assets directory`，说明项目仍走 Workers Builds（`npx wrangler deploy`），即选错了项目类型；**不要**加回 `[assets]` 补救（那只会继续得到 `*.workers.dev`），应删除该 Worker 项目并新建 Pages 项目；传统 Pages 由控制台直接发布 `dist/`，不会出现这一步。
- 若 Pages 部署后页面 404 或资源加载不全，检查 **Build output directory 是否为 `dist`**（不是仓库根目录，也不是 `dist/` 的子目录）、Build command 是否为 `npm run build`，以及 `.node-version` 是否被覆盖。
- 若控制台提示项目名已被占用，参见上方的名称冲突说明（先删除同名的 Workers Builds 项目）。

---

## 许可

| 范围 | 许可 |
| --- | --- |
| 代码（`js/app.js`、`css/`、`scripts/`、模板与工作流） | [MIT](LICENSE) |
| 原创解读文字（生平、注释、译文、故事、背景、为什么会有这首） | [CC BY-SA 4.0](LICENSE-CONTENT.md) |
| 古诗文原文 | 作者逝世远超保护期，属公有领域；本站仅作断句、校勘与排版 |

CC BY-SA 的「相同方式共享」是为了让衍生版本也保持开放，避免有人把社区共同维护的解读闭源商用。转载时请署名「诗脉 · shimai 项目贡献者」并附本项目链接。

---

## 路线图

- [ ] 继续补齐 `npm run check` 列出的 19 条内容建议（18 个生平节点差 1 段、林逋生平偏短）
- [ ] 更多「时代现场」的横向对照与地图化呈现
- [ ] 篇目级讨论 / 勘误记录与引用来源标注
- [ ] 导出按学段排列的阅读清单（供课堂使用）

有想法欢迎开 [Issue](https://github.com/laaaawson/shimai/issues)。这是一个公开、免费、只读的学习站，不收集任何用户数据。
