// ── PALETA ──────────────────────────────────────────────────────────────
const COLORS = {
  coral:  { bg: '#FF5757', text: '#ffffff', shadow: 'rgba(255,87,87,0.32)',  badge: { bg: '#FFF0F0', text: '#C62828' } },
  amber:  { bg: '#FFBA41', text: '#6b3e00', shadow: 'rgba(255,186,65,0.30)', badge: { bg: '#FFF9E6', text: '#7A4A00' } },
  blue:   { bg: '#4F8EF7', text: '#ffffff', shadow: 'rgba(79,142,247,0.28)', badge: { bg: '#EEF4FF', text: '#1D4ED8' } },
  violet: { bg: '#9B5CF6', text: '#ffffff', shadow: 'rgba(155,92,246,0.32)', badge: { bg: '#FAF5FF', text: '#6D28D9' } },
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

// Dados do painel de risco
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


// ═════════════════════════════════════════════════════════════════════════
//  INTERFACE
// ═════════════════════════════════════════════════════════════════════════
const $ = id => document.getElementById(id);
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER  = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const NODE_BY_ID = Object.fromEntries(NODES.map(n => [n.id, n]));

// Altura real do rodapé → variável CSS usada por chão, card e painel
function footerH() {
  const f = $('legend-footer');
  return f ? f.getBoundingClientRect().height : 0;
}
function syncLayoutVars() {
  document.documentElement.style.setProperty('--footer-h', footerH() + 'px');
}

// Troca de tela: só uma ativa; as outras ficam inertes (teclado/leitor de tela)
const SCREENS = { physics: 'screen-physics', graph: 'screen-graph', analysis: 'screen-analysis' };
let currentScreen = 'physics';
function showScreen(name) {
  currentScreen = name;
  Object.entries(SCREENS).forEach(([key, id]) => {
    const el = $(id);
    const on = key === name;
    el.classList.toggle('active', on);
    el.toggleAttribute('inert', !on);
    el.setAttribute('aria-hidden', on ? 'false' : 'true');
  });
  if (name === 'physics') resumePhysics(); else pausePhysics();
}

// ═════════════════════════════════════════════════════════════════════════
//  TELA 1 · FÍSICA
// ═════════════════════════════════════════════════════════════════════════
const { Engine, Runner, Bodies, Body, Composite, Events } = Matter;

let engine = null, runner = null;
let bodies = [], labelEls = [], radii = [];
let timers = [];
let hoverId = null;
let drag = null;
let interacted = false;
let idleTimer = null;
let canvasCtx = null, dpr = 1;
let running = false;
let webStart = Infinity;

// Escala das bolas: cresce com a tela (projetor) sem sumir no celular
function ballScale(W, H) {
  return Math.min(3, Math.max(1.3, Math.min(W / 280, H / 330)));
}
function nodeRadius(node, s) {
  const fit = node.label.length * 4.1;       // raio mínimo p/ o nome caber a 12px
  return Math.max(node.radius * s, fit, 22);
}
function labelFont(label, r) {
  return Math.max(12, Math.min(r * 0.34, (1.75 * r) / (label.length * 0.6), 30));
}

function clearTimers() { timers.forEach(clearTimeout); timers = []; }

function teardownPhysics() {
  clearTimers();
  stopIdle();
  if (runner) Runner.stop(runner);
  running = false;
  if (engine) { Composite.clear(engine.world, false); Engine.clear(engine); }
  engine = runner = null;
  bodies = []; labelEls = []; radii = [];
  $('ball-labels').innerHTML = '';
  hoverId = null; drag = null;
  drawThreads();
}

function sizeCanvas() {
  const c = $('physics-canvas');
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  canvasCtx = c.getContext('2d');
  canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initPhysics() {
  teardownPhysics();
  syncLayoutVars();
  sizeCanvas();

  const W = innerWidth, H = innerHeight;
  const floorY = H - footerH();
  engine = Engine.create({ gravity: { y: 1.2 } });

  const wall = { isStatic: true, label: 'wall', friction: 0.3 };
  Composite.add(engine.world, [
    Bodies.rectangle(W / 2, floorY + 50, W * 3, 100, { ...wall, label: 'ground' }),
    Bodies.rectangle(-50, H / 2, 100, H * 4, wall),
    Bodies.rectangle(W + 50, H / 2, 100, H * 4, wall),
  ]);

  const s = ballScale(W, H);
  NODES.forEach((node, i) => { radii[i] = nodeRadius(node, s); });

  Events.on(engine, 'afterUpdate', onAfterUpdate);
  Events.on(engine, 'collisionStart', onCollision);

  if (REDUCE_MOTION) {
    // Sem queda: as bolas já aparecem assentadas
    NODES.forEach((node, i) => addBall(node, i, radii[i], W * (0.08 + 0.84 * (i / NODES.length)), floorY - 200 - (i % 3) * 80));
    for (let k = 0; k < 500; k++) Engine.update(engine, 1000 / 60);
    syncLabels();
    labelEls.forEach(el => el.classList.add('in'));
    webStart = 0;
    showHint();
  } else {
    // Bolas maiores primeiro, em leve cascata
    const order = NODES.map((n, i) => i).sort((a, b) => radii[b] - radii[a]);
    order.forEach((i, k) => {
      timers.push(setTimeout(() => addBall(NODES[i], i, radii[i]), 200 + k * 150));
    });
    timers.push(setTimeout(showHint, 200 + order.length * 150 + 700));
    webStart = performance.now() + 200 + order.length * 150 + 900;
  }

  runner = Runner.create();
  if (currentScreen === 'physics') { Runner.run(runner, engine); running = true; }
  startIdle();
}

function addBall(node, i, r, x, y) {
  if (!engine) return;
  const W = innerWidth;
  x = x ?? (r + Math.random() * Math.max(1, W - 2 * r));
  y = y ?? (-r - Math.random() * 80);

  const body = Bodies.circle(x, y, r, {
    restitution: 0.42,
    friction: 0.25,
    frictionAir: 0.012,
    label: node.id,
  });
  Body.setVelocity(body, { x: (Math.random() - 0.5) * 4, y: 3 });
  Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.1);
  Composite.add(engine.world, body);
  bodies[i] = body;

  const el = createBallLabel(node, r);
  $('ball-labels').appendChild(el);
  labelEls[i] = el;
  el.style.transform = `translate3d(${x - r}px, ${y - r}px, 0)`;
  requestAnimationFrame(() => el.classList.add('in'));
}

function createBallLabel(node, r) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'ball';
  el.dataset.id = node.id;
  el.setAttribute('aria-label', `${node.label} — ${node.category}. Abrir conexões`);
  el.style.width = el.style.height = (r * 2) + 'px';

  const face = document.createElement('span');
  face.className = `ball-face color-${node.color}${node.shape === 'diamond' ? ' diamond' : ''}`;
  face.style.fontSize = labelFont(node.label, r) + 'px';

  const text = document.createElement('span');
  text.className = 'ball-text';
  text.textContent = node.label;
  face.appendChild(text);
  el.appendChild(face);

  // Teclado (Enter/Espaço) → click com detail 0
  el.addEventListener('click', e => { if (e.detail === 0) onNodeClick(node.id); });
  el.addEventListener('pointerdown', e => startDrag(e, node.id));
  el.addEventListener('pointerenter', () => { if (FINE_POINTER) setHover(node.id); });
  el.addEventListener('pointerleave', () => { if (FINE_POINTER && !drag) setHover(null); });
  el.addEventListener('focus', () => setHover(node.id));
  el.addEventListener('blur', () => setHover(null));
  return el;
}

