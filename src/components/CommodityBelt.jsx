import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import { verticals, imgSmall } from '../content.js';

// Left se right chalti line: har commodity ki photo, phir uske products (mouse le jaane par rukti hai)
export default function CommodityBelt() {
  const row = (copy) => (
    <ul key={copy} aria-hidden={copy > 0}>
      {verticals.flatMap((v) => [
        <li key={v.id} className="belt-main">
          <Link to={'/commodities#' + v.id} tabIndex={copy ? -1 : undefined}>
            <img src={imgSmall(v.id)} width="104" height="60" alt="" />{v.title}
          </Link>
        </li>,
        ...v.products.filter((p) => p !== v.title && !/^Other/.test(p)).map((p) => (
          <li key={v.id + p}>
            <Link to={'/commodities#' + v.id} tabIndex={copy ? -1 : undefined}><CommodityIcon name={p} />{p}</Link>
          </li>
        )),
      ])}
    </ul>
  );
  return (
    <section className="belt" aria-label="Commodities we trade">
      <div className="belt-track">{[0, 1].map(row)}</div>
    </section>
  );
}
