import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import PriceChange from './PriceChange.jsx';
import { latest, money, monthName, usePrices } from '../prices.js';

const SHOW = [
  'Crude Oil (Brent)', 'LNG (Japan)', 'Thermal Coal (Australia)', 'Iron Ore (CFR)', 'Copper', 'Aluminium', 'Gold',
  'Urea', 'DAP', 'Wheat (US HRW)', 'Corn / Maize', 'Sugar (World)', 'Soybeans', 'Palm Oil',
];

// Homepage par chalti hui patli price patti (mouse le jaane par rukti hai)
export default function PriceStrip() {
  const { items, month } = usePrices();
  const list = SHOW.map((n) => items.find((i) => i.name === n)).filter(Boolean);
  const row = (copy) => (
    <ul key={copy} aria-hidden={copy > 0}>
      {list.map((i) => (
        <li key={i.name}>
          <CommodityIcon name={i.name} />
          <span>{i.name.replace(/ \(.*/, '')}</span>
          <b>{money(latest(i)[1])}</b>
          <PriceChange item={i} />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="strip" aria-label="Commodity benchmark prices">
      <Link to="/market-prices" className="strip-label">Market Prices {month && <small>{monthName(month)}</small>}</Link>
      <div className="strip-view">
        <div className="strip-track">{list.length > 0 && [0, 1].map(row)}</div>
      </div>
    </section>
  );
}