// Inclinação do texto proporcional ao giro (só enquanto rola; parado = reto)
function syncLabels() {
  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i], el = labelEls[i];
    if (!b || !el) continue;
    const r = radii[i];
    const tilt = Math.max(-22, Math.min(22, b.angularVelocity * 260));
    el.style.transform = `translate3d(${b.position.x - r}px, ${b.position.y - r}px, 0) rotate(${tilt.toFixed(1)}deg)`;
  }
}

function onAfterUpdate() {
  if (drag && drag.moved) {
    const b = bodies[drag.i];
    if (b) {
      const vx = (drag.x - drag.ox - b.position.x) * 0.3;
      const vy = (drag.y - drag.oy - b.position.y) * 0.3;
      Body.setVelocity(b, { x: vx, y: vy });
      Body.setAngularVelocity(b, vx * 0.01);
    }
  }
  syncLabels();
  drawThreads();
}

// "Squash" quando a bola bate forte no chão ou em outra bola
function onCollision(evt) {
  evt.pairs.forEach(p => {
    [p.bodyA, p.bodyB].forEach(b => {
      const i = NODES.findIndex(n => n.id === b.label);
      if (i < 0 || !labelEls[i]) return;
      if (b.speed < 4.5) return;
      const face = labelEls[i].firstChild;
      face.classList.remove('squash');
      void face.offsetWidth;          // reinicia a animação
      face.classList.add('squash');
    });
  });
}

