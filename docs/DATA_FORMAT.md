# 数据字典与维护规范

本文是「诗脉」数据层的唯一技术说明。所有内容都由 `js/*.js` 里的浏览器全局常量驱动，没有数据库、没有构建步骤、没有 JSON 接口。

---

## 1. 全局约定

- 数据文件是**普通脚本**，不是 ES Module：顶层用 `const POETS = [...]`、`const WORKS = {...}` 定义全局常量，靠 `index.html` 的 `<script src>` 顺序依次执行。
- **加载顺序就是合并顺序**：后加载的文件可以 `POETS.push(...)`、`Object.assign(WORKS, ...)`，也可以整体覆盖某个字段（如 `data-stages.js` 的 `STAGE_PATCH`、`data-fulltext*.js` 的全文补丁）。
- `index.html` 是顺序的唯一事实来源；`scripts/lib/data.mjs` 直接从它解析脚本清单，因此校验与线上永远同序。
- 新增数据文件**必须**在 `index.html` 中插入 `<script>` 标签，位置决定它覆盖谁。
- 字符串一律用英文单引号 `'` 包裹；正文内的引用用「」或《》。不要用 ASCII 双引号做 JS 字符串分隔符（容易与正文引号冲突）。
- 校验工具用 `new Function()` 把数据文件（排除 `app.js`）拼接执行后取全局常量，`npm run check` 与浏览器看到的是同一份数据。

### 插图文件与清单

- 图片放在 `assets/illus/poet/`（后续还有 `persons/`、`works/`），文件名用条目 id：`<id>.webp`（1280×800，8:5 横幅主图）与 `<id>-thumb.webp`（320×200 缩略图），由 1536×1024 原图裁为 8:5（避开生成平台右下角标识）后生成。
- `js/data-illus.js` 的 `ILLUSTRATIONS.poets[id]` 目前含 `src`、`thumb`、`alt`；作品的 `src` / `thumb` / `alt` 约定相同，后续可加 `refs`、`caption`。
- 规范见 [ILLUSTRATIONS.md](ILLUSTRATIONS.md)；`npm run check` 会校验插图指向的 id 是否存在、文件是否真实存在、`alt` 是否为空。

### 当前脚本顺序

