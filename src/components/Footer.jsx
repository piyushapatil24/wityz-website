import { Link } from 'react-router-dom';
import Social from './Social.jsx';
import { site, verticals, img } from '../content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src={img('logo-white')} width="800" height="263" alt="WITYZ Global Commodities" loading="lazy" />
          <p style={{ marginTop: 18 }}>{site.tagline}.</p>
          <p className="footer-slogan">{site.slogan}</p>
          <Social />
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/global-network">Global Network</Link></li>
            <li><Link to="/sourcing-supply">Sourcing &amp; Supply</Link></li>
            <li><Link to="/partners">Partners</Link></li>
            <li><Link to="/connect">Connect a Company</Link></li>
            <li><Link to="/market-prices">Market Prices</Link></li>
            <li><Link to="/news">News</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4>Commodities</h4>
          <ul>
            {verticals.map((v) => (
              <li key={v.id}><Link to={'/commodities#' + v.id}>{v.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={'mailto:' + site.email}>{site.email}</a></li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <span>Trade · Supply · Partner · Grow</span>
      </div>
    </footer>
  );
}