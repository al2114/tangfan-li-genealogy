/* Map · 地图, place-name hover previews and pinyin tips.
   Uses window.MAP_DATA (map-data.js), window.PLACES (places.js) and the page's lang / t() / bi(). */
(function () {
  const D = window.MAP_DATA, P = window.PLACES;
  if (!D || !P) return;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = () => (typeof lang !== 'undefined' ? lang : 'en');
  const T = v => (typeof v === 'string' ? v : v[L()] || v.en);
  const note = p => { const [en, zh] = p[6].split('||').map(s => s.trim()); return L() === 'zh' ? zh : en; };

  /* ---------- pinyin (pinyin-pro, loaded from the CDN; tips work without it, just no pinyin) ---------- */
  const pyCache = new Map();
  window.toPinyin = function (text) {
    if (!window.pinyinPro || !text) return '';
    if (pyCache.has(text)) return pyCache.get(text);
    let out = '';
    try { out = window.pinyinPro.pinyin(text, { toneType: 'symbol', nonZh: 'consecutive' }); } catch (e) { out = ''; }
    pyCache.set(text, out); return out;
  };
  const pyScript = document.createElement('script');
  pyScript.src = 'https://cdn.jsdelivr.net/npm/pinyin-pro@3.29.5/dist/index.js';
  pyScript.onload = () => { pyCache.clear(); if (window.renderTree) window.renderTree(); };
  document.head.appendChild(pyScript);

  /* ---------- projection and base layers ---------- */
  const KX = Math.cos(30 * Math.PI / 180);
  const proj = (lon, lat) => [(lon - 108) * KX * 100, (35 - lat) * 100];
  const path = (a, close) => { let d = ''; for (let i = 0; i < a.length; i += 2) { const [x, y] = proj(a[i], a[i + 1]); d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } return d + (close ? 'Z' : ''); };
  const PROV_EN = { '湖南省': 'HUNAN', '湖北省': 'HUBEI', '江西省': 'JIANGXI', '陕西省': 'SHAANXI', '河南省': 'HENAN', '安徽省': 'ANHUI', '重庆市': 'CHONGQING', '贵州省': 'GUIZHOU', '广东省': 'GUANGDONG', '四川省': 'SICHUAN', '福建省': 'FUJIAN', '浙江省': 'ZHEJIANG', '广西壮族自治区': 'GUANGXI', '江苏省': 'JIANGSU', '山西省': 'SHANXI', '甘肃省': 'GANSU' };
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.setAttribute('aria-hidden', 'true');
  defs.style.position = 'absolute';
  defs.innerHTML = '<defs>'
    + '<g id="mBase">' + D.provinces.map(p => `<path class="m-prov" d="${p.r.map(r => path(r, true)).join('')}"/>`).join('')
    + D.lakes.map(l => `<path class="m-lake" d="${l.r.map(r => path(r, true)).join('')}"/>`).join('')
    + D.rivers.map(r => `<path class="m-river${(r.s ?? 9) <= 3 ? ' major' : ''}" d="${r.l.map(l => path(l)).join('')}"/>`).join('') + '</g>'
    + '<g id="mCounties">' + D.counties.map(c => `<path class="m-cty" d="${c.r.map(r => path(r, true)).join('')}"/>`).join('') + '</g>'
    + ['common', 'hubei', 'jiangxi'].map(k => `<marker id="mArrow-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="m-arrow ${k}" d="M0,0L10,5L0,10Z"/></marker>`).join('')
    + '</defs>';
  document.body.appendChild(defs);
  const ROUTES = {
    common: { stops: ['changan', { ll: [112.9, 31.1], label: bi('Hubei?', '湖湘？'), title: bi('Clan accounts say the flight passed through Hubei/Hunan (湖湘) before Jiangxi; where is not recorded, so this point is only indicative.', '族中记载称其先经湖湘再入江西，具体地点未载，此点仅示意。') }, 'modao'], label: bi('904–930: Chang’an → via Hubei (place not recorded) → Jianchang county in Nankang (南康建邑) → Modao', '904—930年：长安 → 途经湖湘（地点未载）→ 南康建昌 → 磨刀') },
    jiangxi: { stops: ['guitang', 'tangfan'], label: bi('Family record, c. 980–1000: 李軿’s sons 汝善 and 汝亮, Guitang → Tangfan', '本族所记，约980—1000年：李軿之子汝善、汝亮，桂堂 → 汤畈') },
    hubei: { stops: ['modao', 'wuning', 'jiayu'], label: bi('Cousin line: 李辂’s descendants to Jiayu Lake-West, whose generation count Tangfan shares', '宗亲一支：李辂后裔迁嘉鱼湖西，汤畈与其计代相同') }
  };
  const provLabels = D.provinces.filter(p => p.c && p.c[0] > D.bbox[0] && p.c[0] < D.bbox[2] && p.c[1] > D.bbox[1] && p.c[1] < D.bbox[3]);

  const VIEWS = {
    region: [108.4, 26.9, 117.2, 34.8],
    linxiang: [112.55, 28.5, 114.25, 30.15],
    jiangxi: [114.2, 27.2, 117.0, 30.0]
  };
  const box = (b) => { const [x1, y1] = proj(b[0], b[3]), [x2, y2] = proj(b[2], b[1]); return [x1, y1, x2 - x1, y2 - y1]; };
  const around = (lon, lat, w) => [lon - w / 2, lat - w * 0.33, lon + w / 2, lat + w * 0.33];
  const inside = (b, lon, lat) => lon > b[0] && lon < b[2] && lat > b[1] && lat < b[3];
  // Markers grow as you zoom in (gently, and capped so they don't swamp the map); labels grow less.
  const REGION_W = box(VIEWS.region)[2], MARK_MAX = 2.2;
  const markScale = w => Math.min(MARK_MAX, Math.max(1, Math.pow(REGION_W / w, 0.35)));

  function layers(vb, opts) {
    const k = vb[2] / (opts.px || 800); // map units per pixel
    const z = opts.mini ? 1 : markScale(vb[2]), km = k * z, kt = k * Math.sqrt(z); // marker and text units
    const close = vb[2] < 260;
    let s = `<use href="#mBase"/>${close ? '<use href="#mCounties"/>' : ''}`;
    const u = k; // map units per pixel (the loop below reuses k for the route key)
    if (opts.routes) for (const [k, r] of Object.entries(ROUTES)) {
      const at = st => (typeof st === 'string' ? proj(P[st][0], P[st][1]) : proj(st.ll[0], st.ll[1]));
      const d = r.stops.map((st, i) => { const [x, y] = at(st); return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }).join('');
      s += `<path class="m-route ${k}" d="${d}"${close ? '' : ` marker-end="url(#mArrow-${k})"`}/>`;
      for (const st of r.stops) if (typeof st !== 'string') { const [x, y] = at(st); s += `<g class="m-way ${k}"><title>${esc(T(st.title))}</title><circle cx="${x}" cy="${y}" r="${6 * km}" style="stroke-width:${1.6 * km}px"/><text x="${x + 6 * km + 3 * kt}" y="${y + 4 * kt}" style="font-size:${11 * kt}px;stroke-width:${3 * kt}px">${esc(T(st.label))}</text></g>`; }
    }
    if (!opts.mini) s += provLabels.map(p => { const [x, y] = proj(p.c[0], p.c[1]); return `<text class="m-provlabel" x="${x}" y="${y}" style="font-size:${11 * k}px">${esc(L() === 'zh' ? p.n : (PROV_EN[p.n] || p.n))}</text>`; }).join('');
    for (const [key, p] of Object.entries(P)) {
      if (opts.only && key !== opts.only) continue;
      if (opts.cats && !opts.cats.has(p[2])) continue;
      const [x, y] = proj(p[0], p[1]);
      const on = key === opts.focus || key === opts.only;
      const r = (on ? 7 : 5) * km;
      s += `<g class="m-pt ${p[2]}${on ? ' on' : ''}" data-key="${key}" tabindex="${opts.mini ? -1 : 0}" role="${opts.mini ? 'presentation' : 'button'}" aria-label="${esc(p[4] + ' ' + p[5])}">`
        + (p[3] ? `<circle class="m-approx" cx="${x}" cy="${y}" r="${r * 2.1}"/>` : '')
        + `<circle cx="${x}" cy="${y}" r="${r}" style="stroke-width:${1.6 * km}px"/>`;
      const showLabel = opts.only ? true : (on || (close ? inside(opts.view, p[0], p[1]) : ['tangfan', 'modao', 'changan', 'jiayu', 'pingjiang', 'baling', 'chibi', 'wuning', 'bailuo'].includes(key)));
      if (showLabel) s += `<text class="m-label" x="${x + r + 3 * kt}" y="${y + 4 * kt}" style="font-size:${(opts.mini ? 13 : 12) * kt}px;stroke-width:${3 * kt}px">${esc(L() === 'zh' ? p[5] : p[4])}${p[3] ? ' ~' : ''}</text>`;
      s += '</g>';
    }
    return s;
  }

  /* ---------- Map section ---------- */
  const state = { view: 'region', vb: VIEWS.region, focus: null, routes: false, cats: new Set(['home', 'root', 'kin', 'event']) };
  const CAT = { home: bi('Tangfan and Linxiang', '汤畈与临湘'), root: bi('Ancestral homeland', '祖籍与磨刀'), kin: bi('Related Li lineages', '相关李氏支系'), event: bi('Historical events', '历史事件') };
  function drawMap() {
    const svg = $('mapSvg'); if (!svg) return;
    const vb = box(state.vb);
    svg.setAttribute('viewBox', vb.join(' '));
    svg.innerHTML = layers(vb, { px: svg.clientWidth || 800, focus: state.focus, cats: state.cats, view: state.vb, routes: state.routes });
    const rb = $('mapRoutesBtn'); if (rb) rb.classList.toggle('active', state.routes);
    const lg = $('mapRouteLegend');
    if (lg) { lg.hidden = !state.routes; lg.innerHTML = Object.entries(ROUTES).map(([k, r]) => `<span><svg width="30" height="10"><path class="m-route ${k}" d="M2,5H28"/></svg>${esc(T(r.label))}</span>`).join(''); }
    document.querySelectorAll('.map-view[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === state.view));
    document.querySelectorAll('.map-cat').forEach(b => b.classList.toggle('off', !state.cats.has(b.dataset.cat)));
  }
  function info(key) {
    const p = P[key]; if (!p) { $('mapInfo').innerHTML = `<p class="map-hint">${esc(T(bi('Hover or select a place to see what happened there.', '将鼠标移到地点上，或点击地点，查看相关事迹。')))}</p>`; return; }
    const py = window.toPinyin(p[5].replace(/[（）()·\s]/g, ''));
    $('mapInfo').innerHTML = `<div class="map-info-head"><span class="map-dot ${p[2]}"></span><b>${esc(p[4])}</b> <span class="zhname">${esc(p[5])}</span>${L() === 'en' && py ? ` <small>${esc(py)}</small>` : ''}</div><p>${esc(note(p))}</p><small class="map-cat-label">${esc(T(CAT[p[2]]))}${p[3] ? ' · ' + esc(T(bi('position approximate', '位置为约略'))) : ''}</small>`;
  }
  function list() {
    const el = $('mapList'); if (!el) return;
    el.innerHTML = Object.keys(CAT).map(c => `<h4><span class="map-dot ${c}"></span>${esc(T(CAT[c]))}</h4><div class="map-places">` +
      Object.entries(P).filter(([, p]) => p[2] === c).map(([k, p]) => `<button class="map-place${state.focus === k ? ' on' : ''}" data-key="${k}">${esc(L() === 'zh' ? p[5] : p[4])}${p[3] ? ' ~' : ''}</button>`).join('') + '</div>').join('');
  }
  function focusPlace(key, opts = {}) {
    const p = P[key]; if (!p) return;
    state.focus = key;
    // Keep the current zoom: if the place is already in view, leave the view alone; a place name
    // selected elsewhere on the page jumps to the area view around it; from the map's own list,
    // recentre on the place at the current zoom.
    const b = state.vb, w = b[2] - b[0], h = b[3] - b[1], svg = $('mapSvg');
    const dot = svg && svg.querySelector(`.m-pt[data-key="${key}"] circle:not(.m-approx)`);
    let inView = false;
    if (dot) { const r = dot.getBoundingClientRect(), sr = svg.getBoundingClientRect(); inView = r.width > 0 && r.left >= sr.left + 6 && r.right <= sr.right - 6 && r.top >= sr.top + 6 && r.bottom <= sr.bottom - 6; }
    if (inView) { /* keep the view */ }
    else if (opts.scroll) {
      if (inside(VIEWS.linxiang, p[0], p[1])) { state.view = 'linxiang'; state.vb = VIEWS.linxiang; }
      else if (inside(VIEWS.jiangxi, p[0], p[1])) { state.view = 'jiangxi'; state.vb = VIEWS.jiangxi; }
      else { state.view = 'region'; state.vb = VIEWS.region; }
    } else {
      state.vb = clampVb([p[0] - w / 2, p[1] - h / 2, p[0] + w / 2, p[1] + h / 2]);
      state.view = Object.keys(VIEWS).find(k => VIEWS[k] === state.vb) || null;
    }
    drawMap(); info(key); list();
    if (opts.scroll) $('map').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.showPlace = (key) => focusPlace(key, { scroll: true });
  window.showRoutes = () => { state.routes = true; state.view = 'region'; state.vb = VIEWS.region; drawMap(); $('map').scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  function renderMapSection() {
    if (!$('mapSvg')) return;
    $('mapViews').innerHTML = `<button class="map-view map-routes" id="mapRoutesBtn" data-routes="1">${esc(T(bi('Likely routes', '可能路线')))}</button>` + [['region', bi('Region', '全图')], ['linxiang', bi('Linxiang area', '临湘一带')], ['jiangxi', bi('Jiangxi homeland', '江西祖籍')]]
      .map(([k, l]) => `<button class="map-view" data-view="${k}">${esc(T(l))}</button>`).join('');
    $('mapCats').innerHTML = Object.keys(CAT).map(c => `<button class="map-cat" data-cat="${c}"><span class="map-dot ${c}"></span>${esc(T(CAT[c]))}</button>`).join('');
    drawMap(); info(state.focus); list();
  }

  function wireMap() {
    const svg = $('mapSvg'); if (!svg) return;
    svg.addEventListener('mouseover', e => { const g = e.target.closest('.m-pt'); if (g) info(g.dataset.key); });
    svg.addEventListener('mouseleave', () => info(state.focus));
    svg.addEventListener('click', e => { const g = e.target.closest('.m-pt'); if (g) focusPlace(g.dataset.key); });
    svg.addEventListener('keydown', e => { const g = e.target.closest('.m-pt'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); focusPlace(g.dataset.key); } });
    $('mapViews').addEventListener('click', e => { if (e.target.closest('[data-routes]')) { state.routes = !state.routes; if (state.routes) { state.view = 'region'; state.vb = VIEWS.region; } drawMap(); return; } const b = e.target.closest('[data-view]'); if (!b) return; state.view = b.dataset.view; state.vb = VIEWS[state.view]; drawMap(); });
    $('mapCats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; const c = b.dataset.cat; state.cats.has(c) ? state.cats.delete(c) : state.cats.add(c); drawMap(); });
    $('mapList').addEventListener('mouseover', e => { const b = e.target.closest('[data-key]'); if (b) info(b.dataset.key); });
    $('mapList').addEventListener('click', e => { const b = e.target.closest('[data-key]'); if (b) focusPlace(b.dataset.key); });
    let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawMap, 150); });
  }

  /* ---------- link place names and (in English) Chinese words across the page ---------- */
  const aliases = [];
  for (const [key, p] of Object.entries(P)) for (const a of p[7]) aliases.push([a, key]);
  aliases.sort((a, b) => b[0].length - a[0].length);
  const aliasKey = new Map(aliases);
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const placeRe = new RegExp(aliases.map(([a]) => /[A-Za-z]/.test(a) ? `(?<![A-Za-z])${escRe(a)}(?![A-Za-z])` : (a === '磨刀' ? '磨刀(?!李)' : escRe(a))).join('|'), 'g');
  const cjkRe = /[\u3400-\u9fff\uf900-\ufaff]+/g;
  const SKIP = 'script,style,svg,textarea,input,select,option,.geo-link,.zh-term,#map,#hoverTip,.ft-canvas,.ft-cols,header,code,pre,.modal';

  function wrapText(root, re, make, extraSkip) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (!n.nodeValue.trim() || !n.parentElement || n.parentElement.closest(SKIP) || (extraSkip && n.parentElement.closest(extraSkip))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const s = n.nodeValue; re.lastIndex = 0; if (!re.test(s)) continue;
      re.lastIndex = 0; const frag = document.createDocumentFragment(); let last = 0, m;
      while ((m = re.exec(s))) { if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index))); frag.appendChild(make(m[0])); last = m.index + m[0].length; }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(frag, n);
    }
  }
  function annotate(root) {
    root = root || document.querySelector('main'); if (!root) return;
    annotateCites(root);
    if (root.closest && root.closest(SKIP)) return;
    wrapText(root, placeRe, txt => { const sp = document.createElement('span'); sp.className = 'geo-link'; sp.dataset.place = aliasKey.get(txt) || aliasKey.get(txt.replace(/李$/, '')); sp.textContent = txt; return sp; }, 'button,select,.ft-rooms,.branch-nav,.mt-kind');
    wrapText(root, cjkRe, txt => { const sp = document.createElement('span'); sp.className = 'zh-term'; sp.textContent = txt; return sp; });
  }
  window.annotatePlaces = annotate;
  let busy = false, queued = new Set(), timer = null;
  const mo = new MutationObserver(muts => {
    if (busy) return;
    for (const m of muts) for (const n of m.addedNodes) { const el = n.nodeType === 1 ? n : n.parentElement; if (el) queued.add(el); }
    clearTimeout(timer);
    timer = setTimeout(() => { busy = true; for (const el of queued) if (el.isConnected) annotate(el); queued.clear(); mo.takeRecords(); busy = false; }, 60);
  });

  /* ---------- citation markers: link each source ID (C2, HL1 …) to a hover card ---------- */
  const SRC = () => (typeof sources !== 'undefined' ? sources : []);
  let citeRe = null, srcById = null;
  function citeIndex() {
    if (!srcById) {
      srcById = new Map(SRC().map(x => [x[0], x]));
      const ids = [...srcById.keys()].sort((a, b) => b.length - a.length);
      citeRe = ids.length ? new RegExp(`(?<![A-Za-z0-9])(?:${ids.join('|')})(?![A-Za-z0-9])`, 'g') : null;
    }
    return citeRe;
  }
  const CITE_SKIP = 'script,style,svg,textarea,input,select,option,button,a,.cite,#sourceList,.modal,code,pre';
  function annotateCites(root) {
    const re = citeIndex(); if (!re) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (!n.parentElement || n.parentElement.closest(CITE_SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const s = n.nodeValue; re.lastIndex = 0; if (!re.test(s)) continue;
      re.lastIndex = 0; const frag = document.createDocumentFragment(); let last = 0, m;
      while ((m = re.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const x = srcById.get(m[0]), a = document.createElement('a');
        a.className = 'cite'; a.dataset.cite = m[0]; a.textContent = m[0];
        a.href = x[3] || `#src-${m[0]}`; if (x[3]) { a.target = '_blank'; a.rel = 'noopener'; }
        frag.appendChild(a); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(frag, n);
    }
    // links already written as “[M1] …” get the same card
    root.querySelectorAll && root.querySelectorAll('a:not([data-cite])').forEach(a => {
      const id = (a.textContent.match(/^\s*\[([A-Z]{1,3}\d{1,2})\]/) || [])[1];
      if (id && srcById.has(id)) a.dataset.cite = id;
    });
  }

  const ctip = document.createElement('div');
  ctip.id = 'citeTip'; ctip.setAttribute('role', 'dialog'); ctip.hidden = true;
  document.body.appendChild(ctip);
  let ctFor = null, ctShowT = null, ctHideT = null, lastPointer = 'mouse';
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  function showCite(el) {
    clearTimeout(ctHideT);
    const x = srcById && srcById.get(el.dataset.cite); if (!x) return;
    ctFor = el;
    const url = x[3];
    ctip.innerHTML = `<div class="ct-head"><span class="ct-id">${esc(x[0])}</span>${url ? `<span class="ct-host">${esc(host(url))}</span>` : ''}</div>`
      + `<b class="ct-title">${esc(T(x[1]))}</b><p class="ct-desc">${esc(T(x[2]))}</p>`
      + `<div class="ct-links">${url ? `<a class="ct-open" href="${esc(url)}" target="_blank" rel="noopener">${esc(T({ en: 'Open source ↗', zh: '打开来源 ↗' }))}</a>` : ''}`
      + `<a class="ct-list" href="#src-${esc(x[0])}" data-jump="${esc(x[0])}">${esc(T({ en: 'In the source list', zh: '在来源列表中查看' }))}</a></div>`;
    ctip.hidden = false;
    const r = el.getBoundingClientRect(), tw = ctip.offsetWidth, th = ctip.offsetHeight;
    const x0 = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), innerWidth - tw - 8);
    let y = r.bottom + 6; if (y + th > innerHeight - 8) y = r.top - th - 6;
    ctip.style.left = x0 + 'px'; ctip.style.top = Math.max(8, y) + 'px';
  }
  function hideCite() { clearTimeout(ctShowT); clearTimeout(ctHideT); ctip.hidden = true; ctFor = null; }
  const laterHide = () => { clearTimeout(ctShowT); clearTimeout(ctHideT); ctHideT = setTimeout(hideCite, 280); };
  document.addEventListener('pointerdown', e => { lastPointer = e.pointerType || 'mouse'; if (!ctip.hidden && !ctip.contains(e.target) && !(e.target.closest && e.target.closest('[data-cite]'))) hideCite(); }, true);
  document.addEventListener('mouseover', e => {
    const el = e.target.closest && e.target.closest('[data-cite]');
    if (el) { if (Date.now() < quietUntil) return; clearTimeout(ctHideT); if (el !== ctFor) { clearTimeout(ctShowT); ctShowT = setTimeout(() => showCite(el), ctip.hidden ? 120 : 0); } return; }
    if (ctip.contains(e.target)) { clearTimeout(ctHideT); return; }
    if (ctFor || !ctip.hidden) laterHide(); else clearTimeout(ctShowT);
  });
  document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('[data-cite]'); if (el) showCite(el); else if (!ctip.contains(e.target)) hideCite(); });
  document.addEventListener('click', e => {
    const jump = e.target.closest && e.target.closest('[data-jump]');
    if (jump) {
      e.preventDefault(); hideCite();
      const d = document.getElementById('src-' + jump.dataset.jump); if (!d) return;
      d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' });
      d.classList.remove('src-flash'); void d.offsetWidth; d.classList.add('src-flash');
      return;
    }
    const el = e.target.closest && e.target.closest('a.cite');
    // on touch, the first tap shows the card; the link inside it (or a second tap) opens the source
    if (el && lastPointer === 'touch' && ctFor !== el) { e.preventDefault(); showCite(el); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideCite(); });
  const hideIfIdle = () => { if (!ctip.hidden && !ctip.matches(':hover')) hideCite(); };
  document.addEventListener('scroll', e => { if (!ctip.contains(e.target)) hideIfIdle(); }, { passive: true, capture: true });
  window.addEventListener('resize', hideCite);
  window.addEventListener('blur', hideCite);
  window.addEventListener('langchange', hideCite);

  /* ---------- hover tip ---------- */
  const tip = document.createElement('div');
  tip.id = 'hoverTip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  let tipFor = null, quietUntil = 0, px = -1, py = -1, scrolledAt = null;
  function showTip(el) {
    tipFor = el;
    // Hide as soon as the pointer leaves this word, whatever it moves onto (even outside the page).
    el.addEventListener('mouseleave', () => { if (tipFor === el) hideTip(); }, { once: true });
    if (el.classList.contains('geo-link')) {
      const key = el.dataset.place, p = P[key]; if (!p) return;
      const w = inside(VIEWS.linxiang, p[0], p[1]) ? 1.3 : (p[0] < 110 ? 9 : 4.2);
      const vb = box(around(p[0], p[1], w));
      const py = window.toPinyin(p[5].replace(/[（）()·\s]/g, ''));
      tip.innerHTML = `<svg class="tip-map" viewBox="${vb.join(' ')}" role="img" aria-label="${esc(p[4])}">${layers(vb, { px: 260, only: key, mini: true, view: around(p[0], p[1], w) })}</svg>`
        + `<div class="tip-body"><b>${esc(p[4])}</b> <span class="zhname">${esc(p[5])}</span>${L() === 'en' && py ? `<div class="tip-py">${esc(py)}</div>` : ''}<p>${esc(note(p))}</p><small>${esc(T(bi('Select to open the map', '点击打开地图')))}${p[3] ? ' · ' + esc(T(bi('position approximate', '位置为约略'))) : ''}</small></div>`;
      tip.className = 'tip-place';
    } else {
      if (L() !== 'en') return;
      const py = window.toPinyin(el.textContent); if (!py) return;
      tip.innerHTML = `<span class="tip-zh">${esc(el.textContent)}</span><span class="tip-py">${esc(py)}</span>`;
      tip.className = 'tip-term';
    }
    tip.hidden = false;
    const r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), innerWidth - tw - 8);
    let y = r.bottom + 8; if (y + th > innerHeight - 8) y = r.top - th - 8;
    tip.style.left = x + 'px'; tip.style.top = Math.max(8, y) + 'px';
  }
  function hideTip() { tip.hidden = true; tipFor = null; }
  document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('.geo-link,.zh-term'); if (el && (Date.now() < quietUntil || (scrolledAt && e.clientX === scrolledAt[0] && e.clientY === scrolledAt[1]))) return; if (el && el !== tipFor) showTip(el); else if (!el && tipFor) hideTip(); });
  document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('.geo-link'); if (el) showTip(el); });
  document.addEventListener('focusout', hideTip);
  document.addEventListener('mouseout', e => { if (!e.relatedTarget) hideTip(); });
  document.documentElement.addEventListener('mouseleave', hideTip);
  window.addEventListener('blur', hideTip);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hideTip(); });
  // Scrolling: hide on any scroll (page or inner panel, caught in the capture phase), on wheel and
  // touch gestures (these reach the page even when the surrounding window is what scrolls), and
  // ignore hovers for a moment so text sliding under a still pointer doesn't pop new tips.
  const quiet = () => { quietUntil = Date.now() + 350; scrolledAt = [px, py]; hideTip(); };
  document.addEventListener('scroll', quiet, { passive: true, capture: true });
  window.addEventListener('wheel', quiet, { passive: true });
  window.addEventListener('touchmove', quiet, { passive: true });
  window.addEventListener('resize', hideTip);
  // Safety net: if the pointer moves and is no longer over the word the tip belongs to, hide it.
  document.addEventListener('mousemove', e => { const moved = e.clientX !== px || e.clientY !== py; px = e.clientX; py = e.clientY; if (moved && scrolledAt && (e.clientX !== scrolledAt[0] || e.clientY !== scrolledAt[1])) scrolledAt = null; if (!tipFor || tip.hidden) { if (!moved || scrolledAt || Date.now() < quietUntil) return; const el = e.target.closest && e.target.closest('.geo-link,.zh-term'); if (el) showTip(el); return; } const r = tipFor.getBoundingClientRect(); if (e.clientX < r.left - 2 || e.clientX > r.right + 2 || e.clientY < r.top - 2 || e.clientY > r.bottom + 2) hideTip(); }, { passive: true });
  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('.geo-link');
    if (!el || e.target.closest('button,a,[onclick]')) return;
    hideTip(); window.showPlace(el.dataset.place);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });


  /* ---------- pan and zoom ---------- */
  // Drag (mouse, pen or one finger) pans; pinch, Ctrl/⌘ + scroll, double-click and the +/− buttons zoom.
  // The view stays inside the area the map data covers.
  const LIM = D.bbox, MIN_W = 0.45, MAX_W = (LIM[2] - LIM[0]) * 1.05;
  function clampVb(b) {
    let w = b[2] - b[0], h = b[3] - b[1];
    const f = w > MAX_W ? MAX_W / w : w < MIN_W ? MIN_W / w : 1; w *= f; h *= f;
    let cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    // keep the view's edges inside the mapped area (or centred on it, when zoomed right out)
    const fit = (c, lo, hi, half) => (hi - lo <= half * 2 ? (lo + hi) / 2 : Math.min(Math.max(c, lo + half), hi - half));
    cx = fit(cx, LIM[0], LIM[2], w / 2); cy = fit(cy, LIM[1], LIM[3], h / 2);
    return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
  }
  const unproj = (x, y) => [x / (KX * 100) + 108, 35 - y / 100];
  function toLonLat(svg, clientX, clientY, ctm) {
    const m = (ctm || svg.getScreenCTM()).inverse();
    return unproj(m.a * clientX + m.c * clientY + m.e, m.b * clientX + m.d * clientY + m.f);
  }
  function setVb(b, redraw) {
    state.vb = clampVb(b); state.view = Object.keys(VIEWS).find(k => VIEWS[k] === state.vb) || null;
    if (redraw) drawMap(); else $('mapSvg').setAttribute('viewBox', box(state.vb).join(' '));
  }
  function zoomAt(f, lon, lat, redraw = true) {
    const b = state.vb;
    if (lon == null) { lon = (b[0] + b[2]) / 2; lat = (b[1] + b[3]) / 2; }
    setVb([lon - (lon - b[0]) * f, lat - (lat - b[1]) * f, lon + (b[2] - lon) * f, lat + (b[3] - lat) * f], redraw);
  }
  function wirePanZoom() {
    const svg = $('mapSvg'); if (!svg) return;
    const pts = new Map(); let drag = null, moved = false, raf = 0;
    const redrawSoon = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => drawMap()); };
    svg.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const ctm = svg.getScreenCTM();
      if (pts.size === 1) { drag = { ctm, vb: state.vb, at: toLonLat(svg, e.clientX, e.clientY, ctm), x: e.clientX, y: e.clientY }; moved = false; }
      else if (pts.size === 2) { const [a, c] = [...pts.values()]; drag = { pinch: Math.hypot(a[0] - c[0], a[1] - c[1]), vb: state.vb, ctm, mid: toLonLat(svg, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, ctm) }; moved = true; }
    });
    svg.addEventListener('pointermove', e => {
      if (!drag || !pts.has(e.pointerId)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (drag.pinch && pts.size >= 2) {
        const [a, c] = [...pts.values()]; const d = Math.hypot(a[0] - c[0], a[1] - c[1]) || 1;
        const f = drag.pinch / d, b = drag.vb, [lon, lat] = drag.mid;
        setVb([lon - (lon - b[0]) * f, lat - (lat - b[1]) * f, lon + (b[2] - lon) * f, lat + (b[3] - lat) * f], false);
        return;
      }
      if (!moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
      if (!moved) { moved = true; svg.setPointerCapture(e.pointerId); svg.classList.add('panning'); }
      const [lon, lat] = toLonLat(svg, e.clientX, e.clientY, drag.ctm), b = drag.vb;
      const dx = drag.at[0] - lon, dy = drag.at[1] - lat;
      setVb([b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy], false);
    });
    const end = e => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size === 0) { const was = moved; drag = null; svg.classList.remove('panning'); if (was) { drawMap(); svg.dataset.dragged = '1'; setTimeout(() => delete svg.dataset.dragged, 0); } }
      else if (pts.size === 1) { const [p] = [...pts.values()]; const ctm = svg.getScreenCTM(); drag = { ctm, vb: state.vb, at: toLonLat(svg, p[0], p[1], ctm), x: p[0], y: p[1] }; }
    };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    // A drag that ends over a place should not also select it.
    svg.addEventListener('click', e => { if (svg.dataset.dragged) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    // Trackpad two-finger swipes pan the map; pinch (sent as Ctrl + scroll) and Ctrl/⌘ + scroll zoom.
    // A mouse wheel keeps scrolling the page, and so does a swipe that started as page scrolling or
    // that would push the map past the edge of its area.
    let lastPageWheel = 0, gestureAt = 0, gesturePans = false;
    window.addEventListener('wheel', e => { if (!(e.target instanceof Node && svg.contains(e.target))) lastPageWheel = Date.now(); }, { passive: true, capture: true });
    const looksLikeTrackpad = e => {
      if (e.deltaMode !== 0) return false;                  // lines or pages: a mouse wheel
      if (e.deltaX !== 0) return true;                      // sideways movement: a trackpad
      if (typeof e.wheelDeltaY === 'number' && e.wheelDeltaY !== 0) return Math.abs(e.wheelDeltaY) % 120 !== 0;
      return true;
    };
    svg.addEventListener('wheel', e => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const [lon, lat] = toLonLat(svg, e.clientX, e.clientY);
        zoomAt(Math.exp(Math.max(-0.5, Math.min(0.5, e.deltaY * 0.01))), lon, lat, false); redrawSoon();
        return;
      }
      const now = Date.now();
      if (now - gestureAt > 220) gesturePans = looksLikeTrackpad(e) && now - lastPageWheel > 400;
      gestureAt = now;
      if (!gesturePans) { flashHint(); return; }
      const ctm = svg.getScreenCTM(), b = state.vb;
      const dLon = e.deltaX / ctm.a / (KX * 100), dLat = -e.deltaY / ctm.d / 100;
      setVb([b[0] + dLon, b[1] + dLat, b[2] + dLon, b[3] + dLat], false);
      const nb = state.vb;
      if (Math.abs(nb[0] - b[0]) < 1e-9 && Math.abs(nb[1] - b[1]) < 1e-9) { gesturePans = false; return; } // at the edge: let the page scroll
      e.preventDefault(); redrawSoon();
    }, { passive: false });
    svg.addEventListener('dblclick', e => { if (e.target.closest('.m-pt')) return; const [lon, lat] = toLonLat(svg, e.clientX, e.clientY); zoomAt(e.shiftKey ? 1.6 : 0.6, lon, lat); });
    $('mapZoomIn').addEventListener('click', () => zoomAt(0.65));
    $('mapZoomOut').addEventListener('click', () => zoomAt(1.55));
    let ht; function flashHint() { const h = $('mapPanHint'); if (!h) return; h.textContent = T(bi('Drag or two-finger swipe to move the map · pinch, Ctrl/⌘ + scroll or +/− to zoom', '拖动或双指滑动可移动地图 · 双指捏合、Ctrl/⌘ + 滚轮或 +/− 可缩放')); h.classList.add('show'); clearTimeout(ht); ht = setTimeout(() => h.classList.remove('show'), 1600); }
    svg.addEventListener('keydown', e => {
      if (e.target.closest('.m-pt')) return;
      const b = state.vb, s = (b[2] - b[0]) * 0.15, mv = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, s], ArrowDown: [0, -s] }[e.key];
      if (mv) { e.preventDefault(); setVb([b[0] + mv[0], b[1] + mv[1], b[2] + mv[0], b[3] + mv[1]], true); }
      else if (e.key === '+' || e.key === '=') zoomAt(0.65); else if (e.key === '-') zoomAt(1.55);
    });
    svg.setAttribute('tabindex', '0');
  }

  /* ---------- boot ---------- */
  window.renderMap = function () { renderMapSection(); };
  wireMap();
  wirePanZoom();
  renderMapSection();
  annotate();
  mo.observe(document.querySelector('main'), { childList: true, subtree: true, characterData: false });
})();
