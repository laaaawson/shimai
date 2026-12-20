# 更新日志

本项目采用 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 风格，日期为 `YYYY-MM-DD`。
`package.json` 的版本号只表示工程结构版本，内容增补不逐一发版。

## [1.13.0] - 2026-12-20 — 诗人与作品扩容第九批（第十三批 · 南北朝齐梁陈隋续补）：新增 8 位诗人、30 篇完整解读

### 新增

- **`js/data-extra13.js`（8 位诗人）**：均按「苏轼标准」撰写生平（11～12 个节点、每节点 3 段 detail、生平 2544～2807 字，简介均 ≥128 字），并入南北朝时代现场（更新 `subtitle/desc/contrast`）：
  - **沈约**（441—513，字休文，永明体与四声八病、《宋书》撰者）：11 节点；作品《别范安成》《夜夜曲》《石塘濑听猿》《伤谢朓》。
  - **吴均**（469—520，字叔庠，「吴均体」、文史学家）：11 节点；作品《山中杂诗》《与朱元思书》《答柳恽》《赠王桂阳》《胡无人行》。
  - **陶弘景**（456—536，字通明，贞白先生，「山中宰相」）：11 节点；作品《诏问山中何所有赋诗以答》《答谢中书书》《寒夜怨》。
  - **范云**（451—503，字彦龙，竟陵八友、霄城县侯）：11 节点；作品《之零陵郡次新亭》《送沈记室夜别》《渡黄河》《咏寒松》。
  - **王褒**（约513—576，字子渊，琅邪王氏，由梁入周）：12 节点；作品《渡河北》《关山月》《高句丽》《咏月赠人》。
  - **萧纲**（503—551，字世缵，梁简文帝，宫体诗与东宫学士）：11 节点；作品《采莲赋》《咏内人昼眠》《江南弄·采莲曲》《夜夜曲》。
  - **陈叔宝**（553—604，字元秀，陈后主，《玉树后庭花》）：11 节点；作品《玉树后庭花》《入隋侍宴应诏诗》《戏赠沈后》。
  - **颜之推**（531—约591，字介，《颜氏家训》作者，历梁、齐、周、隋）：11 节点；作品《古意诗二首·其一》《从周入齐夜度砥柱》《颜氏家训·序致》。
- **`js/data-moreworks15.js`（30 篇完整作品解读）**：每篇含原文全文（不节选）与七层解读（原文 / 释义 / 人物故事 / 创作背景 / 为什么会有这首等）；名句用整句高亮；30 篇全部挂载到对应诗人生平节点。
- **`js/data-morepoems10.js`**：新增 137 条诗句入口（全部指向完整作品解读，无出处卡）；新增 5 张人物卡 `wujun`、`taohongjing`、`chenshubao`、`yanzhitui`、`zhanglihua`（均带 `poetId` 或关联作品人物），更新 4 张旧卡 `shenyue`、`fanyun`、`wangbao`、`liangjiandi`。
- **`js/data-tags.js`**：为第十三批 30 篇作品补 `WORK_SEASONS` 季节标注。

### 变更

- 脚本 53 → **56** 个：`index.html` 在 `data-extra12.js` 后接入 `data-extra13.js`、`data-moreworks14.js` 后接入 `data-moreworks15.js`、`data-morepoems9.js` 后接入 `data-morepoems10.js`（须位于 `data-patches.js` 之前）；`npm run build` 产出 `dist/` 60 → **63** 个文件（index.html + 57 个引用资源 + 5 个静态文件）；版本号 1.12.0 → 1.13.0。
- 数据规模：诗人 129 → **137**、作品 530 → **560**、人物 377 → **382**、诗句入口 1,866 → **2,003**、生平节点 1,518 → **1,607**、生平正文 402,994 → **423,985** 字（约 40.3 万 → 42.4 万字）、原文 67,515 → **69,608** 字、可高亮片段 1,743 → **1,851** 处；时代现场 18 不变；学段分布：高中 238 → 261、小学 69 → 71、初中 120 → 125、大学 103 不变。
- 校验：`npm run check` 错误 0 / 警告 0 / 内容建议 0；8 位新诗人全部 ≥10 节点、每节点 3 段 detail、生平 ≥2500 字，全站「作品未挂载节点」维持 0。
- 同步 `README.md`、`docs/MAINTAINERS.md`、`docs/ROADMAP.md`、`docs/DATA_FORMAT.md`（脚本顺序表 1–56，新增 extra13 / moreworks15 / morepoems10 三行）。

## [1.12.0] - 2026-12-20 — 全站诗人生平补齐至「苏轼标准」、补全诗人简介并校订名句入口

### 新增

- **`js/data-stages2.js`（生平全面化补丁）**：以 `FIX[poetId]` 为 54 位未达标诗人补齐生平——对每节点 `detail` 少于 3 段的补写段落，用 `attach` 把正文引用却未挂载的作品挂回节点，用 `add` 追加缺失阶段（按年份稳定排序）。补写后全站 **129 位诗人全部达到「苏轼标准」**：每人 ≥10 个节点、每节点 3 段 detail、生平 ≥2500 字（多数 11～12 节点，2500～4000 字）。
  - 重点重写：韩愈、柳宗元、欧阳修、苏辙、曾巩、王安石（唐宋八大家的 2 段 detail 结构缺口全部补齐）；王昌龄、周邦彦、关汉卿、林逋、张岱、姜夔、秦观、温庭筠、贺铸、王翰、常建、李绅、杜荀鹤、冯延巳、宋祁、晏几道、陈师道、张耒、朱敦儒、罗隐、张先、梅尧臣、苏舜钦、晁补之、李之仪、王之涣、崔护、李颀、韦庄、杨万里、张九龄、岳飞、刘过、孟浩然、贺知章、柳永、归有光、汤显祖、王磐、王实甫、睢景臣、吴文英、王沂孙、张炎、萨都剌等。
  - 作品挂载：全站「作品未挂到任何生平节点」由 28 篇降为 0；同时为苏轼、李白、杜甫、白居易、杜牧、李清照、柳永、范仲淹、刘禹锡、王勃、李贺、韦应物、龚自珍、于谦、王冕、晏殊等补挂节点作品。
- **`js/data-patches.js`（校订补丁）**：
  - `POEM_SOURCES` 错挂改指 3 条（常记溪亭 → 《如梦令·常记溪亭日暮》；己亥杂诗两键 → 《己亥杂诗·其二百二十》）；
  - 名句入口异文改写为原文写法 12 条（如「浑似梦」→「浑是梦」，旧键删除、新键指向同一作品）；
  - `BIO_ADD` / `BIO_ADD2` 为 65 位诗人页简介追加一段，点出代表作与文学史定位：其中 41 位如屈原、曹操、陶渊明、孟浩然、王昌龄、高适、岑参、崔颢、张若虚、贺知章、白居易、杜牧、李商隐、李清照、陆游、柳永、范仲淹、李煜、刘禹锡、王勃、陈子昂、王之涣、李贺、韦应物、张继、孟郊、文天祥、龚自珍、于谦、王冕、郑燮、晏殊、秦观、周邦彦、元稹、刘长卿、纳兰性德、马致远、张养浩、朱熹、曾几；另 24 位原不足 100 字（李白、杜甫、辛弃疾、韩愈、柳宗元、欧阳修、苏辙、王安石、曾巩、王维、宋濂、张岱、归有光、汤显祖、王磐、关汉卿、睢景臣、姜夔、张衡、曹丕、王粲、江淹、谢朓、阴铿）再补一段。改后全站 129 位诗人简介 **均不少于 100 字**（平均约 139 字，最长 247 字），且都含生平、代表作、文学史定位三要素。

### 修正

- **名句入口对齐原文**：全站 1,866 条诗句入口与对应作品原文逐条比对，15 条不一致全部校订；可高亮片段 1,740 → 1,743。
- **校验内容建议清零**：`npm run check` 由「错误 0 / 警告 0 / 内容建议 19」降为「0 / 0 / 0」——旧有的「detail 仅 2 段」「生平偏短」两类建议随本轮补写全部消除。

