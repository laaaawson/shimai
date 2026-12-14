# 诗脉 · 读懂诗人，再读他的诗

> 一个**以人读诗**的古诗文学习图谱：顺着一个人的一生，读懂他写下的每一首诗。
> 从小学到大学课本里的古诗文词赋，先讲清楚「是什么意思」，再讲清楚「为什么会有这一首」。

[![License: MIT](https://img.shields.io/badge/代码许可-MIT-blue.svg)](LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/内容许可-CC%20BY--SA%204.0-orange.svg)](LICENSE-CONTENT.md)
[![Validate](https://github.com/laaaawson/shimai/actions/workflows/validate.yml/badge.svg)](https://github.com/laaaawson/shimai/actions/workflows/validate.yml)

**在线预览**：<https://laaaawson.github.io/shimai/>（由 GitHub Pages 自动部署，推送到 `main` 后约 1 分钟生效）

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
│   ├── validate.mjs        # npm run check
│   ├── stats.mjs           # npm run stats
│   └── serve.mjs           # npm run serve
├── docs/
│   ├── DATA_FORMAT.md      # 数据字典与新增数据规范
│   └── MAINTAINERS.md      # 维护与发布流程
├── .github/                # Issue / PR 模板、Actions（校验 + Pages 部署）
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
