/* 诗脉 · 第六批诗人的名句入口与人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知识图谱，正文里点到即可弹出完整解读
   PERSONS：为八位新诗人及与其生平密切相关的历史人物建档 */

Object.assign(POEM_SOURCES, {
  /* --- 王翰 --- */
  '凉州词': { work: 'liangzhouci1' },
  '凉州词二首': { work: 'liangzhouci1' },
  '葡萄美酒夜光杯，欲饮琵琶马上催': { work: 'liangzhouci1' },
  '醉卧沙场君莫笑，古来征战几人回': { work: 'liangzhouci1' },
  '秦中花鸟已应阑，塞外风沙犹自寒': { work: 'liangzhouci2' },
  '夜听胡笳折杨柳，教人意气忆长安': { work: 'liangzhouci2' },
  '饮马长城窟行': { work: 'yinmachangcheng' },
  '壮士挥戈回白日，单于溅血染朱轮': { work: 'yinmachangcheng' },
  '无罪见诛功不赏，孤魂流落此城边': { work: 'yinmachangcheng' },
  '秦王筑城何太愚，天实亡秦非北胡': { work: 'yinmachangcheng' },

  /* --- 李颀 --- */
  '古从军行': { work: 'gucongjunxing' },
  '白日登山望烽火，黄昏饮马傍交河': { work: 'gucongjunxing' },
  '野云万里无城郭，雨雪纷纷连大漠': { work: 'gucongjunxing' },
  '胡雁哀鸣夜夜飞，胡儿眼泪双双落': { work: 'gucongjunxing' },
  '年年战骨埋荒外，空见蒲桃入汉家': { work: 'gucongjunxing' },
  '送陈章甫': { work: 'songchenzhangfu' },
  '陈侯立身何坦荡，虬须虎眉仍大颡': { work: 'songchenzhangfu' },
  '腹中贮书一万卷，不肯低头在草莽': { work: 'songchenzhangfu' },
  '醉卧不知白日暮，有时空望孤云高': { work: 'songchenzhangfu' },
  '送魏万之京': { work: 'songweiwanzhijing' },
  '朝闻游子唱离歌，昨夜微霜初渡河': { work: 'songweiwanzhijing' },
  '鸿雁不堪愁里听，云山况是客中过': { work: 'songweiwanzhijing' },
  '关城树色催寒近，御苑砧声向晚多': { work: 'songweiwanzhijing' },
  '莫见长安行乐处，空令岁月易蹉跎': { work: 'songweiwanzhijing' },
  '听安万善吹觱篥歌': { work: 'tinganwanshan' },
  '南山截竹为觱篥，此乐本自龟兹出': { work: 'tinganwanshan' },
  '枯桑老柏寒飕飗，九雏鸣凤乱啾啾': { work: 'tinganwanshan' },
  '龙吟虎啸一时发，万籁百泉相与秋': { work: 'tinganwanshan' },
  '岁夜高堂列明烛，美酒一杯声一曲': { work: 'tinganwanshan' },
  '琴歌': { work: 'qinge' },
  '月照城头乌半飞，霜凄万树风入衣': { work: 'qinge' },
  '一声已动物皆静，四座无言星欲稀': { work: 'qinge' },

  /* --- 常建 --- */
  '塞下曲': { work: 'saixiaqu' },
  '天涯静处无征战，兵气销为日月光': { work: 'saixiaqu' },
  '题破山寺后禅院': { work: 'tuposhansi' },
  '清晨入古寺，初日照高林': { work: 'tuposhansi' },
  '曲径通幽处，禅房花木深': { work: 'tuposhansi' },
  '山光悦鸟性，潭影空人心': { work: 'tuposhansi' },
  '万籁此都寂，但余钟磬音': { work: 'tuposhansi' },
  '宿王昌龄隐居': { work: 'suwangchangling' },
  '清溪深不测，隐处唯孤云': { work: 'suwangchangling' },
  '松际露微月，清光犹为君': { work: 'suwangchangling' },
  '茅亭宿花影，药院滋苔纹': { work: 'suwangchangling' },
  '三日寻李九庄': { work: 'sanrixunlijiu' },
  '雨歇杨林东渡头，永和三日荡轻舟': { work: 'sanrixunlijiu' },
  '故人家在桃花岸，直到门前溪水流': { work: 'sanrixunlijiu' },

  /* --- 崔护 --- */
  '题都城南庄': { work: 'tiduchengnanzhuang' },
  '去年今日此门中，人面桃花相映红': { work: 'tiduchengnanzhuang' },
  '人面不知何处去，桃花依旧笑春风': { work: 'tiduchengnanzhuang' },
  '人面桃花': { work: 'tiduchengnanzhuang' },

  /* --- 李绅 --- */
  '悯农': { work: 'minnong2' },
  '悯农二首': { work: 'minnong1' },
  '春种一粒粟，秋收万颗子': { work: 'minnong1' },
  '四海无闲田，农夫犹饿死': { work: 'minnong1' },
  '锄禾日当午，汗滴禾下土': { work: 'minnong2' },
  '谁知盘中餐，粒粒皆辛苦': { work: 'minnong2' },

  /* --- 罗隐 --- */
  '蜂': { work: 'feng' },
  '不论平地与山尖，无限风光尽被占': { work: 'feng' },
  '采得百花成蜜后，为谁辛苦为谁甜': { work: 'feng' },
  '自遣': { work: 'zixian' },
  '今朝有酒今朝醉，明日愁来明日愁': { work: 'zixian' },
  '西施': { work: 'xishi' },
  '家国兴亡自有时，吴人何苦怨西施': { work: 'xishi' },
  '西施若解倾吴国，越国亡来又是谁': { work: 'xishi' },
  '雪': { work: 'xue' },
  '尽道丰年瑞，丰年事若何': { work: 'xue' },
  '长安有贫者，为瑞不宜多': { work: 'xue' },

  /* --- 杜荀鹤 --- */
  '小松': { work: 'xiaosong' },
  '自小刺头深草里，而今渐觉出蓬蒿': { work: 'xiaosong' },
  '时人不识凌云木，直待凌云始道高': { work: 'xiaosong' },
  '春宫怨': { work: 'chungongyuan' },
  '早被婵娟误，欲妆临镜慵': { work: 'chungongyuan' },
  '承恩不在貌，教妾若为容': { work: 'chungongyuan' },
  '风暖鸟声碎，日高花影重': { work: 'chungongyuan' },
  '山中寡妇': { work: 'shanzhongguafu' },
  '夫因兵死守蓬茅，麻苎衣衫鬓发焦': { work: 'shanzhongguafu' },
  '桑柘废来犹纳税，田园荒后尚征苗': { work: 'shanzhongguafu' },
  '时挑野菜和根煮，旋斫生柴带叶烧': { work: 'shanzhongguafu' },
  '任是深山更深处，也应无计避征徭': { work: 'shanzhongguafu' },
  '再经胡城县': { work: 'zaijinghuchengxian' },
  '去岁曾经此县城，县民无口不冤声': { work: 'zaijinghuchengxian' },
  '今来县宰加朱绂，便是生灵血染成': { work: 'zaijinghuchengxian' },

  /* --- 冯延巳 --- */
  '鹊踏枝': { work: 'quedazhi1' },
  '谁道闲情抛掷久': { work: 'quedazhi1' },
  '日日花前常病酒，不辞镜里朱颜瘦': { work: 'quedazhi1' },
  '独立小桥风满袖，平林新月人归后': { work: 'quedazhi1' },
  '几日行云何处去': { work: 'quedazhi2' },
  '百草千花寒食路，香车系在谁家树': { work: 'quedazhi2' },
  '泪眼倚楼频独语': { work: 'quedazhi2' },
  '撩乱春愁如柳絮，依依梦里无寻处': { work: 'quedazhi2' },
  '谒金门': { work: 'yemenjinfeng' },
  '风乍起，吹皱一池春水': { work: 'yemenjinfeng' },
  '闲引鸳鸯香径里，手挼红杏蕊': { work: 'yemenjinfeng' },
  '终日望君君不至，举头闻鹊喜': { work: 'yemenjinfeng' },
  '长命女': { work: 'changmingnv' },
  '春日宴，绿酒一杯歌一遍': { work: 'changmingnv' },
  '一愿郎君千岁，二愿妾身常健': { work: 'changmingnv' },
  '三愿如同梁上燕，岁岁长相见': { work: 'changmingnv' },
  '南乡子': { work: 'nanxiangzi_feng' },
  '细雨湿流光，芳草年年与恨长': { work: 'nanxiangzi_feng' },
  '烟锁凤楼无限事，茫茫': { work: 'nanxiangzi_feng' },
  '魂梦任悠扬，睡起杨花满绣床': { work: 'nanxiangzi_feng' },
  '负你残春泪几行': { work: 'nanxiangzi_feng' }
});