| # | 文件 | 职责 |
| --- | --- | --- |
| 1 | `data.js` | 定义 `POETS` / `WORKS` / `ERAS` / `NAV` / `VIDEO_LINK` |
| 2 | `data-bajia.js` | 唐宋八大家其余七家 |
| 3–17 | `data-extra.js` ~ `data-extra15.js` | 诗人分批扩充：课本常见诗人（4 批）+ 第五批（张九龄、温庭筠、韦庄、黄庭坚、贺铸、杨万里）+ 第六批（王翰、李颀、常建、崔护、李绅、罗隐、杜荀鹤、冯延巳）+ 第七批（张先、宋祁、梅尧臣、苏舜钦、晏几道、陈师道、张耒、晁补之、李之仪、朱敦儒、岳飞）+ 第八批（陈与义、张孝祥、范成大、叶绍翁、刘过、刘克庄、王沂孙、张炎）+ 第九批（元好问、赵孟頫、萨都剌、白朴、高启、唐寅、杨慎、夏完淳）+ 第十批（吴伟业、顾炎武、朱彝尊、王士禛、查慎行、袁枚、黄景仁、林则徐）+ 第十一批（《诗经》民歌、古诗十九首、乐府民歌、曹植、阮籍、左思、谢灵运、鲍照）+ 第十二批（张衡、曹丕、王粲、江淹、谢朓、何逊、阴铿、庾信）+ 第十三批（沈约、吴均、陶弘景、范云、王褒、萧纲、陈叔宝、颜之推）+ 第十四批（谢庄、王融、庾肩吾、徐陵、江总、卢思道、薛道衡、杨素）+ 第十五批（谢惠连、王籍、邢劭、沈炯、魏收、陈暄、张正见、隋炀帝）；并补入 `ERAS`（先秦、汉代、魏晋、南北朝时代现场，持续更新建安与南北朝导语） |
| 18 | `data-stages.js` | `STAGE_PATCH`：把偏简的 `stages` 覆盖为苏轼级详版 |
| 19–22 | `data-fulltext.js` ~ `data-fulltext4.js` | 全文补丁：把节选篇目补成完整 `original` + `famous` |
| 23 | `entities.js` | 定义 `POEM_SOURCES`、`PERSONS`、`buildMatchers()` |
| 24–27 | `data-sourceworks.js` ~ `data-sourceworks4.js` | 出处卡篇目升级为完整解读，并把 `POEM_SOURCES` 指向新作品 |
| 28 | `data-stages2.js` | 生平全面化补丁 `FIX[id]`：给未达标的诗人补 `detail` 段、补挂 `attach` 作品、追加 `add` 节点（按年份稳定排序），使全站诗人都达 ≥10 节点 / 每节点 3 段 / ≥2500 字。**必须在 `data-sourceworks4.js` 之后**（林逋在 sourceworks4 中定义） |
| 29–45 | `data-moreworks.js` ~ `data-moreworks17.js` | 作品补全（17 批）；`data-moreworks13.js` 为第十一批 33 篇，`data-moreworks14.js` 为第十二批 32 篇，`data-moreworks15.js` 为第十三批 30 篇，`data-moreworks16.js` 为第十四批 30 篇，`data-moreworks17.js` 为第十五批 30 篇（含《孔雀东南飞》全文） |
| 46 | `data-morepoems.js` | 新增作品的名句入口（`Object.assign(POEM_SOURCES, ...)`） |
| 47 | `data-morepoems2.js` | 第五批诗人的名句入口与人物卡（`Object.assign(POEM_SOURCES, ...)` + `PERSONS.push(...)`） |
| 48 | `data-morepoems3.js` | 第六批诗人的名句入口与人物卡（`Object.assign(POEM_SOURCES, ...)` + `PERSONS.push(...)`） |
| 49 | `data-morepoems4.js` | 第七批诗人的名句入口与人物卡（`Object.assign(POEM_SOURCES, ...)` + `PERSONS.push(...)`） |
| 50 | `data-morepoems5.js` | 第八批诗人的名句入口与人物卡（207 条名句/篇名入口 + 22 张人物卡） |
| 51 | `data-morepoems6.js` | 第九批诗人的名句入口与人物卡（164 条名句/篇名入口 + 38 张人物卡） |
| 52 | `data-morepoems7.js` | 第十批诗人的名句入口与人物卡（169 条名句/篇名入口 + 44 张人物卡） |
| 53 | `data-morepoems8.js` | 第十一批诗人的名句入口与人物卡（199 条名句/篇名入口 + 40 张人物卡，另更新曹植、谢灵运旧卡） |
| 54 | `data-morepoems9.js` | 第十二批诗人的名句入口与人物卡（169 条名句/篇名入口 + 45 张人物卡，另更新曹丕、王粲旧卡） |
| 55 | `data-morepoems10.js` | 第十三批诗人的名句入口与人物卡（137 条名句/篇名入口 + 5 张新人物卡，另更新沈约、范云、王褒、梁简文帝 4 张旧卡补 `poetId` 与 `related`） |
| 56 | `data-morepoems11.js` | 第十四批诗人的名句入口与人物卡（143 条名句/篇名入口 + 5 张新诗人卡 + 20 张历史人物卡，另更新王融、庾肩吾、徐陵 3 张旧卡补 `poetId` 与 `related`） |
| 57 | `data-morepoems12.js` | 第十五批诗人的名句入口与人物卡（134 条名句/篇名入口 + 4 张新诗人卡 + 9 张历史人物卡，另更新邢劭、魏收、陈暄、隋炀帝 4 张旧卡补 `poetId` 与 `related`） |
| 58 | `data-patches.js` | 校订补丁：`POEM_SOURCES` 错挂改指（`retarget`）、异文改成原文写法（`retext`，旧键删除新键指向同一作品），以及 `BIO_ADD` / `BIO_ADD2` 给 65 位诗人追加简介段（代表作 + 文学史定位，全站简介均 ≥100 字）。**放在 `data-morepoems9.js` 之后**，这样能覆盖全部入口与人物卡 |
| 59 | `data-stageworks.js` | 节点作品挂载补丁：正文里引用了诗句或《篇名》却未挂到该节点 `works` 的作品，按 `poetId → 'year|title'` 统一补上 |
| 60 | `data-taxonomy.js` | 分类口径 `TAXONOMY`：把细分朝代/体裁归并为筛选分组，为诗人补 `dynastyGroup`、为作品补 `dynastyGroup` / `formGroup` |
| 61 | `data-tags.js` | 季节与意象标签：`SEASONS` / `WORK_SEASONS` / `TAG_RULES`，为作品补 `seasons` 与 `tags`，并提供 `SEASON_WORDS` 供搜索扩展 |
| 62 | `data-illus.js` | 插图清单 `ILLUSTRATIONS`：`meta` 风格与说明，`poets` / `persons` / `works` 按 id 登记 `src` / `thumb` / `alt`；缺图自动回退到 SVG 占位 |
| 63 | `app.js` | 渲染层，最后加载 |