### 变更

- 脚本 51 → 53 个（`index.html` 新增 `data-stages2.js` 于 `data-sourceworks4.js` 之后、`data-patches.js` 于 `data-morepoems9.js` 之后）；`npm run build` 产出 `dist/` 58 → 60 个文件（index.html + 54 个引用资源 + 5 个静态文件）；版本号 1.11.0 → 1.12.0。
- 数据规模：生平节点 1,434 → 1,518，生平正文 375,854 → 402,994 字（约 37.6 万 → 40.3 万字）；诗人 129、作品 530、时代现场 18、人物 377、诗句入口 1,866、原文 67,515 字均不变；学段分布不变（高中 238、小学 69、初中 120、大学 103）。
- 同步 `README.md`、`docs/DATA_FORMAT.md`（脚本顺序表 1–53，新增两行补丁说明与顺序敏感提示）、`docs/MAINTAINERS.md`、`docs/ROADMAP.md`（当前进度与「生平与简介全面化」完成项）；清理 `CHANGELOG.md` 中重复的一份 1.11.0 记录。

## [1.11.0] - 2026-12-20 — 诗人与作品扩容第八批（第十二批 · 汉魏六朝续补）：新增 8 位诗人、32 篇完整解读

### 新增

- **八位诗人**（均按苏轼标准撰写生平：11 个节点、每节点 3 段 detail、生平 2500～2850 字，接入或更新汉代、建安、南北朝时代现场）：
  - **张衡**（78—139，字平子，东汉科学家、文学家，入汉代现场）：11 个节点；作品《四愁诗》《归田赋》《同声歌》《怨篇》。
  - **曹丕**（187—226，字子桓，魏文帝，入建安现场）：11 个节点；作品《燕歌行》《杂诗二首·其一》《芙蓉池作》《善哉行·上山采薇》。
  - **王粲**（177—217，字仲宣，建安七子之首，入建安现场）：11 个节点；作品《七哀诗三首·其一》《其二》《登楼赋》《从军诗五首·其三》。
  - **江淹**（444—505，字文通，宋齐梁三朝文士，入南北朝现场）：11 个节点；作品《别赋》《古离别》《望荆山》《游黄檗山》。
  - **谢朓**（464—499，字玄晖，永明体代表、谢宣城，入南北朝现场）：11 个节点；作品《晚登三山还望京邑》《之宣城郡出新林浦向板桥》《玉阶怨》《游东田》。
  - **何逊**（约472—519，字仲言，何水部，入南北朝现场）：11 个节点；作品《相送》《临行与故游夜别》《咏早梅》《与胡兴安夜别》。
  - **阴铿**（约511—563，字子坚，与何逊并称「阴何」，入南北朝现场）：11 个节点；作品《江津送刘光禄不及》《渡青草湖》《晚出新亭》《开善寺》。
  - **庾信**（513—581，字子山，庾开府，入南北朝现场）：11 个节点；作品《拟咏怀二十七首·其七》《其十一》《寄王琳》《重别周尚书二首·其一》。
- **32 篇完整解读**（`js/data-moreworks14.js`）：一律全文收录、七层解读（长赋《归田赋》《登楼赋》《别赋》均为全文）；配套 `js/data-morepoems9.js` 新增 169 条名句/篇名入口与 45 张人物卡（六位新诗人 + 39 位相关人物：蔡邕、张堪、邓骘、汉安帝、汉顺帝、甄氏、贾诩、吴质、陈群、司马懿、刘表、刘琮、钟繇、徐干、刘桢、孔融、萧道成、刘景素、郭璞、梁武帝、萧子良、王融、萧遥光、东昏侯、谢安、范云、何承天、萧伟、萧续、梁元帝、陈文帝、徐陵、陈宣帝、庾肩吾、梁简文帝、宇文泰、王褒、周弘正、王琳；并更新曹丕、王粲两张既有卡片，补上 `poetId` 与生平关联）。
- **时代现场更新**：汉代补入张衡、建安补入王粲与曹丕、南北朝补入江淹、谢朓、何逊、阴铿、庾信，均按生年排序；同步改写汉代、建安、南北朝三处 `subtitle` / `desc` / `contrast`。
- **分类与标签**：`data-tags.js` 新增 32 条季节标注（春 5、夏 1、秋 16、冬 1，其余 9 条留空）；`index.html` 接入 `data-extra12.js`、`data-moreworks14.js`、`data-morepoems9.js` 三个脚本。

### 变更

- 脚本 48 → 51 个；`npm run build` 产出 `dist/` 55 → 58 个文件（index.html + 52 个引用资源 + 5 个静态文件）；版本号 1.10.0 → 1.11.0。
- 数据规模：诗人 121 → 129，作品 498 → 530，人物 332 → 377，诗句入口 1,697 → 1,866，生平节点 1,346 → 1,434，生平正文约 35.4 万 → 37.6 万字，原文 63,707 → 67,515 字，高亮片段 1,622 → 1,740；学段 高中 222→238、初中 115→120、大学 92→103（小学 69 不变）；时代现场 18 个不变。
- 同步 `README.md`、`docs/DATA_FORMAT.md`、`docs/MAINTAINERS.md`、`docs/ROADMAP.md`（第十二批标为已完成主干，可续补名单：《孔雀东南飞》、《诗经》与《古诗十九首》其余篇目，沈约、吴均、王褒等南北朝诗人）。

## [1.10.0] - 2026-12-18 — 诗人与作品扩容第七批（第十一批 · 先秦汉魏六朝）：新增 8 位诗人、33 篇完整解读

### 新增

- **八位诗人 / 总目**（均按苏轼标准撰写生平：11～14 个节点、每节点 3 段 detail、生平均 3200 字以上，接入新增的先秦、汉代、魏晋、南北朝四个时代现场，建安现场补入曹植）：
  - **《诗经》民歌**（佚名，约前11—前6世纪，先秦）：13 个节点；作品《关雎》《蒹葭》《氓》《采薇》。
  - **古诗十九首**（佚名，约140—190，东汉）：11 个节点；作品《行行重行行》《涉江采芙蓉》《庭中有奇树》《迢迢牵牛星》。
  - **乐府民歌**（佚名，约前120—6世纪，汉与南北朝）：11 个节点；作品《陌上桑》《长歌行》《十五从军征》《敕勒歌》《木兰诗》。
  - **曹植**（192—232，字子建，封陈王，谥思，建安之杰）：14 个节点；作品《白马篇》《七步诗》《洛神赋》《野田黄雀行》。
  - **阮籍**（210—263，字嗣宗，竹林七贤之一，世称阮步兵）：12 个节点；作品《咏怀八十二首·其一》《其十五》《其三十一》《其三十九》。
  - **左思**（约250—约305，字太冲，西晋寒门诗人，《三都赋》作者）：11 个节点；作品《咏史八首·其一》《其二》《其三》《其五》。
  - **谢灵运**（385—433，谢玄之孙，袭封康乐公，山水诗鼻祖）：11 个节点；作品《登池上楼》《登江中孤屿》《石壁精舍还湖中作》《入彭蠡湖口》。
  - **鲍照**（约414—466，字明远，世称鲍参军，元嘉三大家）：11 个节点；作品《拟行路难·其四》《拟行路难·其六》《梅花落》《代出自蓟北门行》。