// ── Teia de conexões ao passar o mouse (prévia da tela 2) ──
function setHover(id) {
  hoverId = id;
  const related = new Set(id ? [id] : []);
  if (id) EDGES.forEach(e => {
    if (e.from === id) related.add(e.to);
    if (e.to === id) related.add(e.from);
  });
  labelEls.forEach(el => {
    if (!el) return;
    el.classList.toggle('dim', !!id && !related.has(el.dataset.id));
    el.classList.toggle('linked', !!id && related.has(el.dataset.id) && el.dataset.id !== id);
  });
  if (!running) drawThreads();
}

function drawThreads() {
  if (!canvasCtx) return;
  const ctx = canvasCtx;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (currentScreen !== 'physics') return;

  const now = performance.now();
  const ramp = REDUCE_MOTION ? 1 : Math.max(0, Math.min(1, (now - webStart) / 1200));
  if (ramp <= 0 && !hoverId) return;

  const idx = {};
  NODES.forEach((n, i) => { idx[n.id] = i; });
  const pairSeen = {};

  EDGES.forEach((e, ei) => {
    const A = bodies[idx[e.from]], B = bodies[idx[e.to]];
    if (!A || !B) return;
    const a = A.position, b = B.position;
    const key = [e.from, e.to].sort().join('|');
    const k = pairSeen[key] = (pairSeen[key] || 0) + 1;
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    const cx = (a.x + b.x) / 2;
    const cy = Math.min(a.y, b.y) - (0.32 * d + 24) - (k - 1) * 30;

    const involved = hoverId && (e.from === hoverId || e.to === hoverId);
    const faded = hoverId && !involved;
    const col = COLORS[NODE_BY_ID[e.from].color].bg;
    const lineA = involved ? 0.85 : faded ? 0.04 : 0.22 * ramp;
    const dotA  = involved ? 1    : faded ? 0.06 : 0.75 * ramp;

    ctx.save();
    ctx.strokeStyle = col;
    ctx.globalAlpha = lineA;
    ctx.lineWidth = involved ? 2.5 : 1.5;
    if (involved) { ctx.setLineDash([7, 6]); ctx.lineDashOffset = -(now / 40) % 13; }
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cx, cy, b.x, b.y);
    ctx.stroke();

    // "dinheiro" correndo de quem paga para quem recebe
    if (!REDUCE_MOTION) {
      ctx.setLineDash([]);
      ctx.fillStyle = col;
      ctx.globalAlpha = dotA;
      const n = involved ? 3 : 1;
      for (let q = 0; q < n; q++) {
        const t = ((now / 2800) + ei * 0.137 + q / n) % 1;
        const u = 1 - t;
        const px = u * u * a.x + 2 * u * t * cx + t * t * b.x;
        const py = u * u * a.y + 2 * u * t * cy + t * t * b.y;
        ctx.beginPath();
        ctx.arc(px, py, involved ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  });
}

// ── Arrastar e arremessar ──
function startDrag(e, id) {
  if (e.button !== undefined && e.button !== 0) return;
  const i = NODES.findIndex(n => n.id === id);
  const b = bodies[i];
  if (!b) return;
  drag = { i, id, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY,
           ox: e.clientX - b.position.x, oy: e.clientY - b.position.y, moved: false, pid: e.pointerId };
  e.currentTarget.setPointerCapture(e.pointerId);
  noteInteraction();
}
document.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.pid) return;
  drag.x = e.clientX; drag.y = e.clientY;
  if (!drag.moved && Math.hypot(drag.x - drag.sx, drag.y - drag.sy) > 7) {
    drag.moved = true;
    labelEls[drag.i]?.classList.add('dragging');
  }
});
document.addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.pid) return;
  const d = drag;
  drag = null;
  labelEls[d.i]?.classList.remove('dragging');
  if (!d.moved) onNodeClick(d.id);
});
document.addEventListener('pointercancel', () => {
  if (drag) labelEls[drag.i]?.classList.remove('dragging');
  drag = null;
});

