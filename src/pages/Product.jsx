import { Link, useParams } from 'react-router-dom';
import CommodityHero from '../components/CommodityHero.jsx';
import CommodityIcon from '../components/CommodityIcon.jsx';
import Faq from '../components/Faq.jsx';
import Inquiry from '../components/Inquiry.jsx';
import LivePhoto from '../components/LivePhoto.jsx';
import ProductPrices from '../components/ProductPrices.jsx';
import ShipRoute from '../components/ShipRoute.jsx';
import NotFound from './NotFound.jsx';
import { verticals, productInfo, sourcing, faq } from '../content.js';
import { data, documents } from '../productData.js';
import { more as extra } from '../productMore.js';
import { details, slug } from '../products.js';
import Fold from '../components/Fold.jsx';
import PageTabs from '../components/PageTabs.jsx';
import PriceChange from '../components/PriceChange.jsx';
import { latest, money, monthName, quoteLink, ratesFor, usePrices } from '../prices.js';

const TABS = [['details', 'Overview'], ['rate', 'Rate'], ['grades', 'Grades'], ['specs', 'Specification'], ['trade', 'Market'], ['shipping', 'Shipping'], ['faq', 'Questions']];
const ALL = verticals.flatMap((v) => v.products.map((name) => ({ name, vertical: v })));
// Ek vertical ki photo har commodity mein alag jagah se dikhti hai
const SPOTS = ['60% 50%', '20% 40%', '85% 60%', '45% 75%', '5% 55%', '70% 25%', '35% 30%'];

// Ek commodity ka page: /products/crude-oil. Text products.js mein hai
export default function Product() {
  const { id } = useParams();
  const { items } = usePrices();
  const at = ALL.findIndex((p) => slug(p.name) === id);
  if (at < 0) return <NotFound />;

  const { name, vertical } = ALL[at];
  const d = details[name];
  const info = data[name];
  const x = extra[name];
  const rate = ratesFor(name, items);
  const top = rate.list[0];
  const n = vertical.products.indexOf(name);
  const more = [...Array(8)].map((_, i) => ALL[(at + i + 1) % ALL.length]);

  return (
    <div key={name}>
      <CommodityHero
        vertical={vertical} name={name} quote={name} text={productInfo[name]} at={SPOTS[n % 7]}
        trail={[['/products', 'Products'], ['/commodities/' + vertical.id, vertical.title]]}
      >
        {top && (
          <a href="#rate" className="hrate">
            <span>{rate.own ? 'Market rate' : 'Price on request. Related rate'}</span>
            <b>{money(latest(top)[1])}</b> per {top.unit} <PriceChange item={top} />
            <small>{top.name}, {monthName(latest(top)[0], 'long')} average</small>
          </a>
        )}
      </CommodityHero>

      <PageTabs tabs={TABS} />

      {/* 1. Overview */}
      <section className="section" id="details">
        <div className="container pinfo">
          <LivePhoto name={vertical.id} at={SPOTS[(n + 2) % 7]} className="pinfo-photo"><span>{name}</span></LivePhoto>
          <div>
            <p className="eyebrow dark">Overview</p>
            <h2>About {name}</h2>
            {info.about.map((t) => <p className="muted" key={t}>{t}</p>)}
            <dl className="pquick">
              <div><dt>Category</dt><dd>{vertical.title}</dd></div>
              <div><dt>HS code</dt><dd>{info.hs}</dd></div>
              <div><dt>Delivery terms</dt><dd>{sourcing.shippingTerms.map((x) => x.code).join(', ')}</dd></div>
              <div><dt>Inspection</dt><dd>Independent, at loading port</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Market rate */}
      <ProductPrices name={name} items={items} />

      {/* 2. Grades aur kaam */}
      <section className="section alt" id="grades">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Grades and Uses</p>
            <h2>Choose the right {/^(Other|Agri|Petroleum|Indus)/.test(name) ? 'product' : name}</h2>
          </div>
          <ul className="grades">
            {x.grades.map(([g, spec, use]) => (
              <li key={g}><CommodityIcon name={name} /><h3>{g}</h3><p>{spec}</p><small>Used for</small><p>{use}</p></li>
            ))}
          </ul>
          <div className="pcols two">
            <div><h3>Also traded as</h3><ul className="puses">{d.types.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h3>Main uses</h3><ul className="pticks">{d.uses.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 3. Specification table */}
      <section className="section navy" id="specs">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Specification</p>
            <h2>{name} specification</h2>
            <p className="muted">Typical market values, for reference. Final specification and quantity are agreed in each contract.</p>
          </div>
          <div className="pspec">
            <table>
              <thead><tr><th scope="col">Parameter</th><th scope="col">Typical value</th></tr></thead>
              <tbody>{[...info.table, ...x.rows].map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
            </table>
            <div>
            <div className="pstd"><h3>Standards and test methods</h3><ul>{x.std.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="pask">
              <h3>What to send us for a quote</h3>
              <dl>{d.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <Link to={quoteLink(name)} className="btn btn-gold">Get a Quote</Link>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market: kaun banata hai, kaun khareedta hai, rate kyun badalta hai */}
      <section className="section" id="trade">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">World Market</p>
            <h2>Who sells, who buys, what moves the price</h2>
          </div>
          <div className="ptrade">
            <div><h3>{name === 'Other Bulk Commodities' ? 'Regions we cover' : 'Major producers'}</h3><ul className="puses">{info.from.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h3>Large buyers</h3><ul className="puses">{x.buyers.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h3>What moves the price</h3><ol>{x.drivers.map((t) => <li key={t}>{t}</li>)}</ol></div>
          </div>
          <p className="pnote">General market information. The origin of your cargo is agreed in the contract.</p>
        </div>
      </section>

      {/* 4. Packing, shipping, documents */}
      <section className="section alt pdeliver" id="shipping">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Packing and Delivery</p>
            <h2>How {name} is shipped</h2>
            <p className="muted">{d.ship}</p>
          </div>
          <ShipRoute />
          <dl className="plots">{x.lots.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="folds">
            <Fold title="Packing options" open><ul className="pticks">{info.packing.map((t) => <li key={t}>{t}</li>)}</ul></Fold>
            <Fold title="Usual documents"><ul className="pticks">{documents(vertical.id).map((t) => <li key={t}>{t}</li>)}</ul></Fold>
            <Fold title="Storage and handling"><ul className="pticks">{x.store.map((t) => <li key={t}>{t}</li>)}</ul></Fold>
            <Fold title="Delivery terms"><ul className="pticks">{sourcing.shippingTerms.map((t) => <li key={t.code}><b>{t.code}</b> {t.name}</li>)}</ul></Fold>
            <Fold title="Payment"><ul className="pticks">{sourcing.paymentTerms.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul></Fold>
            <Fold title="Unit conversion"><dl className="pconv">{x.conv.map(([k, v]) => <div key={k + v}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Fold>
          </div>
        </div>
      </section>

      {/* 5. Order kaise hota hai */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">How It Works</p>
            <h2>From inquiry to delivery</h2>
          </div>
          <ol className="psteps">{sourcing.steps.map((x, i) => <li key={x.title}><b>{i + 1}</b><h3>{x.title}</h3><p className="muted">{x.text}</p></li>)}</ol>
        </div>
      </section>

      <div id="faq">
      <Faq key={name} title={`${name}: common questions`} to={quoteLink(name)} list={[...[...info.faq, ...x.faq].map(([q, a]) => ({ q, a })), faq[2], faq[3]]} />
      </div>

      <section className="section">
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