- **33 篇完整解读**（`js/data-moreworks13.js`）：一律全文收录、七层解读；配套 `js/data-morepoems8.js` 新增 199 条名句/篇名入口与 40 张人物卡（六位新诗人 / 总目 + 34 位相关人物：孔子、毛亨、毛苌、萧统、钟嵘、刘勰、班固、汉武帝、李延年、郭茂倩、花木兰、曹丕、杨修、丁仪、曹叡、王粲、嵇康、山涛、司马昭、钟会、何曾、阮瑀、左棻、皇甫谧、陆机、潘岳、贾谧、谢玄、颜延之、宋文帝、刘义庆、沈约、宋孝武帝、刘子顼；并更新曹植、谢灵运两张既有卡片，补上 `poetId` 与生平关联）。
- **时代现场**：`data-extra11.js` 新增先秦、汉代、魏晋、南北朝 4 个现场（共 18 个），建安现场补入曹植并更新导语；按时代顺序重排全部时代现场。
- **分类与标签**：`data-taxonomy.js` 将三国魏、北朝纳入「东晋」魏晋南北朝分组；`data-tags.js` 33 条季节标注（春 6、夏 2、秋 5、冬 2，其余留空）；`index.html` 接入三个新脚本。

### 变更

- 脚本 45 → 48 个；`npm run build` 产出 `dist/` 52 → 55 个文件（index.html + 49 个引用资源 + 5 个静态文件）；版本号 1.9.0 → 1.10.0。
- 数据规模：诗人 113 → 121，作品 465 → 498，时代现场 14 → 18，人物 292 → 332，诗句入口 1,498 → 1,697，生平节点 1,252 → 1,346，生平正文约 32.6 万 → 35.4 万字，原文 59,082 → 63,707 字，高亮片段 1,467 → 1,622；学段 高中 204→222、小学 67→69、初中 108→115、大学 86→92。
- 同步 `README.md`、`docs/DATA_FORMAT.md`、`docs/MAINTAINERS.md`、`docs/ROADMAP.md`（第十一批标为已完成主干，下一批列出可续补名单：曹丕、庾信等）与 `js/app.js` 时代现场导语。

## [1.9.0] - 2026-12-18 — 诗人与作品扩容第六批（第十批 · 清）：新增 8 位诗人、32 篇完整解读

### 新增

- **八位新诗人**（均按苏轼标准撰写生平：11～13 个节点、每节点 3 段 detail、生平均 2800 字以上，接入清代时代现场按生年排序）：
  - **吴伟业**（1609—1672，字骏公，号梅村，明末清初诗人，「梅村体」创始人）：13 个节点；作品《圆圆曲》《贺新郎·病中有感》《过吴江有感》《临终诗四首·其一》。
  - **顾炎武**（1613—1682，本名绛，字宁人，号亭林，明末清初思想家、学者、遗民诗人）：12 个节点；作品《精卫》《海上四首·其一》《酬王处士九日见怀之作》《又酬傅处士次韵二首·其二》。
  - **朱彝尊**（1629—1709，字锡鬯，号竹垞，浙西词派开山）：12 个节点；作品《桂殿秋·思往事》《卖花声·雨花台》《解佩令·自题词集》《鸳鸯湖棹歌·其一》。
  - **王士禛**（1634—1711，字子真，号阮亭，神韵说倡导者）：12 个节点；作品《真州绝句》《秦淮杂诗二十首·其一》《题秋江独钓图》《江上》。
  - **查慎行**（1650—1727，字悔余，号初白，清初宋诗派代表）：11 个节点；作品《舟夜书所见》《晓过鸳湖》《三闾祠》《早过大通驿》。
  - **袁枚**（1716—1798，字子才，号简斋，性灵说倡导者）：12 个节点；作品《苔》《所见》《马嵬》《十二月十五夜》。
  - **黄景仁**（1749—1783，字汉镛，一字仲则，毗陵七子之一）：11 个节点；作品《杂感》《绮怀十六首·其十五》《别老母》《癸巳除夕偶成·其一》。
  - **林则徐**（1785—1850，字元抚，一字少穆，政治家和民族英雄）：12 个节点；作品《赴戍登程口占示家人二首·其二》《出嘉峪关感赋四首·其一》《塞外杂咏》《即目》。
- **32 篇完整解读**（`js/data-moreworks12.js`）：一律全文收录、七层解读；配套 `js/data-morepoems7.js` 新增 169 条名句/篇名入口与 44 张人物卡（八位诗人 + 张溥、陈圆圆、吴三桂、刘宗敏、崇祯帝、顺治帝、龚鼎孳、卞玉京、侯方域、顾炎武嗣母王氏、归庄、傅山、黄宗羲、王夫之、曹溶、汪森、陈维崧、王象晋、蒲松龄、赵执信、施闰章、洪昇、查嗣庭、康熙帝、蒋士铨、赵翼、沈德潜、毕沅、洪亮吉、王昶、朱筠、关天培、魏源、邓廷桢、道光帝、琦善）。
- 季节标注写入 `js/data-tags.js`（新增春 6、秋 8、夏 1、冬 4）；`data-extra10.js` 将 8 位诗人并入清代现场（按生年排序），并更新清代现场导语与对照文本（张岱、吴伟业、顾炎武、朱彝尊、王士禛、查慎行、纳兰性德、郑燮、袁枚、黄景仁、林则徐、龚自珍）。

### 变更

- `index.html` 接入 `js/data-extra10.js`、`js/data-moreworks12.js`、`js/data-morepoems7.js`，脚本 42 → 45 个；`npm run build` 产出 `dist/` 49 → 52 个文件（index.html + 46 个引用资源 + 5 个静态文件）；版本号 1.8.0 → 1.9.0。
- 数据规模：诗人 105 → 113，作品 433 → 465，诗句入口 1,329 → 1,498，人物 248 → 292，生平节点 1,157 → 1,252，生平正文约 30.3 万 → 32.6 万字，原文 56,959 → 59,082 字，高亮片段 1,356 → 1,467；清代作品 11 → 43 篇。
- 同步 `README.md` 规模表与目录树、`docs/DATA_FORMAT.md` 脚本顺序表、`docs/MAINTAINERS.md`、`docs/ROADMAP.md`（第十批标完成，下一批为第十一批 · 先秦汉魏六朝）。

## [1.8.0] - 2026-12-18 — 诗人与作品扩容第五批（第九批 · 金元明）：新增 8 位诗人、30 篇完整解读

### 新增

- **八位新诗人**（均按苏轼标准撰写生平：10～13 个节点、每节点 3 段 detail、生平均 2800 字以上，并接入对应时代现场）：
  - **元好问**（1190—1257，字裕之，号遗山，金末元初文学家、史学家，入元代）：13 个节点；作品《摸鱼儿·雁丘词》《同儿辈赋未开海棠》《岐阳三首·其二》《论诗三十首·其四》。
  - **赵孟頫**（1254—1322，字子昂，号松雪道人，元代书画家、宋太祖十一世孙，入元代）：12 个节点；作品《岳鄂王墓》《罪出》《东城》《趵突泉》。
  - **萨都剌**（约1272—约1355，字天锡，回回诗人，居雁门，入元代）：10 个节点；作品《满江红·金陵怀古》《百字令·登石头城》《上京即事五首·其三》《芙蓉曲》。
  - **白朴**（1226—约1306，字仁甫，号兰谷，元曲四大家之一，入元代）：11 个节点；作品《天净沙·春》《天净沙·秋》《天净沙·冬》《沉醉东风·渔夫》。
  - **高启**（1336—1374，字季迪，号青丘子，吴中四杰之首，入明代）：11 个节点；作品《寻胡隐君》《梅花九首·其一》《春暮西园》《登金陵雨花台望大江》。
  - **唐寅**（1470—1524，字伯虎，号六如居士，吴中四才子，入明代）：13 个节点；作品《桃花庵歌》《一剪梅·雨打梨花深闭门》《把酒对月歌》《题秋风纨扇图》。
  - **杨慎**（1488—1559，字用修，号升庵，正德状元、大礼议谪戍云南，入明代）：12 个节点；作品《临江仙·滚滚长江东逝水》《出郊》《宿金沙江》。
  - **夏完淳**（1631—1647，字存古，明末抗清少年英雄，入明代）：11 个节点；作品《别云间》《即事三首·其一》《婆罗门引·春尽夜》。
