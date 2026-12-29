import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import { productInfo } from '../content.js';
import { slug } from '../products.js';

// list = [{ name, vertical }]. Har card apni commodity ka page kholta hai
export default function ProductCards({ list }) {
  return (
    <div className="product-grid">
      {list.map(({ name, vertical }) => (
        <Link to={'/products/' + slug(name)} className="product-card" key={name}>
          <span className="product-cat">{String(vertical.no).padStart(2, '0')} · {vertical.title}</span>
          <CommodityIcon name={name} />
          <h3>{name}</h3>
          <p className="muted">{productInfo[name] || vertical.text}</p>
          <span className="product-link">View details &rarr;</span>
        </Link>
      ))}
    </div>
  );
}
