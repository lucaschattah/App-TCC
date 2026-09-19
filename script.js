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

  Runner.stop(runner);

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

  nameEl.textContent  = node.label;
  nameEl.style.color  = centerColor.bg;
  badgeEl.textContent = node.category;
  badgeEl.style.background = centerColor.badge.bg;
  badgeEl.style.color      = centerColor.badge.text;
  factEl.textContent  = FACTS[node.id] || '';
  factEl.style.borderLeftColor = centerColor.bg;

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
