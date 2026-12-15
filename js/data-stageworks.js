/* 诗脉 · 节点作品挂载补丁
   时间线正文里引用了诗句、或提到《篇名》，却没有把该作品挂到节点 works 的情况，
   在这里统一补上，让每个节点下面都能直接点「进入诗文阅读」，而不是只能点正文里的诗句。
   键：poetId → 'year|title' → 作品 id 数组；只补正文确实引用到的作品。 */
const STAGE_WORK_LINKS = {
  sushi: {
    '1077|徐州抗洪': ['dingfengbo'],
    '1091|辗转州郡，风云再变': ['nanhaiwuweng'],
    '1094|贬惠州，岭南岁月': ['huizhouyijue', 'liuruting'],
    '1097|再贬儋州，天涯海角': ['nanhaiwuweng', 'biehainan'],
    '1101|北归病逝，一生如梦': ['dingfengbo']
  },

  libai: {
    '720|初出蜀，干谒无功': ['shangliyong'],
    '725|仗剑去国，辞亲远游': ['dujingmensongbie'],
    '742|奉诏入京，供奉翰林': ['nanlingbieertong', 'qingpingtiao1'],
    '762|病逝当涂，落幕': ['jiangjinjiu']
  },

  dufu: {
    '744|洛阳遇李白': ['chunriyilibai', 'jilishierbai'],
    '755|安史之乱，盛世崩塌': ['yonghuaiwubaizi', 'chunwang'],
    '759|弃官入蜀，一路流民': ['xinanli', 'tongguanli', 'shihaoli', 'xinhunbie', 'chuilaobie', 'wujiabie'],
    '760|成都草堂，片刻安宁': ['chunyexiyu'],
    '762|闻官军收河南河北': ['wenguanjun'],
    '765|离蜀漂泊，天地沙鸥': ['wangyue', 'qiuxing1']
  },

  xinqiji: {
    '1181|闲居带湖，稼轩居士': ['xijiangyue_huangsha']
  },

  hanyu: {
    '795|三上宰相书，无人理会': ['mashuo']
  },

  liuzongyuan: {
    '803|监察御史，与韩愈同僚': ['bushezheshuo'],
    '805|永贞革新，一夜倾覆': ['xiaoshitanji'],
    '806|永州十年，山水之间': ['zhongshuguotuotuo']
  },

  ouyangxiu: {
    '1071|反对新法，致仕颍州': ['qiushengfu']
  },

  suxun: {
    '1066|礼成而卒，嘉祐集传': ['liuguolun', 'guanzhonglun', 'mingerzishuo']
  },

  wanganshi: {
    '1042|进士第四，初入仕途': ['mingfeiqu1']
  },

  quyuan: {
    '前340|生于秭归，帝高阳之苗裔': ['lisao'],
    '约前310|任左徒、三闾大夫': ['lisao'],
    '约前300|信而见疑，忠而被谤': ['lisao'],
    '约前294|放逐江南，行吟泽畔': ['yufu'],
    '约前278以后|风骚并称，与日月争光': ['lisao']
  },

  caocao: {
    '约220以后|建安风骨，三曹之首': ['haolixing', 'duangexing', 'guancanghai']
  },

  taoyuanming: {
    '约365|生于柴桑，名门之后': ['wuliusheng'],
    '约399|入桓玄幕，乱世浮沉': ['yinjiu'],
    '405|彭泽令，不为五斗米折腰': ['guiqulaixi'],
    '约406|归园田居，复得返自然': ['guiyuantianju3'],
    '420|刘裕代晋，隐者不出': ['yongjingke', 'dushanhaijing1'],
    '约427以后|苏轼和陶，田园诗宗': ['yinjiu']
  },

  wangwei: {
    '701|生于蒲州，名出维摩诘': ['jiuyuejiuri'],
    '约730|妻亡不续，孤居三十年': ['zhuliguan'],
    '约741|得辋川别业，半官半隐': ['zhuliguan'],
    '约758|复官至尚书右丞': ['zhongnanbieye'],
    '约761以后|诗中有画，王孟并称': ['xiangsi', 'songyuaner', 'shizhisai', 'shanjuqiuming', 'luzhai', 'zhuliguan']
  },

  menghaoran: {
    '728|四十游长安，进士不第': ['suimuguinanshan'],
    '约733|赠张九龄，欲济无舟楫': ['wangdongtinghu'],
    '约739|归襄阳，王昌龄来访': ['suimuguinanshan'],
    '约740以后|王孟并称，清淡一脉': ['chunxiao', 'suijiandejiang', 'guogurenzhuang']
  },

  wangchangling: {
    '约756以后|七绝圣手，诗家夫子': ['chusa', 'furonglou', 'congjunxing']
  },

  gaoshi: {
    '约731|北游燕赵，欲入军幕': ['yingzhouge'],
    '765|卒，谥忠': ['yangexing', 'biedongda'],
    '约765以后|高岑并称，边塞双峰': ['yangexing', 'biedongda']
  },

  cencan: {
    '749|初入安西幕，逢入京使': ['fengrujingshi', 'qizhongzuo'],
    '754|再入北庭，白雪歌': ['zoumachuanxing'],
    '756|凤翔行在，补阙荐引': ['xingjunjiuri'],
    '770|卒于成都，高岑并称': ['baixuege', 'fengrujingshi', 'xingjunjiuri']
  },

  cuihao: {
    '约720|早期闺情，轻薄之评': ['changganqu1'],
    '约730|太仆寺丞，京曹闲职': ['changganqu1', 'huanghelou'],
    '约740|长干曲，民歌口吻': ['changganqu1', 'huanghelou'],
    '约748|李白搁笔的传说': ['huanghelou'],
    '754|卒，存诗四十余首': ['changganqu1', 'huanghelou'],
    '约754以后|唐七律第一之争': ['huanghelou']
  },

  zhangruoxu: {
    '约660|生于扬州，生平几无记载': ['chunjianghuayueye'],
    '约675|江南文风，少年习诗': ['chunjianghuayueye', 'daidaguiemenghuan'],
    '约695|出任兖州兵曹': ['chunjianghuayueye'],
    '约700|旧题新写，长篇歌行成形': ['chunjianghuayueye'],
    '约710|诗传两京，选本未收': ['chunjianghuayueye'],
    '约715|代答闺梦还，仅存另一首': ['daidaguiemenghuan', 'chunjianghuayueye']
  },

  hezhizhang: {
    '约675|少以文词知名，兼善草隶': ['yongliuhezhi'],
    '744|请度为道士，赐鉴湖一曲': ['huixiangoushu2', 'yongliuhezhi'],
    '744|回乡偶书，咏柳': ['huixiangoushu2'],
    '约762以后|四明狂客，盛唐先声': ['huixiangoushu2', 'yongliuhezhi']
  },

  baijuyi: {
    '约790|苦读应举，口舌成疮': ['fudegubai'],
    '806|制举登科，作长恨歌': ['changhenge'],
    '约811|丁忧居渭村，写田间': ['guanyimai'],
    '约839|编白氏长庆集，分诗四类': ['changhenge', 'pipaxing'],
    '约846以后|元白、长庆体与东亚传播': ['changhenge', 'pipaxing']
  },

  dumu: {
    '约837|宣州判官，江南咏史': ['epanggongfu'],
    '850|入为司勋员外郎，修国史': ['shanxing', 'epanggongfu'],
    '约852以后|小李杜，七绝与史论': ['epanggongfu', 'boqinhuai', 'chibi', 'shanxing']
  },

  lishangyin: {
    '838|入王茂元幕，娶其女': ['yeyujibei'],
    '约842|丁母忧，闲居永乐学道': ['jinse'],
    '858|罢归郑州，病卒': ['dengleyouyuan'],
    '约858以后|一篇锦瑟解人难': ['jinse', 'wuti', 'dengleyouyuan']
  },

  liqingzhao: {
    '约1099|少女词名，点绛唇与如梦令': ['rumengling_changji', 'dianjiangchun'],
    '1129|明诚病逝建康': ['yijianmei'],
    '约1150|声声慢，寻寻觅觅': ['yijianmei'],
    '约1155以后|婉约词宗，易安体': ['xiarijueju']
  },

  luyou: {
    '约1144|娶唐琬，沈园之恨': ['chaitoufeng', 'shenyuan1'],
    '1163|隆兴初赐进士出身，力主北伐': ['shufen', 'guanshanyue'],
    '约1167|闲居山阴，游山西村': ['busuanziyongmei'],
    '1172|南郑幕府，铁马秋风大散关': ['shufen'],
    '约1210以后|九千首诗，剑南气魄': ['youshanxicun', 'busuanziyongmei']
  },

  liuyong: {
    '约1005|应试落第，鹤冲天': ['hechongtian'],
    '约1035|晓峰盐场，煮海歌': ['zhuhaige']
  },

  fanzhongyan: {
    '1052|徙颍州，卒于徐州': ['yueyanglouji']
  },

  liyu: {
    '964|大周后卒，诔文千言': ['xiangjianhuan'],
    '975|金陵城破，肉袒出降': ['pozhenzi_liyu'],
    '约980以后|词中之帝，南唐一脉': ['xiangjianhuan']
  },

  liuyuxi: {
    '约789|吴兴从皎然、灵澈学诗': ['wuyixiang'],
    '约806|朗州十年，竹枝与天论': ['zhuzhici1', 'qiuci1'],
    '815|玄都观桃花，再贬连州': ['xuanduguan', 'loushiming'],
    '827|再游玄都观，主客郎中': ['zaiyouxuanduguan'],
    '约831|苏州赈灾，政绩最后': ['chouletian'],
    '836|太子宾客分司东都': ['loushiming', 'wuyixiang', 'chouleitian']
  },

  wangbo: {
    '650|生于绛州龙门，王通之孙': ['tengwanggexu'],
    '约667|入沛王府，任修撰': ['tengwanggexu'],
    '675|洪州滕王阁，一序惊天下': ['tengwanggexu'],
    '676|渡海省父，惊悸而卒': ['tengwanggexu'],
    '约680以后|四杰之首，唐音先声': ['songdufu', 'tengwanggexu']
  },

  chenziang: {
    '约686|北征突厥，感遇初成': ['ganyu2'],
    '692|丁继母忧，解官归蜀': ['ganyu2'],
    '695|擢右拾遗，建言益切': ['dengyouzhoutai'],
    '约710以后|唐音开山，风骨之祖': ['ganyu2', 'dengyouzhoutai']
  },

  wangzhihuan: {
    '约725|漫游河朔，交高适王昌龄': ['dengguanque', 'liangzhouci', 'yanci'],
    '约730|旗亭画壁，一场诗坛传说': ['liangzhouci'],
    '742|卒于文安任所': ['liangzhouci'],
    '约742以后|六首存世，两首不朽': ['dengguanque', 'liangzhouci']
  },

  lihe: {
    '约808|长安困居，诗风奇崛': ['lipingkonghouyin']
  },

  weiyingwu: {
    '约788|苏州刺史，世称韦苏州': ['jilidan'],
    '约791|罢郡寓居，贫而自适': ['chuzhouxijian'],
    '约792以后|王孟韦柳，淡远一脉': ['chuzhouxijian']
  },

  zhangji: {
    '约740|漫游中原，以诗干谒': ['fengqiaoyebo'],
    '约758|往来吴越，登临寄兴': ['changmenjishi'],
    '约775|江南酬唱，诗名渐稳': ['fengqiaoyebo'],
    '约780以后|寒山寺因诗而兴': ['fengqiaoyebo']
  },

  mengjiao: {
    '796|贞元十二年进士及第': ['dengkehou'],
    '约803|不事曹务，辞官而去': ['youziyin'],
    '约814以后|郊寒岛瘦，游子吟千古': ['youziyin']
  },

  wentianxiang: {
    '1276|皋亭被执，镇江脱走': ['yangzijiang'],
    '1283|柴市就义，衣带绝笔': ['yidaijuebi', 'guolingdingyang', 'zhengqige']
  },

  gongzizhen: {
    '1792|生于杭州，外祖段玉裁': ['jihaizashi220'],
    '约1832|沉沦下僚，礼部主事': ['jihaizashi220'],
    '1839|辞官南归，己亥杂诗': ['jihaizashi220'],
    '1840|丹阳讲席，忧时未已': ['jihaizashi220'],
    '约1841以后|不拘一格降人才': ['jihaizashi220', 'jihaizashi']
  },

  yuqian: {
    '约1440|两袖清风，不馈权要': ['rujingshi'],
    '1457|夺门之变，被杀西市': ['shihuiyin'],
    '约1500以后|要留清白在人间': ['shihuiyin', 'rujingshi']
  },

  wangmian: {
    '约1359以后|清气满乾坤': ['momei']
  },

  zhengxie: {
    '1746|调知潍县，画竹寄意': ['weixianhuazhu'],
    '约1766以后|一枝一叶总关情': ['zhushi']
  },

  qinguan: {
    '1085|元丰八年登第，蔡州教授': ['queqiaoxian'],
    '1094|绍圣党祸，贬处州': ['qianqiushui'],
    '约1096|郴州旅舍，雾失楼台': ['tashaxing_chenzhou']
  },

  zhoubangyan: {
    '约1116|出守真定、顺昌': ['lanlingwang_liu'],
    '1121|卒，清真一脉': ['sumuzhe']
  },

  yuanzhen: {
    '约809|娶韦丛，旋赋遣悲怀': ['qianbeihuai2', 'qianbeihuai3'],
    '815|通州司马，通江唱和': ['wenletian'],
    '831|暴卒武昌，元白之终': ['lisisi']
  },

  liuchangqing: {
    '约757|长洲尉、海盐令，初下狱': ['xinnianzuo'],
    '约770|监察御史、转运判官': ['changshaguojiayi'],
    '约777|吴仲孺诬奏，再贬睦州': ['fengxue_suzhuren'],
    '约789|卒于江南，大历之音': ['fengxue_suzhuren', 'songlingche', 'changshaguojiayi']
  },

  nalanxingde: {
    '1676|成进士，授三等侍卫': ['changxiangsi_nalan'],
    '1677|卢氏病逝，悼亡之痛': ['huanxisha_shuinian', 'jinlüqu_wangfu'],
    '约1685以后|北宋以来，一人而已': ['mulanhu', 'changxiangsi_nalan']
  },

  mazhiyuan: {
    '约1321以后|秋思之祖，天涯共读': ['tianjingsha_qiusi']
  },

  zhangyanghao: {
    '约1330以后|兴，百姓苦；亡，百姓苦': ['shanpoyang_tongguan']
  },

  zhuxi: {
    '1153|同安主簿，逃禅归儒': ['guanshuyougan2']
  },

  zengji: {
    '1162|孝宗即位，以通奉大夫致仕': ['sanqudaozhong'],
    '1166|卒，谥文清': ['yujuwuxing', 'sanqudaozhong']
  },

  songlian: {
    '1310|生于浦江，字景濂': ['songdongyangmashengxu'],
    '1377|洪武十年致仕': ['songdongyangmashengxu'],
    '1381|卒于夔州，追谥文宪': ['songdongyangmashengxu']
  },

  zhangdai: {
    '约1610|纨绔少年，十二好': ['jinshanyexi'],
    '约1650|陶庵梦忆，以梦存国': ['huxintingkanxue', 'xihuqiyueban'],
    '约1689|卒，明文第一': ['huxintingkanxue', 'xihuqiyueban']
  },

  guiyouguang: {
    '1507|生于昆山，号震川': ['xiangjixuanzhi'],
    '1571|卒于京师，明文第一': ['xiangjixuanzhi']
  },

  tangxianzu: {
    '约1565|从罗汝芳、徐良傅学': ['mudantingjitici'],
    '1598|玉茗堂，牡丹亭成': ['mudantingjitici'],
    '1616|卒，与莎翁同年': ['mudantingyouyuan', 'mudantingjitici']
  },

  wangpan: {
    '约1505|正德初，河上官船': ['chaotianziyonglaba'],
    '约1520|野菜谱，以备荒年': ['chaotianziyonglaba']
  },

  guanhanqing: {
    '约1300|卒，杂剧班头': ['gundixiuqiu', 'doueyuan', 'yizhihuabufolao']
  },

  wangshifu: {
    '约1280|弃官归隐，混迹勾栏': ['bieqing']
  },

  jiangkui: {
    '约1187|石湖咏梅，暗香疏影': ['guochuihong'],
    '约1221|卒葬西马塍，周姜并称': ['yangzhouman']
  }
};

Object.keys(STAGE_WORK_LINKS).forEach(id => {
  const p = POETS.find(x => x.id === id);
  if (!p) return;
  const map = STAGE_WORK_LINKS[id];
  p.stages.forEach(s => {
    const add = (map[s.year + '|' + s.title] || []).filter(w => WORKS[w] && !(s.works || []).includes(w));
    if (add.length) s.works = (s.works || []).concat(add);
  });
});
