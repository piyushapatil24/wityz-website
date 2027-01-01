import { Link } from 'react-router-dom';
import { partners, verticals, img, imgSmall } from '../content.js';

// partners.industries ke order mein icons
const ICONS = [
  <><path d="M5 21V8h5v13M14 21V4h4v17M3 21h18M10 12h4M10 16h4" /><path d="M6 5h3M16 2v2" /></>,
  <><path d="M13 2L5 13.5h6L10 22l9-12.5h-6.5z" /></>,
  <><path d="M4 21V11l5 3v-3l5 3V5h5v16z" /><path d="M8 17.5h2M13 17.5h2" /></>,
  <><path d="M4 21V9l8-5v17M12 10h8v11M3 21h18" /><path d="M7.5 11v1M7.5 15v1M16 13.5v1M16 17v1" /></>,
  <><path d="M12 21V10M12 13c-4.500 0-7-2.500-7-7 4.500 0 7 2.500 7 7zM12 11c0-4 2.300-6.500 7-6.500 0 4.500-2.500 6.500-7 6.500z" /><path d="M6 21h12" /></>,
  <><path d="M4 11h16a8 8 0 0 1-5 7.400V20H9v-1.600A8 8 0 0 1 4 11z" /><path d="M8.500 8c0-2 1.500-2 1.500-4M13.500 8c0-2 1.500-2 1.500-4" /></>,
  <><path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3" /><path d="M7.500 15h9" /></>,
  <><path d="M3 9l9-6 9 6zM5 9v9M9.700 9v9M14.300 9v9M19 9v9M3 21h18M4 18h16" /></>,
];

// Har industry kaunsi category khareedti hai (partners.industries ke order mein)
const BUYS = ['energy', 'coal', 'metals', 'construction', 'fertilizers', 'agriculture', 'petrochemicals', 'bulk'];

export default function Industries() {
  return (
    <section className="indus">
      <img className="indus-photo" src={img('hero')} srcSet={`${imgSmall('hero')} 800w, ${img('hero')} 1600w`} sizes="100vw" alt="" loading="lazy" />
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Who We Work With</p>
          <h2>Industries We Serve</h2>
        </div>
        <ul>
          {partners.industries.map((name, i) => {
            const v = verticals.find((x) => x.id === BUYS[i]);
            return (
            <li key={name}>
              <Link to={'/commodities/' + v.id}>
              <img src={imgSmall(v.id)} alt="" loading="lazy" />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i]}</svg>
              <b>{name}</b>
              <small>{v.products.slice(0, 3).join(', ')}</small>
              </Link>
            </li>
            );
          })}
        </ul>
        <div className="center-actions"><Link to="/partners" className="btn btn-gold">Partner With Us</Link></div>
      </div>
    </section>
  );
}
