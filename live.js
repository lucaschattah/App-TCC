// ═════════════════════════════════════════════════════════════════════════
//  CAMADA AO VIVO
//  Cotações (Yahoo Finance), manchetes (Google Notícias) e balanços (SEC)
//  chegam pelas funções em /api. Nada aqui é inventado: se a fonte não
//  responder, a seção diz que o dado está indisponível.
// ═════════════════════════════════════════════════════════════════════════
const Live = (() => {
  const REFRESH_MS = 60 * 1000;
  const KOSPI_RECORD = { date: '22/06/2026', ts: Date.UTC(2026, 5, 22), value: 9114.55 };   // fechamento recorde (artigo, seção 2)
  const KOSPI_TROUGH = { date: '30/07/2026', value: 5593.56 };                              // mínima de fechamento (artigo)
  const MEMORY = ['skhynix', 'samsung'];
  const US_AI = ['nvidia', 'amd', 'broadcom', 'microsoft', 'amazon', 'google', 'meta', 'oracle', 'coreweave', 'anthropic', 'nebius', 'tsmc'];

  const state = { quotes: {}, quotesAt: null, quotesOk: null, minsky: null, minskyOk: null, news: {} };
  let timer = null;

  // ── formatação pt-BR ──
  const nf = (v, d = 2) => v == null || isNaN(v) ? '—' : v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = (v, d = 1) => v == null || isNaN(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d) + '%';
  const arrow = v => v == null ? '' : v > 0 ? '▲' : v < 0 ? '▼' : '■';
  const bi = v => v == null ? '—' : (v < 0 ? '−' : '') + 'US$ ' + nf(Math.abs(v) / 1e9, 1) + ' bi';
  const hhmm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const ddmm = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ago = t => {
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 60) return `há ${Math.max(1, m)} min`;
    const h = Math.round(m / 60);
    if (h < 48) return `há ${h} h`;
    return `há ${Math.round(h / 24)} dias`;
  };
  const money = (q, v) => {
    const cur = q && q.currency;
    const sym = cur === 'USD' ? 'US$ ' : cur === 'KRW' ? '₩ ' : cur ? cur + ' ' : '';
    return sym + nf(v, cur === 'KRW' ? 0 : 2);
  };

  async function getJSON(url) {
    const r = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  // ═══ COTAÇÕES ═══
  function symbols() {
    return [...INDICES.map(i => i.symbol), ...NODES.filter(n => n.ticker).map(n => n.ticker)];
  }
  const quoteOf = id => { const n = NODE_BY_ID[id]; return n && n.ticker ? state.quotes[n.ticker] : null; };
  const okQuote = q => q && !q.error && q.price != null;

  async function refreshQuotes() {
    try {
      const data = await getJSON('/api/quotes?symbols=' + encodeURIComponent(symbols().join(',')));
      const prev = state.quotes;
      state.quotes = data.quotes || {};
      state.quotesAt = data.fetchedAt || Date.now();
      state.quotesOk = Object.values(state.quotes).some(okQuote);
      paintAll(prev);
    } catch (e) {
      state.quotesOk = state.quotesOk === true ? true : false;   // mantém o último dado bom, se houver
      paintAll(state.quotes);
    }
  }

  function paintAll(prev) {
    if (typeof Monitor !== 'undefined') Monitor.onData();
    paintBalls(prev);
    paintStrip(prev);
    paintAnalysisButton();
    if (currentScreen === 'graph' && currentNodeId) { paintMarket(currentNodeId); paintCycle(currentNodeId); }
    if (currentScreen === 'analysis') renderAnalysis();
  }

  // Variação do dia dentro das bolas grandes
  function paintBalls(prev) {
    document.querySelectorAll('#ball-labels .ball').forEach(el => {
      const id = el.dataset.id;
      const q = quoteOf(id);
      const chg = el.querySelector('.ball-chg');
      if (!chg) return;
      if (!okQuote(q) || q.changePct == null) { chg.textContent = ''; el.classList.remove('has-chg'); return; }
      chg.textContent = arrow(q.changePct) + ' ' + pct(q.changePct).replace(/^[+−]/, '');
      el.classList.add('has-chg');
      const node = NODE_BY_ID[id];
      el.setAttribute('aria-label', `${node.label} — ${node.category}. Hoje ${pct(q.changePct)}. Abrir conexões`);
      const p = prev && prev[q.symbol];
      if (p && p.price != null && p.price !== q.price) flash(el.querySelector('.ball-face'));
    });
  }

  function flash(el) {
    if (!el || REDUCE_MOTION) return;
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  // Faixa de índices na tela inicial
  function paintStrip(prev) {
    const strip = $('live-strip');
    if (!strip) return;
    if (state.quotesOk === false) {
      strip.innerHTML = `<span class="live-dot off"></span><span class="live-off">Cotações ao vivo indisponíveis agora</span>`;
      return;
    }
    if (state.quotesOk == null) { strip.innerHTML = `<span class="live-dot"></span><span class="live-off">carregando cotações…</span>`; return; }
    const pills = INDICES.map(ix => {
      const q = state.quotes[ix.symbol];
      if (!okQuote(q)) return '';
      const fromPeak = ix.symbol === '^KS11' ? ` · ${pct((q.price / KOSPI_RECORD.value - 1) * 100)} do recorde` : '';
      const changed = prev && prev[ix.symbol] && prev[ix.symbol].price !== q.price;
      return `<span class="live-pill${changed ? ' flash' : ''}" title="${esc(ix.label)} · ${esc(q.exchange || '')}">
        <b>${esc(ix.label)}</b> ${nf(q.price)} <span class="chg ${q.changePct >= 0 ? 'up' : 'down'}">${arrow(q.changePct)} ${pct(q.changePct).replace(/^[+−]/, '')}</span>${fromPeak}</span>`;
    }).join('');
    strip.innerHTML = `<span class="live-dot on" aria-hidden="true"></span><span class="live-when">ao vivo · ${hhmm(state.quotesAt)}</span>${pills}`;
  }

  // ═══ CARD DA EMPRESA ═══
  function onCard(node) {
    paintMarket(node.id);
    paintCycle(node.id);
    paintNews(node);
  }

  function sparkline(series, opts = {}) {
    if (!series || series.length < 2) return '';
    const W = 320, H = 72, P = 4;
    const xs = series.map(p => p[0]), ys = series.map(p => p[1]);
    const x0 = xs[0], x1 = xs[xs.length - 1];
    const lo = Math.min(...ys), hi = Math.max(...ys);
    const X = t => P + (W - 2 * P) * (t - x0) / ((x1 - x0) || 1);
    const Y = v => H - P - (H - 2 * P) * (v - lo) / ((hi - lo) || 1);
    const pts = series.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const area = `${X(x0).toFixed(1)},${H} ${pts} ${X(x1).toFixed(1)},${H}`;
    const mark = opts.markTs && opts.markTs >= x0 && opts.markTs <= x1
      ? `<line x1="${X(opts.markTs)}" x2="${X(opts.markTs)}" y1="0" y2="${H}" class="spark-mark"/>` : '';
    const data = esc(JSON.stringify(series));
    return `<div class="spark" data-series="${data}" data-cur="${esc(opts.cur || '')}">
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(opts.label || 'Cotação de fechamento, 6 meses')}">
        <polygon points="${area}" class="spark-area" style="fill:${opts.color}"/>
        ${mark}
        <polyline points="${pts}" class="spark-line" style="stroke:${opts.color}" vector-effect="non-scaling-stroke"/>
        <line class="spark-cross" y1="0" y2="${H}" x1="0" x2="0" style="opacity:0" vector-effect="non-scaling-stroke"/>
      </svg>
      <div class="spark-tip" hidden></div>
      <div class="spark-legend">fechamento diário, 6 meses${mark ? ' · tracejado: recorde do KOSPI (' + KOSPI_RECORD.date + ')' : ''}</div>
    </div>`;
  }

  // Cruz + tooltip ao passar o dedo/mouse
  function bindSpark(root) {
    root.querySelectorAll('.spark').forEach(sp => {
      const series = JSON.parse(sp.dataset.series);
      const svg = sp.querySelector('svg'), cross = sp.querySelector('.spark-cross'), tip = sp.querySelector('.spark-tip');
      const x0 = series[0][0], x1 = series[series.length - 1][0];
      const move = e => {
        const r = svg.getBoundingClientRect();
        const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        const t = x0 + f * (x1 - x0);
        let best = series[0];
        for (const p of series) if (Math.abs(p[0] - t) < Math.abs(best[0] - t)) best = p;
        const fx = 4 + 312 * (best[0] - x0) / ((x1 - x0) || 1);
        cross.setAttribute('x1', fx); cross.setAttribute('x2', fx);
        cross.style.opacity = 0.5;
        tip.hidden = false;
        tip.textContent = `${ddmm(best[0])} · ${sp.dataset.cur}${nf(best[1])}`;
        tip.style.left = Math.max(0, Math.min(r.width - tip.offsetWidth, (fx / 320) * r.width - tip.offsetWidth / 2)) + 'px';
      };
      const out = () => { tip.hidden = true; cross.style.opacity = 0; };
      sp.addEventListener('pointermove', move);
      sp.addEventListener('pointerdown', move);
      sp.addEventListener('pointerleave', out);
    });
  }

  function seriesStats(q) {
    const s = q.series || [];
    if (!s.length) return {};
    const atPeak = s.reduce((best, p) => Math.abs(p[0] - KOSPI_RECORD.ts) < Math.abs(best[0] - KOSPI_RECORD.ts) ? p : best, s[0]);
    const hi = Math.max(...s.map(p => p[1]));
    return {
      sincePeak: Math.abs(atPeak[0] - KOSPI_RECORD.ts) < 5 * 86400000 ? (q.price / atPeak[1] - 1) * 100 : null,
      fromHigh: (q.price / hi - 1) * 100,
      first: s[0][0],
    };
  }

  function paintMarket(id) {
    const box = $('info-market');
    if (!box) return;
    const node = NODE_BY_ID[id];
    if (!node.ticker) {
      box.innerHTML = `<div class="info-sub-label">Mercado</div><div class="live-note">${node.id === 'openai' ? 'Não listada em bolsa: o valor vem de rodadas privadas, sem cotação diária.' : node.id === 'beignet' ? 'SPV: os títulos são negociados fora de bolsa, sem cotação pública diária.' : 'Sem cotação pública.'}</div>`;
      return;
    }
    const q = state.quotes[node.ticker];
    if (!okQuote(q)) {
      box.innerHTML = `<div class="info-sub-label">Mercado · ${esc(node.ticker)}</div><div class="live-note">${state.quotesOk == null ? 'Carregando cotação…' : 'Cotação indisponível agora.'}</div>`;
      return;
    }
    const st = seriesStats(q);
    const c = COLORS[node.color];
    const lineColor = node.color === 'amber' ? '#C27C00' : c.bg;
    box.innerHTML = `
      <div class="info-sub-label">Mercado · ${esc(node.ticker)} <span class="live-dot on" aria-hidden="true"></span></div>
      <div class="mkt">
        <div class="mkt-top">
          <span class="mkt-price">${money(q, q.price)}</span>
          <span class="chg ${q.changePct >= 0 ? 'up' : 'down'}">${arrow(q.changePct)} ${pct(q.changePct)} hoje</span>
        </div>
        ${sparkline(q.series, { color: lineColor, markTs: KOSPI_RECORD.ts, cur: money(q, 0).replace(/[\d.,]+$/, ''), label: `${node.label}: fechamento diário, 6 meses` })}
        <div class="mkt-stats">
          ${st.sincePeak != null ? `<span><b>${pct(st.sincePeak)}</b> desde o recorde do KOSPI (${KOSPI_RECORD.date})</span>` : ''}
          <span><b>${pct(st.fromHigh)}</b> da máxima de 6 meses</span>
        </div>
        <div class="live-src">Yahoo Finance · ${esc(q.exchange || '')} · pode ter atraso · atualizado ${hhmm(state.quotesAt)}</div>
      </div>`;
    bindSpark(box);
  }

  async function paintNews(node) {
    const box = $('info-news');
    if (!box) return;
    const head = '';
    const cached = state.news[node.id];
    if (cached && Date.now() - cached.at < 10 * 60 * 1000) { box.innerHTML = head + newsList(cached.items); return; }
    box.innerHTML = head + `<div class="live-note">Buscando manchetes…</div>`;
    try {
      const data = await getJSON('/api/news?q=' + encodeURIComponent(node.news || node.label));
      state.news[node.id] = { at: Date.now(), items: data.items || [] };
      if (currentNodeId === node.id) box.innerHTML = head + newsList(data.items || []);
    } catch (e) {
      if (currentNodeId === node.id) box.innerHTML = head + `<div class="live-note">Manchetes indisponíveis agora.</div>`;
    }
  }

  // Só manchetes sobre dinheiro: investimento, dívida, captação e contratos de computação
  const NEWS_RE = /capex|spend|invest|debt|bond|loan|credit|financ|fund|raise|valuation|IPO|shares|stock|compute|data ?cent|capacity|contract|deal|chip|GPU|HBM|memory|cloud|earnings|revenue|guidance/i;
  function newsList(items) {
    const rel = items.filter(n => NEWS_RE.test(n.title)).slice(0, 5);
    const body = rel.length ? `<ul class="news-list">${rel.map(n => {
      const t = Date.parse(n.date);
      return `<li><a href="${esc(n.link)}" target="_blank" rel="noopener noreferrer">${esc(n.title)}</a>
        <span class="news-meta">${esc(n.source)}${isNaN(t) ? '' : ' · ' + ago(t)}</span></li>`;
    }).join('')}</ul>` : `<div class="live-note">Nenhuma manchete sobre investimento, dívida ou contratos nos últimos 14 dias.</div>`;
    return `<details class="news-box"><summary class="info-sub-label">Notícias sobre financiamento (${rel.length}) <span class="live-dot on" aria-hidden="true"></span></summary>${body}<div class="live-src">Google Notícias · últimos 14 dias · em inglês · filtradas por investimento, dívida e contratos</div></details>`;
  }

  // ═══ CADEIA DE PROMESSAS (seção 3.2.2) ═══
  // Ciclo completo = A aporta em B (passo 1) e B se compromete a comprar de A (passo 2).
  const isAporte = e => e.tag === 'tag-equity' && !/Série H/.test(e.label);
  const isCompra = e => e.tag === 'tag-cloud' || e.tag === 'tag-hardware';
  function loops() {
    const out = [];
    EDGES.filter(isAporte).forEach(a => {
      const buy = EDGES.find(e => isCompra(e) && e.from === a.to && e.to === a.from);
      if (buy) out.push({ investor: a.from, lab: a.to, aporte: a, compra: buy });
    });
    return out;
  }
  const minskyOf = id => state.minsky && state.minsky[id] && !state.minsky[id].error ? state.minsky[id] : null;
  const selectedLoop = {};

  const art = id => id === 'google' ? 'o' : 'a';   // "o Google", "a Microsoft"
  function stepsFor(L) {
    const inv = NODE_BY_ID[L.investor], lab = NODE_BY_ID[L.lab];
    const mi = minskyOf(L.investor), ml = minskyOf(L.lab);
    const debtNote = mi && mi.capex
      ? ` Nos últimos 12 meses, ${art(L.investor)} ${inv.label} investiu ${bi(mi.capex.val)} em capacidade (SEC).`
      : '';
    const labRisk = lab.color === 'coral';
    const labNote = L.lab === 'anthropic'
      ? 'Compromissos de US$ 895,4 bi, ~19 vezes a receita anualizada do 2º tri. de 2026 (ANTHROPIC, 2026b).'
      : L.lab === 'openai' ? 'Não listada: paga com novas rodadas e com lucros que ainda não existem (seção 3.2.2).'
      : '';
    return [
      { on: true, t: 'Aporte', d: `${inv.label} → ${lab.label}: ${L.aporte.value}`, s: `${L.aporte.date} · ${L.aporte.source}` },
      { on: true, t: 'Compromisso com quem aportou', d: `${lab.label} → ${inv.label}: ${L.compra.value}`, s: `${L.compra.date} · ${L.compra.source}` },
      { on: true, t: 'O capital volta como receita', d: `Para ${art(L.investor)} ${inv.label}, o contrato vira receita futura, que ajuda a justificar investir em capacidade com dívida.${debtNote}`, s: 'seção 3.2.2; RUNGCHAROENKITKUL, 2026' },
      { on: labRisk || (ml && ml.sobra < 0), t: 'O pagamento depende de novas captações', d: labRisk ? `${lab.label} absorve o risco: os compromissos superam a receita atual. ${labNote}` : `${lab.label} é fornecedora: o passo não se aplica da mesma forma.`, s: 'seções 3.1 e 3.2.2' },
    ];
  }

  function paintCycle(id) {
    const box = $('info-cycle');
    if (!box) return;
    const mine = loops().filter(L => L.investor === id || L.lab === id);
    const head = `<div class="info-sub-label">Cadeia de promessas (seção 3.2.2)</div>`;
    if (!mine.length) {
      const has = EDGES.some(e => e.from === id || e.to === id);
      box.innerHTML = head + `<div class="live-note">${has
        ? 'Sem ciclo completo documentado: nenhuma empresa que aporta capital aqui também recebe daqui um compromisso de compra (ou vice-versa).'
        : 'Sem conexões documentadas.'}</div>`;
      return;
    }
    const sel = Math.min(selectedLoop[id] || 0, mine.length - 1);
    const L = mine[sel];
    const chips = mine.length > 1 ? `<div class="cyc-chips" role="tablist">${mine.map((m, i) => {
      const other = m.investor === id ? m.lab : m.investor;
      return `<button type="button" role="tab" aria-selected="${i === sel}" class="cyc-chip${i === sel ? ' on' : ''}" data-i="${i}">${esc(NODE_BY_ID[other].label)}</button>`;
    }).join('')}</div>` : '';
    const steps = stepsFor(L).map((s, i) => `
      <li class="cyc-step${s.on ? ' on' : ''}" style="animation-delay:${i * 90}ms">
        <span class="cyc-n">${i + 1}</span>
        <div><div class="cyc-t">${s.t}</div><div class="cyc-d">${esc(s.d)}</div><div class="cyc-s">${esc(s.s)}</div></div>
      </li>`).join('');
    box.innerHTML = head + `<div class="live-note">${mine.length} ciclo${mine.length > 1 ? 's' : ''} completo${mine.length > 1 ? 's' : ''}: aporte de capital que volta como compra.</div>` + chips + `<ol class="cyc-list">${steps}</ol>`;
    box.querySelectorAll('.cyc-chip').forEach(b => b.addEventListener('click', () => { selectedLoop[id] = +b.dataset.i; paintCycle(id); }));
  }

  // ═══ SEC → MINSKY ═══
  async function refreshMinsky() {
    try {
      const data = await getJSON('/api/minsky');
      state.minsky = data.companies || {};
      state.minskyAt = data.fetchedAt;
      state.minskyOk = Object.values(state.minsky).some(c => !c.error);
    } catch (e) { state.minskyOk = false; }
    if (typeof Monitor !== 'undefined') Monitor.onData();
    paintAnalysisButton();
    if (currentScreen === 'analysis') renderAnalysis();
    if (currentScreen === 'graph' && currentNodeId) paintCycle(currentNodeId);
  }

  function posturePos(c) {
    const J = c.juros.val, P = c.principal ? c.principal.val : 0, F = c.fco.val;
    if (c.posture === 'ponzi') return Math.min(97, 70 + 27 * (1 - Math.max(0, F) / (J || 1)));
    if (c.posture === 'especulativa') return 66 - 32 * Math.min(1, (F - J) / (P || 1));
    const cov = F / ((J + P) || 1);
    return Math.max(3, 33 - 30 * Math.min(1, Math.log10(Math.max(1, cov)) / Math.log10(20)));
  }
  const POSTURE_LABEL = { hedge: 'Hedge', especulativa: 'Especulativa', ponzi: 'Ponzi' };

  function renderMinsky() {
    const box = $('live-minsky');
    if (!box) return;
    if (state.minskyOk == null) { box.innerHTML = `<div class="live-note">Lendo os balanços na SEC…</div>`; return; }
    if (!state.minskyOk) { box.innerHTML = `<div class="live-note">Balanços da SEC indisponíveis agora. As posturas do artigo, acima, não dependem deles.</div>`; return; }
    const list = Object.values(state.minsky).filter(c => !c.error).sort((a, b) => posturePos(b) - posturePos(a));
    const missing = Object.values(state.minsky).filter(c => c.error).map(c => c.name);
    box.innerHTML = list.map((c, i) => {
      const pos = posturePos(c);
      const col = lerpColor(pos / 100);
      const node = NODE_BY_ID[c.id];
      return `
      <div class="thermo-card reveal" style="animation-delay:${100 + i * 60}ms">
        <div class="thermo-head">
          <div><div class="thermo-title">${esc(node ? node.label : c.name)}</div>
            <div class="thermo-sub">FCO ÷ (juros + dívida a vencer) = ${c.cobertura == null ? '—' : nf(c.cobertura, 1) + '×'}</div></div>
          <div class="thermo-posture" style="background:${col}1f; color:#1a1a1a; box-shadow: inset 0 0 0 1.5px ${col}">${POSTURE_LABEL[c.posture]}</div>
        </div>
        <div class="thermo-track"><div class="thermo-marker" style="--pos:${pos}%; animation-delay:${300 + i * 60}ms">
          <div class="thermo-bubble" style="background:${col}">${POSTURE_LABEL[c.posture]}</div><div class="thermo-pointer" style="border-top-color:${col}"></div></div></div>
        <div class="thermo-scale"><span>Hedge</span><span>Especulativa</span><span>Ponzi</span></div>
        <dl class="mk-grid">
          <dt>Caixa das operações</dt><dd>${bi(c.fco.val)}</dd>
          <dt>Juros pagos${c.jurosAprox ? '*' : ''}</dt><dd>${bi(c.juros.val)}</dd>
          <dt>Dívida a vencer (12 m)</dt><dd>${c.principal ? bi(c.principal.val) : 'não informada'}</dd>
          <dt>Investimento (capex)</dt><dd>${c.capex ? bi(c.capex.val) : '—'}</dd>
          <dt>Sobra (FCO − capex − juros)</dt><dd class="${c.sobra < 0 ? 'neg' : ''}">${bi(c.sobra)}</dd>
        </dl>
        ${c.sobra < 0 ? `<div class="mk-flag">A sobra é negativa: a expansão depende de dívida ou de novas captações (seção 3.2.2).</div>` : ''}
        <div class="live-src">SEC EDGAR · ${esc(c.fco.form)} até ${ddmm(Date.parse(c.fco.end))} (${esc(c.fco.how)}) · <a href="${esc(c.sec)}" target="_blank" rel="noopener noreferrer">ver arquivamentos</a>${c.jurosAprox ? ' · *despesa de juros, por falta de juros pagos' : ''}</div>
      </div>`;
    }).join('') + (missing.length ? `<div class="live-note">Sem dados XBRL suficientes na SEC: ${esc(missing.join(', '))}.</div>` : '');
  }

  // ═══ ALERTAS POR REGRA ═══
  // Regras do artigo avaliadas sobre um retrato do mercado (ao vivo ou simulado).
  // quotes: { símbolo: {price?, changePct} } · minsky: { id: empresa } ou null
  function evalRules(quotes, minsky) {
    const hasChg = q => q && !q.error && q.changePct != null;
    const qOf = id => { const n = NODE_BY_ID[id]; return n && n.ticker ? quotes[n.ticker] : null; };
    const k = quotes['^KS11'];
    const kChg = hasChg(k), kPx = kChg && k.price != null;
    const R = [];
    R.push({ id: 'kospi-cb', text: 'KOSPI cai mais de 8% no dia', short: 'a bolsa para por 20 minutos (circuit breaker)', src: 'seção 3.3.2',
      on: kChg && k.changePct <= -8, val: kChg ? `KOSPI ${pct(k.changePct)}` : null, hits: kChg && k.changePct <= -8 ? [{ id: 'kospi', label: 'KOSPI', chg: k.changePct }] : [] });
    R.push({ id: 'kospi-5', text: 'KOSPI cai 5% ou mais no dia', short: 'o tamanho dos dias que marcaram a queda de 2026', src: 'Quadro 1',
      on: kChg && k.changePct <= -5, val: kChg ? `KOSPI ${pct(k.changePct)}` : null, hits: kChg && k.changePct <= -5 ? [{ id: 'kospi', label: 'KOSPI', chg: k.changePct }] : [] });
    const fromRec = kPx ? (k.price / KOSPI_RECORD.value - 1) * 100 : null;
    R.push({ id: 'kospi-bear', text: 'KOSPI 20% ou mais abaixo do pico', short: `mercado de baixa · pico de ${KOSPI_RECORD.date}`, src: 'seção 3.3.2',
      on: kPx && fromRec <= -20, val: kPx ? `${pct(fromRec)} do recorde (${nf(k.price)} pts)` : null, fromRec, hits: [] });
    const mem = MEMORY.map(id => [id, qOf(id)]).filter(([, q]) => hasChg(q));
    const memHit = mem.filter(([, q]) => q.changePct <= -10);
    R.push({ id: 'mem-10', text: 'SK Hynix ou Samsung cai 10% ou mais no dia', short: 'vendem memória a poucos compradores de IA (e)', src: 'seção 3.3.3',
      on: memHit.length > 0, val: mem.length ? mem.map(([id, q]) => `${NODE_BY_ID[id].label} ${pct(q.changePct)}`).join(' · ') : null,
      hits: memHit.map(([id, q]) => ({ id, label: NODE_BY_ID[id].label, chg: q.changePct })) });
    const us = US_AI.map(id => [id, qOf(id)]).filter(([, q]) => hasChg(q));
    const usHit = us.filter(([, q]) => q.changePct <= -10);
    const worst = us.slice().sort((a, b) => a[1].changePct - b[1].changePct)[0];
    R.push({ id: 'us-10', text: 'Ação ligada à IA nos EUA cai 10% ou mais no dia', short: 'um concorrente barato pode mudar o preço da IA (c)', src: 'seção 3.3.1',
      on: usHit.length > 0, val: worst ? `pior: ${NODE_BY_ID[worst[0]].label} ${pct(worst[1].changePct)}` : null,
      hits: usHit.map(([id, q]) => ({ id, label: NODE_BY_ID[id].label, chg: q.changePct })) });
    const ms = minsky ? Object.values(minsky).filter(c => !c.error) : [];
    const fragile = ms.filter(c => c.posture !== 'hedge');
    const needs = ms.filter(c => c.sobra != null && c.sobra < 0);
    R.push({ id: 'minsky', text: 'Empresa deixa de pagar as contas com o próprio caixa', short: 'balanços na SEC · postura de Minsky', src: 'MINSKY, 2008, p. 230',
      on: fragile.length > 0, val: ms.length ? (fragile.length ? fragile.map(c => `${c.name}: ${POSTURE_LABEL[c.posture]}`).join(' · ') : `todas hedge (${ms.length})`) : null,
      hits: fragile.map(c => ({ id: c.id, label: c.name, posture: POSTURE_LABEL[c.posture], cobertura: c.cobertura })) });
    R.push({ id: 'sobra', text: 'Empresa investe mais do que o caixa paga após os juros', short: 'a expansão depende de dinheiro novo', src: 'seção 3.2.2',
      on: needs.length > 0, val: ms.length ? (needs.length ? needs.map(c => c.name).join(' · ') : 'nenhuma') : null,
      hits: needs.map(c => ({ id: c.id, label: c.name, sobra: c.sobra })) });
    return R;
  }
  function rules() {
    return evalRules(state.quotes, state.minskyOk ? state.minsky : null);
  }

  function renderAlerts() {
    const box = $('live-alerts');
    if (!box) return;
    const R = rules();
    const known = R.filter(r => r.val != null);
    const on = R.filter(r => r.on);
    const ratio = known.length ? on.length / known.length : 0;
    const col = lerpColor(Math.min(1, ratio * 1.4));
    const angle = -90 + 180 * ratio;
    $('live-gauge').innerHTML = `
      <div class="gauge-card reveal">
        <svg viewBox="0 0 200 112" class="gauge" role="img" aria-label="${on.length} de ${known.length} sinais acionados">
          <path d="M16 100 A84 84 0 0 1 184 100" class="gauge-track"/>
          ${ratio > 0 ? `<path d="M16 100 A84 84 0 0 1 184 100" class="gauge-fill" style="stroke:${col}; stroke-dasharray:${(ratio * 264).toFixed(1)} 400"/>` : ''}
          ${known.length ? `<line x1="100" y1="100" x2="100" y2="30" class="gauge-needle" transform="rotate(${angle.toFixed(1)} 100 100)"/>` : ''}
          <circle cx="100" cy="100" r="6" class="gauge-hub"/>
        </svg>
        <div class="gauge-txt">
          ${known.length ? `<div class="gauge-big">${on.length} <span>de ${known.length}</span></div>
          <div class="gauge-lbl">sinais acionados agora</div>` : `<div class="gauge-big"><span>sem dados ao vivo agora</span></div>`}
          <p>Contagem simples de regras tiradas do artigo, não um índice de risco. O núcleo do mecanismo (b → e → a → f) segue presente nos EUA, como conclui o artigo; os sinais mostram se algum gatilho está ocorrendo hoje.</p>
          <div class="live-src">${state.quotesAt ? 'cotações de ' + hhmm(state.quotesAt) : 'sem cotações'}${state.minskyAt ? ' · balanços lidos em ' + ddmm(state.minskyAt) : ''}</div>
        </div>
      </div>`;
    box.innerHTML = R.map((r, i) => `
      <div class="rule-row reveal${r.on ? ' on' : ''}${r.val == null ? ' na' : ''}" style="animation-delay:${80 + i * 50}ms">
        <span class="rule-state" aria-label="${r.on ? 'acionado' : r.val == null ? 'sem dado' : 'não acionado'}">${r.on ? '!' : r.val == null ? '?' : '✓'}</span>
        <div><div class="rule-text">${esc(r.text)}</div>
          <div class="rule-val">${r.val == null ? 'sem dado agora' : esc(r.val)}</div><div class="rule-src">${esc(r.src)}</div></div>
      </div>`).join('');
  }

  function renderKospiLive() {
    const box = $('kospi-live');
    if (!box) return;
    const k = state.quotes['^KS11'];
    if (!okQuote(k)) { box.innerHTML = `<div class="live-note">${state.quotesOk == null ? 'Carregando o KOSPI…' : 'KOSPI ao vivo indisponível agora.'}</div>`; return; }
    box.innerHTML = `
      <div class="kospi-live-card">
        <div class="mkt-top"><span class="mkt-price">${nf(k.price)} pts</span>
          <span class="chg ${k.changePct >= 0 ? 'up' : 'down'}">${arrow(k.changePct)} ${pct(k.changePct)} hoje</span></div>
        ${sparkline(k.series, { color: '#4F8EF7', markTs: KOSPI_RECORD.ts, cur: '', label: 'KOSPI: fechamento diário, 6 meses' })}
        <div class="mkt-stats">
          <span><b>${pct((k.price / KOSPI_RECORD.value - 1) * 100)}</b> vs. recorde (${nf(KOSPI_RECORD.value)}, ${KOSPI_RECORD.date})</span>
          <span><b>${pct((k.price / KOSPI_TROUGH.value - 1) * 100)}</b> vs. mínima (${nf(KOSPI_TROUGH.value)}, ${KOSPI_TROUGH.date})</span>
        </div>
        <div class="live-src">Yahoo Finance · Korea Exchange · atualizado ${hhmm(state.quotesAt)}</div>
      </div>`;
    bindSpark(box);
  }

  function renderLoops() {
    const box = $('cycle-loops');
    if (!box) return;
    const L = loops();
    box.innerHTML = `<div class="fin-card">${L.map((l, i) => `
      <div class="loop-row reveal" style="animation-delay:${100 + i * 50}ms">
        <button type="button" class="loop-pair" data-id="${l.lab}">${esc(NODE_BY_ID[l.investor].label)} ⇄ ${esc(NODE_BY_ID[l.lab].label)}</button>
        <span class="loop-v"><span class="sat-tag tag-equity">aporte</span> ${esc(l.aporte.value)}</span>
        <span class="loop-v"><span class="sat-tag ${l.compra.tag}">compra</span> ${esc(l.compra.value)}</span>
      </div>`).join('')}</div>
      <p class="kospi-note">${L.length} pares em que o capital aportado volta como compromisso de compra (passos 1 e 2 da seção 3.2.2). Toque num par para ver os quatro passos.</p>`;
    box.querySelectorAll('.loop-pair').forEach(b => b.addEventListener('click', () => onNodeClick(b.dataset.id)));
  }

  function renderAnalysis() {
    if (typeof Monitor !== 'undefined') Monitor.render();
    renderKospiLive();
    renderMinsky();
    renderLoops();
  }

  function paintAnalysisButton() {
    const btn = $('analysis-btn');
    if (!btn) return;
    const n = typeof Monitor !== 'undefined' ? Monitor.activeCount() : rules().filter(r => r.on).length;
    btn.classList.remove('alerting');
    const c = btn.querySelector('.analysis-count');
    // A contagem dos 7 sinais é leitura de mercado: fica só na porta de investidores
    if (c) c.textContent = '';
    const inv = document.querySelector('#door-investidores .door-rest');
    if (inv) inv.textContent = state.quotesOk ? ` ${n} de ${rules().length} sinais acesos` : ' sinais de hoje';
    if (typeof Monitor !== 'undefined' && Monitor.todayLine) Monitor.todayLine();
  }

  // ═══ CICLO DE VIDA ═══
  function schedule() {
    clearInterval(timer);
    timer = setInterval(() => { if (!document.hidden) refreshQuotes(); }, REFRESH_MS);
  }
  function start() {
    refreshQuotes();
    refreshMinsky();
    schedule();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshQuotes(); });
  }

  return {
    start, onCard, renderAnalysis, paintBalls: () => paintBalls(null), paintAnalysisButton, loops, state, evalRules,
    util: { nf, pct, arrow, bi, esc, hhmm, ddmm, ago, money, okQuote, quoteOf, seriesStats, sparkline, bindSpark, minskyOf, POSTURE_LABEL, KOSPI_RECORD },
  };
})();
