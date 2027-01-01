import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import PriceChange from './PriceChange.jsx';
import { productInfo } from '../content.js';
import { latest, money, ratesFor, usePrices } from '../prices.js';
import { slug } from '../products.js';

// list = [{ name, vertical }]. Har card apni commodity ka page kholta hai
export default function ProductCards({ list }) {
  const { items, status } = usePrices();
  const rate = (name) => {
    const { own, list: [top] } = ratesFor(name, items);
    if (status === 'loading') return '\u00a0';
    return own ? <><b>{money(latest(top)[1])}</b> / {top.unit} <PriceChange item={top} /></> : 'Price on request';
  };
  return (
    <div className="product-grid">
      {list.map(({ name, vertical }) => (
        <Link to={'/products/' + slug(name)} className="product-card" key={name}>
          <span className="product-cat">{String(vertical.no).padStart(2, '0')} · {vertical.title}</span>
          <CommodityIcon name={name} />
          <h3>{name}</h3>
          <p className="muted">{productInfo[name] || vertical.text}</p>
          <p className="product-rate">{rate(name)}</p>
          <span className="product-link">View details &rarr;</span>
        </Link>
      ))}
    </div>
  );
}
