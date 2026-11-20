// ── PALETA ──────────────────────────────────────────────────────────────
const COLORS = {
  coral:  { bg: '#FF5757', text: '#ffffff', shadow: 'rgba(255,87,87,0.32)',  badge: { bg: '#FFF0F0', text: '#FF5757' } },
  amber:  { bg: '#FFBA41', text: '#6b3e00', shadow: 'rgba(255,186,65,0.30)', badge: { bg: '#FFF9E6', text: '#92600A' } },
  blue:   { bg: '#4F8EF7', text: '#ffffff', shadow: 'rgba(79,142,247,0.28)', badge: { bg: '#EEF4FF', text: '#2563EB' } },
  violet: { bg: '#9B5CF6', text: '#ffffff', shadow: 'rgba(155,92,246,0.32)', badge: { bg: '#FAF5FF', text: '#7C3AED' } },
};

// ── NÓS ─────────────────────────────────────────────────────────────────
const NODES = [
  { id: 'nvidia',    label: 'Nvidia',    color: 'coral',  radius: 38, shape: 'circle',  category: 'Alto risco circular/dívida' },
  { id: 'openai',    label: 'OpenAI',    color: 'coral',  radius: 32, shape: 'circle',  category: 'Alto risco circular/dívida' },
  { id: 'microsoft', label: 'Microsoft', color: 'coral',  radius: 25, shape: 'circle',  category: 'Alto risco circular/dívida' },
  { id: 'oracle',    label: 'Oracle',    color: 'coral',  radius: 22, shape: 'circle',  category: 'Alto risco circular/dívida' },
  { id: 'skhynix',   label: 'SK Hynix',  color: 'amber',  radius: 20, shape: 'circle',  category: 'Alto risco de concentração operacional' },
  { id: 'samsung',   label: 'Samsung',   color: 'amber',  radius: 18, shape: 'circle',  category: 'Alto risco de concentração operacional' },
  { id: 'tsmc',      label: 'TSMC',      color: 'blue',   radius: 17, shape: 'circle',  category: 'Neutro' },
  { id: 'amazon',    label: 'Amazon',    color: 'blue',   radius: 15, shape: 'circle',  category: 'Neutro' },
  { id: 'google',    label: 'Google',    color: 'blue',   radius: 14, shape: 'circle',  category: 'Neutro' },
  { id: 'meta',      label: 'Meta',      color: 'blue',   radius: 13, shape: 'circle',  category: 'Neutro' },
  { id: 'stargate',  label: 'Stargate',  color: 'violet', radius: 14, shape: 'diamond', category: 'SPV / Joint Venture' },
];

// ── ARESTAS ──────────────────────────────────────────────────────────────
const EDGES = [
  { from: 'nvidia',    to: 'openai',    tag: 'tag-equity',   label: 'equity',        value: 'US$ 100bi',  date: 'set. 2025', source: 'Reuters' },
  { from: 'nvidia',    to: 'openai',    tag: 'tag-hardware',  label: 'hardware',      value: '5GW compute', date: 'fev. 2026', source: 'OpenAI' },
  { from: 'microsoft', to: 'openai',    tag: 'tag-equity',   label: 'equity',        value: 'US$ 13,8bi', date: 'out. 2025', source: 'Microsoft' },
  { from: 'openai',    to: 'microsoft', tag: 'tag-cloud',    label: 'cloud',         value: 'US$ 250bi',  date: 'out. 2025', source: 'SEC 8-K' },
  { from: 'amazon',    to: 'openai',    tag: 'tag-equity',   label: 'equity',        value: 'US$ 50bi',   date: 'fev. 2026', source: 'SEC 8-K' },
  { from: 'amazon',    to: 'openai',    tag: 'tag-hardware',  label: 'hardware',      value: 'US$ 138bi',  date: 'fev. 2026', source: 'Amazon' },
  { from: 'openai',    to: 'amazon',    tag: 'tag-cloud',    label: 'cloud',         value: 'US$ 38bi',   date: 'nov. 2025', source: 'Amazon' },
  { from: 'oracle',    to: 'openai',    tag: 'tag-spv',      label: 'SPV',           value: 'US$ 500bi',  date: 'jan. 2025', source: 'OpenAI' },
  { from: 'oracle',    to: 'openai',    tag: 'tag-compra',   label: 'compra',        value: '~US$ 300bi', date: '2025',      source: 'Reuters' },
  { from: 'oracle',    to: 'nvidia',    tag: 'tag-hardware',  label: 'hardware',      value: '~US$ 40bi',  date: 'mai. 2025', source: 'Reuters' },
  { from: 'nvidia',    to: 'tsmc',      tag: 'tag-supply',   label: 'fabricação',    value: 'n/d',        date: '2025–26',   source: 'Reuters' },
  { from: 'nvidia',    to: 'skhynix',   tag: 'tag-supply',   label: 'HBM supply',    value: '>US$ 500bi', date: 'jun. 2026', source: 'Reuters' },
  { from: 'nvidia',    to: 'samsung',   tag: 'tag-supply',   label: 'HBM supply',    value: 'n/d',        date: '2025–26',   source: 'Reuters' },
  { from: 'nvidia',    to: 'samsung',   tag: 'tag-hardware',  label: 'hardware',      value: '50k chips',  date: 'out. 2025', source: 'Reuters' },
  { from: 'openai',    to: 'google',    tag: 'tag-cloud',    label: 'cloud',         value: 'n/d',        date: 'jun. 2025', source: 'Reuters' },
  { from: 'microsoft', to: 'stargate',  tag: 'tag-spv',      label: 'parceria',      value: 'n/d',        date: 'jan. 2025', source: 'OpenAI' },
  { from: 'oracle',    to: 'stargate',  tag: 'tag-spv',      label: 'SPV equity',    value: 'parte de US$ 500bi', date: 'jan. 2025', source: 'OpenAI' },
  { from: 'openai',    to: 'stargate',  tag: 'tag-spv',      label: 'SPV equity',    value: 'parte de US$ 500bi', date: 'jan. 2025', source: 'OpenAI' },
];

