import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PriceChart from './PriceChart.jsx';
import CommodityIcon from './CommodityIcon.jsx';
import PriceChange from './PriceChange.jsx';
import { img, imgSmall } from '../content.js';
import { latest, money, monthName, quoteLink, usePrices } from '../prices.js';

// Homepage par dikhne wali commodities
const SHOW = ['Crude Oil (Brent)', 'Thermal Coal (Australia)', 'Iron Ore (CFR)', 'Copper', 'Urea', 'Wheat (US HRW)', 'Sugar (World)'];

// Har commodity ke aage chhoti si trend line
function Trend({ item }) {
  const v = item.history.map((h) => h[1]);
  const lo = Math.min(...v);
  const size = Math.max(...v) - lo || 1;
  const at = v.map((n, i) => [3 + (i / (v.length - 1)) * 78, 25 - ((n - lo) / size) * 22]);
  return (
    <svg className="board-trend" viewBox="0 0 86 28" aria-hidden="true">
      <polyline points={at.map((p) => p.map((n) => n.toFixed(1)).join()).join(' ')} />
      <circle cx={at.at(-1)[0]} cy={at.at(-1)[1]} r="2.6" />
    </svg>
  );
}

const PHOTO = { energy: 'energy', coal: 'coal', metals: 'metals', fertilizers: 'fertilizers', agriculture: 'agriculture' };
const STAY = 6000; // har commodity itni der (index.css ke .board-list ::after se milta hai)

// Purane price se naye price tak ginta hai
function Rolling({ to }) {
  const [n, setN] = useState(to);
  const now = useRef(to);
  useEffect(() => {
    const from = now.current;
    if (from === to) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { now.current = to; setN(to); return; }
    const start = performance.now();
    let frame;
    const step = (t) => {
      const p = Math.min(1, Math.max(0, t - start) / 700);
      now.current = p === 1 ? to : from + (to - from) * (1 - (1 - p) ** 3);
      setN(now.current);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return money(n);
}

export default function HomePrices() {
  const { items, month } = usePrices();
  const [name, setName] = useState(SHOW[0]);
  const [seen, setSeen] = useState(false);
  const [near, setNear] = useState(false); // board screen par hai
  const [hold, setHold] = useState(false); // mouse board par hai
  const [picked, setPicked] = useState(false); // khud chuna toh apne aap badalna band
  const box = useRef(null);
  const list = SHOW.map((n) => items.find((i) => i.name === n)).filter(Boolean);
  const ready = list.length > 0;

  // Screen par aate hi graph ki line banna shuru ho
  useEffect(() => {
    if (!ready) return;
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, [ready]);

  const auto = near && !hold && !picked && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (!auto || !ready) return;
    const t = setTimeout(() => setName(SHOW[(SHOW.indexOf(name) + 1) % SHOW.length]), STAY);
    return () => clearTimeout(t);
  }, [auto, ready, name]);

  if (!ready) return null;
  const item = list.find((i) => i.name === name) ?? list[0];
  const sorted = [...item.history].sort((a, b) => a[1] - b[1]);
  const [low, high] = [sorted[0], sorted.at(-1)];

  const spot = ((latest(item)[1] - low[1]) / (high[1] - low[1] || 1)) * 100;

  return (
    <section className="section">
      <div className="container">
        <div className="news-head">
          <div>
            <p className="eyebrow dark">Market Prices</p>
            <h2>Commodity Prices at a Glance</h2>
            <p className="muted price-sub">International benchmark prices, {monthName(month, 'long')} average in US dollars.</p>
          </div>
          <Link to="/market-prices" className="btn btn-navy">View All Prices</Link>
        </div>
        <div
          className={'board' + (seen ? ' seen' : '') + (auto ? ' auto' : '')} ref={box}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
        >
          <div className="board-main">
            {near || seen ? <img className="board-photo" key={item.cat} src={imgSmall(PHOTO[item.cat])} srcSet={`${imgSmall(PHOTO[item.cat])} 800w, ${img(PHOTO[item.cat])} 1600w`} sizes="700px" alt="" /> : null}
            <div className="board-now">
              <h3>{item.name}</h3>
              <p className="board-price"><Rolling to={latest(item)[1]} /> <small>per {item.unit}</small></p>
              <p className="board-chg"><PriceChange item={item} /> vs last month</p>
            </div>
            <PriceChart item={item} key={item.name} />
            <div className="board-foot">
              <div className="board-range">
                <div className="board-bar"><i style={{ width: spot + '%' }} /><b style={{ left: spot + '%' }} /></div>
                <dl>
                  <div><dt>12-month low</dt><dd>{money(low[1])}</dd><dd>{monthName(low[0])}</dd></div>
                  <div><dt>12-month high</dt><dd>{money(high[1])}</dd><dd>{monthName(high[0])}</dd></div>
                </dl>
              </div>
              <Link to={quoteLink(item.product)} className="btn btn-gold">Get a Quote</Link>
            </div>
          </div>
          <div className="board-list">
            {list.map((i) => (
              <button key={i.name} aria-pressed={i === item} onClick={() => { setName(i.name); setPicked(true); }}>
                <CommodityIcon name={i.name} />
                <span className="board-name">{i.name}</span>
                <Trend item={i} />
                <span className="board-val">{money(latest(i)[1])}<small>per {i.unit}</small></span>
                <PriceChange item={i} />
              </button>
            ))}
          </div>
        </div>
        <p className="price-note">Benchmark prices for reference only, not WITYZ selling prices. Source: World Bank (CC BY 4.0).</p>
      </div>
    </section>
  );
}