// ── Toque no vazio: onda que empurra as bolas próximas ──
function ripple(x, y) {
  noteInteraction();
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.left = x + 'px';
  dot.style.top = y + 'px';
  $('ball-labels').appendChild(dot);
  setTimeout(() => dot.remove(), 700);
  if (REDUCE_MOTION) return;
  bodies.forEach(b => {
    if (!b) return;
    const dx = b.position.x - x, dy = b.position.y - y;
    const d = Math.hypot(dx, dy);
    if (d > 260) return;
    const k = (1 - d / 260) * 14;
    Body.setVelocity(b, { x: b.velocity.x + (dx / (d || 1)) * k, y: b.velocity.y - Math.abs(k) * 0.9 });
  });
}

// ── Vida em repouso: de tempos em tempos uma bola dá um pulinho ──
function startIdle() {
  stopIdle();
  if (REDUCE_MOTION) return;
  idleTimer = setInterval(() => {
    if (currentScreen !== 'physics' || drag || hoverId || document.hidden) return;
    const live = bodies.filter(Boolean);
    if (!live.length) return;
    const b = live[Math.floor(Math.random() * live.length)];
    if (b.speed > 0.3) return;
    Body.setVelocity(b, { x: (Math.random() - 0.5) * 2, y: -4 - Math.random() * 3 });
  }, 3800);
}
function stopIdle() { if (idleTimer) clearInterval(idleTimer); idleTimer = null; }

function pausePhysics() {
  if (runner && running) Runner.stop(runner);
  running = false;
  if (hoverId) setHover(null);
}
function resumePhysics() {
  if (!engine || !runner || running) return;
  Runner.run(runner, engine);
  running = true;
}

// ── Dica ──
function showHint() {
  const h = $('hint');
  h.textContent = FINE_POINTER
    ? 'clique em uma empresa · arraste as bolas · clique no vazio'
    : 'toque em uma empresa · arraste as bolas';
  if (!interacted) h.classList.add('show');
}
function noteInteraction() {
  interacted = true;
  $('hint').classList.remove('show');
}

// ═════════════════════════════════════════════════════════════════════════
//  TELA 2 · GRAFO
// ═════════════════════════════════════════════════════════════════════════
const SVG_NS = 'http://www.w3.org/2000/svg';
let currentNodeId = null;
let _lastOpened = null;

function onNodeClick(nodeId) {
  const node = NODE_BY_ID[nodeId];
  if (!node) return;
  noteInteraction();
  const fromGraph = currentScreen === 'graph';
  if (!fromGraph) _lastOpened = nodeId;
  if (!fromGraph) history.pushState({ screen: 'graph', id: nodeId }, '', '#company=' + nodeId);
  else history.replaceState({ screen: 'graph', id: nodeId }, '', '#company=' + nodeId);

  if (fromGraph && !REDUCE_MOTION) {
    $('graph-container').classList.add('leaving');
    setTimeout(() => { $('graph-container').classList.remove('leaving'); openGraph(node); }, 200);
  } else {
    openGraph(node);
  }
}

function openGraph(node) {
  currentNodeId = node.id;
  showScreen('graph');
  fillInfoCard(node);
  renderGraph(node);
  const card = $('info-card');
  card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
  $('back-btn').focus({ preventScroll: true });
}

function fillInfoCard(node) {
  const centerColor = COLORS[node.color];
  const nameEl = $('info-name'), badgeEl = $('info-badge');
  nameEl.textContent = node.label;
  nameEl.style.color = centerColor.bg;
  badgeEl.textContent = node.category;
  badgeEl.style.background = centerColor.badge.bg;
  badgeEl.style.color = centerColor.badge.text;
  const det = DETAILS[node.id] || {};
  $('info-desc').textContent = det.desc || '';
  $('info-bubble').textContent = det.bubble || '';
  $('info-bubble').style.borderLeftColor = centerColor.bg;
  $('info-fact').textContent = FACTS[node.id] || '';
  $('info-fact').style.borderLeftColor = centerColor.bg;
  renderEdgeList(node.id);
  renderMarket(node.id);
  $('info-card').scrollTop = 0;

  if (node.id === 'stargate') {
    nameEl.textContent = '★ Stargate (SPV)';
    badgeEl.textContent = 'Joint Venture · Não é empresa operacional';
  }
}