- **30 篇完整解读**（`js/data-moreworks11.js`）：一律全文收录、七层解读；配套 `js/data-morepoems6.js` 新增 164 条名句/篇名入口与 38 张人物卡（八位诗人 + 郝天挺、赵秉文、崔立、忽必烈、赵匡胤、程钜夫、管道昇、白华、史天泽、郑光祖、朱元璋、张士诚、魏观、杨基、张羽、徐贲、祝允明、文徵明、徐祯卿、徐经、程敏政、朱宸濠、杨廷和、朱厚熜、张璁、黄峨、夏允彝、陈子龙、洪承畴、吴易）。
- 季节标注写入 `js/data-tags.js`（新增秋 8、春 12、冬 5，共 25 篇标注）；`data-extra9.js` 将元好问、赵孟頫、萨都剌、白朴并入元代现场，高启、唐寅、杨慎、夏完淳并入明代现场（均按生年排序）。

### 变更

- `index.html` 接入 `js/data-extra9.js`、`js/data-moreworks11.js`、`js/data-morepoems6.js`，脚本 39 → 42 个；`npm run build` 产出 `dist/` 46 → 49 个文件（index.html + 43 个引用资源 + 5 个静态文件）；版本号 1.7.1 → 1.8.0。
- 数据规模：诗人 97 → 105，作品 403 → 433，诗句入口 1,165 → 1,329，人物 210 → 248，生平节点 1,064 → 1,157，生平正文约 28.0 万 → 30.3 万字，原文 54,752 → 56,959 字，高亮片段 1,244 → 1,356。
- 同步 `README.md` 规模表与目录树、`docs/DATA_FORMAT.md` 脚本顺序表、`docs/ROADMAP.md`（第九批标完成，列出可续补张可久、乔吉、徐再思、郑光祖、杨基、张羽、徐贲、文徵明、徐渭、袁宏道、张煌言等）、`docs/MAINTAINERS.md`。

## [1.7.1] - 2026-12-17 — 作品库布局优化

### 调整

- **搜索框移到左侧**：作品库筛选条顶部新增 `.filter-search-row`，搜索框固定左对齐，清除筛选按钮紧跟其右；筛选组（朝代 / 体裁 / 季节 / 学段）排在下方。
- **去掉「试试搜」快捷词行**：占位提示已含「春天 / 树木 / 建筑」等示例，移除 `.search-hints` 与快捷点击逻辑，界面更简洁。
- **作品卡片标题不再被挤压换行**：体裁标签（如「散曲 · 套数」）从标题右侧移至卡片底部标签行，标题独占整行并启用 `text-wrap: balance`；长标题如《南吕·一枝花·不伏老》现可单行显示，底部标签按「体裁 / 学段 / 主题」排列。
- 同步 `docs/DATA_FORMAT.md` 搜索框说明；版本号 1.7.1。

## [1.7.0] - 2026-12-17 — 诗人与作品扩容第四批（第八批 · 南宋补遗）：新增 8 位诗人、27 篇完整解读

### 新增

- **八位新诗人**（均按苏轼标准撰写生平：10～12 个节点、每节点 3 段 detail、生平均 2500 字以上，并接入对应时代现场）：
  - **陈与义**（1090—1138，两宋之交诗人、江西诗派「三宗」之一，入两宋之交）：12 个节点；作品《临江仙·夜登小阁忆洛中旧游》《登岳阳楼·其一》《襄邑道中》《雨晴》。
  - **张孝祥**（1132—1170，于湖居士、南宋豪放词人）：12 个节点；作品《念奴娇·过洞庭》《六州歌头·长淮望断》《西江月·题溧阳三塔寺》《西江月·阻风三峰下》。
  - **范成大**（1126—1193，中兴四大诗人、石湖居士）：11 个节点；作品《四时田园杂兴·其二十五》《四时田园杂兴·其三十一》《州桥》《横塘》。
  - **叶绍翁**（约1194—约1260，江湖派诗人）：11 个节点；作品《游园不值》《夜书所见》《嘉兴界》。
  - **刘过**（1154—1206，龙洲道人、辛派布衣词人）：10 个节点；作品《唐多令·芦叶满汀洲》《西江月·堂上谋臣尊俎》《沁园春·斗酒彘肩》。
  - **刘克庄**（1187—1269，后村居士、江湖诗派领袖）：12 个节点；作品《沁园春·梦孚若》《莺梭》《落梅》。
  - **王沂孙**（约1230—约1291，碧山、宋末咏物词大家）：10 个节点；作品《眉妩·新月》《齐天乐·蝉》《天香·龙涎香》。
  - **张炎**（1248—约1320，玉田、词论家）：10 个节点；作品《南浦·春水》《高阳台·西湖春感》《解连环·孤雁》。
- 新增数据文件：`js/data-extra8.js`（诗人生平与时代归并，其中陈与义入两宋之交、其余七人入南宋）、`js/data-moreworks10.js`（27 篇作品全文与七层解读）、`js/data-morepoems5.js`（207 条诗句/篇名入口 + 22 张人物卡：八位诗人及吕本中、尤袤、周必大、叶适、陈起、真德秀、方信孺、吴潜、贾似道、周密、唐珏、林景熙、张枢、戴表元）。
- 新作品全部接入 `data-tags.js` 季节标注（24 篇）与自动意象标签；27 篇全部接入 `POEM_SOURCES`，正文里点到的篇名、名句均可打开完整解读。
- 诗人数 89 → 97，作品 376 → 403，人物 188 → 210，诗句入口 958 → 1,165，生平节点 976 → 1,064，生平字数约 25.8 万 → 28.0 万字；`index.html` 脚本增至 39 个，`dist/` 构建产出 46 个文件。`docs/ROADMAP.md` 标记第八批完成并保留可续补名单，下一批为第九批 · 金元明。

## [1.6.0] - 2026-12-16 — 诗人与作品扩容第三批（第七批 · 北宋补遗）：新增 11 位诗人、32 篇完整解读

### 新增

- **十一位新诗人**（均按苏轼标准撰写生平：10～11 个节点、每节点 3 段 detail，并接入对应时代现场）：
  - **张先**（990—1078，北宋词人，「张三影」）：10 个节点；作品《天仙子·水调数声持酒听》《一丛花令·伤高怀远几时穷》《千秋岁·数声鶗鴂》。
  - **宋祁**（998—1061，「红杏尚书」）：11 个节点；作品《玉楼春·春景》《落花二首·其二》。
  - **梅尧臣**（1002—1060，宋诗开山祖师）：10 个节点；作品《鲁山山行》《陶者》《东溪》《苏幕遮·草》。
  - **苏舜钦**（1008—1048，沧浪亭主人）：10 个节点；作品《淮中晚泊犊头》《夏意》《题花山寺壁》。
  - **晏几道**（约1038—约1110，「二晏」之一）：10 个节点；作品《临江仙·梦后楼台高锁》《鹧鸪天·彩袖殷勤捧玉钟》《蝶恋花·梦入江南烟水路》。
  - **陈师道**（1053—1102，江西诗派三宗之一）：10 个节点；作品《示三子》《绝句·书当快意读易尽》《春怀示邻里》。
  - **张耒**（1054—1114，苏门四学士）：10 个节点；作品《夜坐》《夏日三首·其一》《和端午》。
  - **晁补之**（1053—1110，苏门四学士、归来子）：10 个节点；作品《摸鱼儿·东皋寓居》《盐角儿·亳社观梅》《忆少年·别历下》。
  - **李之仪**（约1048—约1117，姑溪居士）：10 个节点；作品《卜算子·我住长江头》《谢池春·残寒销尽》。
  - **朱敦儒**（1081—1159，两宋之交词人、「词俊」）：10 个节点；作品《相见欢·金陵城上西楼》《鹧鸪天·西都作》《西江月·日日深杯酒满》。
  - **岳飞**（1103—1142，南宋抗金名将）：10 个节点；作品《满江红·怒发冲冠》《小重山·昨夜寒蛩不住鸣》《池州翠微亭》。
