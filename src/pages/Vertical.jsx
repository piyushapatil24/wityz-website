import { Link, useParams } from 'react-router-dom';
import CommodityHero from '../components/CommodityHero.jsx';
import Inquiry from '../components/Inquiry.jsx';
import LivePhoto from '../components/LivePhoto.jsx';
import ProductCards from '../components/ProductCards.jsx';
import NotFound from './NotFound.jsx';
import { verticals } from '../content.js';
import { details } from '../products.js';

// Ek business vertical ka page: /commodities/energy
export default function Vertical() {
  const { id } = useParams();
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

      <section className="section">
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
