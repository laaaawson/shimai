/* 诗脉 · 第十五批诗人的名句入口与人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知识图谱，正文里点到即可弹出完整解读
   PERSONS：为四位新诗人、四位已有人物卡补全生平，并为相关历史人物建档 */

Object.assign(POEM_SOURCES, {
  '入若耶溪': { work: 'wangji_ruoyexi' },
  '艅艎何泛泛，空水共悠悠': { work: 'wangji_ruoyexi' },
  '阴霞生远岫，阳景逐回流': { work: 'wangji_ruoyexi' },
  '蝉噪林逾静，鸟鸣山更幽': { work: 'wangji_ruoyexi' },
  '此地动归念，长年悲倦游': { work: 'wangji_ruoyexi' },
  '王籍棹歌行': { work: 'wangji_zhaogexing' },
  '扬舲横大江，乘流任荡荡': { work: 'wangji_zhaogexing' },
  '轻桡暮不息，复逐夜潮上': { work: 'wangji_zhaogexing' },
  '时见湘水仙，恒闻解佩响': { work: 'wangji_zhaogexing' },
  '春江花月夜二首·其一': { work: 'suiyangdi_chunjiang' },
  '暮江平不动，春花满正开': { work: 'suiyangdi_chunjiang' },
  '流波将月去，潮水带星来': { work: 'suiyangdi_chunjiang' },
  '隋炀帝饮马长城窟行': { work: 'suiyangdi_yinma' },
  '肃肃秋风起，悠悠行万里': { work: 'suiyangdi_yinma' },
  '树兹万世策，安此亿兆生': { work: 'suiyangdi_yinma' },
  '千乘万骑动，饮马长城窟': { work: 'suiyangdi_yinma' },
  '秋昏塞外云，雾暗关山月': { work: 'suiyangdi_yinma' },
  '野望': { work: 'suiyangdi_yewang' },
  '寒鸦飞数点，流水绕孤村': { work: 'suiyangdi_yewang' },
  '斜阳欲落处，一望黯消魂': { work: 'suiyangdi_yewang' },
  '夏日临江诗': { work: 'suiyangdi_xiari' },
  '日落沧江静，云散远山空': { work: 'suiyangdi_xiari' },
  '鹭飞林外白，莲开水上红': { work: 'suiyangdi_xiari' },
  '逍遥有馀兴，怅望情不终': { work: 'suiyangdi_xiari' },
  '张正见洛阳道': { work: 'zhangzhengjian_luoyangdao' },
  '曾城启旦扉，上路落春晖': { work: 'zhangzhengjian_luoyangdao' },
  '柳影缘沟合，槐花夹岸飞': { work: 'zhangzhengjian_luoyangdao' },
  '红尘暮不息，相看连骑稀': { work: 'zhangzhengjian_luoyangdao' },
  '战城南': { work: 'zhangzhengjian_zhanchengnan' },
  '蓟北驰胡骑，城南接短兵': { work: 'zhangzhengjian_zhanchengnan' },
  '云屯两阵合，剑聚七星明': { work: 'zhangzhengjian_zhanchengnan' },
  '旗交无复影，角愤有馀声': { work: 'zhangzhengjian_zhanchengnan' },
  '战罢披军策，还嗟李少卿': { work: 'zhangzhengjian_zhanchengnan' },
  '张正见紫骝马': { work: 'zhangzhengjian_ziliuma' },
  '影绝乾河上，声流水窟中': { work: 'zhangzhengjian_ziliuma' },
  '似鹿犹依草，如龙欲向空': { work: 'zhangzhengjian_ziliuma' },
  '须还十万里，试为一追风': { work: 'zhangzhengjian_ziliuma' },
  '张正见折杨柳': { work: 'zhangzhengjian_zheyangliu' },
  '杨柳半垂空，袅袅上春中': { work: 'zhangzhengjian_zheyangliu' },
  '色映长河水，花飞高树风': { work: 'zhangzhengjian_zheyangliu' },
  '莫言限宫掖，不闭长杨宫': { work: 'zhangzhengjian_zheyangliu' },
  '独酌谣': { work: 'shenjiong_duzhuo' },
  '独酌谣，独酌独长谣': { work: 'shenjiong_duzhuo' },
  '所以成独酌，一酌倾一瓢': { work: 'shenjiong_duzhuo' },
  '频烦四五酌，不觉凌丹霄': { work: 'shenjiong_duzhuo' },
  '寄语号呶侣，无乃太尘嚣': { work: 'shenjiong_duzhuo' },
  '十二属诗': { work: 'shenjiong_shiershu' },
  '鼠迹生尘案，牛羊暮下来': { work: 'shenjiong_shiershu' },
  '虎啸坐空谷，兔月向窗开': { work: 'shenjiong_shiershu' },
  '猴栗羞芳果，鸡跖引清杯': { work: 'shenjiong_shiershu' },
  '狗其怀物外，猪蠡窅悠哉': { work: 'shenjiong_shiershu' },
  '望郢州城诗': { work: 'shenjiong_wangyingzhou' },
  '魂兮何处返，非死复非仙': { work: 'shenjiong_wangyingzhou' },
  '历阳顿成浦，东海果为田': { work: 'shenjiong_wangyingzhou' },
  '世变才良改，时移民物迁': { work: 'shenjiong_wangyingzhou' },
  '悲哉孙骠骑，悠悠哭彼天': { work: 'shenjiong_wangyingzhou' },
  '长安还至方山怆然自伤诗': { work: 'shenjiong_changanfanshan' },
  '秦军坑赵卒，遂有一人生': { work: 'shenjiong_changanfanshan' },
  '虽还旧乡里，危心曾未平': { work: 'shenjiong_changanfanshan' },
  '空村馀拱木，废邑有颓城': { work: 'shenjiong_changanfanshan' },
  '百年三万日，处处此伤情': { work: 'shenjiong_changanfanshan' },
  '陈暄洛阳道': { work: 'chenxuan_luoyangdao' },
  '洛阳九逵上，罗绮四时春': { work: 'chenxuan_luoyangdao' },
  '路傍避骢马，车中看玉人': { work: 'chenxuan_luoyangdao' },
  '欲知双璧价，潘夏正连茵': { work: 'chenxuan_luoyangdao' },
  '长安道': { work: 'chenxuan_changandao' },
  '长安开绣陌，三条向绮门': { work: 'chenxuan_changandao' },
  '张敞车单马，韩嫣乘副轩': { work: 'chenxuan_changandao' },
  '将军夜夜返，弦歌著曙喧': { work: 'chenxuan_changandao' },
  '陈暄紫骝马': { work: 'chenxuan_ziliuma' },
  '天马汗如红，鸣鞭度九嵏': { work: 'chenxuan_ziliuma' },
  '笳寒芳树歇，笛怨柳枝空': { work: 'chenxuan_ziliuma' },
  '横行意未已，羞住毂车中': { work: 'chenxuan_ziliuma' },
  '思公子': { work: 'xingshao_sigongzi' },
  '绮罗日减带，桃李无颜色': { work: 'xingshao_sigongzi' },
  '思君君未归，归来岂相识': { work: 'xingshao_sigongzi' },
  '冬日伤志篇': { work: 'xingshao_dongrijingzhi' },
  '昔时惰游士，任性少矜裁': { work: 'xingshao_dongrijingzhi' },
  '繁华夙昔改，衰病一时来': { work: 'xingshao_dongrijingzhi' },
  '天高日色浅，林劲鸟声哀': { work: 'xingshao_dongrijingzhi' },
  '时事方去矣，抚己独伤怀': { work: 'xingshao_dongrijingzhi' },
  '三日华林园公宴诗': { work: 'xingshao_huayuan' },
  '芳春时欲遽，览物惜将移': { work: 'xingshao_huayuan' },
  '新萍已冒沼，余花尚满枝': { work: 'xingshao_huayuan' },
  '草滋径芜没，林长山蔽亏': { work: 'xingshao_huayuan' },
  '歌声断以续，舞袖合还离': { work: 'xingshao_huayuan' },
  '齐韦道逊晚春宴诗': { work: 'xingshao_wanshiyan' },
  '日斜宾馆晚，风轻麦候初': { work: 'xingshao_wanshiyan' },
  '檐喧巢幕燕，池跃戏莲鱼': { work: 'xingshao_wanshiyan' },
  '石声随流响，桐影傍岩疏': { work: 'xingshao_wanshiyan' },
  '谁能千里外，独寄八行书': { work: 'xingshao_wanshiyan' },
  '挟琴歌': { work: 'weishou_xieqin' },
  '春风宛转入曲房，兼送小苑百花香': { work: 'weishou_xieqin' },
  '白马金鞍去未返，红妆玉箸下成行': { work: 'weishou_xieqin' },
  '美女篇二首·其一': { work: 'weishou_meinv1' },
  '楚襄游梦去，陈思朝洛归': { work: 'weishou_meinv1' },
  '照梁何足艳，升霞反奋飞': { work: 'weishou_meinv1' },
  '可言不可见，言是复言非': { work: 'weishou_meinv1' },
  '魏收棹歌行': { work: 'weishou_zhaoge' },
  '雪溜添春浦，花水足新流': { work: 'weishou_zhaoge' },
  '桃发武陵岸，柳拂武昌楼': { work: 'weishou_zhaoge' },
  '喜雨诗': { work: 'weishou_xiyu' },
  '霞晖染刻栋，础润上雕楹': { work: 'weishou_xiyu' },
  '滴下如珠落，波回类璧成': { work: 'weishou_xiyu' },
  '气调登万里，年和欣百灵': { work: 'weishou_xiyu' },
  '定知丹甑出，何须铜雀鸣': { work: 'weishou_xiyu' },
  '雪赋': { work: 'xiehuilian_xuefu' },
  '岁将暮，时既昏，寒风积，愁云繁': { work: 'xiehuilian_xuefu' },
  '庭列瑶阶，林挺琼树': { work: 'xiehuilian_xuefu' },
  '皓鹤夺鲜，白鹇失素': { work: 'xiehuilian_xuefu' },
  '未若兹雪，因时兴灭': { work: 'xiehuilian_xuefu' },
  '玄阴凝不昧其洁，太阳曜不固其节': { work: 'xiehuilian_xuefu' },
  '捣衣诗': { work: 'xiehuilian_daoyi' },
  '白露滋园菊，秋风落庭槐': { work: 'xiehuilian_daoyi' },
  '檐高砧响发，楹长杵声哀': { work: 'xiehuilian_daoyi' },
  '纨素既已成，君子行未归': { work: 'xiehuilian_daoyi' },
  '腰带准畴昔，不知今是非': { work: 'xiehuilian_daoyi' },
  '西陵遇风献康乐': { work: 'xiehuilian_xiling' },
  '我行指孟春，春仲尚未发': { work: 'xiehuilian_xiling' },
  '凄凄留子言，眷眷浮客心': { work: 'xiehuilian_xiling' },
  '屯云蔽曾岭，惊风涌飞流': { work: 'xiehuilian_xiling' },
  '积愤成疢痗，无萱将如何': { work: 'xiehuilian_xiling' },
  '泛湖归出楼中望月诗': { work: 'xiehuilian_fanhu' },
  '日落泛澄瀛，星罗游轻桡': { work: 'xiehuilian_fanhu' },
  '亭亭映江月，浏浏出谷飙': { work: 'xiehuilian_fanhu' },
  '斐斐气幂岫，泫泫露盈条': { work: 'xiehuilian_fanhu' },
  '晤言不知罢，从夕至清朝': { work: 'xiehuilian_fanhu' },
  '孔雀东南飞': { work: 'yuefu_kongque' },
  '孔雀东南飞，五里一徘徊': { work: 'yuefu_kongque' },
  '君当作磐石，妾当作蒲苇': { work: 'yuefu_kongque' },
  '蒲苇纫如丝，磐石无转移': { work: 'yuefu_kongque' },
  '举身赴清池': { work: 'yuefu_kongque' },
  '自挂东南枝': { work: 'yuefu_kongque' },
  '多谢后世人，戒之慎勿忘': { work: 'yuefu_kongque' },
});
PERSONS.push(
  {
    id: 'xiehuilian', name: '谢惠连', aliases: ['阿连'],
    dynasty: '南朝宋', role: '南朝宋文学家 · 《雪赋》作者 · 谢灵运族弟',
    bio: '陈郡阳夏人，谢方明之子，谢灵运族弟。十岁能属文，谢灵运见其诗文，深相叹赏，自言「每有篇章，对惠连辄得佳语」。元嘉七年（430）为司徒彭城王刘义康法曹行参军，元嘉十年（433）卒，年仅三十七。工诗善赋，《雪赋》设梁王、司马相如、邹阳、枚乘问答，铺写岁暮积雪、白日既匿的种种景象，是六朝咏物小赋名篇；《捣衣诗》《西陵遇风献康乐》《泛湖归出楼中望月诗》亦清丽可诵。',
    poetId: 'xiehuilian', related: ['xielingyun', 'xiefangming', 'xietiao', 'xiezhuang', 'xiehongwei']
  },
  {
    id: 'wangji', name: '王籍', aliases: ['王文海'],
    dynasty: '南朝梁', role: '南朝梁诗人 · 《入若耶溪》作者',
    bio: '字文海，琅邪临沂人，王僧祐之子。博涉有文才，南齐时起家冠军行参军，梁天监中为湘东王萧绎谘议参军，随府会稽，游若耶溪作《入若耶溪》。「蝉噪林逾静，鸟鸣山更幽」一联为时人所激赏，江南传诵，以为文外独绝。后为安西府谘议参军、作塘令，约卒于梁武帝末年。有文集十卷，今佚，仅存诗数首。',
    poetId: 'wangji', related: ['wangsengyou', 'liangyuandi', 'xietiao', 'shenyue', 'wangrong', 'yujianwu']
  },
  {
    id: 'shenjiong', name: '沈炯', aliases: ['沈初明'],
    dynasty: '南朝陈', role: '南朝陈文学家 · 由梁入陈 · 被羁西魏而南归',
    bio: '字初明，吴兴武康人，出身吴兴沈氏。起家王国常侍，历尚书左民侍郎，出为吴令。侯景之乱陷建康，被执几死；乱平后归王僧辩幕府掌羽檄，梁元帝征为给事黄门侍郎。承圣三年（554）江陵陷落，被俘入西魏，作《望郢州城诗》《独酌谣》以寄乡国之思。入陈官御史中丞，加明威将军，文帝遣还吴中，作《十二属诗》。天嘉元年（560）卒，谥恭子。原有集，今辑存诗十余首。',
    poetId: 'shenjiong', related: ['chenwendi', 'liangyuandi', 'xuling', 'jiangzong', 'chenbaxian', 'wangji']
  },
  {
    id: 'zhangzhengjian', name: '张正见', aliases: ['张见赜'],
    dynasty: '南朝陈', role: '南朝陈诗人 · 陈代存诗最多者之一',
    bio: '字见赜，清河东武城人。梁末射策高第，除邵陵王国左常侍；侯景之乱避地江州，梁元帝时为彭泽令。入陈累迁通直散骑侍郎，与徐陵、江总等唱和，诗名日盛。其诗多拟乐府旧题，《洛阳道》《战城南》《紫骝马》《折杨柳》皆工于对仗、声律谐婉；约卒于陈宣帝太建末，年四十九。有《张正见集》，今辑存诗数十首，为陈代诗人中存诗较多者。',
    poetId: 'zhangzhengjian', related: ['xuling', 'jiangzong', 'chenshubao', 'chenxuanwen', 'yujianwu', 'xuchi']
  },
  {
    id: 'xiefangming', name: '谢方明', aliases: [],
    dynasty: '东晋末 · 南朝宋', role: '南朝宋名臣 · 谢惠连之父',
    bio: '陈郡阳夏人，出陈郡谢氏，谢惠连之父。东晋末入仕，入宋后历官至会稽太守、丹阳尹，所至以干练称。元嘉三年（426）卒，年四十七。其子谢惠连少年有文才，谢灵运见而异之，深相叹赏。',
    related: ['xiehuilian', 'xielingyun', 'xiehongwei']
  },
  {
    id: 'wangsengyou', name: '王僧祐', aliases: [],
    dynasty: '南朝齐', role: '南朝齐士人 · 王籍之父',
    bio: '琅邪临沂人，出琅邪王氏，王籍之父。少有风概，仕南齐，历官清要，以门第与文学见重于时。其子王籍博涉有文才，工诗，为南朝梁山水诗名家。',
    related: ['wangji', 'wangrong', 'wangsengda', 'shenyue', 'xietiao']
  },
  {
    id: 'chenqingzhi', name: '陈庆之', aliases: ['陈子云'],
    dynasty: '南朝梁', role: '南朝梁名将 · 「白袍将军」 · 陈暄之父',
    bio: '字子云，义兴国山人，陈暄之父。出身寒门，少为梁武帝萧衍随从。大通二年（528）率七千白袍军护送元颢北还，历四十七战、克三十二城，直入洛阳，时谣「名师大将莫自牢，千兵万马避白袍」。官至光禄大夫，大同五年（539）卒，谥武。其幼子陈暄为陈后主时文士。',
    related: ['chenxuanwen', 'liangwudi', 'chenbaxian']
  },
  {
    id: 'gaohuan', name: '高欢', aliases: ['贺六浑'],
    dynasty: '东魏', role: '东魏权臣 · 北齐神武帝（追尊）',
    bio: '一名贺六浑，渤海蓨人。北魏末起兵，先依尔朱荣，后据信都自立；尔朱氏灭后控制东魏朝政，永熙三年（534）立孝静帝迁都于邺，与西魏宇文泰东西对峙，为北齐政权奠基者。武定五年（547）卒于晋阳，其子高洋建北齐后追尊为神武帝。',
    related: ['gaoyang', 'yuwentai', 'xingshao', 'weishou', 'wenzisheng', 'weidaoxun']
  },
  {
    id: 'gaoyang', name: '高洋', aliases: ['高子进'],
    dynasty: '北朝齐', role: '北齐文宣帝（550—559 在位）',
    bio: '字子进，高欢次子，北齐开国皇帝。东魏时封齐王，武定八年（550）代东魏受禅，建国号齐，都邺，改元天保。在位初任用杨愔等整顿政务，与西魏、北周屡战；后期酗酒暴虐，天保十年（559）卒，年三十四。好文学，尝命魏收撰《魏书》。',
    related: ['gaohuan', 'weishou', 'xingshao', 'yangyin']
  },
  {
    id: 'wenzisheng', name: '温子昇', aliases: ['温鹏举'],
    dynasty: '北魏 · 东魏', role: '北魏东魏文学家 · 「北地三才」之一',
    bio: '字鹏举，济阴冤句人。北魏末、东魏文学家，与邢劭、魏收并称「北地三才」，又称「温邢魏」。少好学，文章清婉，为高欢所重，官至大将军府谘议参军。武定五年（547）为高澄所疑，下狱饿死。',
    related: ['xingshao', 'weishou', 'gaohuan', 'gaoyang']
  },
  {
    id: 'weizijian', name: '魏子建', aliases: [],
    dynasty: '北魏', role: '北魏官员 · 魏收之父',
    bio: '巨鹿下曲阳人，出巨鹿魏氏，魏收之父。仕北魏，历官清要，雅有文才。其子魏收少机警，博涉群书，属文敏捷，正承家学。',
    related: ['weishou', 'xingshao', 'gaoyang']
  },
  {
    id: 'weidaoxun', name: '韦道逊', aliases: [],
    dynasty: '北朝齐', role: '北齐文人',
    bio: '北齐文人，曾与邺下文士往还。生平事迹散见《北齐书·文苑传》及《艺文类聚》所收诗作；邢劭有《齐韦道逊晚春宴诗》，记其晚春设宴、文士赋诗之事，可见其与邢劭、魏收等北齐文坛人物交往。',
    related: ['xingshao', 'weishou', 'wenzisheng']
  },
  {
    id: 'yangyong', name: '杨勇', aliases: [],
    dynasty: '隋', role: '隋文帝长子 · 房陵王',
    bio: '隋文帝杨坚长子。开皇元年（581）立为皇太子，性宽厚，率意任情，晚年渐失文帝与独孤皇后欢心。开皇二十年（600）被废为庶人，仁寿四年（604）为杨广矫诏赐死，追封房陵王。',
    related: ['suiwendi', 'suiyangdi', 'gaojiong', 'yangsu']
  }
);

