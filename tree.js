/* Family tree · 家族树
   Draws window.FAMILY (from family.js) as a left-to-right tree, one column per generation,
   in the same orientation as the 2025 charts. Uses the page's lang / t() / bi() / rooms /
   poemChars / pinyin / openModal globals. */
(function () {
  const F = window.FAMILY, B = window.FAMILY_BY_ID;
  if (!F) return;
  const ROOM_ORDER = ['祖源', '南竹', '儒溪', '东房', '西房', '张家塘', '万塘', '谢家塘', '周坡', '白螺'];
  const COL = 156, NW = 122, NH = 42, ROW = 52, PADX = 34, PADY = 22, BAND = 40, HEAD = 46;
  const me = F.find(p => p.me);
  const state = { room: me ? me.room : '东房', selected: me ? me.id : null, collapsed: new Set(), zoom: 1, matches: new Set() };
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const full = p => (p.name.startsWith('李') ? p.name : '李' + p.name);

  function roomLabel(r, short) {
    if (r === 'all') return t(bi('All rooms', '全部房系'));
    if (r === '祖源') return t(bi('Ancestral line', '祖源'));
    const en = ((rooms.find(x => x[0] === r) || [r, r])[1]).split(' · ')[0];
    if (lang === 'zh') return r.endsWith('房') ? r : r + '房';
    return short ? en : `${en} · ${r}`;
  }
  const genChar = g => (g >= 27 && g < 27 + poemChars.length ? poemChars[g - 27] : '');
  const genLabel = g => (lang === 'zh' ? `第${g}代` : `Gen ${g}`);
  const LINK_TEXT = {
    line: bi('Same chart row: the father is written directly to the left of this name.', '同一行：父亲名字写在此人左侧。'),
    stack: bi('Inferred from the layout: this name starts a new row, so the father is taken to be the nearest name one generation earlier above it. Usually right, but check the chart.', '据版式推断：此名另起一行，故取其上方最近的上一代人为父。一般可信，但请对照原图。'),
    gap: bi('Some generations between these two are not recorded, so the link spans a gap.', '二人之间若干代失载，此连接跨越断代。'),
    page: bi('Inferred across a page break: this row continues at the top of the next chart page with no heading. Treat as provisional.', '跨页推断：此行接续于下一页页首，且无房名标题。仅作暂定。'),
    note: bi('Taken from a written note on the chart rather than from its layout.', '依据谱图上的文字注记，而非版式。'),
    family: bi('Confirmed by the family.', '经家人确认。'),
    history: bi('Documented in the Tang official histories (grade A).', '见于唐代正史（A级）。'),
    clan: bi('From the Modaoli clan genealogy; not independently verified. See the Lineage section.', '出自磨刀李氏宗谱，未经独立验证。详见“世系”一节。'),
    join: bi('Joined here to fill the gap in the Tangfan chart. Neither the chart nor the Modaoli record states this link, and the two disagree by one generation.', '为填补汤畈谱图空缺而在此衔接。谱图与磨刀宗谱均未载此连接，且两者相差一代。'),
    tentative: bi('Tentative: the family record names 李軿 as the father, but the founders do not appear under these names in the Modaoli record, and they may be other names for his recorded sons. Where exactly they belong is not known.', '暂定：本族记其父为李軿，但磨刀宗谱未以此名记载二人，或为其所记诸子之别名。确切位置尚不可知。'),
    unknown: bi('The chart prints “?” where his father should be: the father is unknown.', '谱图在其父位置标“？”：父亲不详。'),
    none: bi('The chart shows no father for this name.', '谱图未列出其父。')
  };
  const COUNT_NOTE = bi('<b>Two generation counts meet in this tree.</b> The ancestral line counts from 李世民 as generation 1, which puts 李衜 at 11, as the overview chart does; branches from 李衜 such as 李公懋 (20) are numbered by their descent from him. The room charts, from 朋安 (16) on, follow the Jiayu Lake-West count, which starts from 李璠 as generation 1 and puts 光 at 25. The two don’t line up: 李公懋 sits in column 20 but was born about 1100, some 350 years before 朋安 (16, born about 1440–1470). Compare columns only within one count. The dotted gap from the founders 汝善 and 汝亮 to the room charts crosses from one count to the other, which is one reason the generations in between are unknown.', '<b>此树并用两种代数。</b>祖源一系依概览谱图，以李世民为第1代，李衜为第11代；李衜以下旁支（如李公懋，第20代）按其出自李衜的世数编号。各房谱图自朋安（第16代）起，则依嘉鱼湖西计法，以李璠为第1代，“光”为第25代。两种代数并不对应：李公懋列第20代，约生于1100年，早于朋安（第16代，约生于1440—1470年）约350年。同一计法内方可按列比较先后。始迁祖汝善、汝亮至各房谱图的断代虚线，正跨越两种计法，此亦其间世数不明的原因之一。');
  const LINK_SHORT = { line: bi('same row', '同一行'), stack: bi('layout inference', '版式推断'), gap: bi('generation gap', '断代'), page: bi('page break', '跨页'), note: bi('chart note', '谱注'), family: bi('confirmed by the family', '家人确认'), history: bi('Tang histories', '正史'), clan: bi('clan record', '宗谱'), join: bi('joined records', '两谱衔接'), tentative: bi('tentative', '暂定') };

  // In "All rooms" the tree is drawn as one connected family; a room view keeps to its own room.
  const allView = () => state.room === 'all';
  const kidsIn = p => p.children.map(id => B[id]).filter(c => allView() || c.room === p.room);
  const xKids = p => allView() ? [] : p.children.map(id => B[id]).filter(c => c.room !== p.room);
  const ancestors = p => { const out = []; let q = p; while (q.parent) { q = B[q.parent]; out.push(q); } return out; };
  const descCount = p => kidsIn(p).reduce((n, c) => n + 1 + descCount(c), 0);

  function roomPeople(r) { return r === 'all' ? F : F.filter(p => p.room === r); }
  function rootsOf(list) { return list.filter(p => !p.parent || (!allView() && B[p.parent].room !== p.room)); }

  /* ---------- layout ---------- */
  function layout() {
    const groups = state.room === 'all' ? ROOM_ORDER : [state.room];
    const placed = []; const bands = []; const ghosts = [];
    let y = PADY;
    const done = new Set(), entryKeys = new Set(), ghostBy = new Map();
    for (const r of groups) {
      const roots = rootsOf(F.filter(p => p.room === r)).filter(p => !done.has(p.id));
      if (!roots.length) continue;
      if (state.room === 'all') { bands.push({ room: r, y, gen: Math.min(...F.filter(p => p.room === r).map(p => p.gen)) }); y += BAND; }
      const rowsMemo = new Map();
      const rowsOf = p => {
        if (rowsMemo.has(p.id)) return rowsMemo.get(p.id);
        const k = state.collapsed.has(p.id) ? [] : kidsIn(p);
        const n = k.length ? k.reduce((s, c) => s + rowsOf(c), 0) : 1;
        rowsMemo.set(p.id, n); return n;
      };
      // All rooms: a branch that leads into another room goes last, so everything under that
      // room's divider belongs to it.
      const entryMemo = new Map();
      const leadsOut = p => {
        if (!allView()) return false;
        if (entryMemo.has(p.id)) return entryMemo.get(p.id);
        const v = (!!p.parent && B[p.parent].room !== p.room) || (!state.collapsed.has(p.id) && kidsIn(p).some(leadsOut));
        entryMemo.set(p.id, v); return v;
      };
      // Keep the tree compact: when one brother's branch is long, show the short branches first.
      const ordered = kids => {
        const k = kids.some(c => rowsOf(c) > 8) ? [...kids.filter(c => rowsOf(c) <= 4), ...kids.filter(c => rowsOf(c) > 4)] : kids;
        return [...k.filter(c => !leadsOut(c)), ...k.filter(leadsOut)];
      };
      const place = p => {
        // All rooms: where the line enters another room, start a divider for that room here.
        // (one divider per room under the same parent, even when several branches cross over)
        const ek = p.parent ? p.parent + ':' + p.room : '';
        const entry = allView() && p.parent && B[p.parent].room !== p.room && !entryKeys.has(ek);
        if (entry) { entryKeys.add(ek); bands.push({ room: p.room, y, gen: p.gen }); y += BAND; }
        const kids = state.collapsed.has(p.id) ? [] : ordered(kidsIn(p));
        if (!kids.length) { p._y = y; y += ROW; } else { kids.forEach(place); p._y = kids[0]._y; }
        placed.push(p); done.add(p.id);
        // All rooms: where the line enters another room, that room's unlinked branches follow here,
        // so each room appears in one place.
        if (entry) {
          for (const o of F.filter(q => q.room === p.room && !q.parent && !done.has(q.id))) { y += 10; place(o); }
        }
      };
      roots.forEach((r0, i) => {
        if (i) y += 10;
        place(r0);
        // A room's founder whose father belongs to another room: show that father, faded, beside him.
        // (one faded node per father, with a line to each of his branches in this room)
        if (r0.parent && B[r0.parent].room !== r0.room) {
          const g = ghostBy.get(r0.parent);
          if (g) g.children.push(r0);
          else { const ng = { ref: B[r0.parent], children: [r0], gen: B[r0.parent].gen, _y: r0._y }; ghostBy.set(r0.parent, ng); ghosts.push(ng); }
        }
      });
      y += 8;
    }
    const gens = [...new Set([...placed, ...ghosts].map(p => p.gen))].sort((a, b) => a - b);
    const colOf = {}; gens.forEach((g, i) => (colOf[g] = i));
    [...placed, ...ghosts].forEach(p => (p._x = PADX + colOf[p.gen] * COL));
    const width = PADX * 2 + Math.max(gens.length, 1) * COL + 40;
    return { placed, bands, ghosts, gens, colOf, width, height: y + PADY };
  }

  /* ---------- drawing ---------- */
  function edgePath(par, c) {
    const x1 = par._x + NW, y1 = par._y + NH / 2, x2 = c._x, y2 = c._y + NH / 2;
    const mx = x2 - 14;
    return y1 === y2 ? `M${x1},${y1}H${x2}` : `M${x1},${y1}H${mx}V${y2}H${x2}`;
  }
  function trunc(s, n) { const a = [...s]; return a.length > n ? a.slice(0, n - 1).join('') + '…' : s; }

  function draw() {
    const L = layout();
    const sel = state.selected && B[state.selected];
    const pathIds = new Set(sel ? [sel.id, ...ancestors(sel).map(a => a.id)] : []);
    const z = state.zoom;
    let edges = '', nodes = '', extra = '';
    const visible = new Set(L.placed.map(p => p.id));
    for (const b of L.bands) {
      const bx = PADX + (L.colOf[b.gen] || 0) * COL - 8;
      extra += `<g class="ft-band"><line x1="${bx}" x2="${L.width - PADX}" y1="${b.y + 30}" y2="${b.y + 30}"/><text x="${bx}" y="${b.y + 22}">${esc(roomLabel(b.room))}</text></g>`;
    }
    for (const p of L.placed) {
      if (p.parent && visible.has(p.parent)) {
        const on = pathIds.has(p.id) && pathIds.has(p.parent);
        edges += `<path class="ft-edge ${p.link}${on ? ' on-path' : ''}" d="${edgePath(B[p.parent], p)}"/>`;
      }
    }
    for (const gh of L.ghosts) {
      const on = gh.children.some(c => pathIds.has(c.id)) && pathIds.has(gh.ref.id);
      for (const c of gh.children) edges += `<path class="ft-edge ${c.link}${pathIds.has(c.id) && pathIds.has(gh.ref.id) ? ' on-path' : ''}" d="${edgePath(gh, c)}"/>`;
      const tip = t(bi('Father, in another room: select to go there', '父亲在另一房：点击前往'));
      nodes += `<g class="ft-node ghost${on ? ' on-path' : ''}" data-jump="${gh.ref.id}" transform="translate(${gh._x},${gh._y})" tabindex="0" role="button" aria-label="${esc(full(gh.ref) + ' · ' + roomLabel(gh.ref.room) + ' · ' + tip)}"><rect class="box" width="${NW}" height="${NH}" rx="10"/><text class="nm" x="11" y="18">${esc(trunc(gh.ref.name, 6))}</text><text class="al" x="11" y="33">← ${esc(trunc(roomLabel(gh.ref.room, true), 12))}</text><title>${esc(tip)}</title></g>`;
    }
    for (const p of L.placed) {
      const cls = ['ft-node'];
      if (pathIds.has(p.id)) cls.push('on-path');
      if (p.id === state.selected) cls.push('selected');
      if (p.me) cls.push('me');
      if (state.matches.has(p.id)) cls.push('match');
      const py = lang === 'en' && window.toPinyin ? window.toPinyin(full(p)) : '';
      const label = `${full(p)}${py ? ' · ' + py : ''}${p.alias ? ' (' + p.alias + ')' : ''}, ${genLabel(p.gen)}`;
      let g = `<g class="${cls.join(' ')}" data-id="${p.id}" transform="translate(${p._x},${p._y})" tabindex="0" role="button" aria-label="${esc(label)}">`;
      g += `<rect class="box" width="${NW}" height="${NH}" rx="10"/>`;
      g += `<text class="nm" x="11" y="${p.alias ? 18 : 26}">${esc(trunc(p.name, 6))}</text>`;
      if (p.alias) g += `<text class="al" x="11" y="33">${esc(trunc(p.alias, 11))}</text>`;
      if (p.uncertain) g += `<g><title>${esc(t(bi('Reading of a character is uncertain', '个别字辨认存疑')))}</title><circle class="uc-dot" cx="${NW - 9}" cy="9" r="6.5"/><text class="uc" x="${NW - 9}" y="12.5" text-anchor="middle">?</text></g>`;
      g += `<title>${esc(label)}</title></g>`;
      const kids = kidsIn(p);
      if (kids.length) {
        const closed = state.collapsed.has(p.id);
        const n = closed ? '+' + descCount(p) : '−';
        const r = closed ? 12 : 8;
        g += `<g class="ft-toggle" data-toggle="${p.id}" transform="translate(${p._x + NW + (closed ? 14 : 9)},${p._y + NH / 2})"><title>${esc(closed ? t(bi('Show descendants', '展开后代')) : t(bi('Hide descendants', '收起后代')))}</title><circle r="${r}"/><text text-anchor="middle" y="3.5">${n}</text></g>`;
      }
      if (p.link === 'tentative' && p.parent) {
        g += `<g class="ft-unknown ft-tentative" transform="translate(${p._x},${p._y + NH / 2})"><title>${esc(t(LINK_TEXT.tentative))}</title><circle r="7.5"/><text text-anchor="middle" y="4">?</text></g>`;
      }
      if (p.unknownParent) {
        g += `<g class="ft-unknown" transform="translate(${p._x - 16},${p._y + NH / 2})"><title>${esc(t(LINK_TEXT.unknown))}</title><circle r="9"/><text text-anchor="middle" y="4">?</text></g>`;
      }
      for (const [i, c] of xKids(p).entries()) {
        const tx = p._x + NW + 18, ty = p._y + 6 + i * 26;
        const txt = `→ ${c.name} · ${roomLabel(c.room, true)}`;
        g += `<g class="ft-xlink" data-jump="${c.id}" transform="translate(${tx},${ty})"><rect width="${[...txt].length * 7.6 + 16}" height="24" rx="12"/><text x="9" y="16">${esc(txt)}</text><title>${esc(t(bi('Continues in another room', '世系在另一房继续')))}</title></g>`;
      }
      nodes += g;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.width} ${L.height}" width="${L.width * z}" height="${L.height * z}" role="group" aria-label="${esc(t(bi('Family tree', '家族树')))}">${extra}${edges}${nodes}</svg>`;
    $('ftCanvas').innerHTML = svg;
    // generation header
    let head = '';
    const myGen = me ? me.gen : null;
    L.gens.forEach((g, i) => {
      const x = PADX + i * COL;
      head += `<g class="ft-col-head">${g === myGen ? `<rect class="me-col" x="${x - 6}" y="5" width="${NW + 12}" height="${HEAD - 10}" rx="9"/>` : ''}<text class="g" x="${x}" y="${genChar(g) ? 20 : 28}">${esc(genLabel(g))}</text>${genChar(g) ? `<text class="c" x="${x}" y="39">${genChar(g)}</text>` : ''}</g>`;
    });
    $('ftCols').innerHTML = `<svg viewBox="0 0 ${L.width} ${HEAD}" width="${L.width * z}" height="${HEAD * z}">${head}</svg>`;
    $('ftCols').scrollLeft = $('ftCanvas').scrollLeft;
    const people = roomPeople(state.room).filter(p => state.room === 'all' || p.room === state.room);
    const linked = people.filter(p => p.parent).length;
    $('ftStats').textContent = lang === 'zh'
      ? `${people.length} 人 · ${linked} 人可连到父亲 · ${L.gens.length} 代`
      : `${people.length} people · ${linked} linked to a father · ${L.gens.length} generations shown`;
    const cn = $('ftCountNote');
    if (cn) { cn.hidden = !(state.room === 'all' || state.room === '祖源'); cn.innerHTML = t(COUNT_NOTE); }
  }

  /* ---------- detail panel ---------- */
  function personBtn(p, extra) { return `<button class="ft-person" data-go="${p.id}">${esc(p.name)}${extra ? `<small>${esc(extra)}</small>` : ''}</button>`; }
  function detail() {
    const p = state.selected && B[state.selected];
    if (!p) { $('ftDetail').innerHTML = `<p class="ft-empty">${esc(t(bi('Select anyone in the tree to see their family.', '点击树中任何人，查看其家庭关系。')))}</p>`; return; }
    const ch = genChar(p.gen);
    const par = p.parent && B[p.parent];
    const kids = p.children.map(id => B[id]);
    const sibs = par ? par.children.map(id => B[id]).filter(c => c.id !== p.id) : [];
    const anc = ancestors(p).reverse();
    const linkKey = par ? p.link : p.unknownParent ? 'unknown' : 'none';
    let h = `<div class="head"><div class="gchar${ch ? '' : ' none'}">${ch || p.gen}</div><div><h3>${esc(full(p))}</h3>${p.alias ? `<div class="alias">${esc(p.alias)}</div>` : ''}</div></div>`;
    h += `<div class="ft-chips"><span class="ft-chip">${esc(roomLabel(p.room))}</span><span class="ft-chip">${esc(genLabel(p.gen))}${ch ? ` · ${ch} ${pinyin[p.gen - 27]}` : ''}</span><span class="ft-chip">${esc(t(bi('Chart page ', '谱图第')))}${p.slide}${lang === 'zh' ? '图' : ''}</span>${p.chartGen ? `<span class="ft-chip warn" title="${esc(t(bi('Renumbered: see the note on 朋安', '已重新编代：见朋安条注释')))}">${esc(t(bi('Chart column ', '谱图第')))}${p.chartGen}${lang === 'zh' ? '栏' : ''}</span>` : ''}${p.uncertain ? `<span class="ft-chip warn">${esc(t(bi('Uncertain reading', '辨认存疑')))}</span>` : ''}${p.me ? `<span class="ft-chip me">${esc(t(bi('You', '你')))}</span>` : ''}</div>`;
    if (p.note) h += `<p class="note">${esc(t(p.note))}</p>`;
    h += `<dl><dt>${esc(t(bi('Father', '父亲')))}</dt><dd>${par ? personBtn(par, par.room !== p.room ? roomLabel(par.room, true) : genLabel(par.gen)) : `<span class="ft-empty">${esc(t(bi('Not recorded', '未载')))}</span>`}<div class="why">${esc(t(LINK_TEXT[linkKey]))}</div></dd>`;
    if (kids.length) h += `<dt>${esc(t(bi('Sons', '子')))} · ${kids.length}</dt><dd class="ft-people">${kids.map(k => personBtn(k, k.alias)).join('')}</dd>`;
    if (sibs.length) h += `<dt>${esc(t(bi('Brothers', '兄弟')))} · ${sibs.length}</dt><dd class="ft-people">${sibs.map(k => personBtn(k, k.alias)).join('')}</dd>`;
    if (anc.length) {
      const steps = [...anc, p];
      h += `<dt>${esc(t(bi('Line of descent', '世系')))}</dt><dd class="ft-path">${steps.map((a, i) => {
        const weak = i > 0 && !['line', 'family', 'history'].includes(a.link);
        const sep = i ? `<span class="sep${weak ? ' weak' : ''}" title="${esc(weak ? t(LINK_SHORT[a.link] || LINK_SHORT.stack) : '')}">${weak ? '⋯›' : '›'}</span>` : '';
        return sep + (a.id === p.id ? `<b>${esc(a.name)}</b>` : `<button data-go="${a.id}">${esc(a.name)}</button>`);
      }).join('')}</dd>`;
      if (steps.slice(1).some(a => !['line', 'family', 'history'].includes(a.link))) h += `<div class="why">${esc(t(bi('⋯› marks a weaker link: inferred, or taken from an unverified record. Select a person to see why.', '⋯› 表示较弱的连接：或为推断，或出自未经验证的记载。点击人物可查看原因。')))}</div>`;
    }
    h += `</dl><button class="ft-source" data-chart="${p.slide}">${esc(t(bi('Open the source chart', '打开原始谱图')))} · ${p.slide}</button>`;
    $('ftDetail').innerHTML = h;
  }

  /* ---------- actions ---------- */
  function render() { draw(); detail(); renderRooms(); legend(); }
  function renderRooms() {
    const list = ['all', ...ROOM_ORDER];
    $('ftRooms').innerHTML = list.map(r => `<button class="ft-room${state.room === r ? ' active' : ''}" data-room="${r}">${esc(roomLabel(r, true))}<small>${roomPeople(r).length}</small></button>`).join('');
  }
  function setRoom(r) {
    state.room = r;
    state.collapsed = new Set();
    const cur = state.selected && B[state.selected];
    if (r !== 'all' && (!cur || cur.room !== r)) {
      const mine = me && me.room === r ? me : null;
      state.selected = (mine || rootsOf(F.filter(p => p.room === r))[0] || {}).id || null;
    }
    if (r === 'all') F.forEach(p => { if (p.gen >= 31 && kidsIn(p).length) state.collapsed.add(p.id); });
    render();
    $('ftCanvas').scrollTo(0, 0);
    if (r !== 'all' && state.selected) requestAnimationFrame(() => scrollToNode(state.selected));
  }
  function scrollToNode(id) {
    const p = B[id]; if (!document.querySelector(`.ft-node[data-id="${id}"]`)) return;
    const c = $('ftCanvas'), z = state.zoom;
    c.scrollTo({ left: Math.max(0, (p._x + NW / 2) * z - c.clientWidth / 2), top: Math.max(0, (p._y + NH / 2) * z - c.clientHeight / 2), behavior: 'smooth' });
  }
  function focusPerson(id, opts = {}) {
    const p = B[id]; if (!p) return;
    if (state.room !== 'all' && state.room !== p.room) { state.room = p.room; state.collapsed = new Set(); }
    ancestors(p).forEach(a => state.collapsed.delete(a.id));
    state.selected = id;
    render();
    requestAnimationFrame(() => scrollToNode(id));
    if (opts.focus) { const el = document.querySelector(`.ft-node[data-id="${id}"]`); el && el.focus({ preventScroll: true }); }
  }
  window.showInTree = function (id) {
    document.getElementById('tree').scrollIntoView({ behavior: 'smooth', block: 'start' });
    focusPerson(id);
  };

  /* ---------- search ---------- */
  let results = [], active = -1;
  function search(q) {
    q = q.trim().toLowerCase();
    state.matches = new Set();
    if (!q) { $('ftResults').classList.remove('open'); draw(); return; }
    results = F.filter(p => `${p.name} ${full(p)} ${p.alias} ${p.room} ${p.gen} ${roomLabel(p.room)}`.toLowerCase().includes(q))
      .sort((a, b) => (a.name === q || full(a) === q ? -1 : 0) - (b.name === q || full(b) === q ? -1 : 0));
    results.forEach(p => state.matches.add(p.id));
    active = -1;
    const box = $('ftResults');
    box.innerHTML = results.length
      ? results.slice(0, 12).map((p, i) => `<button role="option" data-pick="${p.id}" data-i="${i}"><span><b>${esc(full(p))}</b> ${p.alias ? `<small>${esc(p.alias)}</small>` : ''}</span><small>${esc(roomLabel(p.room, true))} · ${esc(genLabel(p.gen))}</small></button>`).join('') + (results.length > 12 ? `<div class="empty">+${results.length - 12} ${esc(t(bi('more · keep typing', '条 · 请继续输入')))}</div>` : '')
      : `<div class="empty">${esc(t(bi('No one by that name in the charts.', '谱图中未找到此名。')))}</div>`;
    box.classList.add('open');
    draw();
  }
  function pick(id) { $('ftResults').classList.remove('open'); focusPerson(id, { focus: true }); }

  /* ---------- wiring ---------- */
  function wire() {
    $('ftCanvas').addEventListener('click', e => {
      if (dragMoved) return;
      const tg = e.target.closest('[data-toggle]');
      if (tg) { const id = tg.dataset.toggle; state.collapsed.has(id) ? state.collapsed.delete(id) : state.collapsed.add(id); draw(); return; }
      const xj = e.target.closest('[data-jump]');
      if (xj) { focusPerson(xj.dataset.jump); return; }
      const n = e.target.closest('.ft-node');
      if (n) { state.selected = n.dataset.id; draw(); detail(); }
    });
    $('ftCanvas').addEventListener('keydown', e => {
      const gj = e.target.closest && e.target.closest('.ft-node.ghost');
      if (gj && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); focusPerson(gj.dataset.jump, { focus: true }); return; }
      const n = e.target.closest && e.target.closest('.ft-node');
      if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); state.selected = n.dataset.id; draw(); detail(); const el = document.querySelector(`.ft-node[data-id="${n.dataset.id}"]`); el && el.focus({ preventScroll: true }); }
    });
    $('ftCanvas').addEventListener('scroll', () => { $('ftCols').scrollLeft = $('ftCanvas').scrollLeft; });
    $('ftDetail').addEventListener('click', e => {
      const go = e.target.closest('[data-go]'); if (go) return focusPerson(go.dataset.go);
      const c = e.target.closest('[data-chart]'); if (c) { const p = B[state.selected]; openModal(`assets/slide-${String(c.dataset.chart).padStart(2, '0')}.png`, `${roomLabel(p.room)} · ${full(p)} · ${genLabel(p.gen)}`); }
    });
    $('ftRooms').addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (b) setRoom(b.dataset.room); });
    $('ftMe').addEventListener('click', () => me && focusPerson(me.id));
    $('ftExpand').addEventListener('click', () => { state.collapsed = new Set(); draw(); });
    $('ftCollapse').addEventListener('click', () => {
      state.collapsed = new Set();
      const keep = new Set(state.selected ? ancestors(B[state.selected]).map(a => a.id) : []);
      roomPeople(state.room).forEach(p => { if (kidsIn(p).length && !rootsOf([p]).length && !keep.has(p.id)) state.collapsed.add(p.id); });
      draw();
    });
    const zoom = f => { state.zoom = Math.min(1.6, Math.max(0.5, +(state.zoom * f).toFixed(2))); draw(); };
    $('ftZoomIn').addEventListener('click', () => zoom(1.15));
    $('ftZoomOut').addEventListener('click', () => zoom(1 / 1.15));
    const input = $('ftSearch');
    input.addEventListener('input', () => search(input.value));
    input.addEventListener('focus', () => input.value && search(input.value));
    input.addEventListener('keydown', e => {
      const btns = [...$('ftResults').querySelectorAll('[data-pick]')];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!btns.length) return; active = (active + (e.key === 'ArrowDown' ? 1 : -1) + btns.length) % btns.length; btns.forEach((b, i) => b.classList.toggle('active', i === active)); btns[active].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter') { e.preventDefault(); const b = btns[Math.max(0, active)]; if (b) pick(b.dataset.pick); }
      else if (e.key === 'Escape') { $('ftResults').classList.remove('open'); }
    });
    $('ftResults').addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); });
    document.addEventListener('click', e => { if (!e.target.closest('.ft-search')) $('ftResults').classList.remove('open'); });
    // drag to pan
    const c = $('ftCanvas');
    let drag = null, dragMoved = false;
    c.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, l: c.scrollLeft, t: c.scrollTop }; dragMoved = false;
    });
    window.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!dragMoved && Math.hypot(dx, dy) < 5) return;
      dragMoved = true; c.classList.add('dragging');
      c.scrollLeft = drag.l - dx; c.scrollTop = drag.t - dy;
    });
    window.addEventListener('pointerup', () => { if (!drag) return; drag = null; c.classList.remove('dragging'); setTimeout(() => (dragMoved = false), 0); });
  }

  function legend() {
    const shown = roomPeople(state.room);
    const has = k => shown.some(p => p.link === k && p.parent && (allView() || B[p.parent].room === p.room || p.room === state.room));
    const s = cls => `<svg width="34" height="10"><path d="M2,5H32" class="ft-edge ${cls}"/></svg>`;
    $('ftLegend').innerHTML = [
      ['line', s('line'), bi('Same chart row', '同一行')],
      ['family', s('family'), bi('Confirmed by the family', '家人确认')],
      ['history', s('history'), bi('Tang histories', '正史可证')],
      ['clan', s('clan'), bi('Modaoli clan record', '磨刀宗谱')],
      ['join', s('join'), bi('Records joined', '两谱衔接')],
      ['tentative', `<svg width="34" height="20"><path d="M2,10H32" class="ft-edge tentative"/><g class="ft-unknown ft-tentative" transform="translate(17,10)"><circle r="7"/><text text-anchor="middle" y="3.5">?</text></g></svg>`, bi('Tentative link', '暂定连接')],
      ['stack', s('stack'), bi('Inferred from layout', '据版式推断')],
      ['gap', s('gap'), bi('Generation gap', '断代')],
      ['page', s('page'), bi('Across a page break', '跨页推断')],
      [shown.some(p => p.unknownParent), `<svg width="20" height="20"><g class="ft-unknown" transform="translate(10,10)"><circle r="8"/><text text-anchor="middle" y="4">?</text></g></svg>`, bi('Father marked “?”', '父不详')],
      [shown.some(p => p.uncertain), `<svg width="16" height="16"><circle class="uc-dot" cx="8" cy="8" r="6.5" style="fill:var(--gold)"/></svg>`, bi('Uncertain reading', '辨认存疑')]
    ].filter(([k]) => (typeof k === 'string' ? has(k) : k)).map(([, icon, txt]) => `<span>${icon}${esc(t(txt))}</span>`).join('');
  }

  window.renderTree = function () { legend(); render(); };
  wire();
  if (me) $('ftMe').hidden = false;
  window.renderTree();
  requestAnimationFrame(() => state.selected && scrollToNode(state.selected));
})();
