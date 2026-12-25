/* 诗脉 · 插图清单（AI 生成 · 艺术再现）
   图片位于 assets/illus/ 下：poet/<id>.webp（640×800）与 poet/<id>-thumb.webp（240×300）。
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
      alt: '苏轼半身像：头戴东坡巾、身着茶褐道袍，手持竹杖，背后竹石与江月扁舟'
    },
    libai: {
      src: 'assets/illus/poet/libai.webp', thumb: 'assets/illus/poet/libai-thumb.webp',
      alt: '李白半身像：唐式幞头、月白圆领袍，举杯按剑，背景明月远山'
    },
    dufu: {
      src: 'assets/illus/poet/dufu.webp', thumb: 'assets/illus/poet/dufu-thumb.webp',
      alt: '杜甫半身像：唐式幞头、旧褐圆领袍，手持诗稿与竹杖，秋江木叶'
    },
    xinqiji: {
      src: 'assets/illus/poet/xinqiji.webp', thumb: 'assets/illus/poet/xinqiji-thumb.webp',
      alt: '辛弃疾半身像：暗红战袍配肩甲，一手按剑，背后长江秋雁'
    },
    hanyu: {
      src: 'assets/illus/poet/hanyu.webp', thumb: 'assets/illus/poet/hanyu-thumb.webp',
      alt: '韩愈半身像：头戴唐式幞头、身着绯红官袍，双手持卷，背后终南群山'
    },
    liuzongyuan: {
      src: 'assets/illus/poet/liuzongyuan.webp', thumb: 'assets/illus/poet/liuzongyuan-thumb.webp',
      alt: '柳宗元半身像：石青色圆领袍，立于寒江奇石与枯枝之前'
    },
    ouyangxiu: {
      src: 'assets/illus/poet/ouyangxiu.webp', thumb: 'assets/illus/poet/ouyangxiu-thumb.webp',
      alt: '欧阳修半身像：展脚幞头、深青官袍，双手端青瓷酒盏，背景醉翁亭一角'
    },
    suxun: {
      src: 'assets/illus/poet/suxun.webp', thumb: 'assets/illus/poet/suxun-thumb.webp',
      alt: '苏洵半身像：赭褐宽袍，手持书卷，背后眉山疏竹'
    },
    suzhe: {
      src: 'assets/illus/poet/suzhe.webp', thumb: 'assets/illus/poet/suzhe-thumb.webp',
      alt: '苏辙半身像：青灰色圆领袍，双手捧卷，背景颍水竹林'
    },
    wanganshi: {
      src: 'assets/illus/poet/wanganshi.webp', thumb: 'assets/illus/poet/wanganshi-thumb.webp',
      alt: '王安石半身像：深青素袍，手持书卷，背景钟山寒梅'
    },
    zenggong: {
      src: 'assets/illus/poet/zenggong.webp', thumb: 'assets/illus/poet/zenggong-thumb.webp',
      alt: '曾巩半身像：深褐宽袍，双手捧书卷，背景南丰山水'
    },
    quyuan: {
      src: 'assets/illus/poet/quyuan.webp', thumb: 'assets/illus/poet/quyuan-thumb.webp',
      alt: '屈原半身像（依文献与楚地服制推想）：楚式高冠、宽袖长袍、垂佩玉，手执兰草立于湘水之畔'
    },
    caocao: {
      src: 'assets/illus/poet/caocao.webp', thumb: 'assets/illus/poet/caocao-thumb.webp',
      alt: '曹操半身像：汉式进贤冠、绛红朝服，手按长剑，背景碣石沧海与飞鸿'
    },
    taoyuanming: {
      src: 'assets/illus/poet/taoyuanming.webp', thumb: 'assets/illus/poet/taoyuanming-thumb.webp',
      alt: '陶渊明半身像：葛巾素袍，手持黄菊，背景南山东篱与五柳'
    },
    wangwei: {
      src: 'assets/illus/poet/wangwei.webp', thumb: 'assets/illus/poet/wangwei-thumb.webp',
      alt: '王维半身像：唐式幞头、淡青圆领袍，展开画卷，背景辋川烟雨'
    },
    menghaoran: {
      src: 'assets/illus/poet/menghaoran.webp', thumb: 'assets/illus/poet/menghaoran-thumb.webp',
      alt: '孟浩然半身像：布巾素袍，肩倚竹杖、手提陶壶，背景鹿门山与汉江'
    },
    wangchangling: {
      src: 'assets/illus/poet/wangchangling.webp', thumb: 'assets/illus/poet/wangchangling-thumb.webp',
      alt: '王昌龄半身像：赭色窄袖袍，手按佩剑，背景玉门烽燧与大漠长云'
    },
    gaoshi: {
      src: 'assets/illus/poet/gaoshi.webp', thumb: 'assets/illus/poet/gaoshi-thumb.webp',
      alt: '高适半身像：暗红袍配皮甲护肩，手按长剑，背景燕山营帐与旌旗'
    },
    cencan: {
      src: 'assets/illus/poet/cencan.webp', thumb: 'assets/illus/poet/cencan-thumb.webp',
      alt: '岑参半身像：青色披风肩头落雪，仰望轮台天山雪峰'
    },
    cuihao: {
      src: 'assets/illus/poet/cuihao.webp', thumb: 'assets/illus/poet/cuihao-thumb.webp',
      alt: '崔颢半身像：月白宽袍、手持瓷杯，背景黄鹤楼飞檐与长江白云'
    },
    zhangruoxu: {
      src: 'assets/illus/poet/zhangruoxu.webp', thumb: 'assets/illus/poet/zhangruoxu-thumb.webp',
      alt: '张若虚半身像：淡青白袍，立于春江花月之下仰首凝思'
    },
    hezhizhang: {
      src: 'assets/illus/poet/hezhizhang.webp', thumb: 'assets/illus/poet/hezhizhang-thumb.webp',
      alt: '贺知章半身像：白须宽袍，举杯大笑，背景镜湖春水与垂柳'
    },
    baijuyi: {
      src: 'assets/illus/poet/baijuyi.webp', thumb: 'assets/illus/poet/baijuyi-thumb.webp',
      alt: '白居易半身像：深青圆领袍，一手持诗稿、一手端茶盏，背景西湖春堤'
    },
    dumu: {
      src: 'assets/illus/poet/dumu.webp', thumb: 'assets/illus/poet/dumu-thumb.webp',
      alt: '杜牧半身像：深青圆领袍，手持瓷杯，背景扬州烟雨与秋日红枫'
    }
  },
  persons: {},
  works: {}
};