function renderEdgeList(id) {
  const list = EDGES.filter(e => e.from === id || e.to === id);
  $('info-edges-label').textContent = `Conexões (${list.length})`;
  $('info-edges').innerHTML = list.map(e => {
    const out = e.from === id;
    const other = NODE_BY_ID[out ? e.to : e.from].label;
    return `
      <li class="edge-row">
        <span class="edge-dir" aria-label="${out ? 'sai para' : 'vem de'}">${out ? '→' : '←'}</span>
        <div class="edge-main">
          <div class="edge-top"><strong>${NODE_BY_ID[e.from].label} → ${NODE_BY_ID[e.to].label}</strong><span class="sat-tag ${e.tag}">${e.label}</span></div>
          <div class="edge-meta">${e.value !== 'n/d' ? `<b>${e.value}</b> · ` : ''}${e.date} · ${e.source}</div>
        </div>
      </li>`;
  }).join('');
}

function renderGraph(node) {
  const W = innerWidth;
  const card = $('info-card');
  const cardTop = card.getBoundingClientRect().top || innerHeight * 0.6;
  const top = 64;
  const graphH = Math.max(220, cardTop - top - 8);
  const cx = W / 2;
  const cy = top + graphH / 2;

  const svg = $('graph-svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${innerHeight}`);
  svg.innerHTML = '';
  $('satellites').innerHTML = '';

  // Todas as arestas, agrupadas por empresa conectada
  const byOther = new Map();
  EDGES.forEach(e => {
    if (e.from !== node.id && e.to !== node.id) return;
    const other = e.from === node.id ? e.to : e.from;
    if (!byOther.has(other)) byOther.set(other, []);
    byOther.get(other).push(e);
  });
  const others = Array.from(byOther.keys());

  const satScale = Math.min(1.6, Math.max(1, Math.min(W, graphH) / 420));
  const centerSize = Math.round(76 * satScale);
  const compact = W < 600;
  const satDist = Math.max(centerSize * 0.9 + 40, Math.min(W * 0.42, graphH * 0.5 - 46) - 10);
  const satDistX = compact ? W * 0.34 : satDist;
  const satDistY = compact ? Math.max(centerSize * 0.9 + 30, graphH * 0.5 - 52) : satDist * 0.92;

  // Marcadores de seta (um por cor)
  const defs = document.createElementNS(SVG_NS, 'defs');
  Object.entries(COLORS).forEach(([key, c]) => {
    const m = document.createElementNS(SVG_NS, 'marker');
    m.setAttribute('id', 'arrow-' + key);
    m.setAttribute('viewBox', '0 0 10 10');
    m.setAttribute('refX', '9'); m.setAttribute('refY', '5');
    m.setAttribute('markerWidth', '7'); m.setAttribute('markerHeight', '7');
    m.setAttribute('orient', 'auto-start-reverse');
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', 'M0 0L10 5L0 10z');
    p.setAttribute('fill', c.bg);
    m.appendChild(p);
    defs.appendChild(m);
  });
  svg.appendChild(defs);

  const step = (2 * Math.PI) / Math.max(others.length, 1);
  others.forEach((otherId, i) => {
    const angle = -Math.PI / 2 + i * step;
    const ux = Math.cos(angle), uy = Math.sin(angle);
    const sx = cx + ux * satDistX;
    const sy = cy + uy * satDistY;
    const otherNode = NODE_BY_ID[otherId];
    const edges = byOther.get(otherId);
    const satSize = Math.round(Math.max(48, otherNode.label.length * 7.4 + 8, Math.min(84, otherNode.radius * 1.9 * satScale)));

    // Uma linha por relação, com deslocamento lateral e fluxo animado (pagador → recebedor)
    edges.forEach((e, k) => {
      const off = (k - (edges.length - 1) / 2) * 9;
      const nx = -uy * off, ny = ux * off;
      const startOut = centerSize / 2 + 6, startIn = satSize / 2 + 8;
      const p1 = { x: cx + ux * startOut + nx, y: cy + uy * startOut + ny };
      const p2 = { x: sx - ux * startIn + nx, y: sy - uy * startIn + ny };
      const [a, b] = e.from === node.id ? [p1, p2] : [p2, p1];
      const col = COLORS[NODE_BY_ID[e.from].color];
      const colorKey = NODE_BY_ID[e.from].color;
      const line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
      line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
      line.setAttribute('stroke', col.bg);
      line.setAttribute('marker-end', `url(#arrow-${colorKey})`);
      line.setAttribute('class', 'flow-line');
      line.style.animationDelay = (120 + i * 70) + 'ms, ' + (120 + i * 70) + 'ms';
      svg.appendChild(line);
    });

    createSatellite(otherNode, edges, node.id, sx, sy, satSize, cx - sx, cy - sy, i, compact);
  });

  const centerEl = $('center-node');
  const centerColor = COLORS[node.color];
  centerEl.className = node.shape === 'diamond' ? 'diamond' : '';
  centerEl.style.width = centerEl.style.height = centerSize + 'px';
  centerEl.style.left = cx + 'px';
  centerEl.style.top = cy + 'px';
  centerEl.style.marginLeft = centerEl.style.marginTop = (-centerSize / 2) + 'px';
  centerEl.style.background = centerColor.bg;
  centerEl.style.color = centerColor.text;
  centerEl.style.boxShadow = `0 10px 32px ${centerColor.shadow}, inset 0 1px 0 rgba(255,255,255,0.2)`;
  centerEl.style.fontSize = Math.max(14, Math.min(22, centerSize * 0.2)) + 'px';
  centerEl.innerHTML = '';
  const t = document.createElement('span');
  t.textContent = node.label;
  centerEl.appendChild(t);
  centerEl.classList.remove('pop'); void centerEl.offsetWidth; centerEl.classList.add('pop');
}

function createSatellite(node, edges, centerId, x, y, size, dx, dy, i, compact) {
  const wrap = document.createElement('div');
  wrap.className = 'satellite';
  wrap.style.left = x + 'px';
  wrap.style.top = y + 'px';
  wrap.style.setProperty('--dx', dx + 'px');
  wrap.style.setProperty('--dy', dy + 'px');
  wrap.style.animationDelay = (80 + i * 70) + 'ms';

  const ball = document.createElement('button');
  ball.type = 'button';
  ball.className = `sat-ball color-${node.color}${node.shape === 'diamond' ? ' diamond' : ''}`;
  ball.style.width = ball.style.height = size + 'px';
  ball.style.fontSize = Math.max(12, Math.min(15, (0.86 * size) / (node.label.length * 0.62))) + 'px';
  ball.setAttribute('aria-label', `${node.label}: abrir conexões`);
  const inner = document.createElement('span');
  inner.className = 'sat-inner';
  inner.textContent = node.label;
  ball.appendChild(inner);
  ball.addEventListener('click', () => onNodeClick(node.id));

  const nameEl = document.createElement('div');
  nameEl.className = 'sat-name';
  nameEl.textContent = node.label;

  wrap.appendChild(ball);
  wrap.appendChild(nameEl);

  if (compact) {
    // Celular: uma tag curta por satélite; valores, datas e fontes ficam na lista do card
    const tagEl = document.createElement('div');
    tagEl.className = `sat-tag ${edges[0].tag}`;
    tagEl.textContent = edges.map(e => (e.from === centerId ? '→ ' : '← ') + e.label).join(' · ');
    wrap.appendChild(tagEl);
    $('satellites').appendChild(wrap);
    return;
  }
  edges.forEach(edge => {
    const tagEl = document.createElement('div');
    tagEl.className = `sat-tag ${edge.tag}`;
    const arrow = edge.from === centerId ? '→ ' : '← ';
    tagEl.textContent = arrow + edge.label + (edge.value !== 'n/d' ? ' · ' + edge.value : '');
    tagEl.title = `${NODE_BY_ID[edge.from].label} → ${NODE_BY_ID[edge.to].label} · ${edge.date} · ${edge.source}`;
    wrap.appendChild(tagEl);
  });
  $('satellites').appendChild(wrap);
}

function clearGraph() {
  $('graph-svg').innerHTML = '';
  $('satellites').innerHTML = '';
  $('center-node').textContent = '';
}

function goBack() {
  if (history.state && history.state.screen) { history.back(); return; }
  backToPhysics();
}
function backToPhysics() {
  closeDrawer();
  clearGraph();
  currentNodeId = null;
  showScreen('physics');
  const el = labelEls.find(l => l && l.dataset.id === lastOpenedId());
  if (el) el.focus({ preventScroll: true });
}
function lastOpenedId() { return _lastOpened; }

// ═════════════════════════════════════════════════════════════════════════
//  TELA 3 · PAINEL DE RISCO (animações de entrada)
// ═════════════════════════════════════════════════════════════════════════
function lerpColor(t) {
  const stops = [
    { t: 0.0, c: [34, 197, 94]  },
    { t: 0.5, c: [255, 186, 65] },
    { t: 1.0, c: [239, 68, 68]  },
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
  const el = $('concern-gauge');
  const v = CONCERN.value;
  const W = 240, H = 132, cx = W / 2, cy = 118, r = 92;
  const start = Math.PI, end = 2 * Math.PI;
  const col = lerpColor(v / 100);
  const arc = (a0, a1, color, width) => {
    const x0 = cx + Math.cos(a0) * r, y0 = cy + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r, y1 = cy + Math.sin(a1) * r;
    return `<path d="M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  };
  const deg = (v / 100) * 180;
  el.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="gauge-svg" role="img" aria-label="Nível de preocupação ${v} de 100">
      ${arc(start, start + (end - start) * 0.33, '#22C55E', 13)}
      ${arc(start + (end - start) * 0.33, start + (end - start) * 0.66, '#FFBA41', 13)}
      ${arc(start + (end - start) * 0.66, end, '#EF4444', 13)}
      <g class="gauge-needle" style="--deg:${deg}deg; transform-origin:${cx}px ${cy}px">
        <line x1="${cx}" y1="${cy}" x2="${cx - r}" y2="${cy}" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
      </g>
      <circle cx="${cx}" cy="${cy}" r="6" fill="#1a1a1a"/>
    </svg>
    <div class="gauge-readout">
      <span class="gauge-value" style="color:${col}"><span id="gauge-num">${REDUCE_MOTION ? v : 0}</span><small>/100</small></span>
      <span class="gauge-label" style="color:${col}">${CONCERN.label}</span>
    </div>`;
  countUp($('gauge-num'), v, 1100);
}

function countUp(el, to, ms) {
  if (REDUCE_MOTION || !el) return;
  const t0 = performance.now();
  const tick = now => {
    const k = Math.min(1, (now - t0) / ms);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(to * e);
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function renderThermometers() {
  $('thermometers').innerHTML = THERMOMETERS.map((t, i) => {
    const col = lerpColor(t.value / 100);
    return `
      <div class="thermo-card reveal" style="animation-delay:${150 + i * 90}ms">
        <div class="thermo-head">
          <div>
            <div class="thermo-title">${t.title}</div>
            <div class="thermo-sub">${t.sub}</div>
          </div>
          <div class="thermo-posture" style="background:${col}1f; color:#1a1a1a; box-shadow: inset 0 0 0 1.5px ${col}">${t.posture}</div>
        </div>
        <div class="thermo-track">
          <div class="thermo-marker" style="--pos:${t.value}%; animation-delay:${350 + i * 90}ms">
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
  $('concentration-bars').innerHTML = CONCENTRATION.map((c, i) => {
    const col = lerpColor(c.share / 100);
    return `
      <div class="conc-row">
        <div class="conc-top">
          <span class="conc-label">${c.label}</span>
          <span class="conc-share">${c.share}%</span>
        </div>
        <div class="conc-track"><div class="conc-fill" style="--w:${c.share}%; background:${col}; animation-delay:${200 + i * 90}ms"></div></div>
        <div class="conc-leader">${c.leader}</div>
      </div>`;
  }).join('');
}

function renderAlerts() {
  const COL = { alto: '#EF4444', medio: '#FFBA41', baixo: '#22C55E' };
  const TXT = { alto: 'Alto', medio: 'Médio', baixo: 'Baixo' };
  $('alerts-list').innerHTML = ALERTS.map((a, i) => `
    <div class="alert-card reveal" style="border-left-color:${COL[a.level]}; animation-delay:${250 + i * 70}ms">
      <div class="alert-top">
        <span class="alert-title">${a.title}</span>
        <span class="alert-badge" style="background:${COL[a.level]}1f; color:#1a1a1a; box-shadow: inset 0 0 0 1.5px ${COL[a.level]}">${TXT[a.level]}</span>
      </div>
      <div class="alert-desc">${a.desc}</div>
    </div>`).join('');
}

function openAnalysis(push = true) {
  closeDrawer();
  noteInteraction();
  if (push) history.pushState({ screen: 'analysis' }, '', '#analysis');
  showScreen('analysis');
  renderConcernGauge();
  renderThermometers();
  renderConcentration();
  renderAlerts();
  $('analysis-scroll').scrollTop = 0;
  $('analysis-title').focus({ preventScroll: true });
}

function closeAnalysis() {
  if (history.state && history.state.screen) { history.back(); return; }
  showScreen('physics');
}

// ═════════════════════════════════════════════════════════════════════════
//  MENU LATERAL
// ═════════════════════════════════════════════════════════════════════════
function buildDrawer() {
  const wrap = $('drawer-companies');
  const groups = [];
  const seen = new Set();
  NODES.forEach(n => { if (!seen.has(n.category)) { seen.add(n.category); groups.push(n.category); } });
  wrap.innerHTML = groups.map(cat => {
    const items = NODES.filter(n => n.category === cat).map(n => `
      <button class="drawer-company" data-id="${n.id}">
        <span class="drawer-dot color-${n.color}"></span>${n.label}
      </button>`).join('');
    return `<div class="drawer-group-title">${cat}</div>${items}`;
  }).join('');
  wrap.querySelectorAll('.drawer-company').forEach(btn => {
    btn.addEventListener('click', () => { closeDrawer(); onNodeClick(btn.dataset.id); });
  });
}

function openDrawer() {
  $('drawer').classList.add('open');
  $('drawer-backdrop').classList.add('open');
  $('drawer').removeAttribute('inert');
  $('drawer-home').focus({ preventScroll: true });
}
function closeDrawer() {
  $('drawer').classList.remove('open');
  $('drawer-backdrop').classList.remove('open');
  $('drawer').setAttribute('inert', '');
}

// ═════════════════════════════════════════════════════════════════════════
//  INICIALIZAÇÃO
// ═════════════════════════════════════════════════════════════════════════
function routeFromState(state) {
  if (state && state.screen === 'graph' && NODE_BY_ID[state.id]) { openGraph(NODE_BY_ID[state.id]); return; }
  if (state && state.screen === 'analysis') { openAnalysis(false); return; }
  backToPhysics();
}

window.addEventListener('popstate', e => routeFromState(e.state));

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('drawer').classList.contains('open')) { closeDrawer(); $('menu-btn').focus(); return; }
  if (currentScreen === 'graph') goBack();
  else if (currentScreen === 'analysis') closeAnalysis();
});

let resizeT = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    syncLayoutVars();
    initPhysics();
    if (currentScreen === 'graph' && currentNodeId) renderGraph(NODE_BY_ID[currentNodeId]);
  }, 220);
});

document.addEventListener('DOMContentLoaded', () => {
  buildDrawer();
  closeDrawer();
  showScreen('physics');
  initPhysics();

  // Toque/clique no vazio da tela 1 → onda
  $('screen-physics').addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    ripple(e.clientX, e.clientY);
  });

  $('back-btn').addEventListener('click', goBack);
  $('analysis-btn').addEventListener('click', () => openAnalysis());
  $('analysis-back-btn').addEventListener('click', closeAnalysis);
  $('menu-btn').addEventListener('click', openDrawer);
  $('drawer-backdrop').addEventListener('click', closeDrawer);
  $('drawer-home').addEventListener('click', () => {
    closeDrawer();
    if (currentScreen === 'physics') return;
    if (history.state && history.state.screen) history.back(); else backToPhysics();
  });
  $('drawer-analysis').addEventListener('click', () => openAnalysis());

  // Links diretos: #analysis, #menu, #company=<id>
  const h = location.hash;
  history.replaceState({}, '', location.pathname);
  if (h === '#analysis') openAnalysis();
  else if (h === '#menu') openDrawer();
  else if (h.startsWith('#company=')) onNodeClick(h.slice('#company='.length));
});
