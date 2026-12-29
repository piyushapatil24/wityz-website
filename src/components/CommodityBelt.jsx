import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import { verticals, imgSmall } from '../content.js';
import { slug } from '../products.js';

// Non-stop chalti commodities (mouse le jaane par rukti hai).
// reel (homepage) = badi photos left se right, neeche products right se left. Warna ek patli line.
export default function CommodityBelt({ reel = false }) {
  const photo = (v, copy) => (
    <li key={v.id} className="belt-main">
      <Link to={'/commodities/' + v.id} tabIndex={copy ? -1 : undefined}>
        <img src={imgSmall(v.id)} width="104" height="60" alt="" /><span>{v.title}</span>
      </Link>
    </li>
  );
  const items = (v, copy) => v.products.filter((p) => p !== v.title && !/^Other/.test(p)).map((p) => (
    <li key={v.id + p}>
      <Link to={'/products/' + slug(p)} tabIndex={copy ? -1 : undefined}><CommodityIcon name={p} />{p}</Link>
    </li>
  ));
  const track = (what, className = '') => (
    <div className={'belt-track ' + className}>
      {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy > 0}>{verticals.flatMap((v) => what(v, copy))}</ul>)}
    </div>
  );
  return (
    <section className={reel ? 'belt reel' : 'belt'} aria-label="Commodities we trade">
      {reel ? <>{track(photo, 'reel-photos')}{track(items, 'reel-items')}</> : track((v, copy) => [photo(v, copy), ...items(v, copy)])}
    </section>
  );
}
