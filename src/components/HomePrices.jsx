import { useState } from 'react';
import { Link } from 'react-router-dom';
import PriceChart from './PriceChart.jsx';
import CommodityIcon from './CommodityIcon.jsx';
import PriceChange from './PriceChange.jsx';
import { latest, money, monthName, quoteLink, usePrices } from '../prices.js';

// Homepage par dikhne wali commodities
const SHOW = ['Crude Oil (Brent)', 'Thermal Coal (Australia)', 'Iron Ore (CFR)', 'Copper', 'Urea', 'Wheat (US HRW)', 'Sugar (World)'];

export default function HomePrices() {
  const { items, month } = usePrices();
  const [name, setName] = useState(SHOW[0]);
  const list = SHOW.map((n) => items.find((i) => i.name === n)).filter(Boolean);
  if (!list.length) return null;
  const item = list.find((i) => i.name === name) ?? list[0];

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
        <div className="board">
          <div className="board-main">
            <div className="board-top">
              <div>
                <h3>{item.name}</h3>
                <p className="board-price">{money(latest(item)[1])} <small>per {item.unit}</small></p>
              </div>
              <p className="board-chg"><PriceChange item={item} /> vs last month</p>
            </div>
            <PriceChart item={item} key={item.name} />
            <Link to={quoteLink(item.product)} className="btn btn-gold">Get a Quote</Link>
          </div>
          <div className="board-list">
            {list.map((i) => (
              <button key={i.name} aria-pressed={i === item} onClick={() => setName(i.name)}>
                <CommodityIcon name={i.name} />
                <span className="board-name">{i.name}</span>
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