// ── FATOS ────────────────────────────────────────────────────────────────
const FACTS = {
  nvidia:    '"Até US$ 100bi + 10GW de computação anunciados" (Reuters, set. 2025). "Parceria plurianual SK Hynix para memória de próxima geração" (Nvidia, jun. 2026).',
  openai:    '"Rodada de US$ 110bi — US$ 30bi da Nvidia + US$ 50bi da Amazon" (OpenAI, fev. 2026). "Stargate: US$ 500bi em infraestrutura de IA" (OpenAI, jan. 2025).',
  microsoft: '"OpenAI contratou US$ 250bi em serviços Azure" (SEC 8-K, out. 2025). "Fornecimento de GPUs dedicadas à IREN por 5 anos, US$ 3,6bi" (SEC, fev. 2026).',
  oracle:    'Parte fundadora do Stargate. Contratos de capacidade futura ~US$ 300bi (Reuters, 2025). Comprou ~US$ 40bi em hardware Nvidia (Reuters, mai. 2025).',
  skhynix:   '"Demanda total para DRAM, HBM e NAND do ano seguinte assegurada" (Reuters, out. 2025).',
  samsung:   '"HBM4 à Nvidia e 50.000 chips Nvidia para fábrica inteligente" (Reuters, out. 2025).',
  tsmc:      'Principal fabricante dos chips Nvidia (A100/H100/Blackwell). Expansão de capacidade com contratos de longo prazo.',
  amazon:    '"Investiu US$ 50bi na OpenAI + contratos Trainium de US$ 138bi" (SEC 8-K, fev. 2026).',
  google:    'Recebe contratos de cloud da OpenAI (jun. 2025). Desenvolve TPUs com contratos de longo prazo.',
  meta:      'Expansão de infraestrutura de IA com contratos de chips e servidores. Valuation influenciado por expectativas de IA.',
  stargate:  'Joint venture / SPV fundado por OpenAI, Oracle e SoftBank. Veículo para até US$ 500bi em infraestrutura. Não é empresa operacional — não produz receita própria. Microsoft é parceira tecnológica sem equity inicial.',
};

