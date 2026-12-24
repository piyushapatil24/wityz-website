// Live news laata hai aur public/news.json mein save karta hai.
// GitHub yeh har 3 ghante mein khud chalata hai. Laptop par: npm run news
// Sirf headline, date aur source ka link lete hain. Poora article copy nahi karte (copyright).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../public/news.json', import.meta.url);
const LIVE = 'https://wityz.com/news.json';
const MAX_DAYS = 21;
const PER_SOURCE = 8;
const MAX_ITEMS = 72;

// Naya source add karna ho toh yahan ek line daalo (site ka RSS link chahiye)
const SOURCES = [
  { name: 'OilPrice.com', url: 'https://oilprice.com/rss/main', cat: 'energy' },
  { name: 'GMK Center', url: 'https://gmk.center/en/feed/', cat: 'metals' },
  { name: 'The Northern Miner', url: 'https://www.northernminer.com/feed/', cat: 'metals' },
  { name: 'Mining Technology', url: 'https://www.mining-technology.com/feed/', cat: 'metals' },
  { name: 'World Grain', url: 'https://www.world-grain.com/rss/articles', cat: 'agriculture' },
  { name: 'Global Cement', url: 'https://www.globalcement.com/news?format=feed&type=rss', cat: 'construction' },
  { name: 'Hellenic Shipping News', url: 'https://www.hellenicshippingnews.com/category/commodities/feed/', cat: 'shipping' },
  { name: 'gCaptain', url: 'https://gcaptain.com/feed/', cat: 'shipping' },
  { name: 'WTO', url: 'https://www.wto.org/library/rss/latest_news_e.xml', cat: 'shipping' },
];

// Headline mein yeh shabd ho toh category badal jaati hai
const TOPICS = [
  ['fertilizers', /\b(urea|ammonia|fertili[sz]ers?|potash|phosphates?|dap|npk)\b/i],
  ['coal', /\b(coal|coking|petcoke)\b/i],
  ['agriculture', /\b(wheat|corn|maize|rice|soy\w*|sugar|grains?|cotton|coffee|cocoa|palm oil|flour)\b/i],
  ['energy', /\b(oil|crude|lng|lpg|diesel|gasoline|petrol|opec\+?|brent|natural gas|bitumen|refiner(y|ies))\b/i],
  ['metals', /\b(steel|iron ore|copper|alumin(i)?um|zinc|nickel|gold|silver|scrap|billets?|hrc|metals?)\b/i],
  ['construction', /\b(cement|clinker)\b/i],
];

// Company website par yeh headlines nahi dikhani
const SKIP = /\b(war|wars|attack\w*|kill\w*|dead|deaths?|died|dies|missiles?|drones?|houthis?|terror\w*|military|navy|sanction\w*|shadow fleet|piracy|pirates?|famine|genocide|abuse|rights allegations|lawsuit|fraud|arrest\w*|trump|putin|podcast|webinar|sponsored|obituary|festive|strikes?|blockade|forces|hit|crisis|spill|prosecutors?|probe|conflict|apologi[sz]es|iran\w*|hormuz|shook)\b/i;

const decode = (s) => s
  .replace(/<!\[CDATA\[|\]\]>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

const tag = (xml, name) => decode(xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))?.[1] ?? '');
const site = (url) => new URL(url).hostname.split('.').slice(-2).join('.');

function parse(xml, src) {
  const items = [];
  for (const [block] of xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)) {
    const title = tag(block, 'title');
    const date = new Date(tag(block, 'pubDate').replace(/ Z$/, ' GMT'));
    let link;
    try { link = new URL(tag(block, 'link')); } catch { continue; }
    if (!title || Number.isNaN(+date) || +date > Date.now() + 864e5) continue;
    if (!/^https?:$/.test(link.protocol) || site(link) !== site(src.url)) continue;
    if (SKIP.test(title)) continue;
    const cat = TOPICS.find(([, re]) => re.test(title))?.[0] ?? src.cat;
    items.push({ title, link: link.href, date: date.toISOString(), source: src.name, cat });
  }
  if (!items.length) throw new Error('koi news nahi mili');
  return items;
}

async function get(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; rss-reader)' },
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res;
}

const saved = await readFile(FILE, 'utf8').then(JSON.parse).catch(() => ({ items: [] }));
const live = await get(LIVE).then((r) => r.json()).catch(() => ({ items: [] }));
const old = [...(live.items ?? []), ...(saved.items ?? [])];

const results = await Promise.allSettled(SOURCES.map(async (s) => parse(await (await get(s.url)).text(), s)));
let ok = 0;
const all = results.flatMap((r, i) => {
  const { name } = SOURCES[i];
  if (r.status === 'fulfilled') { ok++; console.log('OK  ', name, r.value.length); return r.value; }
  console.log('FAIL', name, '-', r.reason.message, '(purani news rakhi)');
  return old.filter((n) => n.source === name);
});

if (!ok) {
  // Internet ya sab sources band: purani file hi rehne do, website nahi rukegi
  console.log('Koi source nahi chala, purani news hi rahegi.');
  if (+new Date(live.updated ?? 0) > +new Date(saved.updated ?? 0)) await writeFile(FILE, JSON.stringify(live, null, 1));
} else {
  const seen = new Set();
  const count = {};
  const items = all
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((n) => {
      const key = n.title.toLowerCase();
      if (seen.has(key) || SKIP.test(n.title) || Date.now() - new Date(n.date) > MAX_DAYS * 864e5) return false;
      if ((count[n.source] = (count[n.source] ?? 0) + 1) > PER_SOURCE) return false;
      seen.add(key);
      return true;
    })
    .slice(0, MAX_ITEMS);
  await writeFile(FILE, JSON.stringify({ updated: new Date().toISOString(), items }, null, 1));
  console.log('Total', items.length, 'news saved');
}
