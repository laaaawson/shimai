/* 诗脉 · 分类口径统一层（1.3.3）
   不同数据批次里，同一朝代或体裁常被写成不同的细分标签：
   「唐」「唐 · 盛唐」「盛唐」；「七言绝句」「乐府 · 七言古诗」「词 · 慢词」……
   作品库若直接按原始字符串分组，会拆出 18 个朝代、68 个体裁，选「唐」漏掉盛唐晚唐，
   两两组合大量为空。这里为筛选补充统一口径的 dynastyGroup / formGroup，
   原始细分标签（w.dynasty / w.form、p.dynasty）保留，继续用于卡片与详情展示。 */

const TAXONOMY = {
  dynasties: ['先秦', '汉', '东晋', '唐', '五代', '北宋', '南宋', '元', '明', '清'],
  forms: ['绝句', '律诗', '古体诗', '乐府', '歌行', '楚辞', '词', '散曲', '戏曲', '赋', '骈文', '铭文', '楹联', '散文'],

  /* 朝代的细分标签（「唐 · 盛唐」「南唐 · 宋」「南宋末」）归入标准朝代 */
  dynastyOf(label){
    const s = String(label == null ? '' : label).trim();
    if (!s) return '其他';
    if (s.includes('战国') || s.includes('先秦')) return '先秦';
    if (s.includes('东汉') || s.includes('汉')) return '汉';
    if (s.includes('东晋') || s.includes('西晋') || s.includes('魏晋') || s.includes('三国魏') || s.includes('南朝') || s.includes('北朝') || s.includes('隋')) return '东晋'; // 魏晋南北朝隋合为一组
    if (s.includes('南唐') || s.includes('五代')) return '五代';
    if (s.includes('北宋') && s.includes('南宋')) return '南宋'; // 两宋之交：主要创作在南渡后
    if (s.includes('两宋之交')) return '南宋';
    if (s.includes('北宋')) return '北宋';
    if (s.includes('南宋')) return '南宋';
    if (s.includes('唐')) return '唐';
    if (s.includes('元')) return '元';
    if (s.includes('明')) return '明';
    if (s.includes('清')) return '清';
    return s;
  },

  /* 先把 68 种原始体裁归为 14 类，再在卡片标签/详情里保留细分写法 */
  formOf(label){
    const s = String(label == null ? '' : label).trim();
    if (!s) return '散文';
    if (s.includes('楚辞')) return '楚辞';
    if (/杂剧|戏曲|曲词/.test(s)) return '戏曲';
    if (s.includes('散曲')) return '散曲';
    if (s.includes('题词')) return '散文'; // 《牡丹亭记题词》是序跋类散文
    if (s.includes('词')) return '词';
    if (s.includes('赋')) return '赋'; // 文赋、辞赋、赋
    if (s.includes('骈文')) return '骈文';
    if (s.includes('乐府')) return '乐府'; // 新乐府、乐府旧题、乐府·七言古诗等
    if (s.includes('歌行')) return '歌行';
    if (s.includes('绝句')) return '绝句'; // 五言/七言/六言绝句
    if (s.includes('律诗') || s.includes('排律')) return '律诗';
    if (/古诗|古体诗|叙事诗/.test(s)) return '古体诗';
    if (s === '铭') return '铭文';
    if (s.includes('楹联')) return '楹联';
    return '散文'; // 山水游记、寓言小品、史论、书信、祭文、赠序等
  }
};

/* 少数跨代诗人的归属，按其主要创作期或作品朝代归组 */
const POET_DYNASTY_GROUP = {
  wangmian: '元',      // 元末明初，作品《墨梅》《白梅》属元
  songlian: '明',      // 元末明初，明代开国文臣，《送东阳马生序》属明
  zhangdai: '明',      // 明末清初，作品多为明亡前后所记
  liqingzhao: '南宋'   // 两宋之交，主要词作写于南渡后
};

Object.values(WORKS).forEach(w => {
  w.dynastyGroup = TAXONOMY.dynastyOf(w.dynasty);
  w.formGroup = TAXONOMY.formOf(w.form);
});

POETS.forEach(p => {
  p.dynastyGroup = POET_DYNASTY_GROUP[p.id] || TAXONOMY.dynastyOf(p.dynasty);
});
