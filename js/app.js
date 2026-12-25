/* ============ 诗脉 · 应用逻辑 ============ */
(function(){
  'use strict';

  const app = document.getElementById('app');
  const nav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');

  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function poetById(id){ return POETS.find(p => p.id === id); }
  function workCount(){ return Object.keys(WORKS).length; }
  /* ---------- 插图（AI 生成 · 艺术再现） ---------- */
  function illusOf(kind, id){
    return (typeof ILLUSTRATIONS !== 'undefined' && ILLUSTRATIONS[kind] && ILLUSTRATIONS[kind][id]) || null;
  }

  /* ---------- 实体识别：把正文中的诗句与人名变成可点击节点 ---------- */
  const MATCHERS = buildMatchers();
  function escapeRe(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  const MATCH_RE = new RegExp(MATCHERS.map(m => escapeRe(m.key)).join('|'), 'g');

  function linkify(text){
    const s = String(text==null?'':text);
    if(!MATCHERS.length) return esc(s);
    let out = '', last = 0, m;
    MATCH_RE.lastIndex = 0;
    while((m = MATCH_RE.exec(s)) !== null){
      out += esc(s.slice(last, m.index));
      const hit = MATCHERS.find(x => x.key === m[0]);
      if(hit){
        const attr = hit.type === 'poem' ? 'data-poem' : 'data-person';
        const cls  = hit.type === 'poem' ? 'ent-poem' : 'ent-person';
        out += `<button class="entity ${cls}" ${attr}="${esc(hit.id)}" title="${hit.type==='poem'?'查看出处':'查看人物'}">${esc(m[0])}</button>`;
      } else {
        out += esc(m[0]);
      }
      last = m.index + m[0].length;
    }
    out += esc(s.slice(last));
    return out;
  }

  /* ---------- 原文全文与名句高亮 ----------
     名句来源：作品自带的 famous，以及正文里被标为可点击、指向本篇的诗句 */
  function famousFor(w){
    const set = new Set(w.famous || []);
    Object.keys(POEM_SOURCES).forEach(k => {
      const e = POEM_SOURCES[k];
      if(e.work !== w.id || /[《》]/.test(k)) return;
      // 一条诗句入口有时用省略号串起前后几段，拆开后逐段高亮，避免整条失效
      k.split(/…+|\.{3,}/).forEach(part => {
        const t = part.trim().replace(/^[，,。；;、]+/, '').replace(/[，,。；;、]+$/, '');
        if(t.length >= 4) set.add(t);
      });
    });
    return Array.from(set)
      .filter(s => w.original.some(l => l.includes(s)))
      .sort((a,b) => b.length - a.length);
  }
  /* 名句高亮按句读对齐：只划七个字不算一句，向两侧补到完整的分句 */
  const HL_SEP = '，,、；;。！？!?：:';
  const HL_END = '。！？!?；;';
  const HL_QUOTE = '「」『』“”"\'';
  function alignSentence(line, s, e, verse){
    const stopLeft = HL_SEP + HL_QUOTE;
    let a = s;
    while(a > 0 && stopLeft.indexOf(line[a-1]) === -1) a--;
    while(a < s && HL_QUOTE.indexOf(line[a]) !== -1) a++;
    let b = e;
    while(b < line.length && HL_END.indexOf(line[b]) === -1) b++;
    if(b < line.length) b++;
    const longProse = !verse && line.length > 26;
    const maxLen = longProse ? 18 : 40;
    const maxGrow = longProse ? 12 : 26;
    // 散文长句里的成语、短语不强行扩成整段，保持精炼的高亮
    if(b - a <= maxLen && (b - a) - (e - s) <= maxGrow) return [a, b];
    return [s, e];
  }
  function renderOriginalLines(w, cls){
    const famous = famousFor(w);
    const lineCls = cls === undefined ? 'poem-line' : cls;
    const verse = /诗|词|曲|歌行|乐府|绝句|律诗|小令|慢词|楚辞|吟|行|引|谣|散曲|带过曲/.test(w.form || '');
    return w.original.map(line => {
      const taken = [];
      famous.forEach(f => {
        let at = line.indexOf(f);
        while(at !== -1){
          if(!taken.some(t => at < t[1] && at + f.length > t[0])){ taken.push([at, at + f.length]); break; }
          at = line.indexOf(f, at + 1);
        }
      });
      const merged = [];
      taken.map(t => alignSentence(line, t[0], t[1], verse)).sort((a,b) => a[0] - b[0]).forEach(t => {
        const last = merged[merged.length - 1];
        if(last && t[0] < last[1]) last[1] = Math.max(last[1], t[1]);
        else merged.push(t.slice());
      });
      let html = '', last = 0;
      merged.forEach(t => {
        html += esc(line.slice(last, t[0])) + '<mark class="famous" title="传诵名句">' + esc(line.slice(t[0], t[1])) + '</mark>';
        last = t[1];
      });
      html += esc(line.slice(last));
      return `<div class="${lineCls}${merged.length ? ' has-famous' : ''}">${html}</div>`;
    }).join('');
  }

  /* ---------- 水墨插画 ---------- */
  function mountainArt(variant){
    const v = variant || 'hero';
    const id = 'm' + Math.random().toString(36).slice(2,8);
    if(v === 'poet'){
      return `<svg class="ink-art" viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="水墨远山插画">
        <defs>
          <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fbf9f3"/><stop offset="1" stop-color="#ece4d4"/>
          </linearGradient>
        </defs>
        <rect width="300" height="260" fill="url(#${id}a)"/>
        <circle cx="212" cy="72" r="30" fill="#e8d9c6" opacity=".75"/>
        <path d="M0 205 Q40 150 82 186 Q120 130 168 180 Q210 138 248 182 Q276 158 300 186 L300 260 L0 260 Z" fill="#cfc6b4" opacity=".55"/>
        <path d="M0 228 Q52 178 104 214 Q150 172 206 216 Q256 186 300 220 L300 260 L0 260 Z" fill="#a9a191" opacity=".45"/>
        <path d="M0 250 Q80 222 150 246 Q220 224 300 250 L300 260 L0 260 Z" fill="#6f6a5e" opacity=".32"/>
        <path d="M62 196 q6 -18 12 0 M74 200 q4 -12 8 0" stroke="#5f594d" stroke-width="1" fill="none" opacity=".4"/>
      </svg>`;
    }
    return `<svg class="scene-art" viewBox="0 0 700 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="水墨江山插画">
      <defs>
        <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbf9f3"/><stop offset="1" stop-color="#f0e9da"/>
        </linearGradient>
      </defs>
      <rect width="700" height="480" fill="url(#${id}b)"/>
      <circle cx="500" cy="120" r="50" fill="#e9d8c4" opacity=".6"/>
      <circle cx="500" cy="120" r="38" fill="#f4e9db" opacity=".7"/>
      <path d="M0 340 Q90 250 170 300 Q250 220 340 292 Q420 236 500 300 Q590 250 700 316 L700 480 L0 480 Z" fill="#d8cfbd" opacity=".45"/>
      <path d="M0 390 Q110 320 210 372 Q300 310 400 374 Q510 320 600 378 Q660 350 700 380 L700 480 L0 480 Z" fill="#b9b09d" opacity=".4"/>
      <path d="M0 440 Q140 396 280 436 Q420 400 560 440 Q640 420 700 442 L700 480 L0 480 Z" fill="#847c6c" opacity=".3"/>
      <g stroke="#6b6456" stroke-width="1.2" fill="none" opacity=".5">
        <path d="M120 430 q10 -34 20 0 M132 434 q8 -24 14 0"/>
        <path d="M560 442 q8 -28 16 0 M570 446 q6 -20 10 0"/>
      </g>
      <path d="M330 442 q30 -8 60 0" stroke="#6b6456" stroke-width="1" fill="none" opacity=".35"/>
      <path d="M356 438 l0 -22 l16 8 z" fill="#6b6456" opacity=".35"/>
    </svg>`;
  }

  /* ---------- 导航 ---------- */
  function renderNav(){
    nav.innerHTML = NAV.map(n => `<a href="#/${n.id}" data-nav="${n.id}">${esc(n.label)}</a>`).join('');
  }
  function updateNav(route){
    nav.querySelectorAll('a').forEach(a => {
      const id = a.getAttribute('data-nav');
      a.classList.toggle('active', id === route || (route === '' && id === 'home'));
    });
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
  }

  /* ---------- 页面：首页 ---------- */
  function viewHome(){
    const entries = [
      {num:'01', title:'从诗人进入', desc:'顺着一个人的一生，看他如何在际遇里写下诗句——先读懂人，再读懂诗。', href:'#/poets'},
      {num:'02', title:'从时代进入', desc:'诗文盛世里群星同台。看同一个时代，如何造就截然不同的命运与歌声。', href:'#/eras'},
      {num:'03', title:'从课文篇目进入', desc:'按朝代、体裁、季节、学段或意象（春天、树木、建筑）查找作品，直达逐篇精讲。', href:'#/works'}
    ];
    const featuredPoets = POETS.slice(0,3).map(p => poetCard(p)).join('');
    return `
      <section class="hero">
        <div class="wrap hero-inner">
          <div class="hero-text">
            <div class="eyebrow">古诗文学习图谱 · 从小学到大学</div>
            <h1 class="hero-title">读懂诗人，<br>再读他的<em>诗</em></h1>
            <p class="hero-desc">每一首古诗文都不是凭空而来。它长在一个人的经历里，长在一个时代的转折处。这里把诗人放回他的人生，让诗句重新有了来处；所有篇目都收完整原文，课本与传诵的名句用浅金底标出。正文里的诗句和人名都可以点开，像翻一本会互相牵连的辞典。</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/poets">开始读诗人 →</a>
              <a class="btn btn-ghost" href="#/works">浏览作品库</a>
            </div>
            <div class="hero-stats">
              <div><div class="num">${POETS.length}</div><div class="lbl">位诗人</div></div>
              <div><div class="num">${workCount()}</div><div class="lbl">篇作品精讲</div></div>
              <div><div class="num">${ERAS.length}</div><div class="lbl">个时代现场</div></div>
            </div>
          </div>
          <div class="hero-art">${mountainArt('hero')}</div>
        </div>
      </section>

      <section class="section wrap">
        <div class="eyebrow">三种读法</div>
        <h2 class="h-section">从哪里开始，由你决定</h2>
        <p class="section-lead">无论你是想认识一个人、一个时代，还是直接找课本里的那一篇，都能找到入口。</p>
        <div class="entries">
          ${entries.map(e => `<a class="entry-card" href="${e.href}">
            <div class="entry-num">${e.num}</div>
            <div class="entry-title">${esc(e.title)}</div>
            <div class="entry-desc">${esc(e.desc)}</div>
            <span class="entry-arrow">→</span>
          </a>`).join('')}
        </div>
      </section>

      <div class="divider"></div>

      <section class="section wrap">
        <div class="eyebrow">诗人谱</div>
        <h2 class="h-section">先认识他们，再读他们的诗</h2>
        <p class="section-lead">每一个人都有属于自己的人生线索。点开一位诗人，看他这一生走过的地方、遇见的事。</p>
        <div class="poet-grid">${featuredPoets}</div>
        <div style="margin-top:28px"><a class="btn" href="#/poets">查看全部诗人 →</a></div>
      </section>
    `;
  }

  function poetCard(p){
    const colorMap = {ink:'cinnabar',red:'cinnabar',blue:'jade',teal:'jade',gold:'gold',cinnabar:'cinnabar',jade:'jade'};
    const count = p.stages.reduce((n,s) => n + (s.works||[]).length, 0);
    const art = illusOf('poets', p.id);
    return `<a class="poet-card" href="#/poet/${p.id}">
      <div class="poet-card-top" style="background:var(--${colorMap[p.color]||'jade'}-soft)">
        ${art ? `<img class="poet-card-art" src="${esc(art.thumb || art.src)}" alt="" loading="lazy" decoding="async" width="320" height="200">` : mountainArt('poet')}
      </div>
      <div class="poet-card-content">
        <div class="poet-card-name">${esc(p.name)} <small>${esc(p.dynasty)}</small></div>
        <div class="poet-card-quote">${esc(p.quote)}</div>
        <div class="poet-card-foot">
          <span class="year">${esc(p.years)} · ${count} 篇作品</span>
          <span class="more">读他的一生 →</span>
        </div>
      </div>
    </a>`;
  }

  /* ---------- 页面：诗人谱 ---------- */
  function viewPoets(){
    let filter = 'all';
    const dynasties = ['all'].concat(TAXONOMY.dynasties.filter(d => POETS.some(p => p.dynastyGroup === d)));
    const countOf = d => d === 'all' ? POETS.length : POETS.filter(p => p.dynastyGroup === d).length;
    function html(){
      const list = filter === 'all' ? POETS : POETS.filter(p => p.dynastyGroup === filter);
      return `
        <section class="section-tight wrap">
          <div class="eyebrow">诗人谱</div>
          <h2 class="h-section">把诗人放回他们的人生</h2>
          <p class="section-lead">每个人都是一条独立的线索。沿着时间往前走，你会看到诗句是怎样从经历里一点点长出来的。</p>
          <div class="filter-bar">
            <div class="filter-group" id="dynastyFilter">
              <span class="filter-label">朝代</span>
              ${dynasties.map(d => `<button class="chip ${d===filter?'active':''}" data-filter="${esc(d)}">${d==='all'?'全部':esc(d)}<span class="chip-count">${countOf(d)}</span></button>`).join('')}
            </div>
          </div>
          <div class="poet-grid" id="poetGrid">${list.map(poetCard).join('')}</div>
        </section>`;
    }
    function bindPoetFilter(){
      document.getElementById('dynastyFilter').addEventListener('click', e => {
        const b = e.target.closest('[data-filter]');
        if(!b) return;
        filter = b.getAttribute('data-filter');
        app.innerHTML = html();
        bindPoetFilter();
      });
    }
    app.innerHTML = html();
    bindPoetFilter();
  }

  /* ---------- 页面：诗人生平 ---------- */
  function viewPoet(id){
    const p = poetById(id);
    if(!p) return viewNotFound();
    const portrait = illusOf('poets', id);
    const stagesHtml = p.stages.map((s,i) => {
      const hasWorks = (s.works||[]).length > 0;
      const hasDetail = Array.isArray(s.detail) && s.detail.length > 0;
      return `<div class="stage ${hasWorks?'highlight':''}">
        <div class="stage-year">${esc(s.year)}<div class="stage-age">${esc(s.age||'')}</div></div>
        <div class="stage-node"></div>
        <div class="stage-body">
          <div class="stage-title">${esc(s.title)}<span class="stage-mood">${esc(s.mood)}</span></div>
          <div class="stage-event">${linkify(s.event)}</div>
          ${hasDetail ? `<div class="stage-detail">${s.detail.map(d => `<p>${linkify(d)}</p>`).join('')}</div>` : ''}
          ${s.insight ? `<div class="stage-insight"><span class="si-mark">转折</span>${linkify(s.insight)}</div>` : ''}
          ${hasWorks ? `<div class="stage-works">${s.works.map(w => {
            const wk = WORKS[w];
            return wk ? `<button class="work-pill" data-work="${w}">${esc(wk.title)}</button>` : '';
          }).join('')}</div>` : ''}
        </div>
      </div>`;
    }).join('');
    const linked = new Set();
    p.stages.forEach(s => (s.works||[]).forEach(x => linked.add(x)));
    const extra = Object.values(WORKS).filter(w => w.poetId === id && !linked.has(w.id));
    const extraHtml = extra.length ? `
      <section class="section wrap">
        <div class="eyebrow">其余作品</div>
        <h2 class="h-section">时间线之外，他也写过这些</h2>
        <p class="section-lead">正文里出现的诗句，同样可以点开读完整原文与解读。共 ${extra.length} 篇。</p>
        <div class="poet-extra-works">${extra.map(w => `<button class="work-pill" data-work="${w.id}">${esc(w.title)}</button>`).join('')}</div>
      </section>` : '';
    return `
      <section class="poet-hero">
        <div class="wrap poet-hero-inner">
          <div>
            <a class="back-link" href="#/poets">← 返回诗人谱</a>
            <div class="eyebrow">${esc(p.dynasty)} · ${esc(p.years)}</div>
            <h1 class="poet-hero-name">${esc(p.name)}</h1>
            <div class="poet-hero-zi">${esc(p.zi)} · ${esc(p.birthplace)}</div>
            <div class="poet-hero-quote">${linkify(p.quote)}</div>
            <div class="poet-hero-bio">${linkify(p.bio)}</div>
            <div class="poet-hero-tags">${p.tags.map(t => `<span class="tag jade">${esc(t)}</span>`).join('')}</div>
          </div>
          <div class="poet-hero-art">
            ${portrait ? `<img class="poet-portrait" src="${esc(portrait.src)}" alt="${esc(portrait.alt || (p.name + '画像'))}" width="1280" height="800" decoding="async">` : mountainArt('poet')}
            ${portrait ? '<span class="poet-portrait-note">AI 生成 · 艺术再现</span>' : ''}
          </div>
        </div>
      </section>
      <section class="section wrap">
        <div class="eyebrow">一生时间线</div>
        <h2 class="h-section">诗，是人生的回声</h2>
        <p class="section-lead">沿着时间读下去：每一段际遇、一种心境，都对应着他写下的诗句。标红的节点有作品可以直接点开。</p>
        <div class="timeline">${stagesHtml}</div>
      </section>
      ${extraHtml}
    `;
  }

  /* ---------- 页面：时代现场 ---------- */
  function viewEras(){
    const cards = ERAS.map(e => {
      const poets = e.poetIds.map(id => poetById(id)).filter(Boolean);
      return `<article class="era-card">
        <div class="era-year" style="color:var(--${e.color})">${esc(e.years)}</div>
        <h3 class="era-name">${esc(e.name)}</h3>
        <div class="era-sub">${linkify(e.subtitle)}</div>
        <p class="era-desc">${linkify(e.desc)}</p>
        <div class="era-poets">${poets.map(p => `<a class="tag" href="#/poet/${p.id}" style="color:var(--${e.color});border-color:var(--line)">${esc(p.name)} ↗</a>`).join('')}</div>
        <div class="era-contrast">${linkify(e.contrast)}</div>
      </article>`;
    }).join('');
    return `
      <section class="section-tight wrap">
        <div class="eyebrow">时代现场</div>
        <h2 class="h-section">当一个时代，遇见一群诗人</h2>
        <p class="section-lead">诗文盛世里，从不是一个人的独角戏。同一片天空下，有人纵酒，有人忧国，有人至死不肯放下——把他们放在一起看，才看得懂那个时代。</p>
        <div class="era-grid">${cards}</div>
      </section>
      <section class="section-tight wrap">
        <div class="divider" style="margin-bottom:36px"></div>
        <h2 class="h-section" style="font-size:26px">同台，意味着互相照亮</h2>
        <p class="section-lead" style="margin-bottom:0">从《诗经》的关雎与汉乐府，到屈原、曹操、陶渊明，再到盛唐群星、中唐韩柳、晚唐小李杜、北宋文章大家、两宋之交的李清照、南宋的陆游辛弃疾与姜夔，元代的关汉卿、马致远与张养浩，明代的宋濂、于谦、归有光、汤显祖，以及清代诸家——他们彼此未必时时相见，却共享同一个时代的命题：一个读书人该如何面对自己的命运。把这些名字放在一起，答案就变得清楚了。</p>
      </section>
    `;
  }

  /* ---------- 页面：作品库 ---------- */
  function viewWorks(){
    const state = {dynasty:'all', form:'all', season:'all', school:'all', q:''};
    const workList = Object.values(WORKS);
    const dynasties = ['all'].concat(TAXONOMY.dynasties.filter(d => workList.some(w => w.dynastyGroup === d)));
    const forms = ['all'].concat(TAXONOMY.forms.filter(f => workList.some(w => w.formGroup === f)));
    const seasons = ['all'].concat(SEASONS.filter(s => workList.some(w => (w.seasons || []).includes(s))));
    const schoolOrder = ['小学', '初中', '高中', '大学'];
    const schools = ['all'].concat(schoolOrder.filter(s => workList.some(w => w.school === s))
      .concat(workList.map(w => w.school).filter((s, i, a) => s && a.indexOf(s) === i && !schoolOrder.includes(s))));

    /* 搜索口径：篇名、主题、诗人、原文 + 季节（含「春天/秋季」等同义写法）+ 意象标签（树木/建筑等） */
    function searchText(w){
      const p = poetById(w.poetId);
      const seasonText = (w.seasons || []).map(s => (SEASON_WORDS[s] || [s]).join(' ')).join(' ');
      return [w.title, w.theme, w.original.join(''), p ? p.name : '', seasonText, (w.tags || []).join(' ')].join(' ');
    }
    /* skip 传某个筛选维度时，忽略该维度自身的选择，用于计算每个选项在当前其他条件下的可选数量 */
    function matches(w, skip){
      if(skip !== 'dynasty' && state.dynasty !== 'all' && w.dynastyGroup !== state.dynasty) return false;
      if(skip !== 'form' && state.form !== 'all' && w.formGroup !== state.form) return false;
      if(skip !== 'season' && state.season !== 'all' && !(w.seasons || []).includes(state.season)) return false;
      if(skip !== 'school' && state.school !== 'all' && w.school !== state.school) return false;
      if(state.q && searchText(w).indexOf(state.q) === -1) return false;
      return true;
    }
    function matchesValue(w, key, value){
      if(value === 'all') return true;
      if(key === 'dynasty') return w.dynastyGroup === value;
      if(key === 'form') return w.formGroup === value;
      if(key === 'season') return (w.seasons || []).includes(value);
      if(key === 'school') return w.school === value;
      return true;
    }
    function countFor(key, value){
      return workList.filter(w => matches(w, key) && matchesValue(w, key, value)).length;
    }
    function filtered(){
      return workList.filter(w => matches(w));
    }
    function group(title, key, values){
      return `<div class="filter-group" data-group="${key}"><span class="filter-label">${title}</span>${
        values.map(v => `<button class="chip" type="button" data-key="${key}" data-value="${esc(v)}">${v==='all'?'全部':esc(v)}<span class="chip-count"></span></button>`).join('')
      }</div>`;
    }
    function buildGrid(){
      const list = filtered();
      if(!list.length) return '<div class="empty">没有找到符合条件的作品，试试调整筛选条件。</div>';
      return '<div class="works-grid">' + list.map(w => {
        const p = poetById(w.poetId);
        return `<button class="work-card" data-work="${w.id}" style="text-align:left;width:100%">
          <div class="work-card-title">${esc(w.title)}</div>
          <div class="work-card-poet">${esc(p?p.name:'')} · ${esc(w.dynasty)} · ${esc(w.year)}</div>
          <div class="work-card-excerpt">${esc(w.original[0])}</div>
          <div class="work-card-foot">
            <span class="tag">${esc(w.form)}</span>
            <span class="tag jade">${esc(w.school)}</span>
            <span class="tag">${esc(w.theme)}</span>
          </div>
        </button>`;
      }).join('') + '</div>';
    }
    function updateChips(){
      document.querySelectorAll('#workFilters .chip[data-key]').forEach(btn => {
        const key = btn.getAttribute('data-key');
        const val = btn.getAttribute('data-value');
        const n = countFor(key, val);
        const active = state[key] === val;
        btn.classList.toggle('active', active);
        btn.disabled = n === 0 && !active; // 当前组合下无结果的选项置灰不可点，避免点出空页
        btn.querySelector('.chip-count').textContent = n;
      });
      const reset = document.getElementById('workReset');
      const dirty = state.dynasty !== 'all' || state.form !== 'all' || state.season !== 'all' || state.school !== 'all' || !!state.q;
      reset.hidden = !dirty;
      reset.textContent = dirty ? `清除筛选（${filtered().length} 篇）` : '清除筛选';
    }
    function refresh(){
      document.getElementById('workResults').innerHTML = buildGrid();
      updateChips();
    }
    function html(){
      return `
        <section class="section-tight wrap">
          <div class="eyebrow">作品库</div>
          <h2 class="h-section">课本里的每一篇，都有来处</h2>
          <p class="section-lead">按朝代、体裁、季节、学段筛选，或直接搜索意象（如 春天、树木、建筑），找到你要读的那一篇。共收录 ${workCount()} 篇精讲，一律为完整原文，名句高亮标出。</p>
          <div class="filter-bar" id="workFilters">
            <div class="filter-search-row">
              <div class="search-box">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
                <input id="workSearch" type="search" placeholder="搜索作品、诗人、季节或意象（如 春天 / 树木 / 建筑）" value="${esc(state.q)}">
              </div>
              <button class="chip chip-reset" id="workReset" type="button" hidden>清除筛选</button>
            </div>
            ${group('朝代','dynasty',dynasties)}
            ${group('体裁','form',forms)}
            ${group('季节','season',seasons)}
            ${group('学段','school',schools)}
          </div>
          <div id="workResults">${buildGrid()}</div>
        </section>`;
    }
    app.innerHTML = html();
    updateChips();
    document.getElementById('workFilters').addEventListener('click', e => {
      const b = e.target.closest('.chip[data-key]');
      if(!b || b.disabled) return;
      state[b.getAttribute('data-key')] = b.getAttribute('data-value');
      refresh();
    });
    document.getElementById('workReset').addEventListener('click', () => {
      state.dynasty = 'all';
      state.form = 'all';
      state.season = 'all';
      state.school = 'all';
      state.q = '';
      document.getElementById('workSearch').value = '';
      refresh();
    });
    document.getElementById('workSearch').addEventListener('input', e => {
      state.q = e.target.value.trim();
      refresh();
    });
  }

  /* 作品里的季节与意象标签（季节已单独显示，这里只列意象；最多展示 10 个，其余折叠） */
  function tagLine(w){
    const tags = w.tags || [];
    if(!tags.length) return '';
    const shown = tags.slice(0, 10).map(t => `<span class="tag-soft">${esc(t)}</span>`).join('');
    const more = tags.length > 10 ? `<span class="tag-soft muted">+${tags.length - 10}</span>` : '';
    return `<div class="entity-tags-line"><span class="filter-label">意象</span>${shown}${more}</div>`;
  }

  /* ---------- 页面：作品详情 ---------- */
  function viewWork(id){
    const w = WORKS[id];
    if(!w) return viewNotFound();
    const p = poetById(w.poetId);
    const keys = Object.keys(WORKS);
    const idx = keys.indexOf(id);
    const next = WORKS[keys[(idx+1) % keys.length]];
    const nextPoet = poetById(next.poetId);
    return `
      <div class="wrap work-detail">
        <div class="detail-hero">
          <a class="back-link" style="display:inline-flex;margin-bottom:20px" href="#/poet/${p.id}">← 返回${esc(p.name)}的生平</a>
          <div class="detail-kicker">${esc(p.name)} · ${esc(w.dynasty)} · ${esc(w.year)} · ${esc(w.stage)}</div>
          <h1 class="detail-title">${esc(w.title)}</h1>
          <div class="detail-tags">
            <span class="tag cinnabar">${esc(w.form)}</span>
            <span class="tag jade">${esc(w.theme)}</span>
            <span class="tag gold">${esc(w.school)}</span>
            ${(w.seasons || []).map(s => `<span class="tag">${esc(s)}季</span>`).join('')}
          </div>
          ${tagLine(w)}
        </div>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">1</div><h3>原文</h3><span class="hint">全文诵读 · 浅金底为传诵名句</span></div>
          <div class="poem-original">${renderOriginalLines(w)}</div>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">2</div><h3>释义</h3><span class="hint">这首诗在说什么</span></div>
          <div class="notes-grid" style="margin-bottom:20px">${w.notes.map(n => `<div class="note"><div class="note-term">${esc(n[0])}</div><div class="note-desc">${linkify(n[1])}</div></div>`).join('')}</div>
          <p class="prose">${linkify(w.translation)}</p>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">3</div><h3>人物故事</h3><span class="hint">写这首诗的人，当时在经历什么</span></div>
          <div class="story-card"><p class="prose">${linkify(w.story)}</p></div>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">4</div><h3>创作背景</h3><span class="hint">这一年，发生了什么</span></div>
          <p class="prose">${linkify(w.background)}</p>
        </section>

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">5</div><h3>为什么会有这首</h3><span class="hint">把人和时代串起来</span></div>
          <div class="why-card"><p class="prose">${linkify(w.why)}</p></div>
        </section>

        ${w.video ? `<section class="detail-section">
          <div class="detail-heading"><div class="detail-num">6</div><h3>延伸视频</h3></div>
          <a class="video-card" href="${esc(w.video)}" target="_blank" rel="noopener noreferrer">
            <div class="video-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
            <div><div class="video-title">${esc(w.videoLabel||'相关讲解视频')}</div><div class="video-sub">微信视频号 · 点击前往观看</div></div>
            <span style="margin-left:auto;color:var(--ink-3)">↗</span>
          </a>
        </section>` : ''}

        <section class="detail-section">
          <div class="detail-heading"><div class="detail-num">→</div><h3>继续读</h3></div>
          <a class="next-work" href="#/work/${next.id}">
            <div><div class="next-work-title">${esc(next.title)}</div><div class="next-work-sub">${esc(nextPoet?nextPoet.name:'')} · ${esc(next.dynasty)}</div></div>
            <span style="color:var(--cinnabar);font-size:20px">→</span>
          </a>
        </section>
      </div>
    `;
  }

  /* ---------- 页面：关于 ---------- */
  function viewAbout(){
    return `
      <section class="section wrap">
        <div class="eyebrow">关于诗脉</div>
        <h2 class="h-section">为什么要把诗人放在前面</h2>
        <p class="section-lead">我们背过很多诗，却常常不知道它为什么被写出来。一旦知道作者是在怎样的处境里写下某个句子，那些字就不再是考点，而是一个活人的心声。</p>
        <div class="about-grid">
          <div class="about-card"><div class="about-card-num">01</div><h3>先读人，再读诗</h3><p>每位诗人有独立的一生时间线。顺着际遇与心境往下读，作品自然出现在它该出现的位置。</p></div>
          <div class="about-card"><div class="about-card-num">02</div><h3>把诗放回现场</h3><p>原文、释义、人物故事、创作背景、"为什么会有这首"——五层递进，回答从"什么意思"到"为何而来"。</p></div>
          <div class="about-card"><div class="about-card-num">03</div><h3>让诗人们同台</h3><p>诗文盛世从不是独角戏。时代现场把同代诗人并置，看见他们共同的命题与不同的回答。</p></div>
        </div>
      </section>
      <section class="section-tight wrap">
        <div class="divider"></div>
        <p class="muted" style="font-size:13px;margin-top:28px;line-height:2">
          本站为公开学习平台，内容持续补充中。当前收录 ${POETS.length} 位诗人、${workCount()} 篇作品、${ERAS.length} 个时代现场。
          诗文原文以通行版本为准，释义与讲解为学习参考，如有出入欢迎指正。
        </p>
      </section>
    `;
  }

  function viewNotFound(){
    return `<section class="section wrap"><div class="empty">这个页面不存在。<a href="#/home" style="color:var(--cinnabar);margin-left:8px">回到首页</a></div></section>`;
  }

  /* ---------- 作品抽屉 ---------- */
  const drawer = document.getElementById('workDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const drawerContent = document.getElementById('drawerContent');

  function drawerHtml(w){
    const p = poetById(w.poetId);
    return `
      <div class="drawer-top">
        <span class="dt-label">作品解读</span>
        <button class="drawer-close" id="drawerClose" aria-label="关闭">×</button>
      </div>
      <div class="drawer-hero">
        <div class="drawer-hero-kicker"><a href="#/poet/${p.id}" data-close-drawer>${esc(p.name)}</a> · ${esc(w.dynasty)} · ${esc(w.year)} · ${esc(w.stage)}</div>
        <h2 class="drawer-title" id="drawerTitle">${esc(w.title)}</h2>
        <div class="drawer-tags">
          <span class="tag cinnabar">${esc(w.form)}</span>
          <span class="tag jade">${esc(w.theme)}</span>
          <span class="tag gold">${esc(w.school)}</span>
          ${(w.seasons || []).map(s => `<span class="tag">${esc(s)}季</span>`).join('')}
        </div>
        ${tagLine(w)}
      </div>
      <div class="drawer-body">
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">1</div><h4>原文</h4><span class="hint">全文诵读 · 浅金底为传诵名句</span></div>
          <div class="d-poem">${renderOriginalLines(w)}</div>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">2</div><h4>释义</h4><span class="hint">这首诗在说什么</span></div>
          <div class="d-notes">${w.notes.map(n => `<div class="d-note"><div class="term">${esc(n[0])}</div><div class="desc">${linkify(n[1])}</div></div>`).join('')}</div>
          <p class="d-prose">${linkify(w.translation)}</p>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">3</div><h4>人物故事</h4><span class="hint">写这首诗时，他在经历什么</span></div>
          <div class="d-story"><p class="d-prose">${linkify(w.story)}</p></div>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">4</div><h4>创作背景</h4><span class="hint">这一年，发生了什么</span></div>
          <p class="d-prose">${linkify(w.background)}</p>
        </section>
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">5</div><h4>为什么会有这首</h4><span class="hint">把人和时代串起来</span></div>
          <div class="d-why"><p class="d-prose">${linkify(w.why)}</p></div>
        </section>
        ${w.video ? `<section class="dsec">
          <div class="dsec-head"><div class="dsec-num">6</div><h4>延伸视频</h4></div>
          <a class="d-video" href="${esc(w.video)}" target="_blank" rel="noopener noreferrer">
            <div class="vi"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
            <div><div class="vt">${esc(w.videoLabel||'相关讲解视频')}</div><div class="vs">微信视频号 · 点击前往观看</div></div>
            <span style="margin-left:auto;color:var(--ink-3)">↗</span>
          </a>
        </section>` : ''}
      </div>`;
  }

  /* ---------- 实体弹窗：诗词出处卡 / 人物简介卡 ---------- */
  function personById(id){ return PERSONS.find(p => p.id === id); }
  function personByName(name){ return PERSONS.find(p => p.name === name || (p.aliases||[]).indexOf(name) !== -1); }
  function poemsByPoet(name){
    return Object.keys(POEM_SOURCES).filter(k => {
      const e = POEM_SOURCES[k];
      return e.poet === name || (e.work && WORKS[e.work] && poetById(WORKS[e.work].poetId) && poetById(WORKS[e.work].poetId).name === name);
    });
  }

  function entityTop(label){
    return `<div class="drawer-top">
      <span class="dt-label">${label}</span>
      <button class="drawer-close" id="drawerClose" aria-label="关闭">×</button>
    </div>`;
  }

  function entityPoemHtml(key){
    const e = POEM_SOURCES[key];
    if(!e) return '';
    let title, meta, body, actions = '';
    if(e.work){
      const w = WORKS[e.work];
      title = w.title;
      meta = `${poetById(w.poetId).name} · ${w.dynasty} · ${w.year} · ${w.form}`;
      body = `<div class="ep-lines">${renderOriginalLines(w, '')}</div>`;
      actions = `<button class="ent-primary" data-work="${e.work}">查看完整解读 →</button>`;
    } else {
      title = e.title;
      meta = `${e.poet} · ${e.dynasty} · ${e.year} · ${e.form}`;
      body = `<div class="ep-lines">${e.lines.map(l => `<div>${esc(l)}</div>`).join('')}</div>
        <div class="ep-source"><span class="ep-source-mark">出处</span>${linkify(e.source)}</div>`;
      const person = personByName(e.poet);
      if(person) actions += `<button class="ent-secondary" data-person="${esc(person.id)}">认识${esc(person.name)} →</button>`;
    }
    // 图谱关联：同一作者的其他诗句
    const poetName = e.poet || (WORKS[e.work] && poetById(WORKS[e.work].poetId) ? poetById(WORKS[e.work].poetId).name : '');
    const seen = new Set();
    const related = [];
    poemsByPoet(poetName).filter(k => k !== key).forEach(k => {
      const pe = POEM_SOURCES[k];
      const label = pe.work ? WORKS[pe.work].title : pe.title;
      if(seen.has(label)) return;
      seen.add(label);
      related.push({ key:k, label });
    });
    const relList = related.slice(0,5);
    const relHtml = relList.length ? `<section class="dsec">
      <div class="dsec-head"><div class="dsec-num">◇</div><h4>${esc(poetName)}的其他诗句</h4></div>
      <div class="ent-chips">${relList.map(r => `<button class="ent-chip" data-poem="${esc(r.key)}">${esc(r.label)}</button>`).join('')}</div>
    </section>` : '';
    return `${entityTop('诗词出处')}
      <div class="drawer-hero">
        <div class="drawer-hero-kicker">诗文图谱 · 出处</div>
        <h2 class="drawer-title" id="drawerTitle">${esc(title)}</h2>
        <div class="ep-meta">${esc(meta)}</div>
      </div>
      <div class="drawer-body">
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">1</div><h4>原文</h4></div>
          ${body}
        </section>
        <div class="ent-actions">${actions}</div>
        ${relHtml}
      </div>`;
  }

  function entityPersonHtml(id){
    const p = personById(id);
    if(!p) return '';
    const avatar = illusOf('persons', id) || illusOf('poets', id);
    const related = (p.related||[]).map(personById).filter(Boolean);
    const relHtml = related.length ? `<section class="dsec">
      <div class="dsec-head"><div class="dsec-num">◇</div><h4>相关人物</h4><span class="hint">点名字继续跳转</span></div>
      <div class="ent-chips">${related.map(r => `<button class="ent-chip" data-person="${esc(r.id)}">${esc(r.name)}</button>`).join('')}</div>
    </section>` : '';
    const hisWorks = Object.values(WORKS).filter(w => {
      const po = poetById(w.poetId);
      return po && (po.name === p.name || (p.aliases||[]).indexOf(po.name) !== -1);
    });
    const workHtml = hisWorks.length ? `<section class="dsec">
      <div class="dsec-head"><div class="dsec-num">2</div><h4>相关作品</h4></div>
      <div class="ent-chips">${hisWorks.map(w => `<button class="ent-chip" data-work="${w.id}">${esc(w.title)}</button>`).join('')}</div>
    </section>` : '';
    const enter = p.poetId ? `<a class="ent-primary" href="#/poet/${p.poetId}" data-close-drawer>进入${esc(p.name)}的生平时间线 →</a>` : '';
    return `${entityTop('人物简介')}
      <div class="drawer-hero">
        ${avatar ? `<img class="drawer-avatar" src="${esc(avatar.thumb || avatar.src)}" alt="${esc(p.name)}画像（AI 生成 · 艺术再现）" width="320" height="200" loading="lazy" decoding="async">` : ''}
        <div class="drawer-hero-kicker">人物图谱 · ${esc(p.dynasty)}</div>
        <h2 class="drawer-title" id="drawerTitle">${esc(p.name)}</h2>
        <div class="ep-meta">${esc(p.role)}</div>
      </div>
      <div class="drawer-body">
        <section class="dsec">
          <div class="dsec-head"><div class="dsec-num">1</div><h4>简介</h4></div>
          <p class="d-prose">${linkify(p.bio)}</p>
          ${enter ? `<div class="ent-actions">${enter}</div>` : `<div class="ep-note">此人在本站暂无独立生平线。</div>`}
        </section>
        ${workHtml}
        ${relHtml}
      </div>`;
  }

  function openEntity(type, id){
    const html = type === 'poem' ? entityPoemHtml(id) : entityPersonHtml(id);
    if(!html) return;
    drawerContent.innerHTML = html;
    drawer.classList.add('open');
    overlay.classList.add('show');
    drawer.setAttribute('aria-hidden','false');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    drawer.scrollTop = 0;
    const closeBtn = document.getElementById('drawerClose');
    if(closeBtn) closeBtn.focus();
  }

  function openWork(id){
    const w = WORKS[id];
    if(!w) return;
    drawerContent.innerHTML = drawerHtml(w);
    drawer.classList.add('open');
    overlay.classList.add('show');
    drawer.setAttribute('aria-hidden','false');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    drawer.scrollTop = 0;
    const closeBtn = document.getElementById('drawerClose');
    if(closeBtn) closeBtn.focus();
  }
  function closeDrawer(){
    drawer.classList.remove('open');
    overlay.classList.remove('show');
    drawer.setAttribute('aria-hidden','true');
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', e => {
    if(e.target.closest('#drawerClose')) { closeDrawer(); return; }
    if(e.target.closest('[data-close-drawer]')) closeDrawer();
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeDrawer(); });
  document.addEventListener('click', e => {
    const poem = e.target.closest('[data-poem]');
    if(poem){ e.preventDefault(); openEntity('poem', poem.getAttribute('data-poem')); return; }
    const person = e.target.closest('[data-person]');
    if(person){ e.preventDefault(); openEntity('person', person.getAttribute('data-person')); return; }
    const trigger = e.target.closest('[data-work]');
    if(trigger){ e.preventDefault(); openWork(trigger.getAttribute('data-work')); }
  });

  /* ---------- 路由 ---------- */
  function router(){
    const hash = location.hash.replace(/^#\/?/, '');
    const parts = hash.split('/');
    const route = parts[0] || 'home';
    switch(route){
      case 'home': app.innerHTML = viewHome(); break;
      case 'poets': viewPoets(); break;
      case 'poet': app.innerHTML = viewPoet(parts[1]); break;
      case 'eras': app.innerHTML = viewEras(); break;
      case 'works': viewWorks(); break;
      case 'work': app.innerHTML = viewWork(parts[1]); break;
      case 'about': app.innerHTML = viewAbout(); break;
      default: app.innerHTML = viewNotFound();
    }
    updateNav(route);
    window.scrollTo({top:0, behavior:'instant'});
  }

  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  window.addEventListener('hashchange', router);
  renderNav();
  router();
})();