PERSONS.push(
  {
    id: 'wanghan', name: '王翰', aliases: ['王子羽'],
    dynasty: '唐', role: '盛唐边塞诗人', poetId: 'wanghan',
    bio: '字子羽，并州晋阳人。景云元年进士，官至驾部员外郎；受宰相张说赏识，张说罢相后屡遭外贬，终于道州司马。性豪放不羁，喜纵酒游猎，诗风壮丽，以《凉州词二首》名传千古，杜甫有「王翰愿卜邻」之句。',
    related: ['zhangyue', 'dufu', 'wangzhihuan', 'wangchangling']
  },
  {
    id: 'liqi', name: '李颀', aliases: ['李新乡'],
    dynasty: '唐', role: '盛唐诗人 · 七言歌行名家', poetId: 'liqi',
    bio: '赵郡人（一说东川）。开元二十三年进士，官新乡尉，久不升迁，晚年辞官隐居颍阳。与王维、高适、王昌龄、岑参等交游。诗擅七言歌行，边塞诗、音乐诗、赠别诗皆有名篇，代表作《古从军行》《送陈章甫》《听安万善吹觱篥歌》。',
    related: ['wangwei', 'gaoshi', 'wangchangling', 'cencan', 'weiwan', 'chenzhangfu']
  },
  {
    id: 'changjian', name: '常建', aliases: ['常盱眙'],
    dynasty: '唐', role: '盛唐山水诗人', poetId: 'changjian',
    bio: '长安人。开元十五年与王昌龄同榜进士，曾任盱眙尉，仕途失意，后隐居鄂州武昌西山。诗以山水、边塞为长，风格清远幽深。殷璠《河岳英灵集》列其为全集第一，称其「旨远兴僻」；《题破山寺后禅院》「曲径通幽处，禅房花木深」传诵千古。',
    related: ['wangchangling', 'wangwei', 'menghaoran', 'yinfan']
  },
  {
    id: 'cuihu', name: '崔护', aliases: ['崔殷功'],
    dynasty: '唐', role: '中唐诗人', poetId: 'cuihu',
    bio: '字殷功，博陵人。贞元十二年进士及第，官至岭南节度使。《全唐诗》存其诗六首，以《题都城南庄》最著名。「人面桃花相映红」的名句与《本事诗》所载爱情传奇，使他与这首诗一同流传千年。',
    related: ['mengqi', 'hanyu']
  },
  {
    id: 'lishen', name: '李绅', aliases: ['李公垂', '赵国公'],
    dynasty: '唐', role: '中唐诗人 · 宰相 · 新乐府倡导者', poetId: 'lishen',
    bio: '字公垂，生于湖州乌程，祖籍亳州谯县。元和元年进士，穆宗朝入翰林，与李德裕、元稹并称「三俊」；武宗朝拜相，封赵国公，后出为淮南节度使。与元白共倡新乐府，作《乐府新题》二十首（已佚），《悯农二首》传诵千古。',
    related: ['yuanzhen', 'baijuyi', 'lideyu']
  },
  {
    id: 'luoyin', name: '罗隐', aliases: ['罗横', '罗昭谏', '罗给事'],
    dynasty: '唐', role: '晚唐诗人 · 讽刺文学家', poetId: 'luoyin',
    bio: '本名横，字昭谏，杭州新城人。十举进士不第，遂改名隐。后入钱镠幕府，历任钱塘令、给事中，世称「罗给事」。诗风犀利浅近，多讽刺愤激之作；《谗书》被鲁迅称为「几乎全部是抗争和愤激之谈」。《蜂》《自遣》《西施》传诵至今。',
    related: ['qianliu', 'weizhuang', 'zhuwen']
  },
  {
    id: 'duxunhe', name: '杜荀鹤', aliases: ['杜彦之', '九华山人'],
    dynasty: '唐', role: '晚唐现实主义诗人', poetId: 'duxunhe',
    bio: '字彦之，号九华山人，池州石埭人。出身寒微，苦吟成癖，累举不第二十余年，大顺二年（891）四十六岁方登进士第。后依宣州田頵，又投朱温，授翰林学士、主客员外郎，未久即卒。诗多写民生疾苦，语言浅近，有《唐风集》。',
    related: ['tianjun', 'zhuwen']
  },
  {
    id: 'fengyansi', name: '冯延巳', aliases: ['冯延嗣', '冯正中'],
    dynasty: '五代', role: '南唐词人 · 宰相', poetId: 'fengyansi',
    bio: '一名延嗣，字正中，广陵人。南唐中主李璟为太子时引为掌书记，李璟即位后官至同平章事，三度拜相又三度罢相。有《阳春集》，存词百余首，词风闲雅深婉，王国维称其「堂庑特大，开北宋一代风气」。',
    related: ['lijing', 'liyu', 'yanshu', 'ouyangxiu']
  },
  {
    id: 'mengqi', name: '孟棨', aliases: ['孟启'],
    dynasty: '唐', role: '文学家 · 《本事诗》作者', related: ['cuihu'],
    bio: '字初中，唐代人。编撰《本事诗》一卷，专记诗人轶事与诗歌创作背景，保存了崔护「人面桃花」等许多唐代诗歌的本事，是研究唐诗的重要笔记文献。'
  },
  {
    id: 'yinfan', name: '殷璠', aliases: ['殷丹阳'],
    dynasty: '唐', role: '诗选家 · 《河岳英灵集》编者', related: ['changjian'],
    bio: '润州曲阿人，唐代诗选家。编选盛唐诗人二十四人诗作，成《河岳英灵集》，以「兴象」「风骨」论诗，把常建列于全书首位，并评其「其旨远，其兴僻」，是盛唐诗歌最重要的选本之一。'
  },
  {
    id: 'weiwan', name: '魏万', aliases: ['魏颢', '王屋山人'], related: ['liqi', 'libai'],
    dynasty: '唐', role: '诗人 · 李颀友人',
    bio: '号王屋山人，唐代青年诗人。性喜游历，曾千里追访李白，两人结为忘年交，魏万编成《李翰林集》。西行入京时，李颀作《送魏万之京》相送，劝其莫在长安行乐处虚度光阴。'
  },
  {
    id: 'chenzhangfu', name: '陈章甫', aliases: ['陈太常'], related: ['liqi'],
    dynasty: '唐', role: '开元名士 · 太常博士',
    bio: '唐代名士，博学多才，性倜傥不羁，曾登进士第，官至太常博士，后罢官归乡。其貌虬须虎眉、大颡，李颀《送陈章甫》称其「腹中贮书一万卷，不肯低头在草莽」。'
  },
  {
    id: 'qianliu', name: '钱镠', aliases: ['钱婆留', '吴越武肃王'], related: ['luoyin'],
    dynasty: '五代', role: '吴越国建立者',
    bio: '字具美，杭州临安人。唐末据有两浙，封吴越王，保境安民、兴修水利。罗隐晚年入其幕府，任钱塘令、给事中，钱镠对其颇为礼重。'
  },
  {
    id: 'tianjun', name: '田頵', aliases: ['田德臣'], related: ['duxunhe', 'zhuwen'],
    dynasty: '唐', role: '唐末宣州节度使',
    bio: '唐末武将，据有宣州一带，后为宁国军节度使。杜荀鹤进士及第后曾入其幕府为从事。天复三年（903）田頵举兵争战失利败死，杜荀鹤遂转投朱温。'
  },
  {
    id: 'lijing', name: '李璟', aliases: ['南唐中主', '李伯玉'], related: ['fengyansi', 'liyu'],
    dynasty: '五代', role: '南唐中主 · 词人',
    bio: '字伯玉，南唐烈祖李昪长子，庙号元宗，世称南唐中主。爱好文学，与冯延巳等词人唱和，有「小楼吹彻玉笙寒」等名句。曾戏问冯延巳「吹皱一池春水，干卿底事」，传为词坛佳话。'
  },
  {
    id: 'lideyu', name: '李德裕', aliases: ['李崖州', '李文饶'], related: ['lishen', 'yuanzhen'],
    dynasty: '唐', role: '中唐政治家 · 宰相',
    bio: '字文饶，赵郡人。历仕宪宗至宣宗数朝，武宗朝为相，主持会昌中兴，后世与李绅、元稹并称「三俊」。与李绅同属牛李党争中的李党，二人政治立场相近。'
  },
  {
    id: 'zhuwen', name: '朱温', aliases: ['朱全忠', '梁太祖'], related: ['duxunhe', 'luoyin'],
    dynasty: '五代', role: '后梁开国皇帝',
    bio: '宋州砀山人，本名温，唐僖宗赐名全忠。唐末最大的军阀，天祐四年（907）篡唐建立后梁。杜荀鹤晚年投其幕府，被表荐为翰林学士；相传罗隐曾劝钱镠举兵讨伐朱温，钱镠不从。'
  }
);
