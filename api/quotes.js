// GET /api/quotes?symbols=NVDA,MSFT,^KS11
// Cotações e série diária de 6 meses (Yahoo Finance, endpoint público de gráficos).
const { getJSON, cache, send } = require('./_util');

const ALLOWED = /^[A-Z0-9.^=-]{1,15}$/;

async function quote(symbol) {
  const path = `/v8/finance/chart/${encodeURIComponent(symbol)}?range=6mo&interval=1d&includePrePost=false`;
  let data;
  try { data = await getJSON('https://query1.finance.yahoo.com' + path); }
  catch (e) { data = await getJSON('https://query2.finance.yahoo.com' + path); }
  const r = data && data.chart && data.chart.result && data.chart.result[0];
  if (!r) throw new Error('sem dados');
  const m = r.meta || {};
  const ts = r.timestamp || [];
  const closes = (r.indicators && r.indicators.quote && r.indicators.quote[0] && r.indicators.quote[0].close) || [];
  const series = [];
  for (let i = 0; i < ts.length; i++) {
    if (closes[i] != null) series.push([ts[i] * 1000, Math.round(closes[i] * 100) / 100]);
  }
  const price = m.regularMarketPrice != null ? m.regularMarketPrice : (series.length ? series[series.length - 1][1] : null);
  // fechamento anterior = penúltimo ponto da série diária (mais confiável que chartPreviousClose, que é o do início do intervalo)
  const prev = series.length > 1 ? series[series.length - 2][1] : m.chartPreviousClose;
  return {
    symbol,
    currency: m.currency || null,
    exchange: m.fullExchangeName || m.exchangeName || null,
    price,
    prevClose: prev,
    changePct: price != null && prev ? ((price - prev) / prev) * 100 : null,
    time: m.regularMarketTime ? m.regularMarketTime * 1000 : null,
    series,
  };
}

module.exports = async (req, res) => {
  const raw = String((req.query && req.query.symbols) || '').split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
  const symbols = [...new Set(raw)].filter(s => ALLOWED.test(s)).slice(0, 30);
  if (!symbols.length) return send(res, 400, { error: 'informe ?symbols=' });

  const out = {};
  await Promise.all(symbols.map(async s => {
    try { out[s] = await quote(s); }
    catch (e) { out[s] = { symbol: s, error: String(e.message || e) }; }
  }));
  cache(res, 120);
  send(res, 200, { source: 'Yahoo Finance', fetchedAt: Date.now(), quotes: out });
};