第 23 位 `entities.js` 之后的文件可以直接改写 `POEM_SOURCES`、用 `PERSONS.push(...)` 追加人物，这是**有意的覆盖**：把原本只有出处卡的 key 升级成 `{ work: '作品id' }`。

`data-stages2.js` 与 `data-patches.js` 都是**顺序敏感**的补丁文件：前者必须在 `data-sourceworks4.js` 之后，后者必须在 `data-morepoems9.js` 之后。新增补丁时同样先确认被覆盖的数据已定义，再插到它之后。

---

## 2. 数据模型总图

```
POETS[]  ── stages[] ── works: [WORKS 的 id]
   │            │
   │            └── year / age / title / event / detail[] / insight / mood
   ├── id / name / zi / dynasty / years / birthplace / quote / bio / tags[] / color
   │
WORKS{ id: {...} }      七层解读：original / notes / translation / story / background / why
   └── famous[]         传诵名句 → 高亮
   └── poetId           指回 POETS

ERAS[]                 时代现场：poetIds[] 指回 POETS，按生年升序
POEM_SOURCES{ 诗句: { work: '作品id' } }    linkify() 的诗句词典
PERSONS[]              人物卡：poetId 指回 POETS，related[] 指回 PERSONS
NAV[] / VIDEO_LINK     导航与参考视频
```

渲染链路：`app.js` 的 `buildMatchers()` 合并诗句与人物别名 → `linkify(text)` 把正文里的句子/人名变成 `[data-poem]` / `[data-person]` → 点击后统一进右侧抽屉（`openWork` / `openEntity`）。

---

## 3. 诗人 `POETS`

数组，每项：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | ✓ | 小写拼音，全局唯一，如 `sushi` |
| `name` | string | ✓ | 姓名 |
| `zi` | string | ✓ | 字、号，如 `字子瞻，号东坡居士` |
| `dynasty` | string | ✓ | 朝代，用于诗人谱筛选 |
| `years` | string | ✓ | 生卒年，如 `1037—1101`；公元前写 `前340—前278` |
| `birthplace` | string | ✓ | 籍贯（含今地名） |
| `quote` | string | ✓ | 一句话总评 |
| `bio` | string | ✓ | 诗人简介 |
| `tags` | string[] | ✓ | 标签 |
| `color` | string | ✓ | 主题色：`ink` / `cinnabar` / `jade` / `gold` / `red` / `blue` / `teal` |
| `stages` | object[] | ✓ | 生平节点，见下 |

### 生平节点 `stages[]`

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `year` | string | ✓ | 年份，**严格升序**；公元前写 `前340` |
| `age` | string | ✓ | 年龄或 `出生` |
| `title` | string | ✓ | 节点标题 |
| `event` | string | ✓ | 一句话事件 |
| `detail` | string[] | ✓ | 建议 3 段，具体场景与因果 |
| `insight` | string | ✓ | 一句点透 |
| `mood` | string | ✓ | 心境标签 |
| `works` | string[] | ✓ | 只引用已存在的 `WORKS` id，可为空数组 |

`data-stages.js` 的 `STAGE_PATCH` 形如：

```js
STAGE_PATCH['sushi'] = [ /* 完整 stages 数组 */ ];
(function(){
  Object.keys(STAGE_PATCH).forEach(id => {
    const p = POETS.find(x => x.id === id);
    if (p) p.stages = STAGE_PATCH[id];
  });
})();
```

---

## 4. 作品 `WORKS`

以 id 为键的对象。字段：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | ✓ | 必须与对象键一致 |
| `title` | string | ✓ | 篇名，不带「（节选）」 |
| `poetId` | string | ✓ | 必须存在于 `POETS` |
| `year` | string | ✓ | 创作年份 |
| `dynasty` | string | ✓ | 朝代 |
| `stage` | string | ✓ | 对应的人生阶段 |
| `form` | string | ✓ | 体裁，**影响高亮对齐**（见 §6） |
| `theme` | string | ✓ | 主题，作品库筛选用 |
| `school` | string | ✓ | `小学` / `初中` / `高中` / `大学` |
| `video` / `videoLabel` | string | ✓ | 延伸视频链接与标签，可为空串 |
| `original` | string[] | ✓ | **完整原文**，一行一句/一联，禁止省略号与节选 |
| `notes` | [string,string][] | ✓ | `[词语, 释义]` |
| `translation` | string | ✓ | 白话译文 |
| `story` | string | ✓ | 人物故事 |
| `background` | string | ✓ | 创作背景 |
| `why` | string | ✓ | **为什么会有这一首** |
| `famous` | string[] | 选填 | 传诵名句，每条必须能在某行 `original` 中原样命中 |
| `dynastyGroup` / `formGroup` | string | 派生 | 由 `data-taxonomy.js` 按 `TAXONOMY.dynastyOf()` / `TAXONOMY.formOf()` 生成，供作品库筛选；**不要手写进原始作品对象** |
| `seasons` | string[] | 派生 | `['春']` 等季节标签，由 `data-tags.js` 的 `WORK_SEASONS` 写入；允许一首跨两季（如 `'春秋'`），无明确季节线索则留空 |
| `tags` | string[] | 派生 | 意象标签（树木、建筑、月亮、边塞……），由 `TAG_RULES` 按原文正则生成，`TAG_ADD` / `TAG_REMOVE` 做少量补丁；搜索框按标签命中上位词 |

