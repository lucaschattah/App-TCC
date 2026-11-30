// GET /api/news?q=Nvidia
// Manchetes recentes (Google Notícias, RSS público), só título, veículo, data e link.
const { getText, cache, send } = require('./_util');

function decode(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
    .trim();
}
function tag(block, name) {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
}

module.exports = async (req, res) => {
  const q = String((req.query && req.query.q) || '').slice(0, 80).trim();
  if (!q) return send(res, 400, { error: 'informe ?q=' });
  const lang = (req.query && req.query.lang) === 'pt' ? 'hl=pt-BR&gl=BR&ceid=BR:pt-419' : 'hl=en-US&gl=US&ceid=US:en';
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:14d')}&${lang}`;
  try {
    const xml = await getText(url);
    const items = (xml.match(/<item>[\s\S]*?<\/item>/g) || []).slice(0, 15).map(block => {
      const source = tag(block, 'source');
      let title = tag(block, 'title');
      if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
      return { title, link: tag(block, 'link'), date: tag(block, 'pubDate'), source };
    });
    cache(res, 1800);
    send(res, 200, { source: 'Google Notícias', fetchedAt: Date.now(), q, items });
  } catch (e) {
    send(res, 502, { error: String(e.message || e) });
  }
};
