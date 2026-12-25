/* 诗脉 · 插图清单（AI 生成 · 艺术再现）
   图片位于 assets/illus/ 下：poet/<id>.webp（1280×800，8:5 横幅）与 poet/<id>-thumb.webp（320×200）。
   人物画像依据史传记载、传世画像与时代服制推想绘制，是艺术再现，不是历史写真。
   后续批次只需在本文件 poets / persons / works 下追加条目，页面会自动取用；
   未收录插图的人物与作品自动回退到原来的水墨 SVG 占位，不影响渲染。 */
const ILLUSTRATIONS = {
  meta: {
    style: '宋人小品 · 绢本淡彩',
    note: '人物画像为 AI 生成的工笔淡彩艺术再现，依据史传、传世画像与时代服制推想绘制，并非历史写真。'
  },
  poets: {
    sushi: {
      src: 'assets/illus/poet/sushi.webp', thumb: 'assets/illus/poet/sushi-thumb.webp',
      alt: '苏轼全身像（横幅册页）：头戴东坡巾、身着赭色宽袖褙子，拄竹杖立于赤壁江岸，脚边酒壶与诗稿，背景修竹、长江与扁舟'
    },
    libai: {
      src: 'assets/illus/poet/libai.webp', thumb: 'assets/illus/poet/libai-thumb.webp',
      alt: '李白全身像（横幅册页）：唐式幞头、月白圆领袍，立于江石举杯望月，腰佩长剑，脚边酒坛，背景疏柳、远山与明月'
    },
    dufu: {
      src: 'assets/illus/poet/dufu.webp', thumb: 'assets/illus/poet/dufu-thumb.webp',
      alt: '杜甫全身像（横幅册页）：唐式幞头、旧青圆领袍，拄瘦竹杖握诗稿，立于秋江茅屋前，背景疏林落叶与远山'
    },
    xinqiji: {
      src: 'assets/illus/poet/xinqiji.webp', thumb: 'assets/illus/poet/xinqiji-thumb.webp',
      alt: '辛弃疾全身像（横幅册页）：黑色幞头、暗赭红袍外罩深青半臂，按剑握词稿立于江台栏前，背景长江、山峦与飞雁'
    },
    hanyu: {
      src: 'assets/illus/poet/hanyu.webp', thumb: 'assets/illus/poet/hanyu-thumb.webp',
      alt: '韩愈全身像（横幅册页）：唐式幞头、绯红官袍，手持书稿立于终南山石阶，背景古柏松树与远山城阙'
    },
    liuzongyuan: {
      src: 'assets/illus/poet/liuzongyuan.webp', thumb: 'assets/illus/poet/liuzongyuan-thumb.webp',
      alt: '柳宗元全身像（横幅册页）：唐式幞头、石青圆领袍，握文稿立于寒江奇石，背景枯树疏竹、孤舟与远山'
    },
    ouyangxiu: {
      src: 'assets/illus/poet/ouyangxiu.webp', thumb: 'assets/illus/poet/ouyangxiu-thumb.webp',
      alt: '欧阳修全身像（横幅册页）：展脚幞头、深青官袍，端酒盏持诗文立于醉翁亭畔，背景溪泉、琅琊山与古松'
    },
    suxun: {
      src: 'assets/illus/poet/suxun.webp', thumb: 'assets/illus/poet/suxun-thumb.webp',
      alt: '苏洵全身像（横幅册页）：布巾、赭褐宽袍，捧古书立于眉山溪畔，背景疏竹、草堂与远山'
    },
    suzhe: {
      src: 'assets/illus/poet/suzhe.webp', thumb: 'assets/illus/poet/suzhe-thumb.webp',
      alt: '苏辙全身像（横幅册页）：北宋幞头、青灰圆领袍，捧卷立于颍水岸坡，背景竹林、小桥、小舟与远山'
    },
    wanganshi: {
      src: 'assets/illus/poet/wanganshi.webp', thumb: 'assets/illus/poet/wanganshi-thumb.webp',
      alt: '王安石全身像（横幅册页）：黑色幅巾、深青道袍，持卷立于钟山寒梅坡石，背景茅屋与远山'
    },
    zenggong: {
      src: 'assets/illus/poet/zenggong.webp', thumb: 'assets/illus/poet/zenggong-thumb.webp',
      alt: '曾巩全身像（横幅册页）：北宋幞头、深褐宽袍，捧卷立于南丰溪桥，背景石桥、瓦舍与远山'
    },
    quyuan: {
      src: 'assets/illus/poet/quyuan.webp', thumb: 'assets/illus/poet/quyuan-thumb.webp',
      alt: '屈原全身像（横幅册页，依文献与楚地服制推想）：楚式高冠、宽袖长袍、玉佩与长剑，执兰草立于湘泽芳草，背景橘树、芦苇、洞庭水与飞雁'
    },
    caocao: {
      src: 'assets/illus/poet/caocao.webp', thumb: 'assets/illus/poet/caocao-thumb.webp',
      alt: '曹操全身像（横幅册页）：汉式进贤冠、绛红朝服外披大氅，按剑立于碣石高崖，背景沧海洪波、飞鸿与秋云'
    },
    taoyuanming: {
      src: 'assets/illus/poet/taoyuanming.webp', thumb: 'assets/illus/poet/taoyuanming-thumb.webp',
      alt: '陶渊明全身像（横幅册页）：葛巾、素色宽袍，持黄菊提陶壶立于东篱，背景竹篱菊丛、五柳茅屋与南山'
    },
    wangwei: {
      src: 'assets/illus/poet/wangwei.webp', thumb: 'assets/illus/poet/wangwei-thumb.webp',
      alt: '王维全身像（横幅册页）：唐式幞头、淡青圆领袍，展开画卷立于辋川溪畔，背景烟雨竹林、茅亭与远山'
    },
    menghaoran: {
      src: 'assets/illus/poet/menghaoran.webp', thumb: 'assets/illus/poet/menghaoran-thumb.webp',
      alt: '孟浩然全身像（横幅册页）：布巾、青灰布袍，倚竹杖提酒壶立于汉江渡口，背景鹿门山、老松与渡船'
    },
    wangchangling: {
      src: 'assets/illus/poet/wangchangling.webp', thumb: 'assets/illus/poet/wangchangling-thumb.webp',
      alt: '王昌龄全身像（横幅册页）：唐式幞头、赭色窄袖袍外披短氅，按剑持稿立于玉门关外沙丘，背景烽燧、胡杨枯木与长云'
    },
    gaoshi: {
      src: 'assets/illus/poet/gaoshi.webp', thumb: 'assets/illus/poet/gaoshi-thumb.webp',
      alt: '高适全身像（横幅册页）：唐式幞头、暗红袍外罩皮甲，按剑持文书立于燕山军营，背景营帐、旌旗与远山'
    },
    cencan: {
      src: 'assets/illus/poet/cencan.webp', thumb: 'assets/illus/poet/cencan-thumb.webp',
      alt: '岑参全身像（横幅册页）：唐式幞头、青袍外披落雪青披风，按剑持稿立于轮台雪原，背景天山雪峰、戍堡、胡杨与淡日'
    },
    cuihao: {
      src: 'assets/illus/poet/cuihao.webp', thumb: 'assets/illus/poet/cuihao-thumb.webp',
      alt: '崔颢全身像（横幅册页）：唐式幞头、月白宽袍，举杯立于黄鹤楼栏前，背景楼阁飞檐、长江晴川与飞鹤'
    },
    zhangruoxu: {
      src: 'assets/illus/poet/zhangruoxu.webp', thumb: 'assets/illus/poet/zhangruoxu-thumb.webp',
      alt: '张若虚全身像（横幅册页）：唐式幞头、淡青白宽袍，持稿立于春江花月之夜，背景明月、花林、沙汀与孤舟'
    },
    hezhizhang: {
      src: 'assets/illus/poet/hezhizhang.webp', thumb: 'assets/illus/poet/hezhizhang-thumb.webp',
      alt: '贺知章全身像（横幅册页）：唐式幞头、米白宽袍，白须大笑举杯立于镜湖柳堤，背景垂柳、小舟与会稽青山'
    },
    baijuyi: {
      src: 'assets/illus/poet/baijuyi.webp', thumb: 'assets/illus/poet/baijuyi-thumb.webp',
      alt: '白居易全身像（横幅册页）：唐式幞头、深青圆领袍，持稿端茶立于西湖白堤，背景湖水、画舫、垂柳与远山'
    },
    dumu: {
      src: 'assets/illus/poet/dumu.webp', thumb: 'assets/illus/poet/dumu-thumb.webp',
      alt: '杜牧全身像（横幅册页）：唐式幞头、深青圆领袍，举杯立于扬州烟雨石桥，背景红枫、亭台楼阁与画舫'
    },
    lishangyin: {
      src: 'assets/illus/poet/lishangyin.webp', thumb: 'assets/illus/poet/lishangyin-thumb.webp',
      alt: '李商隐全身像（横幅册页）：唐式幞头、深青蓝圆领袍，持无题诗稿立于巴山驿馆秋池边，背景夜雨、梧桐残荷、窗内烛光与远山'
    },
    liqingzhao: {
      src: 'assets/illus/poet/liqingzhao.webp', thumb: 'assets/illus/poet/liqingzhao-thumb.webp',
      alt: '李清照全身像（横幅册页，宋代女装）：高髻玉钗、月白直领长褙子配淡青抹胸长裙与披帛，持词稿拈梅花立于江南庭院梅树下，背景太湖石、窗棂与归雁'
    },
    luyou: {
      src: 'assets/illus/poet/luyou.webp', thumb: 'assets/illus/poet/luyou-thumb.webp',
      alt: '陆游全身像（横幅册页）：宋式幞头、赭褐圆领袍外披深青披风，按剑持诗稿立于山阴江坡北望，背景镜湖会稽山、老柳芦苇与北飞雁'
    },
    liuyong: {
      src: 'assets/illus/poet/liuyong.webp', thumb: 'assets/illus/poet/liuyong-thumb.webp',
      alt: '柳永全身像（横幅册页）：北宋幞头、青灰圆领襕衫，持词稿举酒盏立于汴京虹桥，背景汴河画舫、酒楼酒旗、垂柳与远山'
    },
    fanzhongyan: {
      src: 'assets/illus/poet/fanzhongyan.webp', thumb: 'assets/illus/poet/fanzhongyan-thumb.webp',
      alt: '范仲淹全身像（横幅册页）：北宋展脚幞头、紫红官袍玉带，持文稿立于邓州城楼高台，背景洞庭湖烟波、岳阳楼、君山、风帆与沙鸥'
    },
    liyu: {
      src: 'assets/illus/poet/liyu.webp', thumb: 'assets/illus/poet/liyu-thumb.webp',
      alt: '李煜全身像（横幅册页）：五代幞头、月白宽袖长袍，持词稿倚雕栏立于小楼前，背景深院梧桐、残月、一江春水与宫墙寒云'
    },
    liuyuxi: {
      src: 'assets/illus/poet/liuyuxi.webp', thumb: 'assets/illus/poet/liuyuxi-thumb.webp',
      alt: '刘禹锡全身像（横幅册页）：唐式幞头、深青圆领袍，持诗稿立于金陵乌衣巷口，背景白墙黑瓦、野草闲花、秦淮桥影、夕阳与双燕'
    },
    wangbo: {
      src: 'assets/illus/poet/wangbo.webp', thumb: 'assets/illus/poet/wangbo-thumb.webp',
      alt: '王勃全身像（横幅册页）：唐式幞头、月白圆领袍，执笔捧文稿立于滕王阁高台，背景楼阁飞檐、赣江孤舟、落霞孤鹜与晚云'
    },
    chenziang: {
      src: 'assets/illus/poet/chenziang.webp', thumb: 'assets/illus/poet/chenziang-thumb.webp',
      alt: '陈子昂全身像（横幅册页）：唐式幞头、深青圆领袍外披赭灰大氅，按剑持稿立于幽州古台残垣，背景荒草枯木、燕山易水寒云与残阳寒鸦'
    },
    wangzhihuan: {
      src: 'assets/illus/poet/wangzhihuan.webp', thumb: 'assets/illus/poet/wangzhihuan-thumb.webp',
      alt: '王之涣全身像（横幅册页）：唐式幞头、赭色圆领袍外披深青短氅，按剑举杯立于鹳雀楼高台，背景黄河、中条山、白日依山与归鸟暮云'
    },
    lihe: {
      src: 'assets/illus/poet/lihe.webp', thumb: 'assets/illus/poet/lihe-thumb.webp',
      alt: '李贺全身像（横幅册页）：唐式幞头、暗青窄袖袍外罩淡赭短褐，执笔提旧锦囊立于荒郊古道，身旁一头瘦驴，背景枯木秋草、残碑、冷月萤火与寒云'
    },
    weiyingwu: {
      src: 'assets/illus/poet/weiyingwu.webp', thumb: 'assets/illus/poet/weiyingwu-thumb.webp',
      alt: '韦应物全身像（横幅册页）：唐式幞头、淡青圆领袍，持诗稿立于滁州西涧溪岸小桥旁，背景春潮幽草、野渡孤舟、深树黄鹂、细雨与远山'
    },
    zhangji: {
      src: 'assets/illus/poet/zhangji.webp', thumb: 'assets/illus/poet/zhangji-thumb.webp',
      alt: '张继全身像（横幅册页）：唐式幞头、青灰圆领袍外披暗青短氅，持诗稿立于姑苏枫桥桥头，脚边行囊，背景石拱桥、客船渔火、红枫乌桕、寒山寺、残月与霜天'
    },
    mengjiao: {
      src: 'assets/illus/poet/mengjiao.webp', thumb: 'assets/illus/poet/mengjiao-thumb.webp',
      alt: '孟郊全身像（横幅册页）：唐式幞头、旧青褐袍外罩补丁短褐，捧家书诗稿立于秋夜茅屋院门前，背景纸窗油灯与老母缝衣侧影、针线笸箩、枯树篱笆与月色寒林'
    },
    wentianxiang: {
      src: 'assets/illus/poet/wentianxiang.webp', thumb: 'assets/illus/poet/wentianxiang-thumb.webp',
      alt: '文天祥全身像（横幅册页）：宋式幞头、素青长袍外披深青大氅，持文稿立于零丁洋礁石上，背景惊涛孤舟、浪花、暗云海鸟与远山'
    },
    gongzizhen: {
      src: 'assets/illus/poet/gongzizhen.webp', thumb: 'assets/illus/poet/gongzizhen-thumb.webp',
      alt: '龚自珍全身像（横幅册页）：清代瓜皮小帽长辫、青灰长衫外罩茶褐马褂，持诗稿立于江南运河驿道，背景石桥漕船、垂柳、落花纷飞与暮春群山'
    },
    yuqian: {
      src: 'assets/illus/poet/yuqian.webp', thumb: 'assets/illus/poet/yuqian-thumb.webp',
      alt: '于谦全身像（横幅册页）：明代乌纱帽、绯红官袍玉带，按剑持文稿立于北京德胜门城楼垛口，背景城墙城楼、明旗营帐旌旗、燕山寒云与飞鸟'
    },
    wangmian: {
      src: 'assets/illus/poet/wangmian.webp', thumb: 'assets/illus/poet/wangmian-thumb.webp',
      alt: '王冕全身像（横幅册页）：元代竹编斗笠、粗布长衫外罩赭褐短褐，执笔托画纸立于九里山梅林溪畔，背景老梅白梅、茅屋篱笆、小桥溪水与远山'
    },
    zhengxie: {
      src: 'assets/illus/poet/zhengxie.webp', thumb: 'assets/illus/poet/zhengxie-thumb.webp',
      alt: '郑燮全身像（横幅册页）：清代瓜皮小帽长辫、青灰长衫外罩茶褐马褂，执笔托砚立于小院竹石前，背景白墙月洞门、修竹太湖石、石阶与云山'
    },
    yanshu: {
      src: 'assets/illus/poet/yanshu.webp', thumb: 'assets/illus/poet/yanshu-thumb.webp',
      alt: '晏殊全身像（横幅册页）：北宋展脚幞头、紫色官袍玉带，端酒盏持词稿立于府邸后园小亭前，背景香径池桥、垂柳海棠、落花双燕、楼阁与斜阳'
    },
    qinguan: {
      src: 'assets/illus/poet/qinguan.webp', thumb: 'assets/illus/poet/qinguan-thumb.webp',
      alt: '秦观全身像（横幅册页）：北宋幞头、淡青圆领袍，持词稿仰首立于秋夜江畔高台，背景银河纤云飞星、喜鹊群飞、芦苇小舟与淡墨山影'
    },
    zhoubangyan: {
      src: 'assets/illus/poet/zhoubangyan.webp', thumb: 'assets/illus/poet/zhoubangyan-thumb.webp',
      alt: '周邦彦全身像（横幅册页）：北宋幞头、淡青灰圆领袍，持词谱执笔立于荷塘水榭曲桥边，背景风荷含露、细雨水面、回廊曲桥、垂柳浮萍与远山'
    },
    yuanzhen: {
      src: 'assets/illus/poet/yuanzhen.webp', thumb: 'assets/illus/poet/yuanzhen-thumb.webp',
      alt: '元稹全身像（横幅册页）：唐式幞头、深青圆领袍，持诗稿立于巫峡江边高崖，背景巫山十二峰、行云雨雾、峡江孤舟、飞雁与远山'
    },
    liuchangqing: {
      src: 'assets/illus/poet/liuchangqing.webp', thumb: 'assets/illus/poet/liuchangqing-thumb.webp',
      alt: '刘长卿全身像（横幅册页）：唐式幞头、青灰圆领袍外披旧氅，肩雪拄杖提行囊立于芙蓉山柴门前，背景雪山枯树、白屋茅舍、柴门黄狗、疏林与飞雪'
    },
    nalanxingde: {
      src: 'assets/illus/poet/nalanxingde.webp', thumb: 'assets/illus/poet/nalanxingde-thumb.webp',
      alt: '纳兰性德全身像（横幅册页）：清代暖帽红缨、长辫、石青长袍外罩藏青马褂，佩腰刀持词稿立于深秋府邸园林水榭回廊，背景残荷、金黄梧叶红枫、孤灯与残月'
    },
    mazhiyuan: {
      src: 'assets/illus/poet/mazhiyuan.webp', thumb: 'assets/illus/poet/mazhiyuan-thumb.webp',
      alt: '马致远全身像（横幅册页）：元代软巾、赭灰交领布袍，拄竹杖持曲稿立于秋日古道石桥边，身旁一匹瘦马，背景枯藤老树昏鸦、小桥流水人家、古道西风黄叶与远山'
    },
    zhangyanghao: {
      src: 'assets/illus/poet/zhangyanghao.webp', thumb: 'assets/illus/poet/zhangyanghao-thumb.webp',
      alt: '张养浩全身像（横幅册页）：元代幞头、深青圆领官袍革带，持文书立于潼关城外黄土高坡，背景潼关城楼、奔涌黄河、峰峦如聚、秋云与飞雁'
    },
    zhuxi: {
      src: 'assets/illus/poet/zhuxi.webp', thumb: 'assets/illus/poet/zhuxi-thumb.webp',
      alt: '朱熹全身像（横幅册页）：南宋高士巾、深青交领宽袖道袍，持书卷立于书院方塘石阶，背景半亩方塘天光云影、石栏垂柳、白鹿洞书院白墙青瓦、修竹苍松与远山'
    },
    zengji: {
      src: 'assets/illus/poet/zengji.webp', thumb: 'assets/illus/poet/zengji-thumb.webp',
      alt: '曾几全身像（横幅册页）：南宋幅巾、淡青灰圆领袍，拄竹杖提竹篓立于三衢山道溪岸，背景黄梅满树、黄鹂栖枝、绿荫山道、溪边小舟与晴云青山'
    },
    songlian: {
      src: 'assets/illus/poet/songlian.webp', thumb: 'assets/illus/poet/songlian-thumb.webp',
      alt: '宋濂全身像（横幅册页）：黑色幅巾、青灰交领布袍，执笔捧古书立于雪中书院窗前，脚边竹编书箧，背景雪屋、翠竹红梅、案头书卷砚台与漫天细雪'
    },
    zhangdai: {
      src: 'assets/illus/poet/zhangdai.webp', thumb: 'assets/illus/poet/zhangdai-thumb.webp',
      alt: '张岱全身像（横幅册页）：明式方巾、深赭毳衣大氅，提红泥火炉立于一叶扁舟船头，背景雪后西湖上下一白、长堤一痕、湖心亭一点、淡墨远山与飞雪'
    },
    guiyouguang: {
      src: 'assets/illus/poet/guiyouguang.webp', thumb: 'assets/illus/poet/guiyouguang-thumb.webp',
      alt: '归有光全身像（横幅册页）：明代方巾、青灰交领布袍，持书卷轻扶轩窗立于项脊轩小院，背景满架图书、亭亭如盖的枇杷树、修竹兰草、啄食小鸟与明月'
    },
    tangxianzu: {
      src: 'assets/illus/poet/tangxianzu.webp', thumb: 'assets/illus/poet/tangxianzu-thumb.webp',
      alt: '汤显祖全身像（横幅册页）：明代方巾、淡青交领直裰，持曲本执毛笔立于玉茗堂牡丹亭畔，背景牡丹亭朱柱飞檐、盛开的红白牡丹、太湖石曲池、回廊漏窗与彩蝶'
    },
    wangpan: {
      src: 'assets/illus/poet/wangpan.webp', thumb: 'assets/illus/poet/wangpan-thumb.webp',
      alt: '王磐全身像（横幅册页）：明代方巾、素米色交领布袍，持曲稿立于高邮城西小楼木栏露台，背景高邮湖运河烟波、垂柳芦苇、远处挂着官旗与大喇叭的官船与飞鸟'
    }
  },
  persons: {},
  works: {}
};