七层解读在抽屉里依次呈现：原文 → 注释与译文 → 人物故事 → 创作背景 → 为什么会有这首 → 延伸视频。

### 扩充作品的写法

```js
const MORE_WORKS_A = {
  shudaonan: { /* 完整作品对象 */ }
};
Object.assign(WORKS, MORE_WORKS_A);
```

`data-fulltext*.js` 是补丁而非新增，形如 `Object.assign(WORKS.xxx, { original: [...], famous: [...] })` 并去掉标题里的「（节选）」。

### 筛选分类口径 `TAXONOMY`（`js/data-taxonomy.js`）

原始 `dynasty` / `form` 允许写细分标签（如「唐 · 盛唐」「词 · 慢词」「乐府 · 七言古诗」），卡片与详情原样展示；作品库、诗人谱的筛选只认统一口径：

- 朝代 `TAXONOMY.dynasties`：先秦 / 汉 / 东晋 / 唐 / 五代 / 北宋 / 南宋 / 元 / 明 / 清；`dynastyOf()` 把「唐 · 盛唐」「盛唐」「唐 · 晚唐」都归到「唐」，「南唐 · 宋」「南宋末」分别归到「五代」「南宋」。
- 体裁 `TAXONOMY.forms`：绝句 / 律诗 / 古体诗 / 乐府 / 歌行 / 楚辞 / 词 / 散曲 / 戏曲 / 赋 / 骈文 / 铭文 / 楹联 / 散文；`formOf()` 按关键词优先归并（如「乐府 · 七言古诗」→ 乐府，「词 · 慢词」→ 词，「山水游记 / 书信 / 史论」→ 散文）。
- 跨代诗人用 `POET_DYNASTY_GROUP` 单独指定（王冕→元、宋濂→明、张岱→明、李清照→南宋）。
- 新增原始标签若不属于已有口径，需在 `TAXONOMY` 的对应函数里补规则，否则会落到「其他」或被归进散文，`npm run check` 会检查 `dynastyGroup` / `formGroup` 是否都在口径列表内。

### 季节与意象标签（`js/data-tags.js`）

- `WORK_SEASONS`：`作品 id → 季节字符串`，如 `'春'`、`'春秋'`、`'夏'`；**新增诗词时按标题/原文的时令线索补一条**。没有明确季节线索的作品不写，`seasons` 为空数组，仍会出现在「全部」与搜索中。
- `TAG_RULES`：`标签名 → 正则`，对 `title + original` 匹配生成 `tags`（如「树木」匹配 松/柏/柳/竹/枫，「建筑」匹配 楼/阁/亭/堂/寺/院……）。`TAG_ADD` 用于补比喻/文化义漏标，`TAG_REMOVE` 用于去「雪喻浪花」这类误标。
- 新增意象分类：在 `TAG_RULES` 加一行，规则尽量用名词和两字词，避免「边」「关」「卒」这类单字在散文中误命中；改完跑 `npm run check` 并抽查该标签命中标题。
- 搜索框口径：`title + theme + original + 诗人名 + 季节同义词（春天/秋季…） + tags`，因此搜「春天」命中 `seasons` 含春的作品，搜「树木」「建筑」命中带相应意象标签的作品。

作品库筛选条会实时显示每个选项在当前其他条件下的可匹配篇数；组合后为 0 的选项置灰不可点，需先切回「全部」或点「清除筛选」。搜索框固定在筛选条左上方，占位提示中已给出「春天 / 树木 / 建筑」等示例词。

---