// ── DETALHES DAS EMPRESAS (descrição + papel na bolha) ─────────────────────
const DETAILS = {
  nvidia: {
    desc: 'Fabricante líder de GPUs e plataformas de computação acelerada; fornece o hardware (A100/H100/Blackwell) que treina a maioria dos modelos de IA de fronteira.',
    bubble: 'Epicentro do financiamento circular: investe em clientes (até US$ 100bi na OpenAI) que usam o dinheiro para comprar suas próprias GPUs, inflando receita e valuation ao mesmo tempo.',
  },
  openai: {
    desc: 'Laboratório de IA criador do ChatGPT e da família GPT; opera como empresa de lucro limitado com forte queima de caixa.',
    bubble: 'Nó central da bolha: assume compromissos de compute (Azure, Oracle, Amazon) e infraestrutura (Stargate) na casa das centenas de bilhões, muito acima da receita, sustentados por rodadas sucessivas de capital.',
  },
  microsoft: {
    desc: 'Big tech de software e cloud (Azure); principal parceiro comercial e investidor inicial da OpenAI.',
    bubble: 'Financia a OpenAI com equity e crédito em Azure e reconhece como receita contratos de cloud que a própria investida paga com capital levantado — exemplo de receita circular.',
  },
  oracle: {
    desc: 'Empresa de banco de dados e cloud (OCI) em pivô agressivo para infraestrutura de IA.',
    bubble: 'Assumiu contratos de capacidade futura (~US$ 300bi) e compra hardware Nvidia com dívida, apostando em demanda ainda não realizada; sócia fundadora do Stargate.',
  },
  skhynix: {
    desc: 'Fabricante sul-coreana de memória, líder em HBM (High Bandwidth Memory) usada em aceleradores de IA.',
    bubble: 'Vendeu antecipadamente toda a produção de memória do ano seguinte; capacidade e preços dependem da continuidade do boom de compra de GPUs.',
  },
  samsung: {
    desc: 'Conglomerado de eletrônicos e semicondutores; fornece HBM e fabrica chips.',
    bubble: 'Fornece HBM4 e dezenas de milhares de chips à Nvidia; exposição concentrada ao ciclo de capex de IA.',
  },
  tsmc: {
    desc: 'Maior fundição de semicondutores do mundo; fabrica os chips de ponta da Nvidia e dos hyperscalers.',
    bubble: 'Gargalo físico da cadeia: expande capacidade (<5nm) com contratos de longo prazo lastreados na projeção de demanda por aceleradores de IA.',
  },
  amazon: {
    desc: 'Big tech de e-commerce e cloud (AWS); desenvolve chips próprios (Trainium).',
    bubble: 'Investiu US$ 50bi na OpenAI e firmou contratos de hardware/Trainium de US$ 138bi, ampliando a teia de compromissos cruzados entre investidores, fornecedores e clientes.',
  },
  google: {
    desc: 'Big tech de busca e cloud (GCP); desenvolve modelos (Gemini) e chips próprios (TPU).',
    bubble: 'Fornece cloud à OpenAI e investe pesado em TPUs e data centers; sustenta valuation com expectativa de retorno futuro da IA.',
  },
  meta: {
    desc: 'Big tech de redes sociais; investe em infraestrutura de IA e modelos abertos (Llama).',
    bubble: 'Capex em chips e data centers cresce à frente da receita atribuível à IA; valuation sensível a expectativas, não a retorno comprovado.',
  },
  stargate: {
    desc: 'SPV / joint venture fundada por OpenAI, Oracle e SoftBank para erguer até US$ 500bi em data centers de IA; não é empresa operacional.',
    bubble: 'Concentra compromissos bilionários sem receita própria — forma pura de financiamento Ponzi: só se sustenta enquanto novos aportes continuarem entrando.',
  },
};

// ── MERCADO: ações (listadas) e relatórios (não listadas) · DADOS MOCKUP ────
const STOCKS = {
  nvidia:    { ticker: 'NVDA',   exchange: 'NASDAQ', cur: 'US$', price: 184.20,  drift: 1.1, seed: 11 },
  microsoft: { ticker: 'MSFT',   exchange: 'NASDAQ', cur: 'US$', price: 486.50,  drift: 0.7, seed: 23 },
  oracle:    { ticker: 'ORCL',   exchange: 'NYSE',   cur: 'US$', price: 192.80,  drift: 1.4, seed: 37 },
  skhynix:   { ticker: '000660', exchange: 'KRX',    cur: '₩',   price: 214000,  drift: 1.3, seed: 41 },
  samsung:   { ticker: '005930', exchange: 'KRX',    cur: '₩',   price: 78600,   drift: 0.9, seed: 53 },
  tsmc:      { ticker: 'TSM',    exchange: 'NYSE',   cur: 'US$', price: 211.30,  drift: 1.0, seed: 67 },
  amazon:    { ticker: 'AMZN',   exchange: 'NASDAQ', cur: 'US$', price: 243.70,  drift: 0.8, seed: 71 },
  google:    { ticker: 'GOOGL',  exchange: 'NASDAQ', cur: 'US$', price: 203.40,  drift: 0.9, seed: 83 },
  meta:      { ticker: 'META',   exchange: 'NASDAQ', cur: 'US$', price: 624.10,  drift: 0.6, seed: 97 },
};

const REPORTS = {
  openai: [
    { date: 'fev. 2026', tag: 'Funding',  title: 'Rodada de US$ 110bi (Nvidia + Amazon)' },
    { date: 'jan. 2026', tag: 'Produto',  title: 'Lançamento de nova geração de modelos e agentes' },
    { date: 'out. 2025', tag: 'Contrato', title: 'US$ 250bi em serviços Azure (SEC 8-K)' },
    { date: 'jan. 2025', tag: 'Infra',    title: 'Stargate: US$ 500bi em infraestrutura anunciados' },
  ],
  stargate: [
    { date: 'fev. 2026', tag: 'Infra',      title: 'Novos data centers em construção (Texas)' },
    { date: 'out. 2025', tag: 'Parceria',   title: 'Oracle amplia capacidade do SPV' },
    { date: 'jan. 2025', tag: 'Lançamento', title: 'JV OpenAI + Oracle + SoftBank formada' },
  ],
};