/* 为已有人物卡补上诗人生平关联、新关系与生平条目 */
(function () {
  const fix = {
    xingshao: {
      id: 'xingshao', name: '邢劭', aliases: ['邢子才'],
      dynasty: '北朝齐', role: '北齐文学家 · 与魏收并称「邢魏」 · 「北地三才」之一',
      bio: '字子才，河间鄚人。少而好学，雅有文才，年未二十名动衣冠。仕北魏、东魏、北齐，历中书侍郎、国子祭酒、中书监，官至太常卿，为北朝后期文坛领袖。与魏收并称「邢魏」，又与温子昇、魏收并称「北地三才」。其诗多乐府拟作与宴游酬唱，《思公子》《冬日伤志篇》《三日华林园公宴诗》等见于《乐府诗集》《艺文类聚》；卢思道少时曾师事之。约卒于北齐后主武平初，年七十余。',
      poetId: 'xingshao', related: ['weishou', 'lusidao', 'wenzisheng', 'gaohuan', 'gaoyang', 'xuedaoheng', 'weidaoxun']
    },
    weishou: {
      id: 'weishou', name: '魏收', aliases: ['魏伯起', '佛助'],
      dynasty: '北朝齐', role: '北齐史学家 · 文学家 · 《魏书》撰者',
      bio: '字伯起，小字佛助，巨鹿下曲阳人。少机警，博涉群书，与邢劭并称「邢魏」，同为北齐文坛领袖。历北魏、东魏、北齐三朝，官至中书令、尚书右仆射、太子少傅。天保二年（551）奉诏撰《魏书》一百三十卷，书成后因褒贬不公，时称「秽史」。工诗善文，乐府小诗《棹歌行》《挟琴歌》《喜雨诗》皆清丽可诵。武平三年（572）卒，年六十六，谥文贞。',
      poetId: 'weishou', related: ['xingshao', 'lusidao', 'wenzisheng', 'gaohuan', 'gaoyang', 'weizijian', 'weidaoxun', 'xuedaoheng']
    },
    chenxuanwen: {
      id: 'chenxuanwen', name: '陈暄', aliases: [],
      dynasty: '南朝陈', role: '陈后主时文士 · 「狎客」之一 · 陈庆之幼子',
      bio: '一作陈暄，义兴国山人，梁名将陈庆之幼子。学无师受，属文敏捷，辞采俊逸，性通脱任诞。仕梁入陈，官至司农卿。陈后主居东宫时引为学士，即位后迁通直散骑常侍，与江总、孔范等号为「狎客」，日夕陪侍后庭游宴，作艳诗唱和。有《洛阳道》《长安道》《紫骝马》等乐府拟作存世，约卒于陈末。',
      poetId: 'chenxuanwen', related: ['chenqingzhi', 'chenshubao', 'jiangzong', 'kongfan', 'zhanglihua', 'zhangzhengjian', 'xuling']
    },
    suiyangdi: {
      id: 'suiyangdi', name: '隋炀帝', aliases: ['杨广', '阿摐'],
      dynasty: '隋', role: '隋朝第二代皇帝（604—618 在位） · 诗人',
      bio: '名杨广，隋文帝次子。开皇元年（581）封晋王，开皇八年（588）任行军元帅统军伐陈，次年平陈入建康。开皇十年（590）为扬州总管，镇江都十年；开皇二十年（600）夺太子位，仁寿四年（604）即位，改元大业。在位时营东都、开运河、北巡突厥、经营西域、三征高丽，徭役繁重，天下骚动；大业十四年（618）江都兵变中被缢杀，年五十，隋亡。好文学，善属文，存《春江花月夜》《饮马长城窟行》《野望》《夏日临江诗》等诗，诗风清丽而时有雄阔之气。',
      poetId: 'suiyangdi', related: ['suiwendi', 'yangsu', 'gaojiong', 'xuedaoheng', 'chenshubao', 'yangyong', 'jiangzong']
    }
  };
  Object.keys(fix).forEach(id => {
    const i = PERSONS.findIndex(p => p.id === id);
    if (i >= 0) PERSONS[i] = fix[id]; else PERSONS.push(fix[id]);
  });
  /* 给既有人物卡追加新关系 */
  const addRel = {
    xielingyun: ['xiehuilian'],
    liangyuandi: ['shenjiong', 'wangji'],
    xietiao: ['wangji', 'xiehuilian'],
    shenyue: ['wangji', 'xiehuilian'],
    wangrong: ['wangji', 'xiehuilian'],
    yujianwu: ['zhangzhengjian'],
    xuling: ['zhangzhengjian', 'shenjiong'],
    jiangzong: ['zhangzhengjian', 'shenjiong'],
    kongfan: ['zhangzhengjian'],
    chenshubao: ['zhangzhengjian'],
    yangyin: ['gaoyang', 'weidaoxun'],
    xuchi: ['zhangzhengjian'],
    chenwendi: ['shenjiong'],
    xiehongwei: ['xiehuilian', 'xiefangming'],
    lusidao: ['wenzisheng', 'weidaoxun'],
    xuedaoheng: ['weishou', 'xingshao'],
    yuwentai: ['gaohuan'],
    wangsengda: ['wangsengyou']
  };
  Object.keys(addRel).forEach(id => {
    const p = PERSONS.find(x => x.id === id);
    if (!p) return;
    p.related = p.related || [];
    addRel[id].forEach(r => { if (!p.related.includes(r)) p.related.push(r); });
  });
})();
