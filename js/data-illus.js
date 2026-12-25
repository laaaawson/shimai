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
    }
  },
  persons: {},
  works: {}
};
