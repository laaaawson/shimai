/* 诗脉 · 第十一批诗人的名句入口与人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知识图谱，正文里点到即可弹出完整解读
   PERSONS：为八位新诗人及与其生平密切相关的历史人物建档 */

Object.assign(POEM_SOURCES, {
  /* --- 关雎 --- */
  '关雎': { work: 'shijing_guanju' },
  '关关雎鸠，在河之洲': { work: 'shijing_guanju' },
  '窈窕淑女，君子好逑': { work: 'shijing_guanju' },
  '求之不得，寤寐思服': { work: 'shijing_guanju' },
  '悠哉悠哉，辗转反侧': { work: 'shijing_guanju' },
  /* --- 蒹葭 --- */
  '蒹葭': { work: 'shijing_jianjia' },
  '蒹葭苍苍，白露为霜': { work: 'shijing_jianjia' },
  '所谓伊人，在水一方': { work: 'shijing_jianjia' },
  '溯洄从之，道阻且长': { work: 'shijing_jianjia' },
  '溯游从之，宛在水中央': { work: 'shijing_jianjia' },
  /* --- 氓 --- */
  '氓': { work: 'shijing_mang' },
  '氓之蚩蚩，抱布贸丝': { work: 'shijing_mang' },
  '桑之未落，其叶沃若': { work: 'shijing_mang' },
  '士之耽兮，犹可说也': { work: 'shijing_mang' },
  '女之耽兮，不可说也': { work: 'shijing_mang' },
  '淇则有岸，隰则有泮': { work: 'shijing_mang' },
  '信誓旦旦，不思其反': { work: 'shijing_mang' },
  '反是不思，亦已焉哉': { work: 'shijing_mang' },
  /* --- 采薇 --- */
  '采薇': { work: 'shijing_caiwei' },
  '昔我往矣，杨柳依依': { work: 'shijing_caiwei' },
  '今我来思，雨雪霏霏': { work: 'shijing_caiwei' },
  '行道迟迟，载渴载饥': { work: 'shijing_caiwei' },
  '我心伤悲，莫知我哀': { work: 'shijing_caiwei' },
  /* --- 行行重行行 --- */
  '行行重行行': { work: 'gushi19_xingxing' },
  '行行重行行，与君生别离': { work: 'gushi19_xingxing' },
  '相去万余里，各在天一涯': { work: 'gushi19_xingxing' },
  '胡马依北风，越鸟巢南枝': { work: 'gushi19_xingxing' },
  '相去日已远，衣带日已缓': { work: 'gushi19_xingxing' },
  '思君令人老，岁月忽已晚': { work: 'gushi19_xingxing' },
  '弃捐勿复道，努力加餐饭': { work: 'gushi19_xingxing' },
  /* --- 涉江采芙蓉 --- */
  '涉江采芙蓉': { work: 'gushi19_shejiang' },
  '涉江采芙蓉，兰泽多芳草': { work: 'gushi19_shejiang' },
  '采之欲遗谁？所思在远道': { work: 'gushi19_shejiang' },
  '还顾望旧乡，长路漫浩浩': { work: 'gushi19_shejiang' },
  '同心而离居，忧伤以终老': { work: 'gushi19_shejiang' },
  /* --- 庭中有奇树 --- */
  '庭中有奇树': { work: 'gushi19_tingzhong' },
  '庭中有奇树，绿叶发华滋': { work: 'gushi19_tingzhong' },
  '攀条折其荣，将以遗所思': { work: 'gushi19_tingzhong' },
  '馨香盈怀袖，路远莫致之': { work: 'gushi19_tingzhong' },
  '此物何足贵？但感别经时': { work: 'gushi19_tingzhong' },
  /* --- 迢迢牵牛星 --- */
  '迢迢牵牛星': { work: 'gushi19_tiaotiao' },
  '迢迢牵牛星，皎皎河汉女': { work: 'gushi19_tiaotiao' },
  '纤纤擢素手，札札弄机杼': { work: 'gushi19_tiaotiao' },
  '终日不成章，泣涕零如雨': { work: 'gushi19_tiaotiao' },
  '河汉清且浅，相去复几许': { work: 'gushi19_tiaotiao' },
  '盈盈一水间，脉脉不得语': { work: 'gushi19_tiaotiao' },
  /* --- 陌上桑 --- */
  '陌上桑': { work: 'yuefu_moshangsang' },
  '日出东南隅，照我秦氏楼': { work: 'yuefu_moshangsang' },
  '行者见罗敷，下担捋髭须': { work: 'yuefu_moshangsang' },
  '使君自有妇，罗敷自有夫': { work: 'yuefu_moshangsang' },
  '坐中数千人，皆言夫婿殊': { work: 'yuefu_moshangsang' },
  /* --- 长歌行 --- */
  '长歌行': { work: 'yuefu_changgexing' },
  '青青园中葵，朝露待日晞': { work: 'yuefu_changgexing' },
  '阳春布德泽，万物生光辉': { work: 'yuefu_changgexing' },
  '常恐秋节至，焜黄华叶衰': { work: 'yuefu_changgexing' },
  '百川东到海，何时复西归': { work: 'yuefu_changgexing' },
  '少壮不努力，老大徒伤悲': { work: 'yuefu_changgexing' },
  /* --- 十五从军征 --- */
  '十五从军征': { work: 'yuefu_shiwu' },
  '十五从军征，八十始得归': { work: 'yuefu_shiwu' },
  '遥看是君家，松柏冢累累': { work: 'yuefu_shiwu' },
  '兔从狗窦入，雉从梁上飞': { work: 'yuefu_shiwu' },
  '中庭生旅谷，井上生旅葵': { work: 'yuefu_shiwu' },
  '羹饭一时熟，不知贻阿谁': { work: 'yuefu_shiwu' },
  '出门东向看，泪落沾我衣': { work: 'yuefu_shiwu' },
  /* --- 敕勒歌 --- */
  '敕勒歌': { work: 'yuefu_chile' },
  '敕勒川，阴山下': { work: 'yuefu_chile' },
  '天似穹庐，笼盖四野': { work: 'yuefu_chile' },
  '天苍苍，野茫茫': { work: 'yuefu_chile' },
  '风吹草低见牛羊': { work: 'yuefu_chile' },
  /* --- 木兰诗 --- */
  '木兰诗': { work: 'yuefu_mulan' },
  '唧唧复唧唧，木兰当户织': { work: 'yuefu_mulan' },
  '万里赴戎机，关山度若飞': { work: 'yuefu_mulan' },
  '朔气传金柝，寒光照铁衣': { work: 'yuefu_mulan' },
  '将军百战死，壮士十年归': { work: 'yuefu_mulan' },
  '脱我战时袍，著我旧时裳': { work: 'yuefu_mulan' },
  '雄兔脚扑朔，雌兔眼迷离': { work: 'yuefu_mulan' },
  '双兔傍地走，安能辨我是雄雌': { work: 'yuefu_mulan' },
  /* --- 白马篇 --- */
  '白马篇': { work: 'caozhi_baima' },
  '白马饰金羁，连翩西北驰': { work: 'caozhi_baima' },
  '借问谁家子，幽并游侠儿': { work: 'caozhi_baima' },
  '仰手接飞猱，俯身散马蹄': { work: 'caozhi_baima' },
  '长驱蹈匈奴，左顾凌鲜卑': { work: 'caozhi_baima' },
  '捐躯赴国难，视死忽如归': { work: 'caozhi_baima' },
  /* --- 七步诗 --- */
  '七步诗': { work: 'caozhi_qibu' },
  '煮豆持作羹，漉菽以为汁': { work: 'caozhi_qibu' },
  '萁在釜下燃，豆在釜中泣': { work: 'caozhi_qibu' },
  '本自同根生，相煎何太急': { work: 'caozhi_qibu' },
  /* --- 野田黄雀行 --- */
  '野田黄雀行': { work: 'caozhi_yetian' },
  '高树多悲风，海水扬其波': { work: 'caozhi_yetian' },
  '利剑不在掌，结友何须多': { work: 'caozhi_yetian' },
  '罗家得雀喜，少年见雀悲': { work: 'caozhi_yetian' },
  '拔剑捎罗网，黄雀得飞飞': { work: 'caozhi_yetian' },
  '飞飞摩苍天，来下谢少年': { work: 'caozhi_yetian' },
  /* --- 洛神赋 --- */
  '洛神赋': { work: 'caozhi_luoshen' },
  '翩若惊鸿，婉若游龙': { work: 'caozhi_luoshen' },
  '荣曜秋菊，华茂春松': { work: 'caozhi_luoshen' },
  '髣髴兮若轻云之蔽月，飘飖兮若流风之回雪': { work: 'caozhi_luoshen' },
  '远而望之，皎若太阳升朝霞': { work: 'caozhi_luoshen' },
  '迫而察之，灼若芙蕖出渌波': { work: 'caozhi_luoshen' },
  '凌波微步，罗袜生尘': { work: 'caozhi_luoshen' },
  '含辞未吐，气若幽兰': { work: 'caozhi_luoshen' },
  '恨人神之道殊兮，怨盛年之莫当': { work: 'caozhi_luoshen' },
  /* --- 咏怀八十二首·其一 --- */
  '咏怀八十二首·其一': { work: 'ruanji_yonghuai1' },
  '咏怀八十二首 · 其一': { work: 'ruanji_yonghuai1' },
  '夜中不能寐，起坐弹鸣琴': { work: 'ruanji_yonghuai1' },
  '薄帷鉴明月，清风吹我襟': { work: 'ruanji_yonghuai1' },
  '孤鸿号外野，翔鸟鸣北林': { work: 'ruanji_yonghuai1' },
  '徘徊将何见？忧思独伤心': { work: 'ruanji_yonghuai1' },
  /* --- 咏怀八十二首·其十五 --- */
  '咏怀八十二首·其十五': { work: 'ruanji_yonghuai15' },
  '咏怀八十二首 · 其十五': { work: 'ruanji_yonghuai15' },
  '昔年十四五，志尚好书诗': { work: 'ruanji_yonghuai15' },
  '被褐怀珠玉，颜闵相与期': { work: 'ruanji_yonghuai15' },
  '开轩临四野，登高望所思': { work: 'ruanji_yonghuai15' },
  '千秋万岁后，荣名安所之？': { work: 'ruanji_yonghuai15' },
  '乃悟羡门子，噭噭今自嗤': { work: 'ruanji_yonghuai15' },
  /* --- 咏怀八十二首·其三十一 --- */
  '咏怀八十二首·其三十一': { work: 'ruanji_yonghuai31' },
  '咏怀八十二首 · 其三十一': { work: 'ruanji_yonghuai31' },
  '驾言发魏都，南向望吹台': { work: 'ruanji_yonghuai31' },
  '箫管有遗音，梁王安在哉？': { work: 'ruanji_yonghuai31' },
  '战士食糟糠，贤者处蒿莱': { work: 'ruanji_yonghuai31' },
  '歌舞曲未终，秦兵已复来': { work: 'ruanji_yonghuai31' },
  '军败华阳下，身竟为土灰': { work: 'ruanji_yonghuai31' },
  /* --- 咏怀八十二首·其三十九 --- */
  '咏怀八十二首·其三十九': { work: 'ruanji_yonghuai39' },
  '咏怀八十二首 · 其三十九': { work: 'ruanji_yonghuai39' },
  '壮士何慷慨，志欲威八荒': { work: 'ruanji_yonghuai39' },
  '良弓挟乌号，明甲有精光': { work: 'ruanji_yonghuai39' },
  '临难不顾生，身死魂飞扬': { work: 'ruanji_yonghuai39' },
  '岂为全躯士？效命争战场': { work: 'ruanji_yonghuai39' },
  '垂声谢后世，气节故有常': { work: 'ruanji_yonghuai39' },
  /* --- 咏史八首·其一 --- */
  '咏史八首·其一': { work: 'zuosi_yongshi1' },
  '咏史八首 · 其一': { work: 'zuosi_yongshi1' },
  '弱冠弄柔翰，卓荦观群书': { work: 'zuosi_yongshi1' },
  '边城苦鸣镝，羽檄飞京都': { work: 'zuosi_yongshi1' },
  '长啸激清风，志若无东吴': { work: 'zuosi_yongshi1' },
  '左眄澄江湘，右盼定羌胡': { work: 'zuosi_yongshi1' },
  '功成不受爵，长揖归田庐': { work: 'zuosi_yongshi1' },
  /* --- 咏史八首·其二 --- */
  '咏史八首·其二': { work: 'zuosi_yongshi2' },
  '咏史八首 · 其二': { work: 'zuosi_yongshi2' },
  '郁郁涧底松，离离山上苗': { work: 'zuosi_yongshi2' },
  '以彼径寸茎，荫此百尺条': { work: 'zuosi_yongshi2' },
  '世胄蹑高位，英俊沉下僚': { work: 'zuosi_yongshi2' },
  '地势使之然，由来非一朝': { work: 'zuosi_yongshi2' },
  '冯公岂不伟，白首不见招': { work: 'zuosi_yongshi2' },
  /* --- 咏史八首·其三 --- */
  '咏史八首·其三': { work: 'zuosi_yongshi3' },
  '咏史八首 · 其三': { work: 'zuosi_yongshi3' },
  '吾希段干木，偃息藩魏君': { work: 'zuosi_yongshi3' },
  '吾慕鲁仲连，谈笑却秦军': { work: 'zuosi_yongshi3' },
  '功成耻受赏，高节卓不群': { work: 'zuosi_yongshi3' },
  '临组不肯绁，对珪宁肯分？': { work: 'zuosi_yongshi3' },
  '连玺耀前庭，比之犹浮云': { work: 'zuosi_yongshi3' },
  /* --- 咏史八首·其五 --- */
  '咏史八首·其五': { work: 'zuosi_yongshi5' },
  '咏史八首 · 其五': { work: 'zuosi_yongshi5' },
  '皓天舒白日，灵景耀神州': { work: 'zuosi_yongshi5' },
  '列宅紫宫里，飞宇若云浮': { work: 'zuosi_yongshi5' },
  '峨峨高门内，蔼蔼皆王侯': { work: 'zuosi_yongshi5' },
  '被褐出阊阖，高步追许由': { work: 'zuosi_yongshi5' },
  '振衣千仞冈，濯足万里流': { work: 'zuosi_yongshi5' },
  /* --- 登池上楼 --- */
  '登池上楼': { work: 'xielingyun_dengchishang' },
  '潜虬媚幽姿，飞鸿响远音': { work: 'xielingyun_dengchishang' },
  '池塘生春草，园柳变鸣禽': { work: 'xielingyun_dengchishang' },
  '祁祁伤豳歌，萋萋感楚吟': { work: 'xielingyun_dengchishang' },
  '持操岂独古，无闷征在今': { work: 'xielingyun_dengchishang' },
  /* --- 登江中孤屿 --- */
  '登江中孤屿': { work: 'xielingyun_gushu' },
  '江南倦历览，江北旷周旋': { work: 'xielingyun_gushu' },
  '乱流趋正绝，孤屿媚中川': { work: 'xielingyun_gushu' },
  '云日相辉映，空水共澄鲜': { work: 'xielingyun_gushu' },
  '表灵物莫赏，蕴真谁为传': { work: 'xielingyun_gushu' },
  /* --- 石壁精舍还湖中作 --- */
  '石壁精舍还湖中作': { work: 'xielingyun_shibi' },
  '昏旦变气候，山水含清晖': { work: 'xielingyun_shibi' },
  '清晖能娱人，游子憺忘归': { work: 'xielingyun_shibi' },
  '林壑敛暝色，云霞收夕霏': { work: 'xielingyun_shibi' },
  '虑澹物自轻，意惬理无违': { work: 'xielingyun_shibi' },
  /* --- 入彭蠡湖口 --- */
  '入彭蠡湖口': { work: 'xielingyun_ruchun' },
  '客游倦水宿，风潮难具论': { work: 'xielingyun_ruchun' },
  '乘月听哀狖，浥露馥芳荪': { work: 'xielingyun_ruchun' },
  '春晚绿野秀，岩高白云屯': { work: 'xielingyun_ruchun' },
  '千念集日夜，万感盈朝昏': { work: 'xielingyun_ruchun' },
  '徒作千里曲，弦绝念弥敦': { work: 'xielingyun_ruchun' },
  /* --- 拟行路难·其四 --- */
  '拟行路难·其四': { work: 'baozhao_nixing4' },
  '拟行路难 · 其四': { work: 'baozhao_nixing4' },
  '泻水置平地，各自东西南北流': { work: 'baozhao_nixing4' },
  '人生亦有命，安能行叹复坐愁': { work: 'baozhao_nixing4' },
  '心非木石岂无感？吞声踯躅不敢言': { work: 'baozhao_nixing4' },
  /* --- 拟行路难·其六 --- */
  '拟行路难·其六': { work: 'baozhao_nixing6' },
  '拟行路难 · 其六': { work: 'baozhao_nixing6' },
  '对案不能食，拔剑击柱长叹息': { work: 'baozhao_nixing6' },
  '丈夫生世会几时？安能蹀躞垂羽翼': { work: 'baozhao_nixing6' },
  '自古圣贤尽贫贱，何况我辈孤且直': { work: 'baozhao_nixing6' },
  /* --- 梅花落 --- */
  '梅花落': { work: 'baozhao_meihua' },
  '中庭多杂树，偏为梅咨嗟': { work: 'baozhao_meihua' },
  '念其霜中能作花，露中能作实': { work: 'baozhao_meihua' },
  '摇荡春风媚春日，念尔零落逐风飚': { work: 'baozhao_meihua' },
  '徒有霜华无霜质': { work: 'baozhao_meihua' },
  /* --- 代出自蓟北门行 --- */
  '代出自蓟北门行': { work: 'baozhao_jibeimen' },
  '羽檄起边亭，烽火入咸阳': { work: 'baozhao_jibeimen' },
  '雁行缘石径，鱼贯度飞梁': { work: 'baozhao_jibeimen' },
  '马毛缩如猬，角弓不可张': { work: 'baozhao_jibeimen' },
  '时危见臣节，世乱识忠良': { work: 'baozhao_jibeimen' },
  '投躯报明主，身死为国殇': { work: 'baozhao_jibeimen' },
});

