// Cloudflare Worker for The Political Rant.
//   POST /            -> AI chat proxy (needs the ANTHROPIC_API_KEY secret)
//   GET  /news?q=...  -> headline search via Google News RSS (no key needed)
export default {
  async fetch(request, env, ctx) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    const json = (obj, status = 200, extra = {}) =>
      new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors, ...extra } });

    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(request.url);

    // ---------- headline search ----------
    if (request.method === 'GET' && url.pathname === '/news') {
      const q = (url.searchParams.get('q') || '').trim().slice(0, 120);
      if (q.length < 2) return json({ error: 'Type at least 2 characters.' }, 400);
      try {
        const feed = 'https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=en-IN&gl=IN&ceid=IN:en';
        const cache = caches.default;
        const key = new Request(feed);
        let res = await cache.match(key);
        if (!res) {
          res = await fetch(feed, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PoliticalRantBot/1.0)' } });
          if (!res.ok) return json({ error: 'News source returned ' + res.status }, 502);
          res = new Response(res.body, res);
          res.headers.set('Cache-Control', 'public, max-age=600');
          ctx.waitUntil(cache.put(key, res.clone()));
        }
        const xml = await res.text();
        return json({ query: q, items: parseItems(xml).slice(0, 40) }, 200, { 'Cache-Control': 'public, max-age=300' });
      } catch (err) {
        return json({ error: err.message }, 500);
      }
    }

    // ---------- AI proxy ----------
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
    try {
      const body = await request.json();
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 500,
          system: body.system || 'You are a helpful assistant.',
          messages: body.messages,
        }),
      });
      return json(await response.json());
    } catch (err) {
      return json({ error: err.message }, 500);
    }
  },
};

function decode(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, '').trim();
}
function tag(block, name) {
  const m = block.match(new RegExp('<' + name + '[^>]*>([\\s\\S]*?)</' + name + '>'));
  return m ? decode(m[1]) : '';
}
function parseItems(xml) {
  const out = [];
  const re = /<item>([\s\S]*?)<\/item>/g;
  let m;
  while ((m = re.exec(xml))) {
    const b = m[1];
    let title = tag(b, 'title');
    const source = tag(b, 'source');
    if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
    const link = tag(b, 'link');
    const pub = tag(b, 'pubDate');
    if (!title || !link) continue;
    out.push({ title, source: source || 'Unknown', link, date: pub ? new Date(pub).toISOString() : '' });
  }
  return out;
}
