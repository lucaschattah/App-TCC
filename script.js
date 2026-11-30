// ═════════════════════════════════════════════════════════════════════════
//  DADOS — extraídos do artigo "Fragilidades do mercado acionário na era da
//  inteligência artificial: o caso do KOSPI (2026) e o mercado norte-americano"
//  (CHATTAH, 2026). Mesmas fontes e mesma data de corte (03/11/2026).
//  Citações no formato do artigo: (AUTOR, ano, página).
// ═════════════════════════════════════════════════════════════════════════

const DATA_CUTOFF = '03/11/2026';        // data de corte do artigo
const DATA_UPDATED = '23/11/2026';       // conexões revisadas a partir de comunicados e imprensa
const ARTICLE = {
  title: 'Fragilidades do mercado acionário na era da inteligência artificial: o caso do KOSPI (2026) e o mercado norte-americano',
  author: 'Lucas Chattah',
  course: 'Relações Internacionais · Centro Universitário Belas Artes de São Paulo',
};

// ── PALETA ── (cor = posição na cadeia, seção 3.1 do artigo)
const COLORS = {
  coral:  { bg: '#FF5757', text: '#ffffff', shadow: 'rgba(255,87,87,0.32)',  badge: { bg: '#FFF0F0', text: '#C62828' } },
  amber:  { bg: '#FFBA41', text: '#6b3e00', shadow: 'rgba(255,186,65,0.30)', badge: { bg: '#FFF9E6', text: '#7A4A00' } },
  blue:   { bg: '#4F8EF7', text: '#ffffff', shadow: 'rgba(79,142,247,0.28)', badge: { bg: '#EEF4FF', text: '#1D4ED8' } },
  violet: { bg: '#9B5CF6', text: '#ffffff', shadow: 'rgba(155,92,246,0.32)', badge: { bg: '#FAF5FF', text: '#6D28D9' } },
};

// Legenda (seção 3.1): onde o poder se concentra e quem absorve o risco
const LEGEND = [
  { color: 'blue',   text: 'Hyperscalers: nuvem e contratos' },
  { color: 'amber',  text: 'Chips e memória: gargalos de produção' },
  { color: 'coral',  text: 'Laboratórios e neoclouds: absorvem o risco' },
  { color: 'violet', text: 'SPV: dívida fora do balanço', diamond: true },
];

// ── NÓS ── (empresas da seção 3.2 + fabricantes de memória do caso coreano)
// ticker: cotação ao vivo (Yahoo Finance) · news: busca de manchetes (Google Notícias)
// O raio NÃO é arbitrário: é calculado pelo número de conexões documentadas (ver abaixo).
const NODES = [
  { id: 'openai',    label: 'OpenAI',    color: 'coral',  shape: 'circle',  category: 'Laboratório de IA', news: 'OpenAI' },
  { id: 'anthropic', label: 'Anthropic', color: 'coral',  shape: 'circle',  category: 'Laboratório de IA', ticker: 'ANT', news: 'Anthropic' },
  { id: 'coreweave', label: 'CoreWeave', color: 'coral',  shape: 'circle',  category: 'Neocloud', ticker: 'CRWV', news: 'CoreWeave' },
  { id: 'nebius',    label: 'Nebius',    color: 'coral',  shape: 'circle',  category: 'Neocloud', ticker: 'NBIS', news: 'Nebius' },
  { id: 'microsoft', label: 'Microsoft', color: 'blue',   shape: 'circle',  category: 'Hyperscaler', ticker: 'MSFT', news: 'Microsoft AI' },
  { id: 'amazon',    label: 'Amazon',    color: 'blue',   shape: 'circle',  category: 'Hyperscaler', ticker: 'AMZN', news: 'Amazon AWS AI' },
  { id: 'google',    label: 'Google',    color: 'blue',   shape: 'circle',  category: 'Hyperscaler', ticker: 'GOOGL', news: 'Google Alphabet AI' },
  { id: 'meta',      label: 'Meta',      color: 'blue',   shape: 'circle',  category: 'Hyperscaler', ticker: 'META', news: 'Meta AI data center' },
  { id: 'oracle',    label: 'Oracle',    color: 'blue',   shape: 'circle',  category: 'Hyperscaler', ticker: 'ORCL', news: 'Oracle cloud AI' },
  { id: 'nvidia',    label: 'Nvidia',    color: 'amber',  shape: 'circle',  category: 'Fornecedora de chips', ticker: 'NVDA', news: 'Nvidia' },
  { id: 'amd',       label: 'AMD',       color: 'amber',  shape: 'circle',  category: 'Fornecedora de chips', ticker: 'AMD', news: 'AMD AI chips' },
  { id: 'broadcom',  label: 'Broadcom',  color: 'amber',  shape: 'circle',  category: 'Fornecedora de chips', ticker: 'AVGO', news: 'Broadcom AI' },
  { id: 'tsmc',      label: 'TSMC',      color: 'amber',  shape: 'circle',  category: 'Fornecedora de chips', ticker: 'TSM', news: 'TSMC' },
  { id: 'skhynix',   label: 'SK Hynix',  color: 'amber',  shape: 'circle',  category: 'Memória · Coreia do Sul', ticker: '000660.KS', news: 'SK hynix' },
  { id: 'samsung',   label: 'Samsung',   color: 'amber',  shape: 'circle',  category: 'Memória · Coreia do Sul', ticker: '005930.KS', news: 'Samsung Electronics chips' },
  { id: 'beignet',   label: 'Beignet (SPV)', ballLabel: 'Beignet\n(SPV)', color: 'violet', shape: 'diamond', category: 'SPV · Meta e Blue Owl', news: 'Meta Blue Owl Hyperion' },
];

// Índices acompanhados ao vivo (o KOSPI é o caso do artigo; o S&P 500 e o SOX, o mercado comparado)
const INDICES = [
  { symbol: '^KS11', label: 'KOSPI' },
  { symbol: '^GSPC', label: 'S&P 500' },
  { symbol: '^SOX',  label: 'Semicondutores (SOX)' },
];

