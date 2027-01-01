import { Link } from 'react-router-dom';
import CommodityBelt from './CommodityBelt.jsx';
import CommodityIcon from './CommodityIcon.jsx';
import LivePhoto from './LivePhoto.jsx';
import { quoteLink } from '../prices.js';

// Har commodity ke page ka upar wala hissa: chalti photo aur ghoomte gold rings
export default function CommodityHero({ vertical, name, icon = name, text, trail, at, quote, children }) {
  return (
    <>
      <section className="chero">
        <LivePhoto name={vertical.id} at={at} sizes="100vw" className="chero-photo" />
        <div className="container">
          <div className="chero-text">
            <nav className="trail" aria-label="Breadcrumb">
              {trail.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
            </nav>
            <h1>{name}</h1>
            <p>{text}</p>
            {children}
            <div className="actions">
              <Link to={quote ? quoteLink(quote) : '/contact'} className="btn btn-gold">Get a Quote</Link>
              <a href="#details" className="btn btn-outline-light">View Details</a>
            </div>
          </div>
          <div className="rings" aria-hidden="true"><i /><i /><i /><CommodityIcon name={icon} /></div>
        </div>
      </section>
      <CommodityBelt />
    </>
  );
}
