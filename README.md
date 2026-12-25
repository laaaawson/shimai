# 诗脉 · 读懂诗人，再读他的诗

> 一个**以人读诗**的古诗文学习图谱：顺着一个人的一生，读懂他写下的每一首诗。
> 从小学到大学课本里的古诗文词赋，先讲清楚「是什么意思」，再讲清楚「为什么会有这一首」。

[![License: MIT](https://img.shields.io/badge/代码许可-MIT-blue.svg)](LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/内容许可-CC%20BY--SA%204.0-orange.svg)](LICENSE-CONTENT.md)
[![Validate](https://github.com/laaaawson/shimai/actions/workflows/validate.yml/badge.svg)](https://github.com/laaaawson/shimai/actions/workflows/validate.yml)

**在线预览**：<https://laaaawson.github.io/shimai/>（运行在 GitHub Pages 上，公网可访问，不依赖任何本地电脑；推送到 `main` 后约 1 分钟自动更新）

备用分发：<https://shimai-poetry.pages.dev/>（Cloudflare Pages 控制台直连本仓库，push 自动部署，地址不含账户名；见[部署与自动发布](#部署与自动发布)）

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
| 诗人 | 153 |
| 作品 | 620 |
| 时代现场 | 18 |
| 人物 | 420 |
| 插图 | 58 |
| 诗句入口 | 2,280 |
| 生平节点 | 1,784 |
| 生平字数 | 466,915 |
| 原文字数 | 77,505 |
| 高亮片段 | 2,068 |

| 学段 | 篇数 |
| --- | ---: |
| 高中 | 309 |
| 小学 | 76 |
| 初中 | 132 |
| 大学 | 103 |

---

## 目录结构

```
shimai/
├── index.html              # 唯一入口；<script> 顺序即数据加载顺序
├── favicon.svg             # 站点图标（朱砂诗笺）
├── robots.txt              # 爬虫规则 + Sitemap 指向
├── sitemap.xml             # 站点地图（hash 路由单页，只列首页）
├── 404.html                # 未找到页面（兼容 Pages 根路径与 GitHub Pages 子路径）
├── _headers                # Cloudflare Pages 安全头与缓存策略
├── css/style.css           # 全部样式（水墨风、抽屉、原文高亮）
├── js/
│   ├── data.js             # 核心数据：POETS / WORKS / ERAS / NAV / VIDEO_LINK
│   ├── data-bajia.js       # 唐宋八大家等分批扩充
│   ├── data-extra*.js      # 诗人分批扩充（15 批：data-extra10.js 为清代 8 家，data-extra11.js 为先秦汉魏六朝 8 家，data-extra12.js 为汉魏六朝续补：张衡、曹丕、王粲、江淹、谢朓、何逊、阴铿、庾信，data-extra13.js 为南北朝齐梁陈隋续补：沈约、吴均、陶弘景、范云、王褒、萧纲、陈叔宝、颜之推，data-extra14.js 为南北朝至隋续补：谢庄、王融、庾肩吾、徐陵、江总、卢思道、薛道衡、杨素，data-extra15.js 为汉魏六朝至隋续补：谢惠连、王籍、邢劭、沈炯、魏收、陈暄、张正见、隋炀帝）
│   ├── data-stages.js      # 生平补丁：覆盖偏简的 stages 为详版
│   ├── data-stages2.js     # 生平全面化补丁：为 54 位未达标诗人补齐 10+ 节点 / 3 段 detail / 2500+ 字，并为其他诗人补挂作品（须在 sourceworks4 之后加载）
│   ├── data-fulltext*.js   # 全文补丁：把节选篇目补成完整原文 + famous
│   ├── entities.js         # POEM_SOURCES（诗句入口）/ PERSONS（人物）/ buildMatchers()
│   ├── data-sourceworks*.js# 出处卡篇目升级为完整解读（4 批）
│   ├── data-moreworks*.js  # 作品补全（17 批：data-moreworks13.js 为第十一批 33 篇，data-moreworks14.js 为第十二批 32 篇，data-moreworks15.js 为第十三批 30 篇，data-moreworks16.js 为第十四批 30 篇，data-moreworks17.js 为第十五批 30 篇（含《孔雀东南飞》全文））
│   ├── data-morepoems.js   # 新增作品的名句入口
│   ├── data-morepoems2.js  # 第五批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems3.js  # 第六批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems4.js  # 第七批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems5.js  # 第八批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems6.js  # 第九批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems7.js  # 第十批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems8.js  # 第十一批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems9.js  # 第十二批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems10.js # 第十三批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems11.js # 第十四批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-morepoems12.js # 第十五批诗人的名句入口与人物卡（POEM_SOURCES / PERSONS）
│   ├── data-patches.js     # 名句入口校订（错挂改指、异文归一）与 65 位诗人简介补全（BIO_ADD / BIO_ADD2，全站简介均 ≥100 字）
│   ├── data-stageworks.js  # 节点作品挂载补丁：正文引用的作品补挂到 stages[].works
│   ├── data-taxonomy.js    # 分类口径：朝代/体裁归并成筛选分组，原始细分标签保留展示
│   ├── data-tags.js        # 季节与意象标签：春夏秋冬筛选 + 树木/建筑等搜索标签
│   ├── data-illus.js       # 插图清单：诗人 / 人物 / 作品的 AI 工笔画像与诗意图路径、alt 文案
│   └── app.js              # 渲染层：hash 路由、页面、抽屉、linkify、名句高亮
├── assets/
│   └── illus/poet/         # 诗人画像 WebP（1280×800，8:5 横幅主图 + 320×200 缩略图），命名用诗人 id
├── scripts/
│   ├── lib/data.mjs        # 公共装载模块（与浏览器同序合并执行）
│   ├── build.mjs           # npm run build：零依赖组装 dist/（Cloudflare 构建用）
│   ├── validate.mjs        # npm run check
│   ├── stats.mjs           # npm run stats
│   └── serve.mjs           # npm run serve
├── docs/
│   ├── DATA_FORMAT.md      # 数据字典与新增数据规范
│   ├── MAINTAINERS.md      # 维护与发布流程
│   └── ROADMAP.md          # 扩充路线图：待补诗人批次与收录标准
├── wrangler.toml           # Cloudflare Pages 项目名与构建输出目录
├── .node-version           # 构建环境 Node 版本（22）
├── .github/                # Issue / PR 模板、Actions（数据校验 + GitHub Pages 部署）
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

本站是纯静态站，推送到 `main` 即发布，**不需要本地电脑常开**。仓库里保留两条 GitHub Actions 工作流，只负责校验与 GitHub Pages；**Cloudflare Pages 由控制台直接连接本仓库部署，不经过 Actions、不需要 secrets**（与同账号的 [china_world_heritage](https://github.com/laaaawson/china_world_heritage) 完全同型）。

| 工作流 | 作用 |
| --- | --- |
| `Validate`（`validate.yml`） | 每次 PR / push 跑 `npm run check` 与规模统计 |
| `Deploy Pages`（`pages.yml`） | 部署到 **GitHub Pages**，地址固定为 `https://laaaawson.github.io/shimai/` |

### Cloudflare Pages：控制台连接 GitHub，push 自动部署

对外正式地址：**<https://shimai-poetry.pages.dev/>**（`<项目名>.pages.dev`，不含任何账户名）。

一次性操作（Cloudflare 控制台，约 2 分钟）：

1. 确认仓库已推送到 GitHub（`laaaawson/shimai`，`main` 分支）；
2. 打开 **Pages 专属创建入口**：<https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages>（即 Workers & Pages → **Create application** 页面底部「**Looking to deploy Pages? Get Started**」/「Continue to Pages」链接；直接点 GitHub 卡片会进 Workers Builds 创建页，那里有「部署命令」「预览命令」两个输入框，**不是** Pages）→ **Import an existing Git repository**（已有 `shimai-poetry` Pages 项目则直接进入该项目 Settings）；
3. 选择仓库 `laaaawson/shimai`，构建设置只填三项：
   - **Production branch** = `main`
   - **Build command** = `npm run build`
   - **Build output directory** = `dist`
   - 若界面有 **Deploy command** 字段：**清空留空**，不要填 `npx wrangler deploy`（那是 Worker 形态的命令）；
4. **Save and Deploy**：日志出现 `Success: Build command completed`、上传 `dist/` 的 186 个文件、部署成功即上线。之后每次 push `main` 自动重新部署，PR 也有预览部署。
   - **成功判据（可远程核验）**：Pages Git 集成部署成功后，GitHub commit 上会出现由 GitHub App `cloudflare-workers-and-pages` 写入的 check-run **`Cloudflare Pages: Deployed successfully`**（同账号 `china_world_heritage` 的每个 commit 都有）；本仓库所有 commit 目前只有两条 `github-actions` 检查（数据一致性校验、部署到 GitHub Pages），说明尚未连上 Pages Git 集成。

仓库侧对应文件：

- `wrangler.toml`：Pages 形态（`name = "shimai-poetry"` + `pages_build_output_dir = "./dist"`），**不要**改成 `[assets]` 或 `main` —— 那是 Worker 形态，会分配 `<项目名>.<账户子域>.workers.dev`，地址里会带账户名；
- `scripts/build.mjs`（`npm run build`）：零依赖，把 `index.html`、它引用的 64 个 JS/CSS、`assets/` 插图目录，以及 `favicon.svg` / `robots.txt` / `sitemap.xml` / `404.html` / `_headers` 复制到 `dist/`（当前共 186 个文件）；新增数据文件同步 `index.html` 后无需改构建脚本，新增插图直接放进 `assets/illus/` 并在 `js/data-illus.js` 登记；
- `.node-version`：锁定 Node 22（Cloudflare 日志实测 `nodejs@22.24.0`）；
- 站点级静态文件与参考站点的 `public/` 等价，直接放在仓库根目录：`favicon.svg`、`robots.txt`、`sitemap.xml`（hash 路由单页，只列首页）、`404.html`、`_headers`（Cloudflare Pages 的安全头与缓存策略，GitHub Pages 忽略）。

验证部署是否生效：

```bash
npm run build   # 本地先确认 dist/ 产出 186 个文件
curl -I https://shimai-poetry.pages.dev/                        # 200 且 server: cloudflare
curl -s https://shimai-poetry.pages.dev/ | grep '<title>'       # 诗脉 · 读懂诗人，再读他的诗
curl -sI https://shimai-poetry.pages.dev/favicon.svg | head -1  # 200
```

> 项目名不要填 `shimai`：`shimai.pages.dev` 已被他人占用且启用 Cloudflare Access 登录保护。
> 为什么不用 `*.workers.dev`：官方路由格式固定为 `<Worker 名>.<账户子域>.workers.dev`，账户子域是账号级设置、不能省略也不能由仓库改动，只有 Pages 的 `<项目名>.pages.dev` 不含账户名。

### 排错

- **构建日志出现 `Executing user deploy command: npx wrangler deploy`，随后 `It seems that you have run wrangler deploy on a Pages project`（该警告只因仓库 `wrangler.toml` 含 `pages_build_output_dir` 而触发）并报 `Missing entry-point to Worker script or to assets directory`**：说明这次构建跑在 **Worker（Workers Builds）项目**上、部署命令仍是默认的 `npx wrangler deploy`，**不是 Pages Git 集成项目**（Pages 项目没有「部署命令」这一步，构建完直接发布 `dist/`）。处理：Workers & Pages 里找到带「部署命令 / 预览命令」的那个同名项目 → Settings → General → **Delete project** 删除；然后从上面的 Pages 创建入口重新连接 Git。**不要**照错误提示给 `wrangler.toml` 加 `[assets]`，那会退回 `*.workers.dev` 形态。
- 若确认已有 Pages 项目且在 Settings → Build 里看到 Deploy command 残留：**清空 Deploy command**（或填 `npx wrangler pages deploy dist --project-name=shimai-poetry --branch=main` 且保证 token 有 `Cloudflare Pages: Edit`），点 **Save** 后再 Retry deployment。
- **地址打不开但日志成功**：确认部署落在 `shimai-poetry` 这个 Pages 项目上，且至少有一次成功部署；`*.pages.dev` 需要首次部署完成后才可访问。
- **页面 404 或样式/脚本丢失**：检查 Build output directory 是 `dist`（不是仓库根、也不是 `dist/` 子目录）、Build command 是 `npm run build`。
- **push 后同时出现一条失败的 Workers Builds 构建**（`Executing user deploy command: npx wrangler deploy` / `Deployed shimai-poetry triggers` / `*.workers.dev`）：同账号下还留着同名的旧 Worker（Workers Builds）项目，Settings → General → Delete 删除它即可；旧地址 `https://shimai-poetry.chenzhangchao.workers.dev/` 随之停用。
- 历史路线（Direct Upload + Actions + secrets、Workers Builds、API 复刻 Git 集成）已于 1.3.0 移除，过程记录见 [CHANGELOG](CHANGELOG.md)。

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
