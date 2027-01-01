import { Link, useParams } from 'react-router-dom';
import CommodityHero from '../components/CommodityHero.jsx';
import Inquiry from '../components/Inquiry.jsx';
import LivePhoto from '../components/LivePhoto.jsx';
import ProductCards from '../components/ProductCards.jsx';
import NotFound from './NotFound.jsx';
import { verticals } from '../content.js';
import PriceChange from '../components/PriceChange.jsx';
import { data, documents } from '../productData.js';
import { details, slug } from '../products.js';
import { latest, money, monthName, quoteLink, ratesFor, usePrices } from '../prices.js';

// Ek business vertical ka page: /commodities/energy
export default function Vertical() {
  const { id } = useParams();
  const { items, month } = usePrices();
  const v = verticals.find((x) => x.id === id);
  if (!v) return <NotFound />;
  const only = v.products.length === 1;

  return (
    <div key={v.id}>
      <CommodityHero vertical={v} name={v.title} icon={v.id === 'agriculture' ? 'Wheat' : v.products[0]} text={v.text} quote={only ? v.products[0] : undefined} trail={[['/commodities', 'Our Commodities']]} />

      <section className="section alt" id="details">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">{v.tagline}</p>
            <h2>{only ? 'What this covers' : `${v.products.length} products in this vertical`}</h2>
          </div>
          {only && <ul className="ptypes wide">{details[v.products[0]].types.map((t) => <li key={t}>{t}</li>)}</ul>}
          <ProductCards list={v.products.map((name) => ({ name, vertical: v }))} />
        </div>
      </section>

      {/* Saare products ka data ek table mein */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Rates and Details</p>
            <h2>{v.title} at a glance</h2>
            {month && <p className="muted">Market benchmarks, {monthName(month, 'long')} average in US dollars. Not WITYZ selling prices.</p>}
          </div>
          <table className="vtable">
            <thead><tr><th scope="col">Product</th><th scope="col">Market rate</th><th scope="col">HS code</th><th scope="col">Packing</th><th scope="col">Major producers</th><th><span className="sr">Inquiry</span></th></tr></thead>
            <tbody>
              {v.products.map((name) => {
                const { own, list } = ratesFor(name, items);
                return (
                  <tr key={name}>
                    <th scope="row"><Link to={'/products/' + slug(name)}>{name}</Link></th>
                    <td data-l="Market rate">{own ? list.map((i) => <span key={i.name}>{list.length > 1 && i.name + ': '}<b>{money(latest(i)[1])}</b> / {i.unit} <PriceChange item={i} /></span>) : 'Price on request'}</td>
                    <td data-l="HS code">{data[name].hs}</td>
                    <td data-l="Packing">{data[name].packing.slice(0, 3).join(', ')}</td>
                    <td data-l="Major producers">{data[name].from.slice(0, 4).join(', ')}</td>
                    <td><Link to={quoteLink(name)} aria-label={'Get a quote for ' + name}>Get a Quote</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <h3 className="vdocs">Usual documents</h3>
          <ul className="puses">{documents(v.id).map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="pnote">Rates: World Bank Commodity Price Data, CC BY 4.0. Codes, packing and producers are general market information.</p>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Business Verticals</p>
            <h2>Explore the others</h2>
          </div>
          <div className="vgrid">
            {verticals.filter((x) => x !== v).map((x) => (
              <Link key={x.id} to={'/commodities/' + x.id}><LivePhoto name={x.id} sizes="(max-width: 640px) 50vw, 300px"><b>{x.title}</b></LivePhoto></Link>
            ))}
            <Link to="/products" className="vgrid-all"><b>View all products &rarr;</b></Link>
          </div>
        </div>
      </section>

      <Inquiry label="Business Inquiry" title={`Need ${v.title.toLowerCase()}?`} text="Tell us the product, quantity and destination, and our trading desk will come back to you with an offer.">
        <Link to="/contact" className="btn btn-gold">Send an Inquiry</Link>
      </Inquiry>
    </div>
  );
}
