import { Link } from 'react-router-dom';
import WorldRoutes from '../components/WorldRoutes.jsx';
import PriceStrip from '../components/PriceStrip.jsx';
import HomePrices from '../components/HomePrices.jsx';
import RegionMap from '../components/RegionMap.jsx';
import HomeNews from '../components/HomeNews.jsx';
import { site, home, pillars, verticals, process, img } from '../content.js';

export default function Home() {
  return (
    <>
      {/* 1. HERO — ship photo + animated world map */}
      <section className="hero" style={{ backgroundImage: `url('${img('hero')}')` }}>
        <div className="hero-overlay" />
        <WorldRoutes />
        <div className="container hero-content">
          <p className="eyebrow hero-eyebrow">
            Trade <i>•</i> Supply <i>•</i> Partner <i>•</i> Grow
          </p>
          <span className="hero-line" />
          <h1>
            {home.heroTitle} <span>{home.heroHighlight}</span>
          </h1>
          <p className="lead">{home.heroText}</p>
          <div className="actions">
            <Link to="/commodities" className="btn btn-gold btn-icon">
              Explore Commodities <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
                <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
              </svg>
              Business Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 4 STRENGTHS */}
      <section className="pillars">
        <div className="container">
          <div className="pillars-grid">
            {pillars.map((p, i) => (
              <div className="pillar" key={p.title}>
                <span className="pillar-no">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE PRICE STRIP */}
      <PriceStrip />

      {/* 3. COMPANY PROFILE */}
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow dark">About {site.short}</p>
            <h2>{home.aboutTitle}</h2>
            {home.aboutText.map((t, i) => (
              <p className="muted" key={i}>{t}</p>
            ))}
            <Link to="/about" className="btn btn-navy">Company Profile</Link>
          </div>
          <div className="split-img" style={{ backgroundImage: `url('${img('about')}')` }} />
        </div>
      </section>

      {/* 4. 8 BUSINESS VERTICALS */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">What We Trade</p>
            <h2>Our Business Verticals</h2>
            <p className="muted">
              Eight specialised divisions supplying the essential commodities that power industry,
              feed populations and build infrastructure worldwide.
            </p>
          </div>

          <div className="verticals">
            {verticals.map((v) => (
              <Link to={'/commodities#' + v.id} className="vcard" key={v.id}>
                <div className="vcard-img" style={{ backgroundImage: `url('${v.image}')` }}>
                  <span className="vcard-no">{String(v.no).padStart(2, '0')}</span>
                </div>
                <div className="vcard-body">
                  <h3>{v.title}</h3>
                  <p className="vcard-tag">{v.tagline}</p>
                  <ul className="chips">
                    {v.products.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MARKET PRICES */}
      <HomePrices />

      {/* 5. SUPPLY CHAIN */}
      <section className="section navy">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Sourcing &amp; Supply Chain</p>
            <h2>From Origin to Destination</h2>
            <p className="muted">An integrated international supply chain managed end-to-end.</p>
          </div>
          <div className="process">
            {process.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="step-no">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GLOBAL NETWORK */}
      <section className="section navy rmap-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Global Network</p>
            <h2>Connecting Markets Worldwide</h2>
            <p className="muted">
              Strategically headquartered in Dubai, we serve buyers and suppliers across major trade regions.
            </p>
          </div>
          <RegionMap />
        </div>
      </section>

      {/* 7. LIVE NEWS */}
      <HomeNews />

      {/* COMPANY CONNECT */}
      <section className="section connect-band">
        <div className="container">
          <div>
            <p className="eyebrow dark">Connect a Company</p>
            <h2>Need a buyer, supplier or ship?</h2>
            <p className="muted">
              Apply with your company, commodity and route. We review it and work to introduce you to the right
              company, by sea, air, road or rail.
            </p>
          </div>
          <Link to="/connect" className="btn btn-navy">Apply Now</Link>
        </div>
      </section>

      {/* 8. BUSINESS INQUIRY */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <p className="eyebrow">Business Inquiry</p>
            <h2>Looking to buy or supply commodities?</h2>
            <p>
              Share your requirement — product, quantity, destination — and our trading desk
              will respond promptly.
            </p>
            <div className="actions">
              <Link to="/contact" className="btn btn-gold">Send an Inquiry</Link>
              <a href={'mailto:' + site.email} className="btn btn-outline-light">{site.email}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}