// RNG determinístico (Lehmer) → séries de preço estáveis entre reloads
function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function mockSeries(seed, drift) {
  const rnd = seededRand(seed);
  const pts = [];
  let v = 100;
  for (let i = 0; i < 32; i++) {
    v += drift + (rnd() - 0.5) * 6;
    pts.push(v);
  }
  return pts;
}

function sparklineSVG(series, up) {
  const W = 300, H = 76, pad = 4;
  const min = Math.min(...series), max = Math.max(...series);
  const span = (max - min) || 1;
  const stepX = (W - pad * 2) / (series.length - 1);
  const pts = series.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + (H - pad * 2) * (1 - (v - min) / span);
    return [x, y];
  });
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = line + ` L ${pts[pts.length - 1][0].toFixed(1)} ${H} L ${pts[0][0].toFixed(1)} ${H} Z`;
  const col = up ? '#16A34A' : '#EF4444';
  const fill = up ? 'rgba(22,163,74,0.12)' : 'rgba(239,68,68,0.12)';
  const last = pts[pts.length - 1];
  return `<svg viewBox="0 0 ${W} ${H}" class="spark-svg" preserveAspectRatio="none">
    <path d="${area}" fill="${fill}" stroke="none"/>
    <path d="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.5" fill="${col}"/>
  </svg>`;
}

function fmtPrice(n, cur) {
  const dec = n >= 1000 ? 0 : 2;
  return cur + ' ' + n.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function renderMarket(id) {
  const el = document.getElementById('info-market');
  const stock = STOCKS[id];
  if (stock) {
    const series = mockSeries(stock.seed, stock.drift);
    const pct = ((series[series.length - 1] - series[0]) / series[0]) * 100;
    const up = pct >= 0;
    const col = up ? '#16A34A' : '#EF4444';
    el.innerHTML = `
      <div class="info-sub-label">Ação <span class="mock-tag">dados ilustrativos</span></div>
      <div class="stock-card">
        <div class="stock-head">
          <div>
            <span class="stock-ticker">${stock.ticker}</span>
            <span class="stock-exch">${stock.exchange}</span>
          </div>
          <div class="stock-nums">
            <span class="stock-price">${fmtPrice(stock.price, stock.cur)}</span>
            <span class="stock-chg" style="color:${col}">${up ? '▲' : '▼'} ${Math.abs(pct).toFixed(1)}%</span>
          </div>
        </div>
        ${sparklineSVG(series, up)}
        <div class="stock-foot">últimos 30 pregões · variação acumulada</div>
      </div>`;
  } else if (REPORTS[id]) {
    const rows = REPORTS[id].map(r => `
      <div class="report-row">
        <span class="report-date">${r.date}</span>
        <div class="report-main">
          <span class="report-tag">${r.tag}</span>
          <span class="report-title">${r.title}</span>
        </div>
      </div>`).join('');
    el.innerHTML = `
      <div class="info-sub-label">Relatórios & comunicados recentes <span class="mock-tag">não listada</span></div>
      <div class="reports-card">${rows}</div>`;
  } else {
    el.innerHTML = '';
  }
}

// ── CICLOS ───────────────────────────────────────────────────────────────
const CYCLE_STEPS = [
  'Investimento baseado em expectativa',
  'Contrato de compra baseado em crescimento futuro',
  'Fornecedor constrói capacidade com dívida',
  'Ações e avaliações sobem',
  'Novos investimentos são atraídos',
  'Demanda real não acompanha os compromissos',
];

const CYCLE_MAP = {
  nvidia:    [0,1,2,3,4],
  openai:    [0,1,3,4],
  microsoft: [0,1,2,3,4],
  oracle:    [0,1,2,3,4],
  skhynix:   [1,2,3],
  samsung:   [0,1,2,3],
  tsmc:      [2,3],
  amazon:    [0,1,2,3,4],
  google:    [1,2,3,4],
  meta:      [1,2,3],
  stargate:  [0,1],
};

// ── PHYSICS ──────────────────────────────────────────────────────────────
const { Engine, Render, Runner, Bodies, Body, World, Events } = Matter;

let engine, render, runner;
let physBodies = [];    // Matter.js bodies, same order as NODES
let labelEls  = [];     // DOM label divs

function initPhysics() {
  const canvas = document.getElementById('physics-canvas');
  const W = window.innerWidth;
  const H = window.innerHeight;

  canvas.width  = W;
  canvas.height = H;

  engine = Engine.create({ gravity: { y: 1.2 } });
  render = Render.create({
    canvas,
    engine,
    options: {
      width: W, height: H,
      background: 'transparent',
      wireframes: false,
    },
  });

  // Invisible walls: ground at top of legend footer, left, right
  const footerEl = document.getElementById('legend-footer');
  const floorY = footerEl ? footerEl.getBoundingClientRect().top : H - 60;
  const wall = { isStatic: true, render: { fillStyle: 'transparent' } };
  const ground = Bodies.rectangle(W / 2, floorY + 25, W * 2, 50, wall);
  const wallL  = Bodies.rectangle(-25,  H / 2, 50, H * 2, wall);
  const wallR  = Bodies.rectangle(W + 25, H / 2, 50, H * 2, wall);
  World.add(engine.world, [ground, wallL, wallR]);

  Render.run(render);
  runner = Runner.create();
  Runner.run(runner, engine);

  // Drop balls with staggered interval
  NODES.forEach((node, i) => {
    setTimeout(() => dropBall(node, i), i * 160);
  });

  // Sync DOM labels each physics frame
  Events.on(engine, 'afterUpdate', syncLabels);
}

function dropBall(node, index) {
  const W = window.innerWidth;
  const x = W * 0.1 + Math.random() * W * 0.8;
  const y = -node.radius * 2;

  const body = Bodies.circle(x, y, node.radius, {
    restitution: 0.25,
    friction: 0.5,
    frictionAir: 0.01,
    render: { fillStyle: 'transparent' },
    label: node.id,
  });

  Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.05);
  World.add(engine.world, body);
  physBodies[index] = body;

  const el = createBallLabel(node);
  document.getElementById('ball-labels').appendChild(el);
  labelEls[index] = el;
}