- 新增数据文件：`js/data-extra7.js`（诗人生平与时代归并，其中朱敦儒入两宋之交、岳飞入南宋）、`js/data-moreworks9.js`（32 篇作品全文与七层解读）、`js/data-morepoems4.js`（190 条诗句/篇名入口 + 26 张人物卡：十一位诗人及宋庠、钱惟演、杜衍、范纯仁、晁端友、赵挺之、胡淑修、杨姝、李光、宗泽、韩世忠、岳云、张宪、秦桧、赵构）。
- 新作品全部接入 `data-tags.js` 季节标注（18 篇）与自动意象标签；32 篇全部接入 `POEM_SOURCES`，正文里点到的篇名、名句均可打开完整解读。
- 诗人数 78 → 89，作品 344 → 376，人物 162 → 188，诗句入口 768 → 958，生平节点 865 → 976，生平字数约 23.4 万 → 25.8 万字；`index.html` 脚本增至 36 个，`dist/` 构建产出 43 个文件。`docs/ROADMAP.md` 标记第七批完成，下一批为第八批 · 南宋补遗。

## [1.5.0] - 2026-12-16 — 诗人与作品扩容第二批（第六批 · 唐与五代补遗）：新增 8 位诗人、28 篇完整解读

### 新增

- **八位新诗人**（均按苏轼标准写生平：10 个节点、每节点 3 段 detail、2500 字以上，并加入对应时代现场）：
  - **王翰**（约 687—约 726，盛唐边塞诗人）：10 个节点；作品《凉州词二首·其一》《凉州词二首·其二》《饮马长城窟行》。
  - **李颀**（约 690—约 751，七言歌行名家）：10 个节点；作品《古从军行》《送陈章甫》《送魏万之京》《听安万善吹觱篥歌》《琴歌》。
  - **常建**（约 708—约 765，盛唐山水诗人）：10 个节点；作品《塞下曲四首·其二》《题破山寺后禅院》《宿王昌龄隐居》《三日寻李九庄》。
  - **崔护**（约 772—846，「人面桃花」诗人）：10 个节点；作品《题都城南庄》。
  - **李绅**（772—846，新乐府倡导者、宰相）：10 个节点；作品《悯农二首·其一》《悯农二首·其二》。
  - **罗隐**（833—909，晚唐讽刺诗人）：10 个节点；作品《蜂》《自遣》《西施》《雪》。
  - **杜荀鹤**（846—904，晚唐现实主义诗人）：10 个节点；作品《小松》《春宫怨》《山中寡妇》《再经胡城县》。
  - **冯延巳**（903—960，南唐宰相、词人）：10 个节点；作品《鹊踏枝·谁道闲情抛掷久》《鹊踏枝·几日行云何处去》《谒金门·风乍起》《长命女·春日宴》《南乡子·细雨湿流光》。
- 新增数据文件：`js/data-extra6.js`（诗人生平）、`js/data-moreworks8.js`（28 篇作品全文七层解读）、`js/data-morepoems3.js`（名句/篇名入口 103 条 + 17 张人物卡：八位诗人及孟棨、殷璠、魏万、陈章甫、钱镠、田頵、李璟、李德裕、朱温）。
- 新作品全部接入 `data-tags.js` 季节标注（21 篇）与自动意象标签；28 篇全部接入 `POEM_SOURCES`，正文里点到的篇名、名句均可打开完整解读。
- 诗人数 70 → 78，作品 316 → 344，人物 145 → 162，诗句入口 665 → 768，生平节点 785 → 865，生平字数约 23.4 万字；`index.html` 脚本增至 33 个，`dist/` 构建产出 40 个文件。`docs/ROADMAP.md` 标记第六批完成并保留可续补名单。

## [1.4.0] - 2026-12-16 — 诗人与作品扩容第一批：新增 6 位重要诗人、24 篇完整解读

### 新增

- **六位新诗人**（均按苏轼标准写生平：10～12 个节点、每节点 3 段 detail、2500 字以上，并加入对应时代现场）：
  - **张九龄**（678—740，盛唐名相）：10 个节点；作品《望月怀远》《感遇十二首·其一》《感遇十二首·其七》《湖口望庐山瀑布水》。
  - **温庭筠**（约 812—约 866，花间词派鼻祖）：10 个节点；作品《菩萨蛮·小山重叠金明灭》《商山早行》《望江南·梳洗罢》《更漏子·玉炉香》。
  - **韦庄**（约 836—910，前蜀宰相、「温韦」）：10 个节点；作品《菩萨蛮·人人尽说江南好》《台城》《思帝乡·春日游》《女冠子·四月十七》。
  - **黄庭坚**（1045—1105，苏门四学士、江西诗派宗祖）：11 个节点；作品《登快阁》《寄黄几复》《清平乐·春归何处》《鄂州南楼书事》。
  - **贺铸**（1052—1125，贺梅子）：10 个节点；作品《青玉案·凌波不过横塘路》《鹧鸪天·重过阊门万事非》《六州歌头·少年侠气》。
  - **杨万里**（1127—1206，中兴四大诗人、诚斋体）：10 个节点；作品《小池》《晓出净慈寺送林子方》《宿新市徐公店》《闲居初夏午睡起·其一》《过松源晨炊漆公店·其五》。
- 新增数据文件：`js/data-extra5.js`（诗人生平）、`js/data-moreworks7.js`（24 篇作品全文七层解读）、`js/data-morepoems2.js`（名句入口 96 条 + 12 张人物卡：六位诗人、张说、李林甫、令狐绹、张浚、黄几复、林子方）。
- 新作品全部加入 `WORK_SEASONS` 季节标签，意象标签由 `data-tags.js` 自动生成；24 篇全部接入 `POEM_SOURCES`（正文引用诗句、篇名均可点开完整解读）。
- 新增 `docs/ROADMAP.md`：扩充路线图，列出第 6～11 批待补诗人（唐五代补遗、北宋、南宋、金元明、清、先秦汉魏六朝）与认领标准。
- 句名入口 577 → 665 条，人物 133 → 145 位，诗人 64 → 70 位，作品 292 → 316 篇，生平节点 722 → 785 个。README、DATA_FORMAT、CONTRIBUTING 同步脚本顺序（30 个脚本，`dist/` 37 个文件）。

## [1.3.4] - 2026-12-16 — 新增季节筛选，搜索框支持按季节与意象标签（春天、树木、建筑）搜索

### 新增

- 作品库新增「季节」筛选行：春（74 篇）/ 夏（17 篇）/ 秋（61 篇）/ 冬（32 篇），沿用实时计数与零结果置灰规则，可与朝代、体裁、学段、搜索叠加。
- 新增 `js/data-tags.js`（位于 `data-taxonomy.js` 之后、`app.js` 之前）：
  - `WORK_SEASONS` 按标题与原文的时令线索人工标注 175 篇作品的季节，允许一首跨两季（如《长恨歌》春秋、《书愤》秋冬、《醉翁亭记》写四时之景）；无明确季节线索的 117 篇不硬凑，留空仍可在「全部」与搜索中找到。
  - `TAG_RULES` 按原文意象自动生成 29 类标签：山水、江河湖海、树木、花草、月亮、太阳、风、雨、雪、云雾、建筑、舟船、道路、酒、音乐、战争、边塞、鸟、鱼虫、马、灯烛、梦、书信、读书、田园、节日、儿童、美人、劳动；`TAG_ADD` / `TAG_REMOVE` 修正比喻误标（如「雪喻浪花」「霜喻白发」）。命中规模示例：树木 141、建筑 128、月亮 76、战争 74、边塞 23、田园 26、儿童 9。
