import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PriceChart from './PriceChart.jsx';
import CommodityIcon from './CommodityIcon.jsx';
import PriceChange from './PriceChange.jsx';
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

export default function HomePrices() {
  const { items, month } = usePrices();
  const [name, setName] = useState(SHOW[0]);
  const [seen, setSeen] = useState(false);
  const box = useRef(null);
  const list = SHOW.map((n) => items.find((i) => i.name === n)).filter(Boolean);
  const ready = list.length > 0;

  // Screen par aate hi graph ki line banna shuru ho
  useEffect(() => {
    if (!ready) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, [ready]);

  if (!ready) return null;
  const item = list.find((i) => i.name === name) ?? list[0];
  const sorted = [...item.history].sort((a, b) => a[1] - b[1]);
  const [low, high] = [sorted[0], sorted.at(-1)];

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
        <div className={'board' + (seen ? ' seen' : '')} ref={box}>
          <div className="board-main">
            <div className="board-now" key={"now " + item.name}>
              <h3>{item.name}</h3>
              <p className="board-price">{money(latest(item)[1])} <small>per {item.unit}</small></p>
              <p className="board-chg"><PriceChange item={item} /> vs last month</p>
            </div>
            <PriceChart item={item} key={item.name} />
            <div className="board-foot">
              <dl>
                <div><dt>Highest</dt><dd>{money(high[1])}</dd><dd>{monthName(high[0])}</dd></div>
                <div><dt>Lowest</dt><dd>{money(low[1])}</dd><dd>{monthName(low[0])}</dd></div>
              </dl>
              <Link to={quoteLink(item.product)} className="btn btn-gold">Get a Quote</Link>
            </div>
          </div>
          <div className="board-list">
            {list.map((i) => (
              <button key={i.name} aria-pressed={i === item} onClick={() => setName(i.name)}>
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
