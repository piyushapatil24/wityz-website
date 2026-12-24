// Commodity ke monthly price laata hai (World Bank "Pink Sheet", license CC BY 4.0)
// aur public/prices.json mein save karta hai. Laptop par: npm run prices
import { readFile, writeFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';

const FILE = new URL('../public/prices.json', import.meta.url);
const LIVE = 'https://wityz.com/prices.json';
const PAGE = 'https://www.worldbank.org/en/research/commodity-markets';
const MONTHS = 13; // 1 saal ka chart

// [Excel ka naam, website par naam, category, unit, Contact form ka product, x kitna]
const LIST = [
  ['Crude oil, Brent', 'Crude Oil (Brent)', 'energy', 'barrel', 'Crude Oil'],
  ['Crude oil, WTI', 'Crude Oil (WTI)', 'energy', 'barrel', 'Crude Oil'],
  ['Crude oil, Dubai', 'Crude Oil (Dubai)', 'energy', 'barrel', 'Crude Oil'],
  ['Liquefied natural gas, Japan', 'LNG (Japan)', 'energy', 'MMBtu', 'LNG'],
  ['Coal, Australian', 'Thermal Coal (Australia)', 'coal', 'tonne', 'Thermal Coal'],
  ['Coal, South African', 'Thermal Coal (South Africa)', 'coal', 'tonne', 'Thermal Coal'],
  ['Iron ore, cfr spot', 'Iron Ore (CFR)', 'metals', 'dry tonne', 'Iron Ore'],
  ['Copper', 'Copper', 'metals', 'tonne', 'Copper'],
  ['Aluminum', 'Aluminium', 'metals', 'tonne', 'Aluminium'],
  ['Zinc', 'Zinc', 'metals', 'tonne', 'Other Minerals'],
  ['Nickel', 'Nickel', 'metals', 'tonne', 'Other Minerals'],
  ['Gold', 'Gold', 'metals', 'troy oz', 'Gold'],
  ['Silver', 'Silver', 'metals', 'troy oz', 'Other Minerals'],
  ['Urea', 'Urea', 'fertilizers', 'tonne', 'Urea'],
  ['DAP', 'DAP', 'fertilizers', 'tonne', 'DAP / MAP'],
  ['TSP', 'TSP', 'fertilizers', 'tonne', 'Fertilizers'],
  ['Potassium chloride', 'Potash (MOP)', 'fertilizers', 'tonne', 'Fertilizers'],
  ['Phosphate rock', 'Phosphate Rock', 'fertilizers', 'tonne', 'Fertilizers'],
  ['Wheat, US HRW', 'Wheat (US HRW)', 'agriculture', 'tonne', 'Wheat'],
  ['Maize', 'Corn / Maize', 'agriculture', 'tonne', 'Corn / Maize'],
  ['Rice, Thai 5%', 'Rice (Thai 5%)', 'agriculture', 'tonne', 'Rice'],
  ['Sugar, world', 'Sugar (World)', 'agriculture', 'tonne', 'Sugar', 1000], // $/kg ko $/tonne banaya
  ['Soybeans', 'Soybeans', 'agriculture', 'tonne', 'Grains'],
  ['Palm oil', 'Palm Oil', 'agriculture', 'tonne', 'Vegetable Oils'],
  ['Soybean oil', 'Soybean Oil', 'agriculture', 'tonne', 'Vegetable Oils'],
];

async function get(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(25000),
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; price-reader)' },
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res;
}

// .xlsx asal mein zip file hai: andar ki XML files nikalo
function unzip(b) {
  const end = b.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  let p = b.readUInt32LE(end + 16);
  const files = {};
  for (let n = b.readUInt16LE(end + 10); n > 0; n--) {
    const [method, size] = [b.readUInt16LE(p + 10), b.readUInt32LE(p + 20)];
    const [nl, xl, cl, at] = [b.readUInt16LE(p + 28), b.readUInt16LE(p + 30), b.readUInt16LE(p + 32), b.readUInt32LE(p + 42)];
    const start = at + 30 + b.readUInt16LE(at + 26) + b.readUInt16LE(at + 28);
    const data = b.subarray(start, start + size);
    files[b.toString('utf8', p + 46, p + 46 + nl)] = () => (method ? inflateRawSync(data) : data).toString('utf8');
    p += 46 + nl + xl + cl;
  }
  return files;
}

function parse(buf) {
  const f = unzip(buf);
  const id = f['xl/workbook.xml']().match(/<sheet [^>]*name="Monthly Prices"[^>]*r:id="([^"]+)"/)[1];
  const rel = f['xl/_rels/workbook.xml.rels']().match(/<Relationship [^>]*>/g).find((r) => r.includes(`Id="${id}"`));
  const sheet = f['xl/' + rel.match(/Target="\/?(?:xl\/)?([^"]+)"/)[1]]();
  const text = [...f['xl/sharedStrings.xml']().matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map((m) => [...m[1].matchAll(/<t[^>]*>([^<]*)/g)].map((t) => t[1]).join(''));
  const rows = [...sheet.matchAll(/<row [\s\S]*?<\/row>/g)].map(([r]) => {
    const row = {};
    for (const [, col, attr, body] of r.matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = body?.match(/<v>([^<]*)/)?.[1];
      if (v !== undefined) row[col] = /t="s"/.test(attr) ? text[+v] : v;
    }
    return row;
  });
  const clean = (s) => String(s ?? '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
  const head = rows.find((r) => Object.values(r).some((v) => clean(v) === 'Crude oil, Brent'));
  const data = rows.filter((r) => /^\d{4}M\d{2}$/.test(r.A)).slice(-MONTHS);
  const iso = (m) => m.replace('M', '-');

  const items = LIST.flatMap(([src, name, cat, unit, product, times = 1]) => {
    const col = Object.keys(head).find((c) => clean(head[c]) === src);
    if (!col) { console.log('Column nahi mila:', src); return []; }
    const history = data
      .map((r) => [iso(r.A), Math.round(Number(r[col]) * times * 100) / 100])
      .filter(([, v]) => Number.isFinite(v) && v > 0);
    return history.length > 1 ? [{ name, cat, unit, product, history }] : [];
  });
  if (items.length < 15) throw new Error('sirf ' + items.length + ' price mile');
  return { month: iso(data.at(-1).A), items };
}

const saved = await readFile(FILE, 'utf8').then(JSON.parse).catch(() => null);
try {
  const html = await (await get(PAGE)).text();
  const link = html.match(/https:\/\/thedocs\.worldbank\.org\/[^"' ]+CMO-Historical-Data-Monthly\.xlsx/)?.[0];
  if (!link) throw new Error('Excel ka link nahi mila');
  const out = parse(Buffer.from(await (await get(link)).arrayBuffer()));
  await writeFile(FILE, JSON.stringify(out));
  console.log('OK', out.items.length, 'prices,', out.month);
} catch (e) {
  // World Bank band ho toh pichhle price rehne do, website nahi rukegi
  console.log('FAIL', e.message, '(purane price rakhe)');
  const live = await get(LIVE).then((r) => r.json()).catch(() => null);
  if (live?.items?.length && live.month > (saved?.month ?? '')) await writeFile(FILE, JSON.stringify(live));
}