function createBallLabel(node) {
  const el = document.createElement('div');
  el.className = `ball-label color-${node.color}${node.shape === 'diamond' ? ' diamond' : ''}`;
  el.dataset.id = node.id;

  const diameter = node.radius * 2;
  el.style.width  = diameter + 'px';
  el.style.height = diameter + 'px';
  el.style.fontSize = Math.max(7, node.radius * 0.32) + 'px';

  if (node.shape === 'diamond') {
    const inner = document.createElement('div');
    inner.className = 'label-inner';
    inner.textContent = node.label;
    el.appendChild(inner);
  } else {
    el.textContent = node.label;
  }

  el.addEventListener('click', () => onNodeClick(node.id));
  el.addEventListener('touchend', (e) => { e.preventDefault(); onNodeClick(node.id); });

  return el;
}

function syncLabels() {
  physBodies.forEach((body, i) => {
    if (!body || !labelEls[i]) return;
    labelEls[i].style.left = body.position.x + 'px';
    labelEls[i].style.top  = body.position.y + 'px';
  });
}

// Start on DOMContentLoaded
window.addEventListener('DOMContentLoaded', initPhysics);

// ── GRAPH VIEW ────────────────────────────────────────────────────────────

const SAT_ANGLES = [
  -Math.PI / 2,
  -Math.PI / 4,
  0,
  Math.PI / 4,
  Math.PI / 2,
  3 * Math.PI / 4,
  Math.PI,
  -3 * Math.PI / 4,
];
const SAT_RADIUS_DIST = 0.36;

function onNodeClick(nodeId) {
  const node = NODES.find(n => n.id === nodeId);
  if (!node) return;

  if (runner) Runner.stop(runner);

  document.getElementById('screen-physics').classList.remove('active');
  document.getElementById('screen-graph').classList.add('active');

  renderGraph(node);
}

