// GET /api/minsky
// Classifica a postura financeira (Minsky) de cada empresa com dados reais dos balanços entregues à SEC (XBRL).
// Método:
//   FCO   = caixa líquido das operações, últimos 12 meses (NetCashProvidedByUsedInOperatingActivities)
//   Juros = juros pagos em caixa, últimos 12 meses (InterestPaidNet / InterestPaid; na falta, despesa de juros)
//   Princ = dívida que vence em 12 meses (LongTermDebtCurrent / DebtCurrent / vencimentos dos próximos 12 meses)
//   Capex = compra de imobilizado, últimos 12 meses (PaymentsToAcquirePropertyPlantAndEquipment)
//   hedge        : FCO ≥ Juros + Princ
//   especulativa : Juros ≤ FCO < Juros + Princ
//   Ponzi        : FCO < Juros
const { cache, send } = require('./_util');

// A SEC exige "Nome email" no User-Agent. O contato fica na variável SEC_USER_AGENT da Vercel.
const SEC_UA = process.env.SEC_USER_AGENT || 'CircularFinanceTracker contato-nao-configurado@example.com';

const COMPANIES = {
  microsoft: { name: 'Microsoft', cik: 789019 },
  amazon: { name: 'Amazon', cik: 1018724 },
  google: { name: 'Alphabet', cik: 1652044 },
  meta: { name: 'Meta', cik: 1326801 },
  oracle: { name: 'Oracle', cik: 1341439 },
  coreweave: { name: 'CoreWeave', cik: 1769628 },
  nvidia: { name: 'Nvidia', cik: 1045810 },
  amd: { name: 'AMD', cik: 2488 },
  broadcom: { name: 'Broadcom', cik: 1730168 },
};

const CONCEPTS = {
  fco: ['NetCashProvidedByUsedInOperatingActivities'],
  juros: ['InterestPaidNet', 'InterestPaid'],
  jurosDespesa: ['InterestExpense', 'InterestExpenseNonoperating', 'InterestExpenseDebt'],
  principal: ['LongTermDebtCurrent', 'DebtCurrent', 'LongTermDebtMaturitiesRepaymentsOfPrincipalInNextTwelveMonths'],
  capex: ['PaymentsToAcquirePropertyPlantAndEquipment', 'PaymentsToAcquireProductiveAssets'],
};

const DAY = 86400000;
const t = s => Date.parse(s + 'T00:00:00Z');
const days = f => (t(f.end) - t(f.start)) / DAY;
const near = (a, b, tol = 10) => Math.abs(a - b) <= tol * DAY;

async function concept(cik, tag) {
  const url = `https://data.sec.gov/api/xbrl/companyconcept/CIK${String(cik).padStart(10, '0')}/us-gaap/${tag}.json`;
  const r = await fetch(url, { headers: { 'User-Agent': SEC_UA, Accept: 'application/json', 'Accept-Encoding': 'gzip, deflate' } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`SEC HTTP ${r.status}`);
  const j = await r.json();
  const usd = j.units && j.units.USD;
  if (!usd || !usd.length) return null;
  // um fato por período, ficando com o arquivamento mais recente (corrige reapresentações)
  const by = new Map();
  for (const f of usd) {
    if (!['10-K', '10-Q', '10-K/A', '10-Q/A', 'S-1', 'S-1/A'].includes(f.form)) continue;
    const k = (f.start || '') + '|' + f.end;
    const prev = by.get(k);
    if (!prev || f.filed > prev.filed) by.set(k, f);
  }
  return { tag, facts: [...by.values()] };
}

// Últimos 12 meses a partir de valores acumulados no ano (10-Q) e anuais (10-K)
function ttm(facts) {
  const dur = facts.filter(f => f.start);
  if (!dur.length) return null;
  const annual = dur.filter(f => days(f) > 350 && days(f) < 380).sort((a, b) => t(b.end) - t(a.end));
  const latest = dur.slice().sort((a, b) => t(b.end) - t(a.end) || days(b) - days(a))[0];
  if (annual[0] && t(annual[0].end) >= t(latest.end)) {
    return { val: annual[0].val, end: annual[0].end, filed: annual[0].filed, form: annual[0].form, how: 'ano fiscal' };
  }
  const prevFY = annual.find(f => near(t(f.end), t(latest.start) - DAY));
  const prevYTD = dur.find(f => near(t(f.start), t(latest.start) - 365 * DAY, 12) && near(t(f.end), t(latest.end) - 365 * DAY, 12) && Math.abs(days(f) - days(latest)) < 12);
  if (prevFY && prevYTD) {
    return { val: prevFY.val + latest.val - prevYTD.val, end: latest.end, filed: latest.filed, form: latest.form, how: '12 meses' };
  }
  if (annual[0]) return { val: annual[0].val, end: annual[0].end, filed: annual[0].filed, form: annual[0].form, how: 'último ano fiscal' };
  return null;
}

function latestInstant(facts) {
  const inst = facts.filter(f => !f.start).sort((a, b) => t(b.end) - t(a.end));
  return inst[0] ? { val: inst[0].val, end: inst[0].end, filed: inst[0].filed, form: inst[0].form } : null;
}

// minEnd: descarta valores antigos (ex.: empresa que trocou de conceito contábil e deixou o antigo parado em 2017)
async function first(cik, tags, pick, minEnd) {
  for (const tag of tags) {
    const c = await concept(cik, tag);
    if (!c) continue;
    const v = pick(c.facts);
    if (v && (!minEnd || t(v.end) >= minEnd)) return { ...v, tag };
  }
  return null;
}

async function company(id) {
  const { name, cik } = COMPANIES[id];
  const fco = await first(cik, CONCEPTS.fco, ttm);
  const minEnd = fco ? t(fco.end) - 400 * DAY : null;
  let juros = await first(cik, CONCEPTS.juros, ttm, minEnd);
  let jurosAprox = false;
  if (!juros) { juros = await first(cik, CONCEPTS.jurosDespesa, ttm, minEnd); jurosAprox = !!juros; }
  const principal = await first(cik, CONCEPTS.principal, latestInstant);
  const capex = await first(cik, CONCEPTS.capex, ttm, minEnd);
  if (!fco || !juros) return { id, name, cik, error: 'dados insuficientes na SEC' };

  const P = principal ? principal.val : 0;
  const posture = fco.val >= juros.val + P ? 'hedge' : fco.val >= juros.val ? 'especulativa' : 'ponzi';
  return {
    id, name, cik,
    posture,
    cobertura: (juros.val + P) > 0 ? fco.val / (juros.val + P) : null, // FCO ÷ serviço da dívida
    fco, juros, jurosAprox, principal, capex,
    // sobra depois de investir e pagar juros: se negativa, a expansão depende de novas captações
    sobra: capex ? fco.val - capex.val - juros.val : null,
    sec: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik}&type=10-&dateb=&owner=include&count=40`,
  };
}

module.exports = async (req, res) => {
  const want = String((req.query && req.query.ids) || '').split(',').filter(id => COMPANIES[id]);
  const ids = want.length ? want : Object.keys(COMPANIES);
  const out = {};
  // até 3 empresas em paralelo, para respeitar o limite de 10 pedidos/s da SEC
  const queue = ids.slice();
  async function worker() {
    while (queue.length) {
      const id = queue.shift();
      try { out[id] = await company(id); }
      catch (e) { out[id] = { id, name: COMPANIES[id].name, error: String(e.message || e) }; }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  cache(res, 43200);
  send(res, 200, { source: 'SEC EDGAR (XBRL)', fetchedAt: Date.now(), companies: out });
};
module.exports._ttm = ttm;