- 搜索框口径扩展为 `篇名 + 主题 + 原文 + 诗人 + 季节同义词 + 意象标签`：搜「春天/秋天/…」（`SEASON_WORDS` 扩展）命中季节标注，搜「树木」「建筑」「月亮」「边塞」等上位词命中对应意象标签；搜索框下新增「试试搜」快捷词。
- 作品详情页与右侧抽屉展示季节标签（如「秋季」）与意象标签行（最多 10 个，其余折叠为 +N）。

### 工程

- `scripts/validate.mjs` 增加 `seasons` / `tags` 字段与季节口径校验；`scripts/lib/data.mjs` 导出 `SEASONS` / `SEASON_WORDS`。README、DATA_FORMAT、CONTRIBUTING 同步脚本顺序（27 个脚本，`dist/` 34 个文件）。

## [1.3.3] - 2026-12-16 — 作品库/诗人谱筛选口径统一：朝代、体裁不再出现大量空结果

### 修复

- 原始数据的 `dynasty` / `form` 带有细分标签（如「唐 · 盛唐」「盛唐」「唐 · 晚唐」，「词 · 慢词」「词·慢词」「乐府 · 七言古诗」），作品库此前直接按原始字符串分组，拆出 18 个朝代、68 个体裁：选「唐」漏掉 27 篇盛唐/晚唐作品，体裁里 50 个选项只有 1–2 篇，任意两组条件组合 1224 种里有 1116 种为空。
- 新增 `js/data-taxonomy.js`（加载在 `data-stageworks.js` 之后、`app.js` 之前）：`TAXONOMY.dynastyOf()` / `formOf()` 把作品归并为 10 个朝代（先秦→清）、14 类体裁（绝句/律诗/古体诗/乐府/歌行/楚辞/词/散曲/戏曲/赋/骈文/铭文/楹联/散文），为作品补 `dynastyGroup` / `formGroup`，为诗人补 `dynastyGroup`（王冕→元、宋濂→明、张岱→明、李清照→南宋）；原始细分标签保留在卡片与详情展示。
- 作品库筛选按钮显示实时篇数；每个选项的数量按「当前其他筛选 + 搜索词」计算，组合后为 0 的选项自动置灰不可点，并新增「清除筛选（N 篇）」按钮，避免点出空页。
- 诗人谱朝代筛选改用同一口径：选「唐」得到 25 位唐代诗人（原只显示韩愈、柳宗元、刘禹锡 3 位），并显示各朝代人数。
- `scripts/validate.mjs` 增加分类口径校验：所有诗人/作品的 `dynastyGroup`、`formGroup` 必须在 `TAXONOMY` 列表内；`scripts/lib/data.mjs` 导出 `TAXONOMY`。README、DATA_FORMAT、CONTRIBUTING 同步脚本顺序（共 26 个脚本（含 `app.js`），`dist/` 33 个文件）。

## [1.3.2] - 2026-12-15 — 节点作品挂载补全：正文提到的诗都能在节点下进入全文阅读

### 数据

- 新增 `js/data-stageworks.js`（加载在所有 `data-moreworks*.js` 之后、`app.js` 之前）：`STAGE_WORK_LINKS` 按 `poetId → 'year|title'` 列出补挂作品，执行后写入对应节点 `stages[].works`。
- 依据节点正文（`event` / `detail` / `insight`）自动对账，补挂两类漏挂作品：一是正文引用诗句命中 `POEM_SOURCES` 指向的本诗人作品，二是正文提到《篇名》且标题匹配本诗人作品。
- 共补齐 **58 位诗人的 175 个生平节点、248 个作品挂载**。典型如李白「720 初出蜀，干谒无功」补上《上李邕》、《725 仗剑去国》补上《渡荆门送别》、杜甫「759 弃官入蜀」补上三吏三别、王维「诗中有画」补上《相思》《送元二使安西》等。全站节点作品挂载数 181 → 429，「其余作品」区剩 34 篇。
- 传记正文里已能点诗句、但节点下没有「进入诗文阅读」按钮的问题由此统一解决；`index.html`、README 目录树、`docs/DATA_FORMAT.md` 脚本顺序同步。

## [1.3.1] - 2026-12-15 — 补充 Pages 专属创建入口与可远程核验的部署判据

### 文档

- README 部署章节：给出 Pages 专属创建直达链接 `https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages`（等价于 Create application 页面底部「Looking to deploy Pages? Get Started」），并写明 Git 集成成功判据为 GitHub commit 出现 `Cloudflare Pages: Deployed successfully` check-run（App `cloudflare-workers-and-pages`）。
- README 排错：2026-12-15T06:20Z 日志（`Executing user deploy command: npx wrangler deploy` → `on a Pages project` 警告 → `Missing entry-point`）判定为仍跑在 Worker（Workers Builds）项目上；警告只因 `wrangler.toml` 含 `pages_build_output_dir` 触发，不代表 Pages 项目已连通。处理：删除带「部署命令 / 预览命令」的同名 Worker 项目，再从 Pages 入口重新连接 Git。
- `docs/MAINTAINERS.md` 同步创建入口与 check-run 判据。

## [1.3.0] - 2026-12-15 — 对齐参考站点 china_world_heritage：Pages 控制台直连部署 + 静态文件完善

### 参考对象

