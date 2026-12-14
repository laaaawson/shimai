# 诗脉 · 读懂诗人，再读他的诗

> 一个**以人读诗**的古诗文学习图谱：顺着一个人的一生，读懂他写下的每一首诗。
> 从小学到大学课本里的古诗文词赋，先讲清楚「是什么意思」，再讲清楚「为什么会有这一首」。

[![License: MIT](https://img.shields.io/badge/代码许可-MIT-blue.svg)](LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/内容许可-CC%20BY--SA%204.0-orange.svg)](LICENSE-CONTENT.md)
[![Validate](https://github.com/laaaawson/shimai/actions/workflows/validate.yml/badge.svg)](https://github.com/laaaawson/shimai/actions/workflows/validate.yml)

**在线预览**：<https://laaaawson.github.io/shimai/>（运行在 GitHub Pages 上，公网可访问，不依赖任何本地电脑；推送到 `main` 后约 1 分钟自动更新）

备用分发：<https://shimai-poetry.pages.dev/>（Cloudflare Pages Git 集成，连接本 GitHub 仓库后 push 自动部署，见[部署与自动发布](#部署与自动发布)）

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

本站是纯静态站，推送到 `main` 即发布，**不需要本地电脑常开**。仓库里有两条 GitHub Actions 工作流：

| 工作流 | 作用 |
| --- | --- |
| `Validate`（`validate.yml`） | 每次 PR / push 跑 `npm run check` 与规模统计 |
| `Deploy Pages`（`pages.yml`） | 组装 `_site`（index.html + css/ + js/）并部署到 **GitHub Pages**，地址固定为 `https://laaaawson.github.io/shimai/` |

### Cloudflare：连接 GitHub 自动部署（Pages）

除了 GitHub Actions，Cloudflare 的 **Pages Git 集成**可在 push 到 `main` 时自动拉代码、构建、发布，**不需要 API Token、不需要 secrets、不需要仓库内工作流**。Pages 项目的地址固定为 `<项目名>.pages.dev`，因此项目名取 `shimai-poetry`，对外地址即 **<https://shimai-poetry.pages.dev/>**。

仓库侧准备：

- `npm run build` → `scripts/build.mjs`（零依赖，按 `index.html` 的实际引用把入口与 25 个 JS/CSS 复制到 `dist/`，共 26 个文件）；
- `.node-version`：构建环境锁定 Node 22（Cloudflare 日志实测 `nodejs@22.24.0`）；
- `wrangler.toml` 为 **Pages 形态**：`name = "shimai-poetry"` + `pages_build_output_dir = "./dist"`，与同账号已跑通的 `china_world_heritage` 一致；控制台构建设置仍以 Build command / Build output directory 为准，不执行 `wrangler deploy`。**不要**改回 `[assets]`（Workers Builds 形态），否则会被识别为 Worker 项目并分配 `*.workers.dev` 域名。

一次性操作（Cloudflare 控制台，约 2 分钟）：

1. [Workers & Pages](https://dash.cloudflare.com/?to=%2F%3Aaccount%2Fworkers-and-pages) → **Create application** → 页面底部 **Continue to Pages / Get started** → **Import an existing Git repository** → 选 GitHub、选仓库 `laaaawson/shimai` → **Begin setup**；
2. Project name 填 **`shimai-poetry`**（决定 `<项目名>.pages.dev`）、Production branch = `main`；
3. Framework preset 留空（None）；Build command = `npm run build`，**Build output directory = `dist`**；
4. **Save and Deploy** → 构建日志显示 `npm run build` 成功并上传 `dist/` 中的 26 个文件即部署成功，地址为 **<https://shimai-poetry.pages.dev/>**。之后 push `main` 自动重新部署，PR 也有预览部署。

> ⚠️ 同账号下若仍存在名为 `shimai-poetry` 的 Workers Builds 项目，名称会冲突：先在该项目 → Settings → General → Delete project 删除（或改名），再新建 Pages 项目。原地址 `https://shimai-poetry.chenzhangchao.workers.dev/` 随之停用。

> 🔎 **如何确认选对了项目类型**：创建页若只有 **Build command** 与 **Build output directory** → 传统 Pages（正确）；若出现 **Deploy command**（默认 `npx wrangler deploy`）→ 选成了 Workers Builds。构建日志里出现 `Executing user deploy command: npx wrangler deploy`、`Deployed <项目名> triggers` 或 `https://<项目名>.<账户子域>.workers.dev`，都说明是在旧的 Workers Builds 项目上部署：**地址由项目类型决定，改仓库文件、改 Deploy command 或在旧项目上重新部署都不会得到 `pages.dev` 域名**，必须新建 Pages 项目。另注意要删除的是那个 **Worker（Workers Builds）项目**，不是 Pages 项目；`Deployed shimai-poetry triggers` 出现即说明 Worker 项目仍然存在。

验证部署是否生效：

```bash
npm run build                                                   # 本地先确认 dist/ 产出 26 个文件
curl -I https://shimai-poetry.pages.dev/                         # 200 且 server: cloudflare
curl -s https://shimai-poetry.pages.dev/ | grep '<title>'        # 诗脉 · 读懂诗人，再读他的诗
```

> 项目名不要填 `shimai`：`shimai.pages.dev` 已被他人占用且启用 Cloudflare Access 登录保护。
> Git 集成项目**不能**改回 Direct Upload，所以仓库里不放 `wrangler-action` 工作流。两条渠道互不依赖，部署的是同一份内容。

### 实证：同账号已跑通的 Git 集成

`china_world_heritage`（<https://github.com/laaaawson/china_world_heritage>）是同一账号下已上线的 Cloudflare Pages 项目，可作为「push 即自动部署」的直接证据：

- 仓库里 **0 个 GitHub Actions 工作流**（`actions/runs` 返回 `total_count: 0`），但 `https://china-world-heritage.pages.dev/` 返回 200、响应头 `server: cloudflare`；
- 它的 `README.md` 写明部署方式：推送 GitHub → 控制台连接仓库 → 构建设置 `npm run build` / `dist` → 保存后自动部署；`wrangler.toml` 注释里也提到「Git 集成部署时」的控制台配置；
- 本仓库现在用的就是与它同类型的 **Pages Git 集成**（构建设置同为 `npm run build` / `dist`，由 Cloudflare 直接发布 `dist/`），因此可把它当作「push 即自动部署、地址为 `<项目名>.pages.dev`」的直接参照；早先试过的新版 Workers Builds（部署命令 `npx wrangler deploy`、地址带账户子域）已弃用。

### 排错

- 若日志出现 `It seems that you have run wrangler deploy on a Pages project, wrangler pages deploy should be used instead` 并报 `Missing entry-point to Worker script or to assets directory`：**Pages 项目已建对**（wrangler 已通过 API 识别到它是 Pages 项目），但 **Settings → Build 里的 Deploy command 仍是 `npx wrangler deploy`**（Workers Builds 残留）。把它改成 **`npm run deploy:pages`**（即 `npx wrangler pages deploy dist --project-name shimai-poetry`），或清空 Deploy command 让 Pages 按 Build output directory 直接发布 `dist`；**不要**加回 `[assets]`。
  - 改完必须点 **Save / Save changes 保存构建设置**，再触发一次新构建（push 或 Retry deployment）；只点 Retry 而不保存不会生效。
  - **验证改动已生效**：新构建日志的 `Executing user deploy command:` 后面应变成你填的新命令；若仍是 `npx wrangler deploy`，说明字段没保存成功或改错了项目。
- 若 Deploy command 已改为 `npm run deploy:pages`，却报 `A request to the Cloudflare API (/pages/projects/shimai-poetry) failed` + `Authentication error [code: 10000]`：这是 **API token 权限不足**，不是账号权限问题（账号本身可以是 Super Administrator）。Workers Builds 自动生成的 token 只带 Account Settings(read)、Workers Scripts(edit)、Workers KV/R2 Storage(edit)、Workers Routes(edit)，**不含 Cloudflare Pages 权限**。两条解法：
  1. 到 **My Profile → API Tokens** 给该 token 增加 `Account | Cloudflare Pages | Edit`（新权限体系为 Pages Write），或新建一个带此权限的 token 后在项目 **Settings → Build → API token** 中选中它，再重新部署；
  2. 走零凭据路线：删除 Worker 项目，从 **Continue to Pages → Import an existing Git repository** 真正连上仓库（Pages 由 Cloudflare 内部发布 `dist`，不需要 API token）。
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
