// ═════════════════════════════════════════════════════════════════════════
//  MONITOR DE FRAGILIDADES
//  Carteira: o que mudou, lista pessoal, regras ligáveis.
//  Fornecedores: saúde financeira e ciclos circulares dos fornecedores.
//  Avisa e explica; não recomenda compra ou venda.
// ═════════════════════════════════════════════════════════════════════════
const Monitor = (() => {
  const KEY = 'cft.monitor.v1';
  const U = () => Live.util;

  // ── preferências salvas neste navegador ──
  const DEFAULTS = {
    tab: 'fornecedores',
    watch: ['skhynix', 'samsung', 'nvidia', 'microsoft', 'oracle', 'coreweave', 'anthropic'],
    bells: { skhynix: true, samsung: true, nvidia: true },
    off: {},
    vendors: ['azure', 'openai', 'aws'],
    checks: {},
    notified: {},
  };
  let prefs = load();
  let sim = false;
  let lastSummary = () => '';
  function load() {
    try {
      const p = JSON.parse(localStorage.getItem(KEY) || 'null');
      return p ? { ...DEFAULTS, ...p } : JSON.parse(JSON.stringify(DEFAULTS));
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* navegador sem armazenamento: segue em memória */ } }

  // Elo do mecanismo a que cada empresa está exposta (seções 3.1 a 3.3)
  const ELO = {
    skhynix: 'vende memória a poucos compradores de IA (e)', samsung: 'vende memória a poucos compradores de IA (e)',
    nvidia: 'poucos clientes são boa parte da receita (e)', amd: 'poucos clientes são boa parte da receita (e)', broadcom: 'poucos clientes são boa parte da receita (e)', tsmc: 'fabricação concentrada (e)',
    microsoft: 'investe em laboratórios que compram dela (g)', amazon: 'investe em laboratórios que compram dela (g)', google: 'investe em laboratórios que compram dele (g)',
    meta: 'gasto alto em IA e dívida fora do balanço (b)', oracle: 'contratos com laboratórios e dívida (g)', coreweave: 'aluga GPUs com dinheiro emprestado (g)', nebius: 'aluga GPUs com dinheiro emprestado (g)',
    anthropic: 'compromissos maiores que a receita (g)',
  };

  // Fornecedores que uma empresa contrata, ligados à empresa do mapa
  const VENDORS = [
    { id: 'azure', node: 'microsoft', name: 'Microsoft Azure', use: 'nuvem' },
    { id: 'aws', node: 'amazon', name: 'AWS', use: 'nuvem' },
    { id: 'gcp', node: 'google', name: 'Google Cloud', use: 'nuvem' },
    { id: 'oci', node: 'oracle', name: 'Oracle Cloud', use: 'nuvem' },
    { id: 'coreweave', node: 'coreweave', name: 'CoreWeave', use: 'GPUs na nuvem' },
    { id: 'nebius', node: 'nebius', name: 'Nebius', use: 'GPUs na nuvem' },
    { id: 'openai', node: 'openai', name: 'OpenAI (API)', use: 'modelos' },
    { id: 'anthropic', node: 'anthropic', name: 'Anthropic (API)', use: 'modelos' },
  ];
  const VENDOR = Object.fromEntries(VENDORS.map(v => [v.id, v]));
  const FEW_BUYERS = ['skhynix', 'samsung', 'nvidia', 'amd', 'broadcom', 'tsmc'];
  const CHECKS = ['Prazo e cláusula de saída do contrato revisados', 'Fornecedor alternativo testado', 'Dados e modelos exportáveis'];

  // ── retrato simulado: 02/07/2026 (só valores do artigo) ──
  const SIM = {
    quotes: {
      '^KS11': { changePct: -7.89 },
      '000660.KS': { changePct: -14.57 },
      '005930.KS': { changePct: -9.06 },
    },
    minsky: null,
    news: [{
      title: 'Meta vai alugar a clientes externos sua capacidade de processamento excedente',
      why: 'Foi lido como sinal de que um dos maiores compradores de servidores investiu além do que consegue usar: revisão da expectativa sobre a IA (fator "b").',
      next: 'Guias de capex de Microsoft, Amazon e Alphabet nos resultados seguintes.',
      src: 'LIM, 2026; MOON, 2026',
    }],
  };
  const snapshot = () => sim
    ? { quotes: SIM.quotes, minsky: null, sim: true }
    : { quotes: Live.state.quotes, minsky: Live.state.minskyOk ? Live.state.minsky : null, sim: false };

  // ── alertas: regras ligadas + avisos da lista ──
  const SEVERITY = ['kospi-cb', 'kospi-bear', 'mem-10', 'us-10', 'kospi-5', 'minsky', 'sobra'];
  function personal(snap) {
    const out = [];
    prefs.watch.forEach(id => {
      if (!prefs.bells[id]) return;
      const n = NODE_BY_ID[id], q = n && n.ticker && snap.quotes[n.ticker];
      if (q && !q.error && q.changePct != null && Math.abs(q.changePct) >= 5) out.push({ id, label: n.label, chg: q.changePct });
    });
    return out;
  }
  function alerts(snap) {
    const R = Live.evalRules(snap.quotes, snap.minsky);
    const on = R.filter(r => r.on && !prefs.off[r.id]).sort((a, b) => SEVERITY.indexOf(a.id) - SEVERITY.indexOf(b.id));
    return { R, on, personal: personal(snap) };
  }
  function activeCount() {
    if (!Live.state.quotesOk) return 0;
    const a = alerts({ quotes: Live.state.quotes, minsky: Live.state.minskyOk ? Live.state.minsky : null });
    return a.on.length;
  }

  // Texto de cada alerta: o que aconteceu, por que importa, o que observar
  function explain(r, snap) {
    const { pct, nf, bi } = U();
    const k = snap.quotes['^KS11'];
    const kc = k && k.changePct;
    const names = r.hits.map(h => h.label).join(' e ');
    switch (r.id) {
      case 'kospi-cb': return {
        title: `KOSPI cai ${pct(kc).replace('−', '')}`, val: pct(kc),
        why: 'Queda acima do nível que interrompe todo o pregão por 20 minutos. Em 2026, o circuit breaker disparou nove vezes até o fim de julho, contra seis nos 26 anos anteriores.',
        next: 'Produtos alavancados sobre Samsung e SK Hynix: o rebalanceamento diário amplia o movimento (fator "f").',
        src: 'GAUTAM et al., 2026', node: 'samsung' };
      case 'kospi-5': return {
        title: `KOSPI cai ${pct(kc).replace('−', '')}`, val: pct(kc),
        why: 'Queda do tamanho dos dias do Quadro 1. Em 2026, dias assim vieram em sequência porque o índice estava concentrado em duas fabricantes de memória (fator "a").',
        next: kc > -8 ? `Faltam ${nf(8 + kc, 2)} ponto(s) para o nível do circuit breaker (−8%).` : 'O nível do circuit breaker foi atingido.',
        src: 'Quadro 1 do artigo', node: 'skhynix' };
      case 'kospi-bear': return {
        title: 'KOSPI em mercado de baixa', val: pct(r.fromRec),
        why: `O índice está 20% ou mais abaixo do recorde de ${U().KOSPI_RECORD.date}, como ficou em 08/07/2026 (−20,5%).`,
        next: 'Se a queda se concentra em Samsung e SK Hynix (fator "a") ou se espalha pelo índice.',
        src: 'seção 3.3.2', node: 'samsung' };
      case 'mem-10': return {
        title: `${names} cai ${r.hits.map(h => pct(h.chg).replace('−', '')).join(' e ')}`, val: pct(Math.min(...r.hits.map(h => h.chg))),
        why: 'A receita das fabricantes de memória depende das compras de servidores de poucos clientes de IA (fator "e"). Com cerca de metade do KOSPI nas duas, a queda chega ao índice (fator "a").',
        next: 'A outra fabricante no mesmo pregão, vendas de estrangeiros e ETFs alavancados sobre a ação.',
        src: 'seção 3.3.3; MOON, 2026', node: r.hits[0].id };
      case 'us-10': return {
        title: `${names} cai ${r.hits.map(h => pct(h.chg).replace('−', '')).join(' e ')}`, val: pct(Math.min(...r.hits.map(h => h.chg))),
        why: 'Revisão de expectativa sobre a IA nos EUA. Em 27/01/2025, a DeepSeek derrubou a Nvidia em 17% em um pregão (fator "c").',
        next: 'Se a queda chega às fabricantes de memória coreanas no pregão seguinte (fator "e").',
        src: 'seção 3.3.1; VALETKEVITCH, 2025', node: r.hits[0].id };
      case 'minsky': return {
        title: `${r.hits.map(h => `${h.label} (${h.posture.toLowerCase()})`).join(' e ')}: fora da postura hedge`, val: `${r.hits.length} empresa${r.hits.length > 1 ? 's' : ''}`,
        why: 'O caixa da operação dos últimos 12 meses não cobre os juros mais a dívida que vence em 12 meses: a empresa precisa refinanciar (MINSKY, 2008, p. 230).',
        next: 'O próximo balanço trimestral e novas emissões de dívida da empresa.',
        src: 'SEC EDGAR · método na aba Método', node: r.hits[0].id };
      case 'sobra': return {
        title: `${names}: investe mais do que o caixa paga`, val: r.hits.length === 1 ? bi(r.hits[0].sobra) : `${r.hits.length} empresas`,
        why: 'Caixa da operação menos capex e juros é negativo: a expansão depende de dívida ou de novas captações, o passo 4 da cadeia de promessas (seção 3.2.2).',
        next: 'Emissões de títulos, crédito privado e SPVs ligados à empresa.',
        src: 'SEC EDGAR · seção 3.2.2', node: r.hits[0].id };
    }
    return null;
  }

  // ═══ RENDER ═══
  function render() {
    if (!$('screen-analysis')) return;
    renderHead();
    if (prefs.tab === 'carteira') renderCarteira();
    if (prefs.tab === 'fornecedores') renderFornecedores();
  }

  function renderHead() {
    ['fornecedores', 'carteira', 'metodo'].forEach(t => {
      const on = prefs.tab === t;
      $('tabbtn-' + t).setAttribute('aria-selected', on);
      $('tabbtn-' + t).tabIndex = on ? 0 : -1;
      $('tab-' + t).hidden = !on;
    });
    const simBtn = $('mon-sim');
    simBtn.setAttribute('aria-pressed', sim);
    simBtn.textContent = sim ? 'Vendo 02/07/2026 · voltar a hoje' : 'Ver um caso real: 02/07/2026';
    simBtn.classList.toggle('on', sim);
    $('mon-sim-banner').hidden = !sim;
    const st = $('mon-status');
    if (sim) st.innerHTML = `<span class="live-dot"></span> simulação`;
    else if (Live.state.quotesOk) st.innerHTML = `<span class="live-dot on"></span> ao vivo · ${U().hhmm(Live.state.quotesAt)}`;
    else if (Live.state.quotesOk === false) st.innerHTML = `<span class="live-dot off"></span> sem dados ao vivo`;
    else st.innerHTML = `<span class="live-dot"></span> carregando…`;
    const nb = $('mon-notify');
    const perm = 'Notification' in window ? Notification.permission : 'unsupported';
    nb.textContent = perm === 'granted' ? 'Avisos do navegador ligados' : perm === 'denied' ? 'Avisos bloqueados no navegador' : perm === 'unsupported' ? 'Navegador sem avisos' : 'Avisar no navegador';
    nb.disabled = perm !== 'default';
  }

  function renderCarteira() {
    const snap = snapshot();
    const { esc, pct, nf, money, seriesStats, okQuote } = U();
    const a = alerts(snap);

    // O que mudou
    const cards = [];
    a.on.forEach(r => {
      const x = explain(r, snap);
      if (x) cards.push({ tag: 'Sinal aceso', sev: 'hi', ...x });
    });
    const moves = [];
    a.personal.forEach(p => {
      if (a.on.some(r => r.hits.some(h => h.id === p.id))) return;   // já está num alerta de regra
      moves.push({ tag: p.chg < 0 ? 'Queda' : 'Alta', sev: p.chg < 0 ? 'hi' : 'up', title: `${p.label} ${p.chg < 0 ? 'cai' : 'sobe'} ${pct(p.chg).replace(/^[+−]/, '')}`, val: pct(p.chg),
        why: `${ELO[p.id] ? ELO[p.id].charAt(0).toUpperCase() + ELO[p.id].slice(1) + '.' : ''} Você pediu aviso para variações de 5% ou mais.`,
        next: 'Abra a empresa para ver as ligações, o ciclo de investimento e compra e as notícias.', src: snap.sim ? 'MOON, 2026' : 'Yahoo Finance', node: p.id });
    });
    if (snap.sim) SIM.news.forEach(n => cards.push({ tag: 'Notícia', sev: 'news', title: n.title, val: 'notícia', why: n.why, next: n.next, src: n.src, node: 'meta' }));

    const cardHTML = (c, i) => `
        <article class="mon-alert sev-${c.sev} reveal" style="animation-delay:${i * 60}ms">
          <div class="mon-alert-top">
            <span class="mon-alert-title"><span class="mon-tag">${esc(c.tag)}</span><strong>${esc(c.title)}</strong></span>
            <span class="mon-alert-val">${esc(c.val)}</span>
          </div>
          <div class="mon-alert-grid">
            <div><span class="mon-k">Por que importa</span><span>${esc(c.why)}</span></div>
            <div><span class="mon-k">O que observar a seguir</span><span>${esc(c.next)}</span></div>
          </div>
          <div class="mon-alert-foot"><span>${esc(c.src)}</span>${c.node && NODE_BY_ID[c.node] ? `<button type="button" class="mon-link" data-open="${c.node}">Abrir ${esc(NODE_BY_ID[c.node].label)} →</button>` : ''}</div>
        </article>`;
    const mv = $('mon-moves');
    if (mv) mv.innerHTML = moves.length ? moves.map(cardHTML).join('') : `<div class="mon-empty">${!snap.sim && !Live.state.quotesOk ? 'Sem cotações ao vivo agora.' : 'Nenhum ativo da sua lista variou 5% ou mais hoje.'}</div>`;
    const feed = $('mon-feed');
    if (!snap.sim && !Live.state.quotesOk) {
      feed.innerHTML = `<div class="mon-empty">${Live.state.quotesOk === false ? 'Sem cotações ao vivo agora: não dá para avaliar as regras de mercado. Use "Ver um caso real: 02/07/2026" para ver como os sinais aparecem.' : 'Carregando cotações…'}</div>`;
    } else if (!cards.length) {
      feed.innerHTML = `<div class="mon-empty"><strong>Nenhum sinal aceso agora.</strong>${closest(snap)}</div>`;
    } else {
      feed.innerHTML = cards.map(cardHTML).join('');
    }

    // Sua carteira dentro da rede
    const exp = $('mon-exposure');
    if (exp) {
      const L = Live.loops();
      const netNodes = new Set(L.flatMap(x => [x.investor, x.lab]));
      const ids = prefs.watch.filter(id => NODE_BY_ID[id]);
      const inNet = ids.filter(id => netNodes.has(id));
      const risk = ids.filter(id => NODE_BY_ID[id].color === 'coral');
      const few = ids.filter(id => FEW_BUYERS.includes(id));
      const names = arr => arr.map(id => NODE_BY_ID[id].label).join(', ');
      exp.innerHTML = ids.length ? `
        <span class="mon-k">Sua carteira · ${ids.length} ativo${ids.length > 1 ? 's' : ''}</span>
        <strong>${inNet.length} de ${ids.length} posições estão na mesma rede de investimento e compra${inNet.length ? ' (' + esc(names(inNet)) + ')' : ''}.</strong>
        <div class="mon-exp-grid">
          <div><b>${risk.length}</b> <span>assume${risk.length === 1 ? '' : 'm'} o risco da cadeia${risk.length ? ': ' + esc(names(risk)) : ''}</span></div>
          <div><b>${few.length}</b> <span>depende${few.length === 1 ? '' : 'm'} de poucos compradores de IA${few.length ? ': ' + esc(names(few)) : ''}</span></div>
        </div>
        <span>${inNet.length + few.length > 1 ? 'Se a expectativa sobre a IA for revista, essas posições tendem a se mover juntas: diversificar entre elas protege menos do que parece. Foi o que aconteceu com Samsung e SK Hynix na Coreia em 2026.' : 'Pouca exposição à rede nesta carteira.'}</span>
        <label class="mon-check mon-lev"><input type="checkbox" data-lev="1"${prefs.lev ? ' checked' : ''}> Tenho ETF alavancado (2× ou 3×) de ações de IA ou de semicondutores</label>
        ${prefs.lev ? '<span class="mon-lev-warn">Na Coreia, foi a alavancagem que transformou quedas em tombos: esses ETFs rebalanceiam todo dia e ampliam o movimento nos dois sentidos (+2 a 4 pontos em um movimento de 10%, pelo BIS).</span>' : ''}` : `<span class="mon-k">Sua carteira</span><strong>Adicione abaixo as ações que você tem para ver a exposição à rede.</strong>`;
    }

    // Minha lista
    const rows = prefs.watch.filter(id => NODE_BY_ID[id]).map(id => {
      const n = NODE_BY_ID[id];
      const q = n.ticker ? snap.quotes[n.ticker] : null;
      const live = !snap.sim && okQuote(q);
      const chg = q && !q.error ? q.changePct : null;
      const st = live ? seriesStats(q) : {};
      const bell = !!prefs.bells[id];
      return `<tr>
        <td><button type="button" class="mon-link mon-asset" data-open="${id}">${esc(n.label)}</button> <span class="mon-tk">${esc(n.ticker || 'sem cotação')}</span></td>
        <td class="num">${live ? money(q, q.price) : '—'}</td>
        <td class="num ${chg == null ? '' : chg < 0 ? 'neg' : 'pos'}">${chg == null ? '—' : pct(chg)}</td>
        <td class="num">${st.sincePeak != null ? pct(st.sincePeak) : '—'}</td>
        <td>${esc(ELO[id] || '—')}</td>
        <td class="act">
          <button type="button" class="mon-icon${bell ? ' on' : ''}" data-bell="${id}" aria-pressed="${bell}" aria-label="Avisar sobre ${esc(n.label)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg></button>
          <button type="button" class="mon-icon" data-remove="${id}" aria-label="Tirar ${esc(n.label)} da lista"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </td></tr>`;
    }).join('');
    $('mon-watch').innerHTML = prefs.watch.length ? `<table class="mon-table">
      <thead><tr><th>Ativo</th><th class="num">Preço</th><th class="num">Dia</th><th class="num">Desde o recorde do KOSPI</th><th>Por que observar</th><th class="act"><span class="sr-only">Ações</span></th></tr></thead>
      <tbody>${rows}</tbody></table>` : `<div class="mon-empty">Sua carteira está vazia. Adicione um ativo acima.</div>`;
    const avail = NODES.filter(n => n.ticker && !prefs.watch.includes(n.id));
    $('mon-add-select').innerHTML = avail.map(n => `<option value="${n.id}">${esc(n.label)} (${esc(n.ticker)})</option>`).join('');
    $('mon-add-form').hidden = !avail.length;

    // KOSPI
    const k = snap.quotes['^KS11'];
    const kc = k && !k.error ? k.changePct : null;
    const kLive = !snap.sim && okQuote(k);
    const fromRec = kLive ? (k.price / U().KOSPI_RECORD.value - 1) * 100 : null;
    $('mon-kospi').innerHTML = `
      <h2 class="mon-h2">KOSPI</h2>
      <div class="mon-big ${kc == null ? '' : kc < 0 ? 'neg' : 'pos'}">${kc == null ? '—' : pct(kc, 2)} <span>no dia</span></div>
      <div class="mon-meter" role="img" aria-label="Distância até o circuit breaker de −8%"><div style="width:${kc != null && kc < 0 ? Math.min(100, -kc / 8 * 100) : 0}%"></div><span class="mon-meter-mark"></span></div>
      <div class="mon-note">${kc == null ? 'Sem dado agora.' : kc >= 0 ? 'Dia de alta: longe do circuit breaker (queda de 8%, que para a bolsa por 20 minutos).' : kc > -8 ? `Faltam ${nf(8 + kc, 2)} ponto(s) até o circuit breaker (−8%).` : 'Nível do circuit breaker atingido (−8%).'}</div>
      ${kLive ? `<div class="mon-note">${nf(k.price)} pts · ${pct(fromRec)} do recorde de ${U().KOSPI_RECORD.date}</div>` : ''}`;

    // Minhas regras
    $('mon-rules').innerHTML = a.R.map(r => {
      const on = !prefs.off[r.id];
      return `<div class="mon-rule${r.on && on ? ' hit' : ''}">
        <div class="mon-rule-txt"><span>${esc(r.text)}</span><span class="mon-note">${esc(r.short)}${r.val ? ' · ' + esc(r.val) : ''}</span></div>
        ${r.on && on ? '<span class="mon-hit">acionada</span>' : ''}
        <button type="button" role="switch" class="mon-switch" aria-checked="${on}" data-rule="${r.id}" aria-label="${esc(r.text)}"><span></span></button>
      </div>`;
    }).join('');
    $('mon-rules-count').textContent = `${a.R.filter(r => !prefs.off[r.id]).length} de ${a.R.length} ligadas`;
  }

  // Quando nada foi acionado: o que está mais perto de acionar
  function closest(snap) {
    const { pct } = U();
    const items = [];
    const k = snap.quotes['^KS11'];
    if (k && k.changePct != null) items.push(`KOSPI ${pct(k.changePct)} no dia (regra: −5%)`);
    const worst = (ids) => ids.map(id => [id, NODE_BY_ID[id] && snap.quotes[NODE_BY_ID[id].ticker]]).filter(([, q]) => q && !q.error && q.changePct != null).sort((a, b) => a[1].changePct - b[1].changePct)[0];
    const m = worst(['skhynix', 'samsung']);
    if (m) items.push(`${NODE_BY_ID[m[0]].label} ${pct(m[1].changePct)} (regra: −10%)`);
    const u = worst(['nvidia', 'amd', 'broadcom', 'microsoft', 'amazon', 'google', 'meta', 'oracle', 'coreweave', 'anthropic', 'nebius', 'tsmc']);
    if (u) items.push(`${NODE_BY_ID[u[0]].label} ${pct(u[1].changePct)} (regra: −10%)`);
    return items.length ? `<span class="mon-note">Mais perto de acionar: ${items.join(' · ')}</span>` : '';
  }

  // ═══ FORNECEDORES ═══
  function renderFornecedores() {
    const { esc, bi, nf, pct, minskyOf, POSTURE_LABEL, okQuote } = U();
    const mine = prefs.vendors.map(id => VENDOR[id]).filter(Boolean);
    const nodes = new Set(mine.map(v => v.node));
    const loops = Live.loops();

    // Resumo para o comitê: quantos fornecedores estão na mesma rede de aporte e compra
    const inNet = mine.filter(v => loops.some(L => L.investor === v.node || L.lab === v.node));
    const labs = [...new Set(loops.filter(L => nodes.has(L.investor) || nodes.has(L.lab)).map(L => NODE_BY_ID[L.lab].label))];
    const out = mine.filter(v => !inNet.includes(v));
    // Fora da rede não quer dizer sem risco: quem depende de dinheiro novo segundo os balanços na SEC
    // Quem depende de dinheiro novo: balanço na SEC (postura e sobra) ou, nos laboratórios sem balanço lido, os compromissos do artigo
    const needy = mine.filter(v => { const m = minskyOf(v.node); return m ? (m.posture !== 'hedge' || (m.sobra != null && m.sobra < 0)) : (v.node === 'openai' || v.node === 'anthropic'); });
    const needyTxt = needy.length ? ` Dependem de dinheiro novo para crescer: ${needy.map(v => v.name).join(', ')}.` : '';
    // Fora dos ciclos de aporte não quer dizer fora da rede: quem vende capacidade para os mesmos laboratórios
    const LABS = ['openai', 'anthropic'];
    const buyersOf = v => [...new Set(EDGES.filter(e => e.to === v.node && LABS.includes(e.from) && /compra/.test(e.label)).map(e => NODE_BY_ID[e.from].label))];
    const outTxt = out.length ? ' ' + out.map(v => { const b = buyersOf(v); return b.length ? `${v.name} não tem ciclo de aporte, mas vende capacidade para ${b.join(' e ')}.` : `${v.name}: sem ligação direta com os laboratórios.`; }).join(' ') : '';
    $('mon-summary').innerHTML = mine.length ? `<section class="mon-summary">
      <span class="mon-k">Risco · resumo para o comitê</span>
      <strong>${inNet.length} de ${mine.length} fornecedor${mine.length > 1 ? 'es' : ''} na mesma rede de investimento e compra${labs.length ? ': ' + (inNet.length === mine.length ? 'todos' : 'eles') + ' se ligam à ' + esc(labs.join(' ou à ')) : ''}.</strong>
      <span>${inNet.length > 1 ? 'Trocar um pelo outro diversifica menos do que parece: se a receita esperada desses laboratórios cair, o efeito chega a todos ao mesmo tempo.' : 'Pouca ligação entre os seus fornecedores nesta base.'}${esc(outTxt)}${esc(needyTxt)}</span>
      <div class="mon-summary-act"><button type="button" class="mon-btn mon-btn-light" id="mon-copy">Copiar resumo para o comitê</button><span class="mon-note" id="mon-copy-st" aria-live="polite"></span></div>
    </section>` : '';
    lastSummary = () => {
      const lines = [`Fornecedores de IA: ${inNet.length} de ${mine.length} na mesma rede de investimento e compra${labs.length ? ' (ligados a ' + labs.join(' ou ') + ')' : ''}.`];
      mine.forEach(v => {
        const m = minskyOf(v.node);
        const vl = loops.filter(L => L.investor === v.node || L.lab === v.node).map(L => NODE_BY_ID[L.investor === v.node ? L.lab : L.investor].label);
        lines.push(`- ${v.name}: ${m ? 'postura ' + POSTURE_LABEL[m.posture].toLowerCase() : 'postura não calculada'}; ciclos com ${vl.length ? vl.join(', ') : 'nenhum'}.`);
      });
      if (outTxt) lines.push(outTxt.trim());
      if (needyTxt) lines.push(needyTxt.trim());
      lines.push(`Fonte: Financiamento circular na IA (circularfinancetracker.vercel.app), ${new Date().toLocaleDateString('pt-BR')}. Não é recomendação.`);
      return lines.join('\n');
    };

    // Risco correlacionado: dois fornecedores seus no mesmo ciclo de aporte e compra
    const corr = loops.filter(L => nodes.has(L.investor) && nodes.has(L.lab));
    $('mon-corr').innerHTML = corr.map(L => {
      const inv = NODE_BY_ID[L.investor].label, lab = NODE_BY_ID[L.lab].label;
      return `<section class="mon-corr">
        <strong>Risco correlacionado: ${esc(inv)} e ${esc(lab)} estão no mesmo ciclo</strong>
        <span>${esc(inv)} aportou ${esc(L.aporte.value)} na ${esc(lab)}, e a ${esc(lab)} se comprometeu a comprar ${esc(L.compra.value)} da ${esc(inv)}. Se a ${esc(lab)} não conseguir novas captações, a receita contratada da ${esc(inv)} também sofre: usar os dois diversifica menos do que parece.</span>
        <span class="mon-note">${esc(L.aporte.source)} · ${esc(L.compra.source)}</span>
      </section>`;
    }).join('');

    $('mon-vendors').innerHTML = mine.length ? mine.map(v => {
      const n = NODE_BY_ID[v.node];
      const m = minskyOf(v.node);
      const lab = n.color === 'coral' && !m;
      let posture, funding, watch = false;
      if (m) {
        posture = `${POSTURE_LABEL[m.posture]} · cobertura ${m.cobertura == null ? '—' : nf(m.cobertura, 1) + '×'}`;
        funding = m.sobra == null ? '—' : m.sobra < 0 ? `sim: faltam ${bi(-m.sobra)} após capex e juros` : `não: sobram ${bi(m.sobra)}`;
        watch = m.posture !== 'hedge' || (m.sobra != null && m.sobra < 0);
      } else if (v.node === 'openai') {
        posture = 'não listada: sem balanço público'; funding = 'sim: compromissos acima da receita (seção 3.2.2)'; watch = true;
      } else if (v.node === 'anthropic') {
        posture = 'listada em 19/11/2026: o app ainda não lê o balanço'; funding = 'sim: US$ 895,4 bi em compromissos, ~19× a receita anualizada'; watch = true;
      } else {
        posture = Live.state.minskyOk == null ? 'carregando balanços…' : 'o app ainda não lê este balanço'; funding = '—'; watch = lab;
      }
      const vl = loops.filter(L => L.investor === v.node || L.lab === v.node).map(L => NODE_BY_ID[L.investor === v.node ? L.lab : L.investor].label);
      const q = n.ticker ? Live.state.quotes[n.ticker] : null;
      const chk = CHECKS.map((c, i) => {
        const key = `${v.id}:${i}`;
        return `<label class="mon-check"><input type="checkbox" data-check="${key}"${prefs.checks[key] ? ' checked' : ''}> ${esc(c)}</label>`;
      }).join('');
      return `<article class="mon-vendor">
        <div class="mon-vendor-top">
          <div><strong>${esc(v.name)}</strong><span class="mon-note"> · ${esc(v.use)}</span></div>
          <span class="mon-pill ${watch ? 'warn' : 'ok'}">${watch ? 'atenção' : 'estável'}</span>
        </div>
        <dl class="mon-dl">
          <dt>Postura (Minsky)</dt><dd>${esc(posture)}</dd>
          <dt>Depende de captação?</dt><dd>${esc(funding)}</dd>
          <dt>Ciclos de aporte e compra</dt><dd>${vl.length ? esc(vl.join(', ')) : 'nenhum completo'}</dd>
          <dt>Ação hoje</dt><dd>${okQuote(q) && q.changePct != null ? pct(q.changePct) : '—'}</dd>
        </dl>
        <div class="mon-checks"><span class="mon-k">Plano de contingência</span>${chk}</div>
        <div class="mon-vendor-foot">
          <button type="button" class="mon-link" data-open="${v.node}">Ver conexões →</button>
          <button type="button" class="mon-link muted" data-vremove="${v.id}">Tirar da lista</button>
        </div>
      </article>`;
    }).join('') : `<div class="mon-empty">Adicione os fornecedores que sua empresa usa.</div>`;

    document.querySelectorAll('input[data-check^="jur:"]').forEach(c => { c.checked = !!prefs.checks[c.dataset.check]; });
    const avail = VENDORS.filter(v => !prefs.vendors.includes(v.id));
    $('mon-vendor-select').innerHTML = avail.map(v => `<option value="${v.id}">${esc(v.name)}</option>`).join('');
    $('mon-vendor-form').hidden = !avail.length;
  }

  // ═══ AVISOS DO NAVEGADOR ═══
  function onData() {
    if (sim || !('Notification' in window) || Notification.permission !== 'granted' || !Live.state.quotesOk) { Live.paintAnalysisButton && Live.paintAnalysisButton(); return; }
    const snap = { quotes: Live.state.quotes, minsky: Live.state.minskyOk ? Live.state.minsky : null };
    const a = alerts(snap);
    const day = new Date().toISOString().slice(0, 10);
    const send = (key, title, body) => {
      if (prefs.notified[key]) return;
      prefs.notified[key] = 1;
      try { new Notification(title, { body, tag: key }); } catch (e) { /* alguns navegadores só notificam via service worker */ }
    };
    a.on.forEach(r => { const x = explain(r, snap); if (x) send(`${r.id}:${day}`, x.title, x.why); });
    a.personal.forEach(p => send(`lista:${p.id}:${day}`, `${p.label} ${U().pct(p.chg)} hoje`, `Elo exposto: ${ELO[p.id] || '—'}`));
    // guarda só os avisos dos últimos dias
    Object.keys(prefs.notified).forEach(k => { if (!k.endsWith(day)) delete prefs.notified[k]; });
    save();
  }

  // ═══ EVENTOS ═══
  function bind() {
    const root = $('screen-analysis');
    if (!root) return;
    root.querySelectorAll('[role="tab"]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
    root.querySelector('.mon-tabs').addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const order = ['fornecedores', 'carteira', 'metodo'];
      const i = order.indexOf(prefs.tab) + (e.key === 'ArrowRight' ? 1 : -1);
      setTab(order[(i + order.length) % order.length]);
      $('tabbtn-' + prefs.tab).focus();
    });
    $('mon-sim').addEventListener('click', () => { sim = !sim; render(); });
    $('mon-notify').addEventListener('click', async () => {
      if (!('Notification' in window)) return;
      try { await Notification.requestPermission(); } catch (e) { /* ignorado */ }
      renderHead(); onData();
    });
    $('mon-add-form').addEventListener('submit', e => {
      e.preventDefault();
      const id = $('mon-add-select').value;
      if (id && !prefs.watch.includes(id)) { prefs.watch.push(id); prefs.bells[id] = true; save(); render(); }
    });
    $('mon-vendor-form').addEventListener('submit', e => {
      e.preventDefault();
      const id = $('mon-vendor-select').value;
      if (id && !prefs.vendors.includes(id)) { prefs.vendors.push(id); save(); render(); }
    });
    root.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (!t) return;
      if (t.dataset.open) { onNodeClick(t.dataset.open); return; }
      if (t.dataset.bell) { prefs.bells[t.dataset.bell] = !prefs.bells[t.dataset.bell]; save(); render(); Live.paintAnalysisButton(); return; }
      if (t.dataset.remove) { prefs.watch = prefs.watch.filter(id => id !== t.dataset.remove); save(); render(); Live.paintAnalysisButton(); return; }
      if (t.dataset.rule) { prefs.off[t.dataset.rule] = !prefs.off[t.dataset.rule]; save(); render(); Live.paintAnalysisButton(); return; }
      if (t.dataset.vremove) { prefs.vendors = prefs.vendors.filter(id => id !== t.dataset.vremove); save(); render(); return; }
      if (t.id === 'mon-copy') {
        const st = $('mon-copy-st');
        const text = lastSummary();
        const done = ok => { if (st) st.textContent = ok ? 'Resumo copiado.' : 'Não deu para copiar neste navegador.'; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), () => done(false));
        else done(false);
      }
    });
    root.addEventListener('change', e => {
      const c = e.target.closest('input[data-check]');
      if (c) { prefs.checks[c.dataset.check] = c.checked; save(); }
      const lv = e.target.closest('input[data-lev]');
      if (lv) { prefs.lev = lv.checked; save(); render(); }
    });
  }
  function todayLine() {
    const el = $('today-line');
    if (!el) return;
    if (!Live.state.quotesOk) { el.textContent = ''; return; }
    const snap = { quotes: Live.state.quotes, minsky: Live.state.minskyOk ? Live.state.minsky : null };
    const k = snap.quotes['^KS11'];
    const fromRec = k && !k.error && k.price != null ? (k.price / U().KOSPI_RECORD.value - 1) * 100 : null;
    // Linha neutra para os dois públicos: só o fato do caso coreano
    el.textContent = fromRec != null && fromRec < 0 ? `Hoje: a bolsa da Coreia está ${U().pct(fromRec).replace('−', '')} abaixo do pico de 2026.` : '';
  }
  function setTab(t) {
    prefs.tab = t; save(); render();
    if (t === 'metodo') $('analysis-scroll').scrollTop = 0;
  }

  document.addEventListener('DOMContentLoaded', bind);
  return { render, onData, activeCount, setTab, todayLine };
})();
