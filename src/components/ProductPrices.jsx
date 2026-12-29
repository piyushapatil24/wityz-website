import { useState } from 'react';
import { Link } from 'react-router-dom';
import PriceChart from './PriceChart.jsx';
import PriceChange from './PriceChange.jsx';
import { latest, money, monthName, quoteLink, usePrices } from '../prices.js';

// Commodity ke page par uska market price aur graph (World Bank ke numbers)
export default function ProductPrices({ name }) {
  const { items } = usePrices();
  const list = items.filter((i) => i.product === name);
  const [at, setAt] = useState(0);
  const item = list[at] ?? list[0];
  if (!item) return null;

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow dark">Market Price</p>
          <h2>{name} price trend</h2>
          <p className="muted">International benchmark, monthly average in US dollars. Not a WITYZ selling price.</p>
        </div>
        <div className="board-main pprice">
          {list.length > 1 && (
            <div className="pprice-tabs">
              {list.map((i, n) => <button key={i.name} aria-pressed={i === item} onClick={() => setAt(n)}>{i.name}</button>)}
            </div>
          )}
          <div className="board-now">
            <h3>{item.name}</h3>
            <p className="board-price">{money(latest(item)[1])} <small>per {item.unit}</small></p>
            <p className="board-chg"><PriceChange item={item} /> vs last month, {monthName(latest(item)[0], 'long')} average</p>
          </div>
          <PriceChart item={item} key={item.name} />
          <div className="board-foot">
            <span className="pprice-src">Source: World Bank (CC BY 4.0)</span>
            <Link to={quoteLink(name)} className="btn btn-gold">Get a Quote</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