## 5. 时代现场 `ERAS`

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` / `name` | string | ✓ | 标识与名称，如 `战国楚辞` |
| `years` | string | ✓ | 年代范围 |
| `subtitle` | string | ✓ | 一句话概括 |
| `desc` | string | ✓ | 时代背景 |
| `poetIds` | string[] | ✓ | 必须存在于 `POETS`，**按诗人生年升序** |
| `contrast` | string | ✓ | 横向对照的落点 |
| `color` | string | ✓ | 主题色 |

---

## 6. 知识图谱：`POEM_SOURCES` / `PERSONS`

### `POEM_SOURCES`（`entities.js`）

以**正文中出现过的诗句或篇名**为键：

```js
'但愿人长久': { work: 'shuidiaogetou' },
'前赤壁赋': { work: 'qianchibi' },
```

- 值只应有 `work` 且指向真实 `WORKS` id；**不允许只给出处卡**（`title` / `poet` / `dynasty` 形式），`npm run check` 会报错。
- 同一文件内 key 不得重复；跨文件同名是合法的升级覆盖。
- `buildMatchers()` 把 keys 与 `PERSONS[].aliases` 合并，按 `key.length` 降序排列，保证长句优先命中；`linkify()` 用同一个正则一次性替换，避免嵌套标签。

### `PERSONS`（`entities.js`）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | ✓ | 唯一标识 |
| `name` | string | ✓ | 姓名（也会作为匹配 key） |
| `aliases` | string[] | 选填 | 字、号、别称 |
| `dynasty` / `role` / `bio` | string | ✓ | 朝代、身份、简介 |
| `poetId` | string | 选填 | 有独立生平页时指向 `POETS` |
| `related` | string[] | 选填 | 指向其他 `PERSONS` id，允许前向引用 |

人物卡点击后若 `poetId` 有效，可再进入该诗人的生平线。

---

## 7. 名句高亮机制

`js/app.js`：

1. `famousFor(w)` 合并 `w.famous` 与 `POEM_SOURCES` 中指向本篇的 key（长入口按省略号拆段），过滤掉无法命中原文的片段，按长度降序。
2. `renderOriginalLines(w, cls)` 在每一行内找不重叠区间，交给 `alignSentence()` 向两侧扩到句读边界；韵文（`form` 含诗/词/曲/赋/歌行/绝句/律诗/楚辞等）可覆盖整行，散文只做保守的短句扩展，避免把一大段古文整块刷金。
3. 输出 `<mark class="famous" title="传诵名句">`，样式在 `css/style.css`。

诗人页、作品抽屉、实体卡三处原文统一调用 `renderOriginalLines()`，保证高亮一致。`scripts/validate.mjs` 复用同一段代码校验「无高亮作品」与「疑似半句高亮」。

---

## 8. 新增数据文件的规范

1. 命名沿用 `data-<用途><批次>.js`，如 `data-moreworks11.js`；
2. 文件头注释写明批次职责与加载位置；
3. 用 `const MORE_WORKS_G = {...}` + `Object.assign(WORKS, MORE_WORKS_G)` 这类模式，不要重复声明 `WORKS`；
4. 在 `index.html` 的合适位置插入 `<script src="js/新文件.js"></script>`；
5. 若补了新作品的正文名句，在 `data-morepoems.js` 或下一批 `data-morepoems*.js` 追加 `{ "句子": { work: "id" } }`；
6. 跑 `npm run check`、`npm run stats`，更新 README 规模表与 `CHANGELOG.md`。

---

## 9. `npm run check` 覆盖的检查

| 类别 | 检查项 | 级别 |
| --- | --- | --- |
| 装载 | 脚本存在、不重复加载、逐文件语法解析、合并执行成功 | 错误 |
| 诗人 | 字段完整、id 唯一、生平年份升序、`works` 引用有效 | 错误 |
| 作品 | 字段完整、id 与键一致、`poetId` 有效、无节选/省略号、`famous` 命中原文、`notes` 结构、七层解读不为空 | 错误 |
| 诗句入口 | `work` 指向真实作品、不允许出处卡、同文件内 key 不重复 | 错误 |
| 人物/时代 | 字段完整、id 唯一、`poetId` / `related` / `poetIds` 有效、时代内按生年排序 | 错误 / 警告 |
| 高亮 | 每篇至少一处高亮、无半句高亮、高亮逻辑可执行 | 警告 |
| 文本卫生 | 英文残留 / TODO 占位 | 警告 |
| 内容建议 | 生平节点 `detail` 不足 3 段、生平正文不足 2000 字 | 建议（不阻断） |

退出码：有错误为 1；`npm run check:strict` 时警告也返回 1。建议级提示不阻断，它们是当前开放的内容欠账，也是新贡献者最容易上手的入口。
