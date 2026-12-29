import { Link, useParams } from 'react-router-dom';
import CommodityHero from '../components/CommodityHero.jsx';
import CommodityIcon from '../components/CommodityIcon.jsx';
import Inquiry from '../components/Inquiry.jsx';
import LivePhoto from '../components/LivePhoto.jsx';
import ProductPrices from '../components/ProductPrices.jsx';
import ShipRoute from '../components/ShipRoute.jsx';
import NotFound from './NotFound.jsx';
import { verticals, productInfo } from '../content.js';
import { details, slug } from '../products.js';
import { quoteLink } from '../prices.js';

const ALL = verticals.flatMap((v) => v.products.map((name) => ({ name, vertical: v })));
// Ek vertical ki photo har commodity mein alag jagah se dikhti hai
const SPOTS = ['60% 50%', '20% 40%', '85% 60%', '45% 75%', '5% 55%', '70% 25%', '35% 30%'];

// Ek commodity ka page: /products/crude-oil. Text products.js mein hai
export default function Product() {
  const { id } = useParams();
  const at = ALL.findIndex((p) => slug(p.name) === id);
  if (at < 0) return <NotFound />;

  const { name, vertical } = ALL[at];
  const d = details[name];
  const n = vertical.products.indexOf(name);
  const more = [...Array(8)].map((_, i) => ALL[(at + i + 1) % ALL.length]);

  return (
    <div key={name}>
      <CommodityHero
        vertical={vertical} name={name} quote={name} text={productInfo[name]} at={SPOTS[n % 7]}
        trail={[['/products', 'Products'], ['/commodities/' + vertical.id, vertical.title]]}
      />

      <section className="section" id="details">
        <div className="container pinfo">
          <LivePhoto name={vertical.id} at={SPOTS[(n + 2) % 7]} className="pinfo-photo"><span>{name}</span></LivePhoto>
          <div>
            <p className="eyebrow dark">Types and Grades</p>
            <h2>{name} on the market</h2>
            <ul className="ptypes">{d.types.map((t) => <li key={t}><CommodityIcon name={name} />{t}</li>)}</ul>
            <h3>Used for</h3>
            <ul className="puses">{d.uses.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section navy">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Specification</p>
            <h2>What to include in your request</h2>
            <p className="muted">These details decide the price. Final specification, origin and quantity are agreed in each contract.</p>
          </div>
          <dl className="pspecs">{d.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <ShipRoute />
          <p className="pship">{d.ship}</p>
        </div>
      </section>

      <ProductPrices name={name} />

      <section className="section alt">
        <div className="container section-head">
          <p className="eyebrow dark">Keep Exploring</p>
          <h2>More commodities</h2>
        </div>
        <div className="more">
          <div className="more-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0}>
                {more.map((p) => (
                  <li key={p.name}>
                    <Link to={'/products/' + slug(p.name)} tabIndex={copy ? -1 : undefined}>
                      <CommodityIcon name={p.name} /><b>{p.name}</b><small>{p.vertical.title}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <Inquiry label="Business Inquiry" title={`Looking for ${/^(Other|Agri|Petroleum|Indus)/.test(name) ? name.toLowerCase() : name}?`} text="Tell us the grade, quantity and destination, and our trading desk will come back to you with an offer.">
        <Link to={quoteLink(name)} className="btn btn-gold">Get a Quote</Link>
        <Link to="/products" className="btn btn-outline-light">All Products</Link>
      </Inquiry>
    </div>
  );
}