function renderGraph(node) {
  const W = window.innerWidth;
  const infoCardH = 90;
  const graphH = window.innerHeight - infoCardH;

  const cx = W / 2;
  const cy = graphH * 0.42;

  const svg = document.getElementById('graph-svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${graphH}`);
  svg.innerHTML = '';

  const related = EDGES.filter(e => e.from === node.id || e.to === node.id);

  const seen = new Map();
  related.forEach(e => {
    const otherId = e.from === node.id ? e.to : e.from;
    if (!seen.has(otherId)) seen.set(otherId, e);
  });

  const connectedIds = Array.from(seen.keys());
  const satDist = Math.min(W, graphH) * SAT_RADIUS_DIST;

  const angleStep = (2 * Math.PI) / Math.max(connectedIds.length, 1);
  const startAngle = -Math.PI / 2;

  connectedIds.forEach((otherId, i) => {
    const angle = startAngle + i * angleStep;
    const sx = cx + Math.cos(angle) * satDist;
    const sy = cy + Math.sin(angle) * satDist;

    const otherNode = NODES.find(n => n.id === otherId);
    const edge = seen.get(otherId);
    const col = COLORS[otherNode.color];

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', cx); line.setAttribute('y1', cy);
    line.setAttribute('x2', sx); line.setAttribute('y2', sy);
    line.setAttribute('stroke', col.bg);
    line.setAttribute('stroke-width', '1.5');
    line.setAttribute('stroke-dasharray', '5,4');
    line.setAttribute('opacity', '0.4');
    svg.appendChild(line);

    createSatellite(otherNode, edge, sx, sy);
  });

  const centerEl = document.getElementById('center-node');
  const centerColor = COLORS[node.color];
  const centerSize = 72;
  centerEl.style.width  = centerSize + 'px';
  centerEl.style.height = centerSize + 'px';
  centerEl.style.left   = cx + 'px';
  centerEl.style.top    = cy + 'px';
  centerEl.style.background = centerColor.bg;
  centerEl.style.color      = centerColor.text;
  centerEl.style.boxShadow  = `0 10px 32px ${centerColor.shadow}, inset 0 1px 0 rgba(255,255,255,0.2)`;
  centerEl.style.fontSize   = '13px';
  centerEl.textContent = node.label;

  const nameEl  = document.getElementById('info-name');
  const badgeEl = document.getElementById('info-badge');
  const factEl  = document.getElementById('info-fact');
  const descEl  = document.getElementById('info-desc');
  const bubbleEl = document.getElementById('info-bubble');

  nameEl.textContent  = node.label;
  nameEl.style.color  = centerColor.bg;
  badgeEl.textContent = node.category;
  badgeEl.style.background = centerColor.badge.bg;
  badgeEl.style.color      = centerColor.badge.text;
  const det = DETAILS[node.id] || {};
  descEl.textContent   = det.desc || '';
  bubbleEl.textContent = det.bubble || '';
  bubbleEl.style.borderLeftColor = centerColor.bg;
  factEl.textContent  = FACTS[node.id] || '';
  factEl.style.borderLeftColor = centerColor.bg;

  renderMarket(node.id);
  document.getElementById('info-card').scrollTop = 0;

  if (node.id === 'stargate') {
    nameEl.textContent = '★ Stargate (SPV)';
    badgeEl.textContent = 'Joint Venture · Não é empresa operacional';
  }

  setTimeout(() => {
    document.querySelectorAll('.satellite').forEach(s => s.classList.add('visible'));
  }, 350);
}

function createSatellite(node, edge, x, y) {
  const container = document.getElementById('satellites');
  const wrap = document.createElement('div');
  wrap.className = 'satellite';
  wrap.style.left = x + 'px';
  wrap.style.top  = y + 'px';

  const size = Math.max(28, node.radius * 1.6);
  const col  = COLORS[node.color];

  const ball = document.createElement('div');
  ball.className = `sat-ball color-${node.color}${node.shape === 'diamond' ? ' diamond' : ''}`;
  ball.style.width  = size + 'px';
  ball.style.height = size + 'px';
  ball.style.fontSize = Math.max(7, size * 0.26) + 'px';

  if (node.shape === 'diamond') {
    const inner = document.createElement('div');
    inner.className = 'sat-inner';
    inner.textContent = node.label;
    ball.appendChild(inner);
  } else {
    ball.textContent = node.label;
  }

  ball.addEventListener('click', () => { clearGraph(); onNodeClick(node.id); });

  const nameEl = document.createElement('div');
  nameEl.className = 'sat-name';
  nameEl.textContent = node.label;

  const tagEl = document.createElement('div');
  tagEl.className = `sat-tag ${edge.tag}`;
  tagEl.textContent = edge.label + (edge.value !== 'n/d' ? ' · ' + edge.value : '');

  wrap.appendChild(ball);
  wrap.appendChild(nameEl);
  wrap.appendChild(tagEl);
  container.appendChild(wrap);
}

function clearGraph() {
  document.getElementById('graph-svg').innerHTML = '';
  document.getElementById('satellites').innerHTML = '';
  document.getElementById('center-node').textContent = '';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('back-btn').addEventListener('click', goBack);
});

function goBack() {
  clearGraph();
  document.getElementById('screen-graph').classList.remove('active');
  document.getElementById('screen-physics').classList.add('active');

  if (engine) {
    Render.stop(render);
    Runner.stop(runner);
    World.clear(engine.world);
    Engine.clear(engine);
  }
  physBodies = [];
  labelEls   = [];
  document.getElementById('ball-labels').innerHTML = '';

  initPhysics();
}

// ── PAINEL DE RISCO (MINSKY) ───────────────────────────────────────────────