PERSONS.push(
  /* ===== 六位新诗人 / 总目 ===== */
  {
    id: 'shijing', name: '诗经民歌', aliases: ['诗经', '诗三百', '三百篇'],
    dynasty: '先秦', role: '诗歌总集 · 上古民歌与乐歌',
    bio: '《诗经》是中国最早的诗歌总集，收西周初至春秋中叶作品三百零五篇，分风、雅、颂。作者多不可考，经采诗、献诗与乐官整理而成，孔子以之为教材。风诗多民间歌谣，雅颂多王朝乐歌，四言为主、重章叠句，开中国诗歌比兴传统。',
    poetId: 'shijing', related: ['kongzi', 'maoheng', 'maochang']
  },
  {
    id: 'gushi19', name: '古诗十九首', aliases: ['古诗'],
    dynasty: '东汉', role: '东汉末年文人五言诗总称',
    bio: '东汉末年一组无名文人五言诗，南朝梁萧统编《文选》时合为一组，题作《古诗十九首》。多写游子思妇、离别相思与人生短促，语言浅近而意味无穷；刘勰称「五言之冠冕」，钟嵘评「几乎一字千金」。',
    poetId: 'gushi19', related: ['xiaotong', 'zhongrong', 'liuxie', 'bangu']
  },
  {
    id: 'yuefu', name: '乐府民歌', aliases: ['汉乐府', '乐府诗'],
    dynasty: '汉', role: '汉魏六朝乐府民歌总称',
    bio: '乐府本汉武帝时采集民间歌谣、配乐演唱的官署；后世把乐府所采及文人拟作之诗也称乐府。汉乐府民歌「感于哀乐，缘事而发」，善叙事写人；北朝乐府则多写草原与边塞，风格刚健。',
    poetId: 'yuefu', related: ['hanwudi', 'liyannian', 'guomaoqian', 'huamulan', 'caocao']
  },
  {
    id: 'ruanji', name: '阮籍', aliases: ['阮步兵', '阮嗣宗'],
    dynasty: '魏晋', role: '魏晋诗人 · 竹林七贤之一',
    bio: '字嗣宗，陈留尉氏人，建安七子阮瑀之子。曾任步兵校尉，世称阮步兵；竹林七贤之一。好老庄，发言玄远，口不臧否人物，以饮酒避祸。作《咏怀》八十二首，开五言咏怀诗一路，钟嵘称其「言在耳目之内，情寄八荒之表」。',
    poetId: 'ruanji', related: ['ruanyu', 'jikang', 'shantao', 'simazhao', 'zhonghui', 'caopi']
  },
  {
    id: 'zuosi', name: '左思', aliases: ['左太冲'],
    dynasty: '西晋', role: '西晋诗人 · 《三都赋》作者',
    bio: '字太冲，齐国临淄人。出身寒微，貌丑口讷而辞藻壮丽。构思十年作《三都赋》，皇甫谧作序，豪贵竞相传写，洛阳为之纸贵。作《咏史》八首借史写寒门不平，钟嵘列为上品，称「文典以怨，颇为精切，得讽谕之致」。',
    poetId: 'zuosi', related: ['zuofen', 'huangfumi', 'luji', 'panyue', 'jiami']
  },
  {
    id: 'baozhao', name: '鲍照', aliases: ['鲍参军', '鲍明远'],
    dynasty: '南朝宋', role: '南朝宋诗人 · 元嘉三大家',
    bio: '字明远，出身寒门。因献诗临川王刘义庆得赏识，擢为国侍郎，历秣陵令、中书舍人，终为临海王刘子顼前军参军，世称鲍参军。长于乐府与七言歌行，诗风俊逸奔放，与谢灵运、颜延之并称元嘉三大家。后有《拟行路难》十八首、《芜城赋》，死于乱兵。',
    poetId: 'baozhao', related: ['liuyiqing', 'songxiaowudi', 'liuzixu', 'yanyanzhi', 'xielingyun', 'libai', 'dufu']
  },

  /* ===== 诗经相关人物 ===== */
  {
    id: 'kongzi', name: '孔子', aliases: ['孔丘', '仲尼', '孔夫子'],
    dynasty: '春秋', role: '思想家 · 教育家 · 儒家学派创始人',
    bio: '名丘，字仲尼，鲁国陬邑（今山东曲阜）人。曾任鲁国司寇，后周游列国，晚年返鲁整理六经、教授弟子。以《诗》为教材，说「不学诗，无以言」「诗可以兴，观，群，怨」，评《关雎》「乐而不淫，哀而不伤」。',
    related: ['shijing']
  },
  {
    id: 'maoheng', name: '毛亨', aliases: ['大毛公'],
    dynasty: '西汉', role: '《毛诗》开创者 · 学者',
    bio: '西汉鲁国人（一说河间人），相传为毛苌之叔父或老师。传《毛诗故训传》，以训诂解经，建立毛诗学派；汉初《诗》有齐、鲁、韩三家，毛诗晚出而终独尊。',
    related: ['shijing', 'maochang']
  },
  {
    id: 'maochang', name: '毛苌', aliases: ['小毛公'],
    dynasty: '西汉', role: '《毛诗》传人 · 河间献王博士',
    bio: '西汉赵国人，毛亨从子（一说弟子），受毛诗之学，为河间献王刘德博士。今本《诗经》即出自毛诗系统；东汉郑玄作《毛诗笺》后，毛诗遂为《诗经》唯一传本。',
    related: ['shijing', 'maoheng']
  },

  /* ===== 古诗十九首相关人物 ===== */
  {
    id: 'xiaotong', name: '萧统', aliases: ['昭明太子', '萧德施'],
    dynasty: '南朝梁', role: '南朝梁文学家 · 《文选》主编',
    bio: '字德施，梁武帝萧衍长子，立为太子，未及即位而卒，谥昭明，世称昭明太子。好文士，主持编选《文选》三十卷，收录先秦至梁诗文，其中的《古诗十九首》由此定名并流传后世。',
    related: ['gushi19', 'zhongrong']
  },
  {
    id: 'zhongrong', name: '钟嵘', aliases: ['钟仲伟'],
    dynasty: '南朝梁', role: '文学批评家 · 《诗品》作者',
    bio: '字仲伟，颍川长社人。齐梁时历任参军、记室等职，著《诗品》三卷，品评汉魏至梁诗人一百二十余人，分上中下三品，是中国最早的诗论专著。评《古诗十九首》「惊心动魄，可谓几乎一字千金」。',
    related: ['gushi19', 'xielingyun', 'baozhao', 'xiaotong']
  },
  {
    id: 'liuxie', name: '刘勰', aliases: ['刘彦和'],
    dynasty: '南朝梁', role: '文学理论家 · 《文心雕龙》作者',
    bio: '字彦和，东莞莒人。早年依沙门僧祐，博通经论；梁时历官东宫通事舍人。著《文心雕龙》五十篇，体大思精，为中国古代文论巨著；在《明诗》中称《古诗十九首》为「五言之冠冕」。',
    related: ['gushi19', 'xiaotong']
  },
  {
    id: 'bangu', name: '班固', aliases: ['班孟坚'],
    dynasty: '东汉', role: '史学家 · 文学家 · 《汉书》作者',
    bio: '字孟坚，扶风安陵人。续父班彪之业，撰《汉书》一百篇，创纪传体断代史体例。又有《两都赋》等；其五言《咏史》写缇萦救父，是文人五言诗早期尝试。',
    related: ['gushi19']
  },

  /* ===== 乐府民歌相关人物 ===== */
  {
    id: 'hanwudi', name: '汉武帝', aliases: ['刘彻', '汉武帝刘彻'],
    dynasty: '西汉', role: '西汉皇帝 · 乐府扩建者',
    bio: '名刘彻，汉景帝之子，前141—前87年在位，年号建元、元狩等。在位时北击匈奴、通西域、尊儒术；扩充乐府官署，命李延年为协律都尉，采集赵、代、秦、楚歌谣配乐演唱，汉乐府由此大盛。',
    related: ['yuefu', 'liyannian']
  },
  {
    id: 'liyannian', name: '李延年', aliases: ['李协律'],
    dynasty: '西汉', role: '音乐家 · 协律都尉',
    bio: '中山人，汉武帝李夫人之兄。善歌，通音律，曾任协律都尉，为乐府新声配曲，对汉代乐府音乐的发展贡献甚大。相传其歌「北方有佳人，绝世而独立」即由他唱给武帝。',
    related: ['yuefu', 'hanwudi']
  },
  {
    id: 'guomaoqian', name: '郭茂倩', aliases: [],
    dynasty: '北宋', role: '音乐文献学家 · 《乐府诗集》编者',
    bio: '北宋后期人，约活动于公元 11 世纪，官至河南府法曹参军。编《乐府诗集》一百卷，按郊庙、燕射、鼓吹、横吹、相和、清商、舞曲等十二类收录汉魏至唐五代乐府歌辞，保存了大量乐府民歌与曲辞。',
    related: ['yuefu']
  },
  {
    id: 'huamulan', name: '花木兰', aliases: ['木兰'],
    dynasty: '南北朝', role: '《木兰诗》女主人公 · 巾帼英雄',
    bio: '北朝乐府《木兰诗》中的女主人公。传说她女扮男装、替父从军，征战十二载后辞官还乡，恢复女儿身。其姓氏、籍贯、时代史无确载，形象经长期民间流传与文人加工，成为中国文化中孝勇双全的巾帼英雄。',
    related: ['yuefu']
  },

  /* ===== 曹植相关人物 ===== */
  {
    id: 'caopi', name: '曹丕', aliases: ['曹子桓', '魏文帝'],
    dynasty: '三国魏', role: '魏文帝 · 文学家',
    bio: '字子桓，曹操次子。220 年代汉称帝，国号魏，都洛阳，年号黄初。善诗文，作《燕歌行》为现存最早的完整七言歌行，著《典论·论文》开中国文学批评先河。称帝后对同母弟曹植多有猜防，屡徙其封地。',
    related: ['caocao', 'caozhi', 'ruanji']
  },
  {
    id: 'yangxiu', name: '杨修', aliases: ['杨德祖'],
    dynasty: '东汉末', role: '曹操主簿 · 才士',
    bio: '字德祖，弘农华阴人。博学多才，任曹操主簿，深得曹操赏识。与曹植交厚，多次为曹植谋画应对曹操考问。建安二十四年（219）曹操以「前后漏泄言教，交关诸侯」将其处死。',
    related: ['caozhi', 'caocao']
  },
  {
    id: 'dingyi', name: '丁仪', aliases: ['丁正礼'],
    dynasty: '三国魏', role: '曹植亲信 · 文人',
    bio: '沛国谯人，丁冲之子。与弟丁廙皆为曹植的亲信，力助曹植争嗣。曹丕即位后，为报旧怨，将丁仪、丁廙兄弟及家中男丁一并诛杀。曹植《野田黄雀行》相传即为此事而作。',
    related: ['caozhi']
  },
  {
    id: 'caorui', name: '曹叡', aliases: ['魏明帝', '曹元仲'],
    dynasty: '三国魏', role: '魏明帝 · 曹魏第二帝',
    bio: '字元仲，曹丕长子。226—239 年在位，年号太和、青龙、景初。聪慧明察，在位时抵御蜀汉、东吴进攻；曹植多次上表求用，曹叡温言抚慰却始终不予实权。',
    related: ['caozhi', 'caopi']
  },
  {
    id: 'wangcan', name: '王粲', aliases: ['王仲宣'],
    dynasty: '东汉末', role: '建安七子之一 · 文学家',
    bio: '字仲宣，山阳高平人。建安七子中文学成就最高者，博闻强记，著《登楼赋》。初依刘表，后归曹操为侍中；与曹丕、曹植兄弟交游，曹植诗文常与之往来。',
    related: ['caozhi', 'caopi']
  },

  /* ===== 阮籍相关人物 ===== */
  {
    id: 'jikang', name: '嵇康', aliases: ['嵇叔夜', '嵇中散'],
    dynasty: '魏晋', role: '魏晋思想家 · 文学家 · 竹林七贤',
    bio: '字叔夜，谯国铚人。好老庄，居高谈玄远，为竹林七贤之一，与阮籍并称「嵇阮」。著《与山巨源绝交书》《声无哀乐论》。因不与司马氏合作遭钟会构陷，被司马昭所杀，临刑索琴弹《广陵散》。',
    related: ['ruanji', 'shantao']
  },
  {
    id: 'shantao', name: '山涛', aliases: ['山巨源'],
    dynasty: '魏晋', role: '魏晋名士 · 竹林七贤之一 · 西晋司徒',
    bio: '字巨源，河内怀人。竹林七贤之一，年长于诸贤。后出仕司马氏，西晋建立后官至司徒。曾自代官职举荐嵇康，嵇康作《与山巨源绝交书》拒绝。',
    related: ['ruanji', 'jikang']
  },
  {
    id: 'simazhao', name: '司马昭', aliases: ['晋文王', '司马子上'],
    dynasty: '魏晋', role: '曹魏权臣 · 晋王',
    bio: '字子上，司马懿之子，司马师之弟。继兄专掌曹魏大权，灭蜀汉，封晋王，加九锡；其子司马炎代魏建晋后追尊为文帝。阮籍在其幕府任从事中郎、步兵校尉，以醉酒避祸。',
    related: ['ruanji', 'zhonghui']
  },
  {
    id: 'zhonghui', name: '钟会', aliases: ['钟士季'],
    dynasty: '魏晋', role: '曹魏将领 · 司马氏谋臣',
    bio: '字士季，颍川长社人，钟繇之子。才思敏捷，为司马氏心腹，曾数次试探阮籍而不得其言；后与邓艾灭蜀，因谋反被杀。率军伐蜀前曾到竹林拜访嵇康。',
    related: ['ruanji', 'simazhao']
  },
  {
    id: 'heceng', name: '何曾', aliases: ['何颖考'],
    dynasty: '西晋', role: '西晋大臣 · 司隶校尉',
    bio: '字颖考，陈国阳夏人。曹魏时官至司隶校尉，入晋官至司徒。崇尚礼法，曾以「任情背礼，败俗之人」弹劾阮籍居母丧而饮酒食肉，请司马昭将其流放，司马昭不从。',
    related: ['ruanji']
  },
  {
    id: 'ruanyu', name: '阮瑀', aliases: ['阮元瑜'],
    dynasty: '东汉末', role: '建安七子之一 · 章表家',
    bio: '字元瑜，陈留尉氏人。建安七子之一，善章表书记，与陈琳并称「琳瑀」，为曹操司空军谋祭酒，掌记室。其子阮籍为竹林七贤之一。',
    related: ['ruanji', 'caopi']
  },

  /* ===== 左思相关人物 ===== */
  {
    id: 'zuofen', name: '左棻', aliases: ['左贵嫔', '左兰芝', '左九嫔'],
    dynasty: '西晋', role: '西晋女诗人 · 左思之妹',
    bio: '字兰芝，齐国临淄人，左思之妹。少好学，善属文；泰始八年（272）晋武帝纳为贵人，后拜贵嫔。其入宫使左家迁居洛阳，也为左思提供了接触秘府典籍的机会。有《离思赋》《啄木诗》等。',
    related: ['zuosi']
  },
  {
    id: 'huangfumi', name: '皇甫谧', aliases: ['皇甫士安'],
    dynasty: '西晋', role: '西晋学者 · 医学家',
    bio: '字士安，幼名静，安定朝那人。博通经史，著《针灸甲乙经》，为中医针灸学奠基之作。左思《三都赋》初成时不为时人所重，皇甫谧见而叹赏，为之作序，使其一时风行，洛阳纸贵。',
    related: ['zuosi']
  },
  {
    id: 'luji', name: '陆机', aliases: ['陆士衡', '陆平原'],
    dynasty: '西晋', role: '西晋文学家 · 书法家',
    bio: '字士衡，吴郡吴县人，吴名将陆逊之孙。与弟陆云并称「二陆」，著《文赋》为中国古代文论名篇。初入洛阳时曾笑左思欲作《三都赋》，及读其赋，叹服辍笔。后仕成都王司马颖，兵败被杀。',
    related: ['zuosi']
  },
  {
    id: 'panyue', name: '潘岳', aliases: ['潘安仁', '潘安'],
    dynasty: '西晋', role: '西晋文学家 · 美男子',
    bio: '字安仁，荥阳中牟人。少以才名，貌美，世称「潘安」；诗辞绮丽，与陆机并称「潘江陆海」。依附权臣贾谧，为「二十四友」之一；永康元年（300）赵王司马伦政变后被诛。',
    related: ['zuosi', 'jiami']
  },
  {
    id: 'jiami', name: '贾谧', aliases: ['贾长深'],
    dynasty: '西晋', role: '西晋权臣 · 贾后之侄',
    bio: '字长深，贾充之孙，贾南风皇后之侄。袭封鲁郡公，权倾一时，喜好文士，招揽潘岳、陆机、左思等，号「二十四友」。永康元年（300）赵王司马伦发动政变，贾后被废，贾谧被杀。',
    related: ['zuosi', 'panyue']
  },

  /* ===== 谢灵运相关人物 ===== */
  {
    id: 'xiexuan', name: '谢玄', aliases: ['谢幼度', '康乐县公'],
    dynasty: '东晋', role: '东晋名将 · 淝水之战统帅',
    bio: '字幼度，陈郡阳夏人，谢安之侄。组建北府兵，太元八年（383）淝水之战任前锋都督，以少胜多大败前秦苻坚；封康乐县公。其孙谢灵运袭封康乐公，世称谢康乐。',
    related: ['xielingyun']
  },
  {
    id: 'yanyanzhi', name: '颜延之', aliases: ['颜延年'],
    dynasty: '南朝宋', role: '南朝宋文学家 · 元嘉三大家',
    bio: '字延年，琅琊临沂人。历官至金紫光禄大夫。诗文与谢灵运齐名，时称「颜谢」，又与谢灵运、鲍照并称「元嘉三大家」。诗风喜用典故、雕琢辞采，时人谓谢诗如「初日芙蓉」，颜诗如「错采镂金」。',
    related: ['xielingyun', 'baozhao']
  },
  {
    id: 'songwendi', name: '宋文帝', aliases: ['刘义隆', '宋太祖'],
    dynasty: '南朝宋', role: '南朝宋第三位皇帝 · 元嘉之治',
    bio: '小字车儿，宋武帝刘裕第三子，424—453 年在位，年号元嘉。在位三十年，史称「元嘉之治」。好文章，召谢灵运为秘书监，优礼有加；后因其狂放不羁，先免官，再流放广州，终下诏弃市。',
    related: ['xielingyun']
  },
  {
    id: 'liuyiqing', name: '刘义庆', aliases: ['临川王', '临川康王'],
    dynasty: '南朝宋', role: '南朝宋宗室 · 《世说新语》主编',
    bio: '彭城人，宋武帝刘裕之侄，袭封临川王。爱好文学，招聚文士，主持编纂《世说新语》，记汉末至东晋名士言行轶事。鲍照曾献诗其门，刘义庆大加赏识，擢为国侍郎。',
    related: ['baozhao', 'xielingyun']
  },
  {
    id: 'shenyue', name: '沈约', aliases: ['沈休文'],
    dynasty: '南朝梁', role: '南朝文学家 · 史学家',
    bio: '字休文，吴兴武康人。历仕宋、齐、梁，官至尚书令。著《宋书》，提出诗歌「四声八病」之说，为近体诗声律奠下基础；曾大力推重谢灵运诗。',
    related: ['xielingyun', 'zhongrong']
  },
  {
    id: 'songxiaowudi', name: '宋孝武帝', aliases: ['刘骏', '宋世祖'],
    dynasty: '南朝宋', role: '南朝宋皇帝 · 好文章',
    bio: '宋文帝第三子，453—464 年在位，年号孝建、大明。其人好为文章，自谓人莫能及；鲍照任中书舍人，深知其意，为文故意多写鄙言累句，时人误以为鲍照「才尽」。',
    related: ['baozhao']
  },
  {
    id: 'liuzixu', name: '刘子顼', aliases: ['临海王'],
    dynasty: '南朝宋', role: '宋孝武帝第七子 · 临海王',
    bio: '宋孝武帝刘骏第七子，封临海王。泰始元年（465）出镇荆州，鲍照为其前军参军，掌书记。次年响应晋安王刘子勋起兵，兵败被杀，鲍照亦在乱军中遇害。',
    related: ['baozhao', 'songxiaowudi']
  }
);

