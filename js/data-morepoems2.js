/* 诗脉 · 新收录诗人的名句入口与人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知识图谱，正文里点到即可弹出完整解读
   PERSONS：为六位新诗人及与其生平密切相关的历史人物建档 */

Object.assign(POEM_SOURCES, {
  /* --- 张九龄 --- */
  '望月怀远': { work: 'wangyuehuaiyuan' },
  '海上生明月，天涯共此时': { work: 'wangyuehuaiyuan' },
  '灭烛怜光满，披衣觉露滋': { work: 'wangyuehuaiyuan' },
  '不堪盈手赠，还寝梦佳期': { work: 'wangyuehuaiyuan' },
  '感遇十二首': { work: 'ganyu1' },
  '兰叶春葳蕤，桂华秋皎洁': { work: 'ganyu1' },
  '草木有本心，何求美人折': { work: 'ganyu1' },
  '江南有丹橘，经冬犹绿林': { work: 'ganyu7' },
  '岂伊地气暖，自有岁寒心': { work: 'ganyu7' },
  '徒言树桃李，此木岂无阴': { work: 'ganyu7' },
  '湖口望庐山瀑布水': { work: 'hukoupubu' },
  '万丈红泉落，迢迢半紫氛': { work: 'hukoupubu' },
  '日照虹霓似，天清风雨闻': { work: 'hukoupubu' },
  '灵山多秀色，空水共氤氲': { work: 'hukoupubu' },
  /* --- 温庭筠 --- */
  '菩萨蛮': { work: 'pusaman_wen' },
  '小山重叠金明灭，鬓云欲度香腮雪': { work: 'pusaman_wen' },
  '照花前后镜，花面交相映': { work: 'pusaman_wen' },
  '新帖绣罗襦，双双金鹧鸪': { work: 'pusaman_wen' },
  '商山早行': { work: 'shangshanxing' },
  '晨起动征铎，客行悲故乡': { work: 'shangshanxing' },
  '鸡声茅店月，人迹板桥霜': { work: 'shangshanxing' },
  '因思杜陵梦，凫雁满回塘': { work: 'shangshanxing' },
  '望江南·梳洗罢': { work: 'wangjiangnan_wen' },
  '梳洗罢，独倚望江楼': { work: 'wangjiangnan_wen' },
  '过尽千帆皆不是，斜晖脉脉水悠悠': { work: 'wangjiangnan_wen' },
  '肠断白蘋洲': { work: 'wangjiangnan_wen' },
  '更漏子': { work: 'genglouzi' },
  '玉炉香，红蜡泪，偏照画堂秋思': { work: 'genglouzi' },
  '梧桐树，三更雨，不道离情正苦': { work: 'genglouzi' },
  '一叶叶，一声声，空阶滴到明': { work: 'genglouzi' },
  /* --- 韦庄 --- */
  '菩萨蛮·人人尽说江南好': { work: 'pusaman_wei' },
  '人人尽说江南好，游人只合江南老': { work: 'pusaman_wei' },
  '春水碧于天，画船听雨眠': { work: 'pusaman_wei' },
  '未老莫还乡，还乡须断肠': { work: 'pusaman_wei' },
  '台城': { work: 'taicheng' },
  '江雨霏霏江草齐，六朝如梦鸟空啼': { work: 'taicheng' },
  '无情最是台城柳，依旧烟笼十里堤': { work: 'taicheng' },
  '思帝乡': { work: 'sidixiang' },
  '春日游，杏花吹满头': { work: 'sidixiang' },
  '妾拟将身嫁与，一生休': { work: 'sidixiang' },
  '纵被无情弃，不能羞': { work: 'sidixiang' },
  '女冠子': { work: 'nvguanzi' },
  '四月十七，正是去年今日，别君时': { work: 'nvguanzi' },
  '忍泪佯低面，含羞半敛眉': { work: 'nvguanzi' },
  '除却天边月，没人知': { work: 'nvguanzi' },
  /* --- 黄庭坚 --- */
  '登快阁': { work: 'dengkuaige' },
  '痴儿了却公家事，快阁东西倚晚晴': { work: 'dengkuaige' },
  '落木千山天远大，澄江一道月分明': { work: 'dengkuaige' },
  '万里归船弄长笛，此心吾与白鸥盟': { work: 'dengkuaige' },
  '寄黄几复': { work: 'jihuangjifu' },
  '我居北海君南海，寄雁传书谢不能': { work: 'jihuangjifu' },
  '桃李春风一杯酒，江湖夜雨十年灯': { work: 'jihuangjifu' },
  '想见读书头已白，隔溪猿哭瘴溪藤': { work: 'jihuangjifu' },
  '清平乐·春归何处': { work: 'qingpingyue_huang' },
  '春归何处？寂寞无行路': { work: 'qingpingyue_huang' },
  '若有人知春去处，唤取归来同住': { work: 'qingpingyue_huang' },
  '百啭无人能解，因风飞过蔷薇': { work: 'qingpingyue_huang' },
  '鄂州南楼书事': { work: 'ezhounanlou' },
  '四顾山光接水光，凭栏十里芰荷香': { work: 'ezhounanlou' },
  '清风明月无人管，并作南楼一味凉': { work: 'ezhounanlou' },
  /* --- 贺铸 --- */
  '青玉案': { work: 'qingyuan_hezhu' },
  '青玉案·凌波不过横塘路': { work: 'qingyuan_hezhu' },
  '凌波不过横塘路，但目送、芳尘去': { work: 'qingyuan_hezhu' },
  '试问闲愁都几许？一川烟草，满城风絮，梅子黄时雨': { work: 'qingyuan_hezhu' },
  '鹧鸪天': { work: 'zhegutian_hezhu' },
  '鹧鸪天·重过阊门万事非': { work: 'zhegutian_hezhu' },
  '重过阊门万事非，同来何事不同归': { work: 'zhegutian_hezhu' },
  '梧桐半死清霜后，头白鸳鸯失伴飞': { work: 'zhegutian_hezhu' },
  '空床卧听南窗雨，谁复挑灯夜补衣': { work: 'zhegutian_hezhu' },
  '六州歌头': { work: 'liuzhouge' },
  '少年侠气，交结五都雄': { work: 'liuzhouge' },
  '立谈中，死生同。一诺千金重': { work: 'liuzhouge' },
  '不请长缨，系取天骄种，剑吼西风': { work: 'liuzhouge' },
  /* --- 杨万里 --- */
  '小池': { work: 'xiaochi' },
  '泉眼无声惜细流，树阴照水爱晴柔': { work: 'xiaochi' },
  '小荷才露尖尖角，早有蜻蜓立上头': { work: 'xiaochi' },
  '晓出净慈寺送林子方': { work: 'xiaochujingcisi' },
  '毕竟西湖六月中，风光不与四时同': { work: 'xiaochujingcisi' },
  '接天莲叶无穷碧，映日荷花别样红': { work: 'xiaochujingcisi' },
  '宿新市徐公店': { work: 'suxinshixugongdian' },
  '篱落疏疏一径深，树头新绿未成阴': { work: 'suxinshixugongdian' },
  '儿童急走追黄蝶，飞入菜花无处寻': { work: 'suxinshixugongdian' },
  '闲居初夏午睡起': { work: 'xianjuchuxiawushuiqi' },
  '梅子留酸软齿牙，芭蕉分绿与窗纱': { work: 'xianjuchuxiawushuiqi' },
  '日长睡起无情思，闲看儿童捉柳花': { work: 'xianjuchuxiawushuiqi' },
  '过松源晨炊漆公店': { work: 'guosongyuan' },
  '莫言下岭便无难，赚得行人错喜欢': { work: 'guosongyuan' },
  '正入万山圈子里，一山放出一山拦': { work: 'guosongyuan' }
});