// ── CONEXÕES ── from = quem paga ou aporta; to = quem recebe.
// Valores tirados do TEXTO de comunicados, formulários na SEC e imprensa (não só da figura).
// Inclui acordos posteriores à data de corte do artigo.
const EDGES = [
  // OpenAI
  { from: 'microsoft', to: 'openai',    tag: 'tag-equity',   label: 'aporte de capital',     value: 'US$ 13,8 bi (~27% da OpenAI)', date: '28/10/2025', source: 'MICROSOFT, 10-Q, nota 17; OPENAI, 2025' },
  { from: 'openai',    to: 'microsoft', tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 250 bi em Azure',          date: '28/10/2025', source: 'OPENAI; MICROSOFT, 2025' },
  { from: 'openai',    to: 'oracle',    tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 300 bi em ~5 anos',        date: '10/09/2025', source: 'WSJ, 2025; contrato mantido após cancelamento da expansão de Abilene (BLOOMBERG, mar. 2026)' },
  { from: 'amazon',    to: 'openai',    tag: 'tag-equity',   label: 'aporte de capital',     value: 'US$ 50 bi (35 condicionais)',  date: '27/02/2026', source: 'OPENAI, 2026 (rodada com Nvidia e SoftBank)' },
  { from: 'openai',    to: 'amazon',    tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 38 bi → US$ 100 bi',       date: '03/11/2025; ampliado em 2026', source: 'AMAZON; OPENAI, 2025; TECH TIMES, 2026 (8 anos, com 2 GW de Trainium)' },
  { from: 'nvidia',    to: 'openai',    tag: 'tag-equity',   label: 'aporte de capital',     value: 'US$ 30 bi',                    date: '27/02/2026', source: 'OPENAI, 2026' },
  { from: 'openai',    to: 'nvidia',    tag: 'tag-hardware', label: 'compromisso de compra', value: '5 GW de sistemas Vera Rubin',  date: '27/02/2026', source: 'OPENAI, 2026 (3 GW de inferência e 2 GW de treino)' },
  { from: 'openai',    to: 'amd',       tag: 'tag-hardware', label: 'compromisso de compra', value: '6 GW de GPUs',                 date: '06/10/2025', source: 'AMD; OPENAI, 2025 ("dezenas de bilhões" de receita para a AMD)' },
  { from: 'amd',       to: 'openai',    tag: 'tag-equity',   label: 'warrant de ações',      value: 'até 160 mi de ações da AMD',   date: '06/10/2025', source: 'AMD; OPENAI, 2025 (liberadas por metas de entrega)' },
  { from: 'openai',    to: 'broadcom',  tag: 'tag-hardware', label: 'compromisso de compra', value: '10 GW de chips sob medida',    date: '13/10/2025', source: 'OPENAI; BROADCOM, 2025 (valor não divulgado)' },
  { from: 'openai',    to: 'coreweave', tag: 'tag-cloud',    label: 'compromisso de compra', value: 'até US$ 22,4 bi',              date: '25/09/2025', source: 'COREWEAVE, 2025' },
  { from: 'openai',    to: 'samsung',   tag: 'tag-hardware', label: 'carta de intenções',    value: 'memória para o Stargate',      date: '01/10/2025', source: 'OPENAI, 2025 (até 900 mil wafers de DRAM por mês, com a SK Hynix)' },
  { from: 'openai',    to: 'skhynix',   tag: 'tag-hardware', label: 'carta de intenções',    value: 'memória para o Stargate',      date: '01/10/2025', source: 'OPENAI, 2025 (até 900 mil wafers de DRAM por mês, com a Samsung)' },
  // Anthropic
  { from: 'amazon',    to: 'anthropic', tag: 'tag-equity',   label: 'aporte de capital',     value: 'US$ 13 bi + até US$ 20 bi',    date: 'abr. 2026', source: 'AMAZON, 2026 (US$ 8 bi até 2025, US$ 5 bi novos e até US$ 20 bi por metas)' },
  { from: 'anthropic', to: 'amazon',    tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 100 bi, até 5 GW',         date: 'abr. 2026', source: 'AMAZON, 2026; Figura 1 do artigo' },
  { from: 'google',    to: 'anthropic', tag: 'tag-equity',   label: 'aporte de capital',     value: 'US$ 10 bi + até US$ 30 bi',    date: '24/04/2026', source: 'ANTHROPIC; GOOGLE, 2026 (avaliação de US$ 350 bi)' },
  { from: 'anthropic', to: 'google',    tag: 'tag-cloud',    label: 'compromisso de compra', value: '~3,5 GW de TPU a partir de 2027', date: '06/04/2026', source: 'ANTHROPIC, 2026 (chips desenhados com a Broadcom)' },
  { from: 'microsoft', to: 'anthropic', tag: 'tag-equity',   label: 'aporte de capital',     value: 'até US$ 5 bi',                 date: '18/11/2025', source: 'ANTHROPIC; MICROSOFT; NVIDIA, 2025' },
  { from: 'anthropic', to: 'microsoft', tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 30 bi em Azure',           date: '18/11/2025', source: 'ANTHROPIC; MICROSOFT; NVIDIA, 2025' },
  { from: 'nvidia',    to: 'anthropic', tag: 'tag-equity',   label: 'aporte de capital',     value: 'até US$ 10 bi + ~US$ 10 bi no IPO', date: '18/11/2025 e 12/11/2026', source: 'ANTHROPIC; MICROSOFT; NVIDIA, 2025; BLOOMBERG, 2026' },
  { from: 'anthropic', to: 'nvidia',    tag: 'tag-hardware', label: 'compromisso de compra', value: 'até 1 GW de sistemas',         date: '18/11/2025', source: 'ANTHROPIC; MICROSOFT; NVIDIA, 2025 (Grace Blackwell e Vera Rubin)' },
  { from: 'samsung',   to: 'anthropic', tag: 'tag-equity',   label: 'parceira estratégica na Série H', value: 'n/d', date: '28/05/2026', source: 'ANTHROPIC, 2026a' },
  { from: 'skhynix',   to: 'anthropic', tag: 'tag-equity',   label: 'parceira estratégica na Série H', value: 'n/d', date: '28/05/2026', source: 'ANTHROPIC, 2026a' },
  // Neoclouds e SPV
  { from: 'meta',      to: 'coreweave', tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 14,2 bi até 2031',         date: '30/09/2025', source: 'COREWEAVE, 8-K, 2025' },
  { from: 'nvidia',    to: 'coreweave', tag: 'tag-cloud',    label: 'garantia de compra',    value: 'US$ 6,3 bi em capacidade ociosa', date: 'set. 2025', source: 'COREWEAVE, 8-K, 2025 (compra o que não for vendido, até 2032)' },
  { from: 'microsoft', to: 'coreweave', tag: 'tag-cloud',    label: 'maior cliente',         value: '71% da receita (2T25)',        date: '2T 2025', source: 'COREWEAVE, 10-Q, 2025' },
  { from: 'microsoft', to: 'nebius',    tag: 'tag-cloud',    label: 'compromisso de compra', value: 'US$ 17,4 bi (até 19,4) até 2031', date: '08/09/2025', source: 'NEBIUS, 2025' },
  { from: 'meta',      to: 'google',    tag: 'tag-cloud',    label: 'compromisso de compra', value: '≥ US$ 10 bi em 6 anos',        date: 'ago. 2025', source: 'THE INFORMATION; REUTERS, 2025' },
  { from: 'meta',      to: 'beignet',   tag: 'tag-spv',      label: 'arrendamento e garantias (SPV)', value: 'títulos de US$ 27,3 bi, rating A+', date: '23/10/2025', source: 'S&P GLOBAL RATINGS, 2025' },
  // Chips e memória
  { from: 'oracle',    to: 'nvidia',    tag: 'tag-hardware', label: 'compra de chips',       value: '~US$ 40 bi em GB200',          date: 'mai. 2025', source: 'FINANCIAL TIMES, 2025 (para o Stargate de Abilene)' },
  { from: 'nvidia',    to: 'skhynix',   tag: 'tag-hardware', label: 'carta de intenções',    value: '> US$ 500 bi com o SK Group',  date: '25/07/2026', source: 'NVIDIA, 2026 (não vinculante: HBM e fábrica de IA de 2 GW)' },
  { from: 'samsung',   to: 'nvidia',    tag: 'tag-hardware', label: 'compra de chips',       value: '50 mil GPUs',                  date: '31/10/2025', source: 'NVIDIA, 2025' },
  { from: 'nvidia',    to: 'tsmc',      tag: 'tag-hardware', label: 'fabricação sob encomenda', value: 'n/d',                       date: 'ano fiscal 2026', source: 'NVIDIA CORPORATION, 10-K, 2026' },
];

// Raio = 14 + 4 × nº de conexões (teto 36): tamanho medido, não "relevância" arbitrária
(function sizeNodesByDegree() {
  const deg = {};
  EDGES.forEach(e => { deg[e.from] = (deg[e.from] || 0) + 1; deg[e.to] = (deg[e.to] || 0) + 1; });
  NODES.forEach(n => { n.degree = deg[n.id] || 0; n.radius = Math.min(36, 14 + 4 * n.degree); });
})();

// ── CARD DE CADA EMPRESA ──
// desc: o que é · power: o que pode impor aos demais · exposure: a que está exposta (seção 3.1)
// minsky: só quando o artigo classifica ou explica por que não classifica
// facts: dados do artigo, cada um com a citação usada no texto
const DETAILS = {
  openai: {
    desc: 'Laboratório de IA, não listado em bolsa: seu valor vem de rodadas privadas de captação.',
    power: 'Concentra a maior parte dos compromissos de compra da rede, com hyperscalers e fornecedores de chips.',
    exposure: 'Os compromissos assumidos superam em muito a receita atual e dependem de novas captações e de lucros futuros ainda não realizados (seção 3.2.2).',
    minsky: 'Não classificado no artigo: a postura só pode ser definida pelos fluxos de caixa e pelas obrigações de dívida, e não pela mera existência de financiamento circular (MINSKY, 2008, p. 230).',
    facts: [
      'Microsoft aporta capital na OpenAI e a OpenAI se compromete a comprar nuvem da Microsoft: exemplo de financiamento circular citado no artigo (RUNGCHAROENKITKUL, 2026, p. 3).',
      'Na rede do BIS, os aportes de capital somam cerca de US$ 46 bilhões, e os compromissos de compra, cerca de US$ 879 bilhões (RUNGCHAROENKITKUL, 2026).',
      'Rodada de 27/02/2026: Amazon (US$ 50 bi), Nvidia (US$ 30 bi) e SoftBank (US$ 30 bi); os dois primeiros também vendem capacidade à OpenAI (OPENAI, 2026).',
      'Em fev. 2026, a OpenAI passou a projetar ~US$ 600 bi em computação até 2030, abaixo dos US$ 1,4 tri anunciados em 2025; o Stargate virou "termo guarda-chuva" para contratos de aluguel (TOM\'S HARDWARE, 2026).',
    ],
  },
  anthropic: {
    desc: 'Laboratório de IA; abriu capital na Nasdaq (ANT) em 19/11/2026.',
    power: 'Recebe aportes de hyperscalers e de fabricantes de memória.',
    exposure: 'Compromissos futuros de US$ 895,4 bilhões, cerca de 19 vezes a receita do 2º trimestre de 2026 anualizada (US$ 46,2 bi); US$ 447,5 bi vencem até o fim de 2030 e US$ 213,8 bi são rescindíveis ou condicionais (ANTHROPIC, 2026b, p. 140, 174).',
    minsky: 'Não classificado no artigo: sem os fluxos de caixa e as obrigações de dívida, a postura não pode ser definida (MINSKY, 2008, p. 230). Os compromissos são contratuais, e não dívida atual.',
    facts: [
      'Série H: US$ 65 bilhões captados a uma avaliação de US$ 965 bilhões, em 28/05/2026 (ANTHROPIC, 2026a).',
      'Em 28/05/2026, valia cerca de 21 vezes a receita anualizada, contra 4 vezes no agregado de 35 empresas de software listadas nos EUA (Figura 2 do artigo).',
      'Samsung e SK Hynix entraram na Série H como parceiras estratégicas de infraestrutura, o que por si não demonstra financiamento circular (ANTHROPIC, 2026a).',
      'IPO em 19/11/2026: 980 milhões de ações a US$ 83 (US$ 81,3 bi captados); a Nvidia comprou ~US$ 10 bi na colocação privada simultânea (BLOOMBERG, 2026).',
    ],
  },
  coreweave: {
    desc: 'Neocloud: empresa que aluga capacidade de processamento para IA (RUNGCHAROENKITKUL, 2026, p. 3).',
    power: 'Vende capacidade computacional a laboratórios e hyperscalers.',
    exposure: 'Como laboratórios e SPVs, tende a absorver o risco: depende de crédito, contratos futuros e novos aportes para sustentar a expansão (seção 3.1).',
    facts: [
      'Recebe compromissos de compra da OpenAI e da Meta na rede mapeada pelo BIS (RUNGCHAROENKITKUL, 2026, Fig. 1b).',
      'A Nvidia, sua fornecedora de GPUs e acionista com mais de 5%, garantiu a compra de até US$ 6,3 bi da capacidade que não for vendida (COREWEAVE, 2025; REUTERS, 2025).',
    ],
  },
  nebius: {
    desc: 'Neocloud: aluga capacidade de GPU para IA (Nasdaq: NBIS).',
    power: 'Vende capacidade computacional a hyperscalers.',
    exposure: 'Como as demais neoclouds, depende de um grande contrato e de crédito para construir a capacidade vendida (seção 3.1).',
    facts: [
      'Contrato com a Microsoft de US$ 17,4 bi, podendo chegar a US$ 19,4 bi, até 2031 (NEBIUS, 2025).',
    ],
  },
  microsoft: {
    desc: 'Hyperscaler: computação em nuvem (Azure).',
    power: 'Concentrava 24% da receita global de nuvem no início de 2024 (GAMBACORTA; SHREETI, 2025, p. 6).',
    exposure: 'O capital aportado na OpenAI retorna como receita de nuvem contratada, que depende da capacidade de pagamento do laboratório (seção 3.2.2).',
    facts: [
      'Em 31/07/2026, o KOSPI subiu 17,9%, a maior alta diária de sua história, após resultados acima do esperado de Microsoft e Amazon (LEE, Y., 2026).',
    ],
  },
  amazon: {
    desc: 'Hyperscaler: computação em nuvem (AWS).',
    power: 'Maior provedora de nuvem: 31% da receita global do setor no início de 2024 (GAMBACORTA; SHREETI, 2025, p. 6).',
    exposure: 'Aporta capital na Anthropic e recebe dela compromissos de compra de capacidade; a receita esperada depende da capacidade de pagamento do laboratório (seção 3.2.2).',
    facts: [
      'Amazon, Google e Anthropic: exemplo de financiamento circular citado no artigo (RUNGCHAROENKITKUL, 2026, p. 3).',
      'Em 31/07/2026, resultados de Microsoft e Amazon levaram o KOSPI a subir 17,9% (LEE, Y., 2026).',
    ],
  },
  google: {
    desc: 'Hyperscaler: computação em nuvem (Alphabet).',
    power: '11% da receita global de nuvem no início de 2024 (GAMBACORTA; SHREETI, 2025, p. 6).',
    exposure: 'Aporta capital na Anthropic e recebe dela compromissos de compra de capacidade (seção 3.2.2).',
    facts: [
      'Em 23/07/2026, os resultados da Alphabet e a ampliação de seus investimentos em IA sustentaram alta de 4,40% do KOSPI (KANG, 2026).',
    ],
  },
  meta: {
    desc: 'Hyperscaler e um dos maiores compradores de servidores.',
    power: 'Suas compras de servidores sustentam a receita das fabricantes de memória (fator "e").',
    exposure: 'Financia parte de seus data centers fora do balanço: assume os arrendamentos e as garantias de um SPV com fundos da Blue Owl (EREN; KROHN; TODOROV, 2026).',
    facts: [
      'Em 02/07/2026, a notícia de que a Meta alugaria a clientes externos sua capacidade excedente foi lida como sinal de investimento além do uso; o KOSPI caiu 7,89%, a SK Hynix 14,57% e a Samsung 9,06% (LIM, 2026; MOON, 2026).',
      'Os títulos de US$ 27,3 bilhões do SPV da operação com a Blue Owl receberam rating A+ (S&P GLOBAL RATINGS, 2025).',
    ],
  },
  oracle: {
    desc: 'Hyperscaler: computação em nuvem (RUNGCHAROENKITKUL, 2026, p. 3).',
    power: 'Vende capacidade de nuvem a laboratórios de IA.',
    exposure: 'Recebe o maior compromisso de compra da rede (US$ 300 bi da OpenAI), que depende da receita futura do laboratório (seção 3.2.2).',
    facts: [
      'A partir de 2025, os hyperscalers passaram a recorrer à dívida e a estruturas fora do balanço para financiar data centers (ALDASORO; DOERR; REES, 2026).',
    ],
  },
  nvidia: {
    desc: 'Fornecedora de aceleradores (GPUs) para data centers.',
    power: 'Controla o gargalo dos aceleradores: mais de 90% do mercado de GPUs para data centers (GAMBACORTA; SHREETI, 2025, p. 5).',
    exposure: 'Receita concentrada em poucos compradores: dois clientes diretos responderam por 22% e 14% da receita no exercício encerrado em janeiro de 2026 (NVIDIA CORPORATION, 2026). Fator "e", grau alto.',
    facts: [
      'Em 27/01/2025, o modelo de baixo custo da DeepSeek derrubou a Nvidia em cerca de 17%, com perda de US$ 593 bilhões em valor de mercado, recorde para uma empresa em um pregão (VALETKEVITCH, 2025). Fator "c", grau alto.',
      'Aporta capital na OpenAI e na Anthropic e recebe delas compromissos de compra de GPUs: o mesmo desenho circular da seção 3.2.2 (OPENAI, 2026; ANTHROPIC, 2025).',
      'Em 12/11/2026, Jensen Huang renunciou ao cargo de CEO; a CFO Colette Kress assumiu interinamente (NVIDIA, 8-K, 2026).',
    ],
  },
  amd: {
    desc: 'Fornecedora de chips citada entre os agentes do ciclo (RUNGCHAROENKITKUL, 2026, p. 3).',
    power: 'Vende aceleradores a laboratórios de IA.',
    exposure: 'Recebe um compromisso de compra plurianual da OpenAI, cujo pagamento depende de lucros futuros do laboratório (seção 3.2.2).',
    facts: [
      'Na base da cadeia, os fornecedores vendem chips de uso especializado, cuja recuperação de valor em caso de liquidação tende a ser baixa (RUNGCHAROENKITKUL, 2026).',
    ],
  },
  broadcom: {
    desc: 'Fabricante de chips.',
    power: 'Fornece chips para a infraestrutura de IA.',
    exposure: 'Um único distribuidor respondeu por 42% da receita no trimestre encerrado em maio de 2026 (BROADCOM INC., 2026). Fator "e".',
    facts: [],
  },
  tsmc: {
    desc: 'Fabricante de chips sob encomenda.',
    power: 'Concentra mais de 90% da fabricação avançada de chips (GAMBACORTA; SHREETI, 2025, p. 5).',
    exposure: 'Como os demais fornecedores de chips, controla um gargalo, mas sua receita depende das decisões de investimento de poucos compradores (seção 3.1).',
    facts: [],
  },
  skhynix: {
    desc: 'Fabricante sul-coreana de memória e líder em HBM (memória empilhada que alimenta os processadores de IA).',
    power: 'Com a Samsung, cerca de 70% da oferta global de DRAM (SOTO; THIEU; ALLEN, 2026); sozinha, 62% dos embarques globais de HBM no 2º trimestre de 2025 (COUNTERPOINT RESEARCH, 2025).',
    exposure: 'Dois maiores clientes = 14,8% e 12,4% da receita no 1º trimestre de 2026; o maior respondeu por 23,9% em 2025 (em 2023, nenhum passava de 10%); subsidiárias nos EUA = 64,7% da receita (SK HYNIX, 2026b).',
    minsky: 'Próxima da postura hedge: encerrou o 2º trimestre de 2026 com caixa líquido de 69,4 trilhões de wons (cerca de US$ 51,8 bi), após reduzir a dívida para 18,6 trilhões (SK HYNIX, 2026a). A unidade frágil no episódio foi o investidor alavancado, e não a fabricante (seção 3.3.4).',
    facts: [
      '22/06/2026: ultrapassou a Samsung em valor de mercado, no dia do recorde do KOSPI (YANG; JIN, 2026a).',
      '02/07/2026: −14,57% após a notícia da Meta (MOON, 2026). 28/07/2026: −14,65% (KIM, 2026b).',
      '29/07/2026: lucro operacional recorde de 60,5 trilhões de wons (~US$ 45,1 bi), abaixo dos 64 trilhões esperados, com embarques de HBM4 mais lentos; KOSPI −5,98% (SK HYNIX, 2026a; YANG; JIN, 2026b).',
    ],
  },
  samsung: {
    desc: 'Fabricante sul-coreana de memória e eletrônicos.',
    power: 'Com a SK Hynix, cerca de 70% da oferta global de DRAM (SOTO; THIEU; ALLEN, 2026); 17% dos embarques globais de HBM no 2º trimestre de 2025 (COUNTERPOINT RESEARCH, 2025).',
    exposure: 'Receita ligada à demanda de IA; não divulgou dado de concentração de clientes equivalente ao da SK Hynix (seção 3.3.3).',
    facts: [
      'Samsung e SK Hynix passaram de 34% do valor de mercado do KOSPI no fim de 2025 para 49% em 26/05 e 52% em 15/07/2026 (FINANCIAL SERVICES COMMISSION, 2026).',
      '02/07/2026: −9,06% após a notícia da Meta (MOON, 2026).',
    ],
  },
  beignet: {
    desc: 'Beignet Investor LLC: sociedade de propósito específico (SPV) da operação entre a Meta e fundos afiliados à Blue Owl.',
    power: 'Constrói e financia um único projeto de data center, emitindo a dívida fora do balanço da Meta.',
    exposure: 'O pagamento depende do patrocinador: a Meta mantém participação minoritária e assume arrendamentos, compromissos e garantias (EREN; KROHN; TODOROV, 2026).',
    facts: [
      'Títulos de US$ 27,3 bilhões com rating A+ (S&P GLOBAL RATINGS, 2025).',
      'O BIS reproduz estimativas de US$ 75 a 100 bilhões em títulos e ABS ligados a esses veículos em 2026 e de US$ 1,2 trilhão em compromissos de arrendamento, segundo a Moody\'s (DREHMANN; EREN, 2026, p. 1).',
    ],
  },
};

// ═════════════════════════════════════════════════════════════════════════
//  PAINEL DE FRAGILIDADES (seções 3.3 e 4 do artigo)
// ═════════════════════════════════════════════════════════════════════════

// Núcleo do mecanismo (seção 2): b → e → a → f. Presente se os quatro elos ≥ médio.
const CORE_CHAIN = [
  { f: 'b', name: 'Expectativa × resultado', role: 'revisão das expectativas sobre a IA', grau: 'medio', conf: 'média' },
  { f: 'e', name: 'Dependência da demanda de IA', role: 'chega às fabricantes', grau: 'alto', conf: 'média' },
  { f: 'a', name: 'Concentração do índice', role: 'transmite ao índice', grau: 'medio', conf: 'alta' },
  { f: 'f', name: 'Alavancagem', role: 'amplia a queda', grau: 'medio', conf: 'média' },
];
const CORE_RESULT = {
  title: 'Núcleo presente nos EUA',
  text: 'Os quatro elos do mecanismo observado na Coreia estão presentes no mercado norte-americano, um em grau alto e três em grau médio, o que confirma a hipótese. Isso não constitui previsão de crise.',
  caveat: 'O resultado depende sobretudo da alavancagem, o elo com evidência menos específica: se ela fosse classificada como baixa, o núcleo passaria a estar parcialmente presente (seção 4).',
};

// Quadro 2 do artigo
const FACTORS = [
  { f: 'b', name: 'Expectativa × resultado', group: 'Núcleo', role: 'Pré-condição; gatilho recorrente', grau: 'medio', conf: 'Média',
    kr: 'Expectativas de lucro sem precedentes (BoK); SK Hynix abaixo do esperado',
    us: 'P/L perto do topo da distribuição; prêmio de risco perto da mínima de 20 anos (Fed); Anthropic a 21× a receita',
    limit: 'Na Coreia o P/L era baixo; a comparação é com a série norte-americana' },
  { f: 'e', name: 'Dependência da demanda de IA', group: 'Núcleo', role: 'Pré-condição; canal de transmissão', grau: 'alto', conf: 'Média',
    kr: 'SK Hynix: 2 clientes = 27,2% da receita (1T26); 23,9% em um cliente (2025) (F-1)',
    us: 'Nvidia: 2 clientes = 36% da receita (ano fiscal até jan./2026); Broadcom: 1 distribuidor = 42%',
    limit: 'Períodos diferentes; só SK Hynix; clientes diretos, não usuários finais' },
  { f: 'a', name: 'Concentração do índice', group: 'Núcleo', role: 'Pré-condição; transmissor', grau: 'medio', conf: 'Alta',
    kr: 'Samsung e SK Hynix: 34% (fim de 2025) → 49% (26/05) (FSC)',
    us: '10 maiores: 37,9% do S&P 500; 7 ligadas à IA: ~27,9%',
    limit: 'Duas empresas × dez; índices de tamanhos diferentes' },
  { f: 'f', name: 'Alavancagem', group: 'Núcleo', role: 'Pré-condição; amplificador', grau: 'medio', conf: 'Média',
    kr: 'Produtos alavancados: 4,4 → 11,9 tri wons (US$ 3,3 → 8,9 bi) (FSC); +2 a 4 p.p. por movimento de 10% (BIS)',
    us: 'ETFs alavancados de ação individual > US$ 190 bi (BIS); ETFs de semicondutores crescendo por fluxo (FMI); US$ 26 bi vendidos em 10/10/2025',
    limit: 'Sem medida relativa à liquidez de cada ação nos EUA' },
  { f: 'c', name: 'Concorrência', group: 'Complementar', role: 'Gatilho secundário', grau: 'alto', conf: 'Média',
    kr: 'Concorrência chinesa em memória (CXMT, 28/07)',
    us: 'DeepSeek: Nvidia −17% e US$ 593 bi em um pregão (2025)',
    limit: 'Um episódio em cada mercado' },
  { f: 'd', name: 'Fluxos e posicionamento', group: 'Complementar', role: 'Amplificador', grau: 'medio', conf: 'Baixa',
    kr: 'Vendas estrangeiras de 2,9 e 4,97 tri wons (US$ 2,2 e 3,7 bi); rebalanceamento (FMI)',
    us: 'Varejo com 20–25% do volume; "Sete Magníficas" como operação mais congestionada (BofA)',
    limit: 'Dados do mercado todo e de percepção de gestores' },
  { f: 'g', name: 'Financiamento circular e dívida', group: 'À parte', role: 'Vínculo indireto', grau: 'sem', conf: 'Média',
    kr: 'Samsung e SK Hynix como parceiras estratégicas na Série H',
    us: '~US$ 100 bi em títulos de hyperscalers (1T26); Anthropic: US$ 895,4 bi em compromissos, US$ 447,5 bi até 2030',
    limit: 'Sem referência coreana comparável' },
];

// A queda do KOSPI: fases (seção 2 e 3.3.2) e Quadro 1
const KOSPI = {
  peak: { date: '22/06/2026', value: '9.114,55' },
  trough: { date: '30/07/2026', value: '5.593,56' },
  fall: '−38,63%',
  intraday: 'Nos extremos intradiários, −43,93%: de 9.385,59 (19/06) a 5.262,77 (29/07) (KOREA EXCHANGE, 2026).',
  phases: [
    { n: '1ª fase', span: '23/06 a 08/07', change: '−20,5%', days: 16, text: 'Advertência regulatória sobre ETFs alavancados; depois, dúvidas sobre o retorno da IA (Meta, 02/07).' },
    { n: '2ª fase', span: '09/07 a 27/07', change: '−6,8%',  days: 19, text: 'Volátil: Oriente Médio, alta de juros do BoK e notícias de IA nos dois sentidos.' },
    { n: '3ª fase', span: '28/07 a 30/07', change: '−17,2%', days: 3,  text: 'Ceticismo sobre o capex das big techs, CXMT e resultado da SK Hynix abaixo do esperado.' },
  ],
  days: [
    { d: '23/06', v: '−9,99%',  t: 'outro',   n: 'Advertência regulatória', s: 'KIM; LEE, 2026' },
    { d: '26/06', v: '−5,81%',  t: 'misto',   n: 'Realização de lucros e preço da memória', s: 'KIM, 2026a' },
    { d: '02/07', v: '−7,89%',  t: 'ia',      n: 'Meta e excesso de capacidade', s: 'LIM, 2026' },
    { d: '07/07', v: '−4,91%',  t: 'ia',      n: 'Continuidade dos lucros de IA', s: 'LEE, J., 2026' },
    { d: '08/07', v: '−5,35%',  t: 'misto',   n: 'Gastos com IA nos EUA e preços de memória', s: 'LEE; PARK, 2026' },
    { d: '13/07', v: '−8,95%',  t: 'outro',   n: 'Oriente Médio, com alavancagem', s: 'CHOI, 2026' },
    { d: '16/07', v: '−6,37%',  t: 'outro',   n: 'Oriente Médio e alta de juros do BoK', s: 'YONHAP, 2026a' },
    { d: '23/07', v: '+4,40%',  t: 'ia',      n: 'Investimentos da Alphabet', s: 'KANG, 2026' },
    { d: '24/07', v: '−5,72%',  t: 'misto',   n: 'Oriente Médio e pico do superciclo de memória', s: 'YONHAP, 2026b' },
    { d: '28/07', v: '−10,84%', t: 'ia',      n: 'Capex das big techs, com oferta de memória (CXMT)', s: 'KIM, 2026b; CHAN, 2026' },
    { d: '29/07', v: '−5,98%',  t: 'memoria', n: 'Resultado da SK Hynix, HBM4 e preços de HBM', s: 'YANG; JIN, 2026b' },
    { d: '31/07', v: '+17,9%',  t: 'ia',      n: 'Resultados de Microsoft e Amazon', s: 'LEE, Y., 2026' },
  ],
  reading: 'A expectativa sobre a IA foi o gatilho mais recorrente, mas não o único: os três dias atribuídos à regulação e ao Oriente Médio somam variação comparável à dos dias ligados à demanda de IA. A leitura é multicausal.',
};
const NEWS_TYPES = {
  ia:      { label: 'Demanda de IA', color: '#EF4444' },
  memoria: { label: 'Memória',       color: '#FFBA41' },
  misto:   { label: 'Misto',         color: '#9B5CF6' },
  outro:   { label: 'Outro',         color: '#9CA3AF' },
};

// Posturas de Minsky: só o que o artigo classifica (seções 3.1 e 3.3.4)
const POSTURES = [
  { title: 'SK Hynix', sub: 'Fabricante de memória', posture: 'Hedge', pos: 10,
    note: 'Caixa líquido de 69,4 trilhões de wons (~US$ 51,8 bi) no 2º trimestre de 2026 (SK HYNIX, 2026a).' },
  { title: 'Investidor alavancado', sub: 'Varejo sul-coreano', posture: 'Ponzi', pos: 92,
    note: 'Compra ações com crédito e depende da valorização para honrar a dívida: a unidade frágil do episódio (seção 3.3.4).' },
  { title: 'Laboratórios, SPVs e neoclouds', sub: 'OpenAI, Anthropic, CoreWeave', posture: 'Não classificados', pos: null,
    note: 'Dependem de financiamento externo, e não do caixa operacional: podem passar de especulativos a Ponzi se o crédito ficar mais difícil (seção 3.1). Classificar exige fluxos de caixa (MINSKY, 2008, p. 230).' },
];

// Concentração (todas com fonte)
const CONCENTRATION = [
  { label: 'KOSPI · Samsung + SK Hynix (15/07/2026)', share: 52, leader: 'Eram 34% no fim de 2025 · FINANCIAL SERVICES COMMISSION, 2026' },
  { label: 'S&P 500 · 10 maiores empresas (30/06/2026)', share: 37.9, leader: 'Sem paralelo desde a década de 1960 · HYMAN; SÁNCHEZ, 2026' },
  { label: 'S&P 500 · 7 empresas ligadas à IA', share: 27.9, leader: 'HYMAN; SÁNCHEZ, 2026' },
  { label: 'GPUs para data centers · Nvidia', share: 90, plus: true, leader: 'GAMBACORTA; SHREETI, 2025, p. 5' },
  { label: 'Fabricação avançada · TSMC', share: 90, plus: true, leader: 'GAMBACORTA; SHREETI, 2025, p. 5' },
  { label: 'HBM · SK Hynix + Samsung (2T25)', share: 79, leader: 'SK Hynix 62%, Samsung 17% · COUNTERPOINT RESEARCH, 2025' },
  { label: 'DRAM · Samsung + SK Hynix', share: 70, approx: true, leader: 'SOTO; THIEU; ALLEN, 2026' },
  { label: 'Nuvem · Amazon + Microsoft + Google (início de 2024)', share: 66, approx: true, leader: '31% + 24% + 11% · GAMBACORTA; SHREETI, 2025, p. 6' },
];

// Financiamento da infraestrutura de IA (seção 3.2)
const FINANCING = [
  { v: '> US$ 800 bi', t: 'capex esperado dos cinco maiores hyperscalers em 2026, ~2,5% do PIB dos EUA', s: 'DREHMANN; EREN, 2026, p. 1' },
  { v: 'US$ 222 bi',   t: 'emissão bruta de títulos do grupo até setembro de 2026', s: 'DREHMANN; EREN, 2026, p. 1' },
  { v: '> US$ 200 bi', t: 'crédito privado direto a setores ligados à IA, ~8% da amostra', s: 'ALDASORO; DOERR; REES, 2026, p. 4' },
  { v: 'US$ 75–100 bi', t: 'títulos e ABS ligados a SPVs de data centers em 2026', s: 'DREHMANN; EREN, 2026, p. 1' },
  { v: 'US$ 1,2 tri',  t: 'compromissos de arrendamento, segundo a Moody\'s', s: 'DREHMANN; EREN, 2026, p. 1' },
  { v: 'US$ 46 bi × US$ 879 bi', t: 'aportes de capital × compromissos de compra na rede do BIS', s: 'RUNGCHAROENKITKUL, 2026' },
  { v: '~1,5×',        t: 'investimento acima do nível socialmente eficiente, no modelo do BIS', s: 'RUNGCHAROENKITKUL, 2026' },
];

// ═════════════════════════════════════════════════════════════════════════
//  INTERFACE
// ═════════════════════════════════════════════════════════════════════════
const $ = id => document.getElementById(id);
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER  = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const NODE_BY_ID = Object.fromEntries(NODES.map(n => [n.id, n]));
// Rótulo dentro da bola (pode ter 2 linhas) e o tamanho da linha mais longa
const ballText = n => n.ballLabel || n.label;
const ballLen = n => Math.max(...ballText(n).split('\n').map(l => l.length));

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
  document.body.dataset.screen = name;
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
let threadFrame = 0;

// Escala das bolas: cresce com a tela (projetor) sem sumir no celular
function ballScale(W, H) {
  return Math.min(3, Math.max(1.3, Math.min(W / 280, H / 330)));
}
function nodeRadius(node, s) {
  const fit = ballLen(node) * 4.1;       // raio mínimo p/ o nome caber a 12px
  return Math.max(node.radius * s, fit, 22);
}
function labelFont(len, r) {
  return Math.max(12, Math.min(r * 0.34, (1.75 * r) / (len * 0.6), 30));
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
  dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
  // As bolas precisam caber entre o cabeçalho e o rodapé: se a área somada passa
  // de ~40% do espaço livre, todas encolhem na mesma proporção (nada fica cortado
  // nem cobre o título). A física não muda.
  const head = document.querySelector('.ph-head');
  const headBottom = head ? head.getBoundingClientRect().bottom + 12 : 0;
  const freeArea = W * Math.max(120, floorY - headBottom);
  const ballArea = radii.reduce((t, r) => t + Math.PI * r * r, 0);
  if (ballArea > 0.4 * freeArea) {
    const f = Math.sqrt((0.4 * freeArea) / ballArea);
    radii.forEach((r, i) => { radii[i] = Math.max(18, r * f); });
  }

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
  if (typeof Live !== 'undefined') Live.paintBalls();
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
  face.style.fontSize = labelFont(ballLen(node), r) + 'px';

  const text = document.createElement('span');
  text.className = 'ball-text';
  text.textContent = ballText(node);
  face.appendChild(text);
  // variação do dia (preenchida pela camada ao vivo); só nas bolas em que cabe
  const chg = document.createElement('span');
  chg.className = 'ball-chg';
  chg.setAttribute('aria-hidden', 'true');
  if (r < 34 || !node.ticker) chg.hidden = true;
  face.appendChild(chg);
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
  threadFrame = (threadFrame + 1) % 2;
  if (threadFrame === 0 || hoverId || drag) drawThreads();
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
    ? 'passe o mouse para ver as ligações · clique para abrir a empresa · arraste as bolas'
    : 'toque em uma empresa para ver as ligações · arraste as bolas';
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
  const c = COLORS[node.color];
  const nameEl = $('info-name'), badgeEl = $('info-badge');
  nameEl.textContent = node.label;
  nameEl.style.color = node.color === 'amber' ? c.badge.text : c.bg;
  badgeEl.textContent = node.category;
  badgeEl.style.background = c.badge.bg;
  badgeEl.style.color = c.badge.text;
  const det = DETAILS[node.id] || {};
  $('info-desc').textContent = det.desc || '';
  $('info-power').textContent = det.power || '';
  $('info-exposure').textContent = det.exposure || '';
  ['info-power', 'info-exposure', 'info-minsky'].forEach(id => { $(id).style.borderLeftColor = c.bg; });
  $('info-minsky').textContent = det.minsky || '';
  $('info-minsky-label').hidden = $('info-minsky').hidden = !det.minsky;
  const facts = det.facts || [];
  $('info-facts').innerHTML = facts.map(f => `<li>${f}</li>`).join('');
  $('info-facts-label').hidden = $('info-facts').hidden = !facts.length;
  renderEdgeList(node.id);
  if (typeof Live !== 'undefined') Live.onCard(node);
  $('info-card').scrollTop = 0;
}

function renderEdgeList(id) {
  const list = EDGES.filter(e => e.from === id || e.to === id);
  $('info-edges-label').textContent = `Conexões (${list.length})`;
  if (!list.length) {
    $('info-edges').innerHTML = `<li class="edge-row edge-empty">Sem conexões bilaterais documentadas com valor para esta empresa. Os dados dela estão abaixo.</li>`;
    return;
  }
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
  const cy = top + graphH / 2 - 18;          // sobe um pouco: os satélites de baixo levam tags embaixo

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
  const dense = others.length > (W < 1100 ? 4 : 6);           // muitos vizinhos: tag curta, sem nome repetido (detalhes na lista do card)
  const satDist = Math.max(centerSize * 0.9 + 40, Math.min(W * 0.42, graphH * 0.5 - 60) - 10);
  // Elipse: na tela larga, usa a largura (as tags são horizontais)
  const satDistX = compact ? W * 0.34 : Math.min(W * 0.36, Math.max(satDist * 2.2, 240));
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
    const offset = others.length % 2 === 0 ? step / 2 : 0;   // nº par: nenhum satélite bem embaixo (atrás do card)
    const angle = -Math.PI / 2 + offset + i * step;
    const ax = Math.cos(angle), ay = Math.sin(angle);
    const otherNode = NODE_BY_ID[otherId];
    const edges = byOther.get(otherId);
    const satSize = Math.round(Math.max(48, ballLen(otherNode) * 7.4 + 8, Math.min(dense && compact ? 54 : 84, otherNode.radius * 1.9 * satScale)));
    let sx = cx + ax * satDistX;
    const sy = cy + ay * satDistY;

    // Cria, mede e empurra para dentro da tela (as tags podem ser largas)
    const wrap = createSatellite(otherNode, edges, node.id, sx, sy, satSize, 0, 0, i, compact || dense, dense);
    const half = wrap.offsetWidth / 2;
    sx = Math.max(half + 8, Math.min(W - half - 8, sx));
    wrap.style.left = sx + 'px';
    wrap.style.setProperty('--dx', (cx - sx) + 'px');
    wrap.style.setProperty('--dy', (cy - sy) + 'px');

    // Direção real centro → satélite (depois do ajuste)
    const len = Math.hypot(sx - cx, sy - cy) || 1;
    const ux = (sx - cx) / len, uy = (sy - cy) / len;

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
  centerEl.style.fontSize = Math.max(12, Math.min(22, centerSize * 0.2, (centerSize * 0.8) / (ballLen(node) * 0.62))) + 'px';
  centerEl.innerHTML = '';
  const t = document.createElement('span');
  t.textContent = ballText(node);
  centerEl.appendChild(t);
  centerEl.classList.remove('pop'); void centerEl.offsetWidth; centerEl.classList.add('pop');
}

const SHORT = { 'aporte de capital': 'aporte', 'compromisso de compra': 'compra', 'parceira estratégica na Série H': 'Série H', 'arrendamento e garantias (SPV)': 'SPV',
  'carta de intenções': 'intenção', 'warrant de ações': 'warrant', 'garantia de compra': 'garantia', 'fabricação sob encomenda': 'fabricação', 'compra de chips': 'chips', 'maior cliente': 'cliente' };
function shortLabel(l) { return SHORT[l] || l; }

function createSatellite(node, edges, centerId, x, y, size, dx, dy, i, compact, dense) {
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
  ball.style.fontSize = Math.max(12, Math.min(15, (0.86 * size) / (ballLen(node) * 0.62))) + 'px';
  ball.setAttribute('aria-label', `${node.label}: abrir conexões`);
  const inner = document.createElement('span');
  inner.className = 'sat-inner';
  inner.textContent = ballText(node);
  ball.appendChild(inner);
  ball.addEventListener('click', () => onNodeClick(node.id));

  const nameEl = document.createElement('div');
  nameEl.className = 'sat-name';
  nameEl.textContent = node.label;

  wrap.appendChild(ball);
  if (!dense) wrap.appendChild(nameEl);

  if (compact) {
    // Celular: uma tag curta por satélite; valores, datas e fontes ficam na lista do card
    const tagEl = document.createElement('div');
    tagEl.className = `sat-tag ${edges[0].tag}`;
    const both = edges.some(e => e.from === centerId) && edges.some(e => e.to === centerId);
    tagEl.textContent = both && innerWidth < 600 ? '⇄ ida e volta'
      : edges.map(e => (e.from === centerId ? '→ ' : '← ') + shortLabel(e.label)).join(' · ');
    if (tagEl.textContent.startsWith('⇄')) tagEl.style.whiteSpace = 'nowrap';
    wrap.appendChild(tagEl);
    $('satellites').appendChild(wrap);
    return wrap;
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
  return wrap;
}

function clearGraph() {
  $('graph-svg').innerHTML = '';
  $('satellites').innerHTML = '';
  $('center-node').textContent = '';
}

// Trava contra clique duplo em "voltar": o segundo history.back() sairia do app
let backing = false;
function safeBack() {
  if (backing) return true;
  if (history.state && history.state.screen) {
    backing = true;
    setTimeout(() => { backing = false; }, 800);
    history.back();
    return true;
  }
  return false;
}
function goBack() {
  if (safeBack()) return;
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
//  TELA 3 · PAINEL DE FRAGILIDADES (conteúdo do artigo, com animações)
// ═════════════════════════════════════════════════════════════════════════
const GRAU = {
  alto:  { label: 'Alto',     color: '#EF4444' },
  medio: { label: 'Médio',    color: '#FFBA41' },
  baixo: { label: 'Baixo',    color: '#22C55E' },
  sem:   { label: 'Sem grau', color: '#9CA3AF' },
};

function renderCoreChain() {
  const links = CORE_CHAIN.map((c, i) => {
    const g = GRAU[c.grau];
    return `
      <div class="chain-step reveal" style="animation-delay:${120 + i * 110}ms; border-top-color:${g.color}">
        <div class="chain-top"><span class="chain-letter">${c.f}</span>
          <span class="alert-badge" style="background:${g.color}1f; color:#1a1a1a; box-shadow: inset 0 0 0 1.5px ${g.color}">${g.label}</span></div>
        <div class="chain-name">${c.name}</div>
        <div class="chain-role">${c.role}</div>
        <div class="chain-conf">confiança ${c.conf}</div>
      </div>${i < CORE_CHAIN.length - 1 ? `<div class="chain-arrow reveal" style="animation-delay:${180 + i * 110}ms" aria-hidden="true">→</div>` : ''}`;
  }).join('');
  $('core-chain').innerHTML = `
    <div class="chain-row">${links}</div>
    <div class="chain-result reveal" style="animation-delay:600ms">
      <div class="chain-result-title">${CORE_RESULT.title}</div>
      <p>${CORE_RESULT.text}</p>
      <p class="chain-caveat">${CORE_RESULT.caveat}</p>
    </div>`;
}

function renderFactors() {
  $('factors-list').innerHTML = FACTORS.map((a, i) => {
    const g = GRAU[a.grau];
    return `
    <div class="alert-card reveal" style="border-left-color:${g.color}; animation-delay:${150 + i * 70}ms">
      <div class="alert-top">
        <span class="alert-title"><span class="factor-letter">${a.f}</span> ${a.name}</span>
        <span class="alert-badge" style="background:${g.color}1f; color:#1a1a1a; box-shadow: inset 0 0 0 1.5px ${g.color}">${g.label}</span>
      </div>
      <div class="factor-meta">${a.group} · ${a.role} · confiança ${a.conf.toLowerCase()}</div>
      <dl class="factor-grid">
        <dt>Coreia</dt><dd>${a.kr}</dd>
        <dt>EUA</dt><dd>${a.us}</dd>
        <dt>Limite</dt><dd>${a.limit}</dd>
      </dl>
    </div>`;
  }).join('');
}

function renderKospi() {
  const total = KOSPI.phases.reduce((s, p) => s + p.days, 0);
  const phases = KOSPI.phases.map((p, i) => `
    <div class="phase reveal" style="flex:${p.days} 1 0; animation-delay:${120 + i * 120}ms">
      <div class="phase-bar phase-${i + 1}"><span>${p.change}</span></div>
      <div class="phase-name">${p.n} · ${p.span}</div>
      <div class="phase-text">${p.text}</div>
    </div>`).join('');
  const days = KOSPI.days.map((d, i) => {
    const t = NEWS_TYPES[d.t];
    const up = d.v.startsWith('+');
    return `
      <div class="day-row reveal" style="animation-delay:${200 + i * 45}ms">
        <span class="day-date">${d.d}</span>
        <span class="day-var ${up ? 'up' : 'down'}">${d.v}</span>
        <span class="day-main"><span class="day-type" style="--c:${t.color}">${t.label}</span> ${d.n}<span class="day-src">${d.s}</span></span>
      </div>`;
  }).join('');
  const legend = Object.values(NEWS_TYPES).map(t => `<span class="day-type" style="--c:${t.color}">${t.label}</span>`).join('');
  $('kospi-panel').innerHTML = `
    <div class="kospi-head reveal">
      <div><span class="kospi-big">${KOSPI.fall}</span><span class="kospi-sub">de ${KOSPI.peak.value} (${KOSPI.peak.date}) a ${KOSPI.trough.value} (${KOSPI.trough.date}) · BANK OF KOREA, 2026a</span></div>
    </div>
    <div class="phase-row" style="--total:${total}">${phases}</div>
    <p class="kospi-note">${KOSPI.intraday}</p>
    <div class="an-section-title" style="margin-top:18px">Dias de variação expressiva (Quadro 1)</div>
    <div class="day-legend">${legend}</div>
    <div class="days-card">${days}</div>
    <p class="kospi-note">${KOSPI.reading}</p>`;
}

function renderPostures() {
  $('thermometers').innerHTML = POSTURES.map((t, i) => {
    const col = t.pos === null ? '#9CA3AF' : lerpColor(t.pos / 100);
    const marker = t.pos === null ? '' : `
          <div class="thermo-marker" style="--pos:${t.pos}%; animation-delay:${350 + i * 90}ms">
            <div class="thermo-bubble" style="background:${col}">${t.posture}</div>
            <div class="thermo-pointer" style="border-top-color:${col}"></div>
          </div>`;
    return `
      <div class="thermo-card reveal${t.pos === null ? ' thermo-none' : ''}" style="animation-delay:${150 + i * 90}ms">
        <div class="thermo-head">
          <div>
            <div class="thermo-title">${t.title}</div>
            <div class="thermo-sub">${t.sub}</div>
          </div>
          <div class="thermo-posture" style="background:${col}1f; color:#1a1a1a; box-shadow: inset 0 0 0 1.5px ${col}">${t.posture}</div>
        </div>
        <div class="thermo-track">${marker}</div>
        <div class="thermo-scale">
          <span>Hedge</span><span>Especulativa</span><span>Ponzi</span>
        </div>
        <div class="thermo-note">${t.note}</div>
      </div>`;
  }).join('');
}

function renderConcentration() {
  $('concentration-bars').innerHTML = CONCENTRATION.map((c, i) => {
    const col = lerpColor(Math.min(1, c.share / 100));
    const txt = (c.plus ? '> ' : c.approx ? '~' : '') + String(c.share).replace('.', ',') + '%';
    return `
      <div class="conc-row">
        <div class="conc-top">
          <span class="conc-label">${c.label}</span>
          <span class="conc-share">${txt}</span>
        </div>
        <div class="conc-track"><div class="conc-fill" style="--w:${c.share}%; background:${col}; animation-delay:${200 + i * 90}ms"></div></div>
        <div class="conc-leader">${c.leader}</div>
      </div>`;
  }).join('');
}

function renderFinancing() {
  $('financing-list').innerHTML = FINANCING.map((r, i) => `
    <div class="fin-row reveal" style="animation-delay:${150 + i * 60}ms">
      <span class="fin-v">${r.v}</span>
      <span class="fin-t">${r.t}<span class="day-src">${r.s}</span></span>
    </div>`).join('');
}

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

function openAnalysis(push = true) {
  closeDrawer();
  noteInteraction();
  if (push && !(history.state && history.state.screen === 'analysis')) history.pushState({ screen: 'analysis' }, '', '#analysis');
  showScreen('analysis');
  renderCoreChain();
  renderFactors();
  renderKospi();
  renderPostures();
  renderConcentration();
  renderFinancing();
  if (typeof Live !== 'undefined') Live.renderAnalysis();
  $('analysis-scroll').scrollTop = 0;
  $('analysis-title').focus({ preventScroll: true });
}

function closeAnalysis() {
  if (safeBack()) return;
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

window.addEventListener('popstate', e => { backing = false; routeFromState(e.state); });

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
  if (typeof Live !== 'undefined') Live.start();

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
    if (!safeBack()) backToPhysics();
  });
  $('drawer-analysis').addEventListener('click', () => openAnalysis());
  // Duas portas: empresa (fornecedores) e investidor (sinais de hoje)
  $('door-empresas').addEventListener('click', () => { Monitor.setTab('fornecedores'); openAnalysis(); });
  $('door-investidores').addEventListener('click', () => { Monitor.setTab('carteira'); openAnalysis(); });

  // Links diretos: #analysis, #menu, #company=<id>
  const h = location.hash;
  history.replaceState({}, '', location.pathname);
  if (h === '#analysis') openAnalysis();
  else if (h === '#menu') openDrawer();
  else if (h.startsWith('#company=')) onNodeClick(h.slice('#company='.length));
});