// Posturas de Minsky posicionadas 0–100 (esquerda=Hedge/verde → direita=Ponzi/vermelho)
const THERMOMETERS = [
  {
    title: 'Labs / Desenvolvedores de modelos',
    sub: 'OpenAI · Anthropic · xAI',
    value: 86,
    posture: 'Ponzi',
    note: 'Queima de caixa coberta por novas rodadas e valorização, não por receita operacional. Compromissos de compute excedem receita atual em ordens de magnitude.',
  },
  {
    title: 'Neoclouds & SPVs de infraestrutura',
    sub: 'CoreWeave · Oracle OCI · Stargate',
    value: 67,
    posture: 'Especulativa → Ponzi',
    note: 'Capacidade construída com dívida contra contratos futuros. Pagam juros, mas dependem de rolagem do principal e de que a demanda contratada se concretize.',
  },
  {
    title: 'Hyperscalers',
    sub: 'Microsoft · Amazon · Google · Meta',
    value: 38,
    posture: 'Hedge → Especulativa',
    note: 'Fluxo de caixa operacional robusto cobre o serviço da dívida, mas o capex em IA cresce mais rápido que a receita incremental atribuível a ela.',
  },
];

// Concentração de mercado: participação do(s) líder(es) por segmento
const CONCENTRATION = [
  { label: 'GPUs de IA (treinamento)',        leader: 'Nvidia',            share: 92 },
  { label: 'Fundição avançada (<5 nm)',       leader: 'TSMC',              share: 90 },
  { label: 'Memória HBM',                      leader: 'SK Hynix+Samsung',  share: 80 },
  { label: 'Cloud de IA (top 3)',             leader: 'MSFT+AMZN+GOOG',    share: 63 },
];

// Alertas ativos (nível: alto/medio/baixo)
const ALERTS = [
  { level: 'alto',  title: 'Financiamento circular Nvidia ↔ OpenAI', desc: 'Investidor é também fornecedor e cliente — US$ 100bi em equity que retornam como compra de GPUs.' },
  { level: 'alto',  title: 'Valuations descoladas de receita',       desc: 'Avaliações sustentadas por expectativa de crescimento futuro, não por fluxo de caixa presente.' },
  { level: 'alto',  title: 'Dependência de rolagem de dívida',       desc: 'Neoclouds precisam refinanciar o principal continuamente; aperto de crédito interromperia a cadeia.' },
  { level: 'medio', title: 'Contratos de capacidade > demanda real', desc: 'Compromissos plurianuais de compute assumem demanda ainda não materializada.' },
  { level: 'medio', title: 'Concentração de fornecimento HBM',       desc: 'Dois fornecedores respondem pela maior parte da memória de alta largura de banda.' },
];

// Nível de preocupação global (0–100)
const CONCERN = { value: 78, label: 'Elevado' };

function lerpColor(t) {
  // t 0→1 : verde → amber → vermelho
  const stops = [
    { t: 0.0, c: [34, 197, 94]  },  // verde
    { t: 0.5, c: [255, 186, 65] },  // amber
    { t: 1.0, c: [239, 68, 68]  },  // vermelho
  ];
  let a = stops[0], b = stops[stops.length - 1];
  for (let i = 0; i < stops.length - 1; i++) {
    if (t >= stops[i].t && t <= stops[i + 1].t) { a = stops[i]; b = stops[i + 1]; break; }
  }
  const span = (b.t - a.t) || 1;
  const k = (t - a.t) / span;
  const ch = i => Math.round(a.c[i] + (b.c[i] - a.c[i]) * k);
  return `rgb(${ch(0)}, ${ch(1)}, ${ch(2)})`;
}

