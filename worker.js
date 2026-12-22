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
        const cache = caches.default;
        const key = new Request('https://cache.local/news?q=' + encodeURIComponent(q.toLowerCase()));
        let hit = await cache.match(key);
        if (hit) return new Response(hit.body, { status: 200, headers: { 'Content-Type': 'application/json', ...cors } });

        const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Accept': 'application/rss+xml, application/xml, text/xml, */*', 'Accept-Language': 'en-IN,en;q=0.9' };
        const sources = [
          ['google', 'https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=en-IN&gl=IN&ceid=IN:en'],
          ['bing', 'https://www.bing.com/news/search?q=' + encodeURIComponent(q) + '&format=rss&setmkt=en-IN&cc=IN'],
        ];
        let items = [], lastStatus = 0;
        for (const [name, feed] of sources) {
          try {
            const r = await fetch(feed, { headers });
            lastStatus = r.status;
            if (!r.ok) continue;
            items = parseItems(await r.text(), name);
            if (items.length) break;
          } catch (e) { /* try next source */ }
        }
        if (!items.length && lastStatus && lastStatus !== 200) return json({ error: 'News sources unavailable (' + lastStatus + ')' }, 502);
        const body = JSON.stringify({ query: q, items: items.slice(0, 40) });
        if (items.length) ctx.waitUntil(cache.put(key, new Response(body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=600' } })));
        return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json', ...cors } });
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
          model: 'claude-haiku-5-5',
          max_tokens: 2000, // thinking counts toward this limit
          output_config: { effort: 'low' },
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
function parseItems(xml, name) {
  const out = [];
  const re = /<item>([\s\S]*?)<\/item>/g;
  let m;
  while ((m = re.exec(xml))) {
    const b = m[1];
    let title = tag(b, 'title');
    const source = tag(b, name === 'bing' ? 'News:Source' : 'source');
    if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
    let link = tag(b, 'link');
    if (name === 'bing') { try { const u = new URL(link).searchParams.get('url'); if (u) link = u; } catch (e) {} }
    const pub = tag(b, 'pubDate');
    if (!title || !link) continue;
    out.push({ title, source: source || 'Unknown', link, date: pub ? new Date(pub).toISOString() : '' });
  }
  return out;
}