PERSONS.push(
  {
    id: 'zhangjiuling', name: '张九龄', aliases: ['张子寿', '曲江公', '张文献'],
    dynasty: '唐', role: '开元名相 · 诗人', poetId: 'zhangjiuling',
    bio: '字子寿，韶州曲江人。开元二十一年拜相，是开元盛世最后一位贤相。因不附李林甫而罢相，贬荆州长史。诗风清淡和雅，脱尽六朝铅华，《望月怀远》《感遇》开盛唐先声。',
    related: ['zhangyue', 'lilinfu', 'xuanzong', 'wangwei', 'menghaoran']
  },
  {
    id: 'wentingyun', name: '温庭筠', aliases: ['温岐', '温飞卿', '温八叉'],
    dynasty: '唐', role: '诗人 · 词人 · 花间鼻祖', poetId: 'wentingyun',
    bio: '本名岐，字飞卿，太原祁县人。才思敏捷，八叉手成八韵，屡试不第，官止隋县尉、方城尉。诗与李商隐并称「温李」，词为《花间集》之首，被尊为花间词派鼻祖。',
    related: ['weizhuang', 'lishangyin', 'linghutao', 'dumu']
  },
  {
    id: 'weizhuang', name: '韦庄', aliases: ['韦端己', '秦妇吟秀才'],
    dynasty: '唐', role: '诗人 · 词人 · 前蜀宰相', poetId: 'weizhuang',
    bio: '字端己，京兆杜陵人，韦应物四世孙。年近六十才中进士，后入蜀为王建掌书记，前蜀开国任宰相。词与温庭筠并称「温韦」，王国维评其词「骨秀」；早年长诗《秦妇吟》名动天下。',
    related: ['wentingyun', 'weiyingwu']
  },
  {
    id: 'huangtingjian', name: '黄庭坚', aliases: ['黄鲁直', '山谷道人', '涪翁'],
    dynasty: '北宋', role: '诗人 · 书法家 · 江西诗派宗祖', poetId: 'huangtingjian',
    bio: '字鲁直，号山谷道人，洪州分宁人。治平四年进士，苏门四学士之一，与苏轼并称「苏黄」，江西诗派开创者。诗风瘦硬奇崛而法度森严，书法为宋四家之一。晚年两遭贬谪，卒于宜州。',
    related: ['sushi', 'qinguan', 'hezhu', 'zhoubangyan']
  },
  {
    id: 'hezhu', name: '贺铸', aliases: ['贺方回', '贺梅子', '庆湖遗老'],
    dynasty: '北宋', role: '词人 · 藏书家', poetId: 'hezhu',
    bio: '字方回，自号庆湖遗老，卫州共城人。宋太祖贺皇后族孙。以恩荫入仕，做了二十多年低级武官，后经苏轼等举荐改入文资。词兼豪放与婉约，因「梅子黄时雨」得名「贺梅子」。',
    related: ['sushi', 'huangtingjian']
  },
  {
    id: 'yangwanli', name: '杨万里', aliases: ['杨廷秀', '诚斋先生'],
    dynasty: '南宋', role: '诗人 · 政治家', poetId: 'yangwanli',
    bio: '字廷秀，号诚斋，吉州吉水人。绍兴二十四年进士，官至秘书少监、宝谟阁直学士。与陆游、范成大、尤袤并称「中兴四大诗人」，自成活泼自然的「诚斋体」。晚年忤韩侂胄，忧愤而卒，谥文节。',
    related: ['luyou', 'hanzhuozhou', 'zhuxi', 'linzifang', 'zhangjun']
  },
  {
    id: 'zhangyue', name: '张说', aliases: ['张燕公'],
    dynasty: '唐', role: '宰相 · 文学家', related: ['zhangjiuling', 'xuanzong'],
    bio: '字道济，洛阳人。历仕武后、中宗、睿宗、玄宗四朝，三度为相，封燕国公。主持文治，与许国公苏颋并称「燕许大手笔」。开元十年任相时引张九龄为中书舍人，后张说罢相，张九龄亦受牵连外放。'
  },
  {
    id: 'lilinfu', name: '李林甫', aliases: ['李哥奴'],
    dynasty: '唐', role: '宰相', related: ['zhangjiuling', 'anlushan', 'xuanzong'],
    bio: '唐玄宗朝宰相，出身宗室。口蜜腹剑，专权十九年，排斥贤能，张九龄即因其排挤而罢相。他死后安禄山失去制约，未久即有安史之乱。'
  },
  {
    id: 'linghutao', name: '令狐绹', aliases: ['令狐子直'],
    dynasty: '唐', role: '宰相', related: ['wentingyun', 'linghuchu'],
    bio: '字子直，令狐楚之子。宣宗朝宰相。温庭筠少年时出入其门下，传说令狐绹曾请温庭筠代作《菩萨蛮》进献宣宗，嘱其勿泄，温庭筠却告于人，二人由此疏远。'
  },
  {
    id: 'zhangjun', name: '张浚', aliases: ['张德远', '紫岩先生'],
    dynasty: '南宋', role: '名将 · 宰相', related: ['yangwanli', 'luyou'],
    bio: '字德远，汉州绵竹人。南宋主战派名臣，屡次主持北伐，官至宰相，封魏国公。因符离之败被贬永州，时任零陵县丞的杨万里前往拜见，张浚勉以「正心诚意」之学，杨万里遂以「诚斋」名书室。'
  },
  {
    id: 'huangjifu', name: '黄几复', aliases: ['黄介'],
    dynasty: '北宋', role: '官员 · 黄庭坚挚友', related: ['huangtingjian'],
    bio: '名介，字几复，黄庭坚的少年同窗。为人清廉有才，长期任地方官，元丰年间知广州四会县，后官至朝奉郎。黄庭坚有《寄黄几复》「桃李春风一杯酒，江湖夜雨十年灯」赠之。'
  },
  {
    id: 'linzifang', name: '林子方', aliases: ['林枅'],
    dynasty: '南宋', role: '官员 · 杨万里友人', related: ['yangwanli'],
    bio: '名枅，字子方，福建莆田人。曾官秘书省，与杨万里同朝为官。淳熙十四年出知福州，杨万里清晨送至西湖净慈寺，写下《晓出净慈寺送林子方》。'
  }
);