[laaaawson/china_world_heritage](https://github.com/laaaawson/china_world_heritage)：0 个 Cloudflare Actions、无 secrets，`wrangler.toml` 为 `name` + `pages_build_output_dir` + `compatibility_date`，Cloudflare Pages 控制台连接仓库后 push 自动构建发布；并带 `favicon.svg`、`robots.txt`、SEO/OG meta、sitemap、404 等静态完善项。

### 部署（简化）

- 删除 `.github/workflows/cloudflare-pages.yml`（Direct Upload + 两个 secrets 路线）与 `package.json` 的 `deploy:pages` 脚本：Cloudflare 发布只走 **Pages 控制台直连 GitHub**，与 `china_world_heritage` 一致；仓库里只剩 `Validate` 与 `Deploy Pages`（GitHub Pages）两条工作流。
- `wrangler.toml` 重写为参考同款并注明控制台构建设置（Build command = `npm run build`、Build output directory = `dist`、Deploy command 留空）；仍为 Pages 形态，无 `[assets]`、无 D1 绑定（本站不需要访问计数）。
- README 部署章节从约 120 行精简为「控制台四步 + 仓库侧文件 + 验证 + 5 条排错」，删除 Direct Upload / secrets / API curl / 历史长排错；`docs/MAINTAINERS.md` 同步。

### 静态完善（对齐参考项目）

- 新增 `favicon.svg`（朱砂印章 + 诗笺线条 + 金点，品牌色 `#a8332a`）、`robots.txt`（Allow + Sitemap）、`sitemap.xml`（hash 路由单页，仅首页）、`404.html`（内联样式，兼容 Cloudflare Pages 根路径与 GitHub Pages `/shimai/` 子路径）、`_headers`（安全头 + 缓存策略，Cloudflare Pages 生效）。
- `index.html` 的 `<head>` 补齐：`theme-color`、`favicon`、`canonical`（指向 `https://shimai-poetry.pages.dev/`）、Open Graph（type / site_name / title / description / url / locale / image）、`twitter:card`、WebSite JSON-LD。
- `scripts/build.mjs` 增加 5 个站点静态文件复制，构建产物 26 → 31 个文件；缺文件直接报错。

### 核验

- `npm run check` 错误 0 警告 0（内容建议 19）；`npm run build` 31 文件；本地 `npm run serve` 验证 `/favicon.svg`、`/robots.txt`、`/sitemap.xml`、`/404.html` 均可访问且首页正常。
- 遗留（控制台侧）：`shimai-poetry` Pages 项目的 Deploy command 仍需清空并保存一次（1.2.7 日志判据），之后 push 即自动部署。

## [1.2.7] - 2026-12-14 — 补充 Git 集成构建失败日志的判据与修复

### 诊断（用户贴出 15:17–15:19Z Cloudflare 构建日志）

- 构建部分全对：`nodejs@22.24.0`、`bun install` 无包、`npm run build` 产出 26 文件、`Success: Build command completed`。失败在 `Executing user deploy command: npx wrangler deploy` → `✘ [ERROR] Missing entry-point to Worker script or to assets directory`。
- wrangler 4.173.1 的警告 `It seems that you have run wrangler deploy on a Pages project` 说明名为 `shimai-poetry` 的 **Pages 项目已存在**（Git 集成已连上本仓库，日志跑的是 1.2.6 代码）；问题是控制台 Settings → Build 的 **Deploy command 残留 `npx wrangler deploy`**，而 `wrangler.toml` 为 Pages 形态无 `[assets]`。
- 结论：不是仓库配置错误，仓库侧无需任何改动；修复在 Cloudflare 控制台——**清空 Deploy command**（Pages 按 `dist` 直接发布，零 token），或改填 `npm run deploy:pages` 但需 token 带 `Cloudflare Pages: Edit`；必须点 Save 再触发新构建。错误日志建议的 `[assets]` / `main` 不能加，会退回 `*.workers.dev`。

### 文档

- README 排错章节新增「Cloudflare 控制台 Git 集成构建（1.2.7 实测日志判据）」小节，含日志逐行判据、修复与验证、与 Direct Upload 互斥说明；`docs/MAINTAINERS.md` 同步一句。
- 核验：GitHub secrets 仍为 0、commit 上无 `cloudflare-workers-and-pages` 检查，说明这次构建来自控制台 Git 集成项目而非 GitHub Actions；`Validate` / `Deploy Pages` / `Deploy Cloudflare Pages` 三条 Actions 仍 success。

## [1.2.6] - 2026-12-14 — 对外地址去掉账户名，定为 pages.dev 短域名

### 决定

- 用户要求去掉 `https://shimai-poetry.chenzhangchao.workers.dev/` 中内嵌的账户子域。Cloudflare 官方 [workers.dev 文档](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) 明确路由格式固定为 `<Worker 名>.<账户子域>.workers.dev`：账户子域只能在控制台 Workers & Pages → Your subdomain → **Change** 改名（账号级，影响所有 Worker），仓库侧无法省略，也不存在 `<项目名>.workers.dev`。故改用 `<项目名>.pages.dev` 形态，对外备用地址固定为 **<https://shimai-poetry.pages.dev/>**，不含任何账户信息；旧的 `*.workers.dev` 地址随遗留 Worker 项目删除而停用。
- 仓库配置无需改动：`wrangler.toml` 保持 Pages 形态（`name` + `pages_build_output_dir`），`cloudflare-pages.yml` 工作流、`npm run build` / `deploy:pages` 均已就绪。

### 核验（提交时实测）

- 远程 `main` 已同步；GitHub Actions 三条工作流最近一次均 success，但 `Deploy Cloudflare Pages` 的部署步骤全部 `skipped`（仓库 secrets `total_count: 0`），因此短域名尚未有第一次成功部署；`https://laaaawson.github.io/shimai/` 正常可用。
- 唯一剩余的一次性操作：在 GitHub 配 `CLOUDFLARE_API_TOKEN`（含 `Account | Cloudflare Pages | Edit`）与 `CLOUDFLARE_ACCOUNT_ID`，然后手动 Run workflow 或 push `main`；配好后每次 push 自动更新，无需再改代码。

### 文档

- README 顶部备用分发标注「不含账户名」，部署章节补充「为什么 pages.dev 能去掉用户名」、当前状态与核验判据；维护者手册同步。

## [1.2.5] - 2026-12-14 — 改用 GitHub Actions 自动部署 Cloudflare Pages

### 背景

控制台改版后「创建应用程序 → 来自 Git 仓库 → 使用 GitHub 继续」直达 **Workers Builds** 创建页（有「部署命令」「预览命令」，分配 `<项目名>.<账户子域>.workers.dev`），传统 **Pages Git 集成**入口（Continue to Pages / Get started）已不再提供，且 Workers Builds 自动生成的 API token 不含 Cloudflare Pages 权限。为拿到 `https://shimai-poetry.pages.dev/`，改由仓库内工作流承担发布。

### 新增

- 恢复 `.github/workflows/cloudflare-pages.yml`：push `main` / `workflow_dispatch` 触发，检查 secrets → `npm run build` → 首次自动 `pages project create shimai-poetry --production-branch=main` → `cloudflare/wrangler-action@v4` 执行 `pages deploy dist --project-name=shimai-poetry --branch=main`；未配置 `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` 时安全跳过，不影响 GitHub Pages。
- `npm run deploy:pages` 补上 `--branch=main`，与工作流命令一致。
- README 部署章节重写为 Direct Upload + Actions 的 4 步凭据配置、验证命令与当前方案排错；原 Git 集成排错保留为「历史排查记录」；`docs/MAINTAINERS.md` 同步；`wrangler.toml` 注释更新。

### 文档补充

- 新增「为什么 `china_world_heritage` 能直接部署」：`china_world_heritage` 创建于 2026-10-04，是旧版控制台的**存量 Pages Git 集成项目**（0 个 Actions、`Cloudflare Pages` check-run）；`shimai` 创建于 2026-12-14，改版后新建 Git 项目一律走 Workers Builds（官方 Git integration 文档首句 "For new Git-connected web applications, use Workers Builds"）。差异是创建时间与项目类型，不是仓库内容。
- 排错新增「改掉地址名之后就访问不了」：地址由项目类型 + 项目名分配，改仓库文档不改变线上路由；能访问需「项目存在 + 至少一次成功部署 + 路由已配置」，核验靠 check-runs 的 `cloudflare-workers-and-pages` 与 Actions 步骤是否 skipped，而非改配置。
- 新增「用 API 复刻传统 Pages Git 集成」：仍是 GA 的 `POST /accounts/{account_id}/pages/projects` 与 `POST .../projects/{project_name}/source`（Connect a Git repository，均需 `Pages Write`），README 给出两条可直接执行的 curl，已填 `owner_id=151591035`、`repo_id=1495915117`、`CF_ACCOUNT=a3bb63a0a6c32d7d9ddf4507342a5d41`；说明 GitHub App 仓库访问范围、13 个必填 `config` 字段、与 Direct Upload 互斥（走该路线不要配那两个 secrets）。`docs/MAINTAINERS.md` 同步。

### 待办（控制台侧）

- 二选一：① 新建带 `Account | Cloudflare Pages | Edit` 的自定义 token，与 Account ID 一起写入仓库 secrets（当前 Direct Upload + Actions 方案）；② 用带 `Pages Write` 的 token 执行上面两条 curl 建立 Git 集成项目（不配 secrets）。两者都能得到 `https://shimai-poetry.pages.dev/`，建议删除遗留的同名 Worker（Workers Builds）项目。

## [1.2.4] - 2026-12-14 — wrangler.toml 改回 Pages 形态

### 修正

- `wrangler.toml` 去掉 `[assets] directory = "./dist"`（Workers Builds 形态），改为 `pages_build_output_dir = "./dist"`，与同账号已跑通的 Pages 项目 `china_world_heritage` 完全一致；避免控制台因检测到 Workers 资产配置而把仓库识别为 Worker 项目、执行 `npx wrangler deploy` 并分配 `*.workers.dev`。
- README / MAINTAINERS 同步：明确**要删除的是 Worker（Workers Builds）项目而非 Pages 项目**；日志出现 `Deployed <项目名> triggers` 即说明 Worker 项目仍在。
- 参照对象：`china_world_heritage` 的 `wrangler.toml` 为 `name` + `pages_build_output_dir` + `compatibility_date`，其站点 `china-world-heritage.pages.dev` 已验证 200。
- 排错补充：日志出现 `It seems that you have run wrangler deploy on a Pages project` 说明 Pages 项目已建对、但 Deploy command 残留 `npx wrangler deploy`；改为 `npm run deploy:pages` 或清空该字段，改完需 Save 再触发新构建。
- `package.json` 新增 `deploy:pages` 脚本（`npx wrangler pages deploy dist --project-name shimai-poetry`），供控制台 Deploy command 直接填写，避免长命令拼错。
- 排错补充 `Authentication error [code: 10000]`：Workers Builds 自动生成 token 无 Cloudflare Pages 权限，需在 My Profile → API Tokens 补 `Cloudflare Pages: Edit`（Pages Write）或换自建 token；也可改走零凭据的传统 Pages Git 集成。

## [1.2.3] - 2026-12-14 — Cloudflare 地址改为 pages.dev 短域名

### 修正

- 备用分发地址由 **https://shimai-poetry.chenzhangchao.workers.dev/** 改为 **https://shimai-poetry.pages.dev/**，部署形态从 Workers Builds 切回传统 **Pages Git 集成**（构建设置 `npm run build` / `dist`，由 Cloudflare 直接发布产物）。
- README 部署章节、验证命令、排错说明与维护者手册同步重写；`wrangler.toml` 保留为 Workers Builds 回退配置并注明当前形态。
- 说明命名规则：`workers.dev` 是 Cloudflare 管理的公共 zone，Worker 路由固定为 `<Worker 名>.<账户子域>.workers.dev`，账户子域不可省略、也不能绑自定义域，因此 `shimai-poetry.workers.dev` 无法作为站点地址；Pages 的 `<项目名>.pages.dev` 才是可用的短地址。
- 明确名称冲突处理：同账号原有同名 Workers Builds 项目须先删除或改名，再新建 Pages 项目。
- 补充「如何确认选对项目类型」判据：日志出现 `npx wrangler deploy` / `Deployed ... triggers` / `*.workers.dev` 即为 Workers Builds，地址由项目类型决定，改仓库文件或在旧项目上重新部署都不会变成 `pages.dev`。

### 待办（控制台侧）

- 在 Cloudflare Workers & Pages → Continue to Pages → Import an existing Git repository 建项目 `shimai-poetry`，推送后自动部署；仓库侧已就绪。

## [1.2.2] - 2026-12-14 — Cloudflare 自动部署上线

### 新增

- Cloudflare Workers Builds 首次部署成功：日志 `Success! Uploaded 26 files`、`Uploaded shimai-poetry`、`Deployed shimai-poetry triggers`、`Success! Build completed.`，分配地址 **https://shimai-poetry.chenzhangchao.workers.dev/**。
- README 顶部与部署章节、维护者手册回填实际域名；验证命令改为可直接执行的具体地址。
- 至此两个公网渠道均可用：GitHub Pages（push main 自动发布）与 Cloudflare Workers Builds（Git 连接，push 自动部署），互不依赖。

## [1.2.1] - 2026-12-14 — 修复 Cloudflare Workers Builds 部署失败

### 修正

- `wrangler.toml` 的 `pages_build_output_dir` 改为 `[assets] directory = "./dist"`。新版 Git 连接项目走 **Workers Builds**，部署命令是 `npx wrangler deploy`；原字段只对传统 Pages 生效，导致构建成功但部署报 `Missing entry-point to Worker script or to assets directory`。
- 本地 `npx wrangler deploy --dry-run` 验证通过（`Read 28 files from the assets directory .../dist`）。

### 文档

- README 部署章节改为 Workers Builds 的构建/部署命令说明、域名说明与「构建成功但部署失败」排错小节；维护者手册补充 `[assets]`、项目名必须与 `name` 一致等要点。

## [1.2.0] - 2026-12-14 — 改为 Cloudflare Git 集成自动部署

### 修正

- 移除 `.github/workflows/cloudflare-pages.yml`（Direct Upload + 两个 secrets）。Cloudflare 官方规定 **Git 集成项目不能切换回 Direct Upload**，两种方案互斥；改由 Cloudflare 控制台直接连接 GitHub 仓库自动部署。
- 不再需要 `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`，也不再需要 Actions 工作流参与 Cloudflare 发布。

### 新增

- `scripts/build.mjs` + `npm run build`：零依赖按 `index.html` 的实际引用组装 `dist/`，供 Cloudflare 构建使用。
- `wrangler.toml`（项目名 `shimai-poetry`、`pages_build_output_dir`）与 `.node-version`（Node 22）。
- README 部署章节改为 Git 集成 4 步操作、验证命令与「同账号已跑通项目」的实证；维护者手册补充互斥与构建设置要点。

## [1.1.0] - 2026-12-14 — Cloudflare Pages 可选分发

### 新增

- `.github/workflows/cloudflare-pages.yml`：可选的 Cloudflare Pages 自动部署，配好 `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` 后推送 `main` 即部署到 `shimai-poetry.pages.dev`；未配置凭据时安全跳过。
- 首次部署会自动执行 `pages project create shimai-poetry`，不必先在 Cloudflare 控制台手工建项目。
- README 新增「部署与自动发布」章节（含三条工作流说明与 secrets 配置步骤），维护者手册补充 Cloudflare 渠道的维护要点。
- 项目名避坑：`shimai.pages.dev` 已被他人占用并启用 Cloudflare Access，改用未被占用的 `shimai-poetry`。
- 明确线上地址为 `https://laaaawson.github.io/shimai/`，公网可访问、不依赖本地电脑。

## [1.0.0] - 2026-12-14 — 首次开源

### 新增

- 开源工程骨架：`.gitignore`、`package.json`、零依赖的 `npm run check` / `stats` / `serve` 工具链。
- 完整维护文档：`README.md`、`CONTRIBUTING.md`、`docs/DATA_FORMAT.md`、`docs/MAINTAINERS.md`、行为准则与双许可说明。
- GitHub 协作配置：Issue 表单（补录 / 纠错 / 建议）、PR 模板、`Validate` 校验工作流、`Deploy Pages` 自动部署。
- 内容规模定格在 64 位诗人、292 篇完整解读、14 个时代现场、133 位人物、577 条诗句入口。

### 此前的主要内容阶段（开源前）

- **框架**：从「协同学习 + 任务历史」转为公开只读静态站，确立「以人读诗」结构：诗人生平 → 作品七层解读 → 时代现场横向对照。
- **知识图谱**：正文里的诗句与人名自动可点，统一在右侧抽屉展开；`POEM_SOURCES` / `PERSONS` 词典与 `linkify()` 长句优先匹配。
- **分批扩充**：唐宋八大家、小初高中常见诗人、元曲与明清散文、大学学段篇目；时代现场从 11 段扩至 14 段。
- **时序校正**：按年表重排王安石等生平节点，修复李白、柳永、范仲淹的旧时间线错位；时代内 `poetIds` 按生年排序。
- **生平丰富化**：`STAGE_PATCH` 覆盖机制把 53 位偏简生平升级到苏轼基准（10～15 节点、每节点 3 段 detail）。
- **全文与高亮**：35 篇「节选/名句摘录」补成完整原文（含《离骚》《琵琶行》《滕王阁序》《正气歌》等），标题去掉「节选」；改用 `famous` 名句高亮并按句读对齐成完整句。
- **出处卡清零**：47 条只有出处卡的诗句（含刘禹锡《元和十年自朗州至京戏赠看花诸君子》即「玄都观桃花」）全部补成七层解读。
- **作品补全**：新增 73 篇生平里点名、却未成解读的篇目；作品 219 → 292 篇，诗句入口 433 → 577 条。

### 已知内容欠账

- 18 个生平节点 `detail` 只有 2 段、林逋生平偏短；详见 `docs/MAINTAINERS.md`，`npm run check` 会给建议但不阻断。

[1.1.0]: https://github.com/laaaawson/shimai/releases/tag/v1.1.0
[1.0.0]: https://github.com/laaaawson/shimai/releases/tag/v1.0.0