function renderConcernGauge() {
  const el = document.getElementById('concern-gauge');
  const v = CONCERN.value;
  const W = 240, H = 132, cx = W / 2, cy = 118, r = 92;
  const start = Math.PI, end = 2 * Math.PI;          // semicírculo superior
  const ang = start + (end - start) * (v / 100);
  const nx = cx + Math.cos(ang) * r;
  const ny = cy + Math.sin(ang) * r;
  const col = lerpColor(v / 100);

  const arc = (a0, a1, color, width) => {
    const x0 = cx + Math.cos(a0) * r, y0 = cy + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r, y1 = cy + Math.sin(a1) * r;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    return `<path d="M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  };

  el.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="gauge-svg">
      ${arc(start, start + (end - start) * 0.33, '#22C55E', 13)}
      ${arc(start + (end - start) * 0.33, start + (end - start) * 0.66, '#FFBA41', 13)}
      ${arc(start + (end - start) * 0.66, end, '#EF4444', 13)}
      <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="6" fill="#1a1a1a"/>
    </svg>
    <div class="gauge-readout">
      <span class="gauge-value" style="color:${col}">${v}<small>/100</small></span>
      <span class="gauge-label" style="color:${col}">${CONCERN.label}</span>
    </div>`;
}

function renderThermometers() {
  const wrap = document.getElementById('thermometers');
  wrap.innerHTML = THERMOMETERS.map(t => {
    const col = lerpColor(t.value / 100);
    return `
      <div class="thermo-card">
        <div class="thermo-head">
          <div>
            <div class="thermo-title">${t.title}</div>
            <div class="thermo-sub">${t.sub}</div>
          </div>
          <div class="thermo-posture" style="background:${col}1a; color:${col}">${t.posture}</div>
        </div>
        <div class="thermo-track">
          <div class="thermo-marker" style="left:${t.value}%">
            <div class="thermo-bubble" style="background:${col}">${t.value}</div>
            <div class="thermo-pointer" style="border-top-color:${col}"></div>
          </div>
        </div>
        <div class="thermo-scale">
          <span>Hedge</span><span>Especulativa</span><span>Ponzi</span>
        </div>
        <div class="thermo-note">${t.note}</div>
      </div>`;
  }).join('');
}

function renderConcentration() {
  const wrap = document.getElementById('concentration-bars');
  wrap.innerHTML = CONCENTRATION.map(c => {
    const col = lerpColor(c.share / 100);
    return `
      <div class="conc-row">
        <div class="conc-top">
          <span class="conc-label">${c.label}</span>
          <span class="conc-share" style="color:${col}">${c.share}%</span>
        </div>
        <div class="conc-track"><div class="conc-fill" style="width:${c.share}%; background:${col}"></div></div>
        <div class="conc-leader">${c.leader}</div>
      </div>`;
  }).join('');
}

function renderAlerts() {
  const wrap = document.getElementById('alerts-list');
  const COL = { alto: '#EF4444', medio: '#FFBA41', baixo: '#22C55E' };
  const TXT = { alto: 'Alto', medio: 'Médio', baixo: 'Baixo' };
  wrap.innerHTML = ALERTS.map(a => `
    <div class="alert-card" style="border-left-color:${COL[a.level]}">
      <div class="alert-top">
        <span class="alert-title">${a.title}</span>
        <span class="alert-badge" style="background:${COL[a.level]}1a; color:${COL[a.level]}">${TXT[a.level]}</span>
      </div>
      <div class="alert-desc">${a.desc}</div>
    </div>`).join('');
}

function openAnalysis() {
  closeDrawer();
  document.getElementById('screen-physics').classList.remove('active');
  document.getElementById('screen-graph').classList.remove('active');
  document.getElementById('screen-analysis').classList.add('active');
  renderConcernGauge();
  renderThermometers();
  renderConcentration();
  renderAlerts();
}

function closeAnalysis() {
  document.getElementById('screen-analysis').classList.remove('active');
  document.getElementById('screen-physics').classList.add('active');
}

// ── MENU LATERAL (DRAWER) ──────────────────────────────────────────────────
function buildDrawer() {
  const wrap = document.getElementById('drawer-companies');
  const groups = [];
  const seen = new Set();
  NODES.forEach(n => {
    if (!seen.has(n.category)) { seen.add(n.category); groups.push(n.category); }
  });
  wrap.innerHTML = groups.map(cat => {
    const items = NODES.filter(n => n.category === cat).map(n => `
      <button class="drawer-company" data-id="${n.id}">
        <span class="drawer-dot color-${n.color}"></span>${n.label}
      </button>`).join('');
    return `<div class="drawer-group-title">${cat}</div>${items}`;
  }).join('');

  wrap.querySelectorAll('.drawer-company').forEach(btn => {
    btn.addEventListener('click', () => openCompany(btn.dataset.id));
  });
}

function openDrawer() {
  document.getElementById('drawer').classList.add('open');
  document.getElementById('drawer-backdrop').classList.add('open');
}

function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawer-backdrop').classList.remove('open');
}

function openCompany(id) {
  closeDrawer();
  document.getElementById('screen-analysis').classList.remove('active');
  // garante estado de física/grafo correto antes de abrir o grafo
  if (!document.getElementById('screen-physics').classList.contains('active') &&
      !document.getElementById('screen-graph').classList.contains('active')) {
    document.getElementById('screen-physics').classList.add('active');
  }
  onNodeClick(id);
}

document.addEventListener('DOMContentLoaded', () => {
  buildDrawer();
  document.getElementById('analysis-btn').addEventListener('click', openAnalysis);
  document.getElementById('analysis-back-btn').addEventListener('click', closeAnalysis);
  document.getElementById('menu-btn').addEventListener('click', openDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
  document.getElementById('drawer-home').addEventListener('click', () => {
    closeDrawer();
    const graphActive = document.getElementById('screen-graph').classList.contains('active');
    if (graphActive) { goBack(); return; }
    document.getElementById('screen-analysis').classList.remove('active');
    document.getElementById('screen-physics').classList.add('active');
  });
  document.getElementById('drawer-analysis').addEventListener('click', openAnalysis);

  const h = location.hash;
  setTimeout(() => {
    if (h === '#analysis') openAnalysis();
    else if (h === '#menu') openDrawer();
    else if (h.startsWith('#company=')) openCompany(h.slice('#company='.length));
  }, 0);
});