/* 修正此前人物卡：曹植、谢灵运已补入诗人生平线 */
(function () {
  const fix = {
    caozhi: {
      id: 'caozhi', name: '曹植', aliases: ['曹子建', '陈思王', '陈王'],
      dynasty: '三国魏', role: '诗人 · 建安之杰',
      bio: '字子建，曹操第三子，封陈王，谥曰思，世称陈思王。少以文才见宠，几为太子；曹丕即位后屡遭猜忌贬徙。钟嵘《诗品》推为「建安之杰」，谢灵运称天下才共一石、曹子建独得八斗。代表作《洛神赋》《白马篇》《七步诗》。',
      poetId: 'caozhi', related: ['caocao', 'caopi', 'yangxiu', 'dingyi', 'caorui', 'xielingyun']
    },
    xielingyun: {
      id: 'xielingyun', name: '谢灵运', aliases: ['谢康乐', '谢客', '客儿'],
      dynasty: '东晋末 · 南朝宋', role: '山水诗鼻祖 · 元嘉三大家',
      bio: '陈郡阳夏人，谢玄之孙，袭封康乐公，世称谢康乐。入宋降爵，因政治失意寄情山水，历任永嘉太守、秘书监、临川内史。善写山水，讲究声色对偶，开山水诗一派；代表作《登池上楼》《登江中孤屿》《石壁精舍还湖中作》。后流放广州，被诏弃市。',
      poetId: 'xielingyun', related: ['xiexuan', 'yanyanzhi', 'baozhao', 'liuyiqing', 'songwendi', 'shenyue', 'zhongrong', 'libai']
    }
  };
  Object.keys(fix).forEach(id => {
    const i = PERSONS.findIndex(p => p.id === id);
    if (i >= 0) PERSONS[i] = fix[id]; else PERSONS.push(fix[id]);
  });
})();

