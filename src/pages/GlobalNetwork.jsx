import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { network, img } from '../content.js';

export default function GlobalNetwork() {
  return (
    <>
      <PageHeader
        eyebrow="Global Network"
        title="Connecting Markets Across the World"
        text="From our Dubai headquarters, we link producers and buyers across six major trade regions."
        image={img('hero')}
      />

      {/* 1. Dubai HQ */}
      <section className="section">
        <div className="container">
          <div className="hub-card">
            <div className="hub-pin">
              <span className="hub-dot" />
            </div>
            <div>
              <p className="eyebrow dark">Global Headquarters</p>
              <h2>{network.hub.city}</h2>
              <p className="muted">{network.hub.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Regions */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Markets We Serve</p>
            <h2>Our Trading Regions</h2>
            <p className="muted">
              An international network spanning origin and destination markets on multiple continents.
            </p>
          </div>

          <div className="region-grid">
            {network.regions.map((r, i) => (
              <div className="region-card" key={r.name}>
                <span className="pillar-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.name}</h3>
                <p className="region-role">{r.role}</p>
                <ul className="chips">
                  {r.countries.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Capabilities */}
      <section className="section navy">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our Network</p>
            <h2>Built on Strong Relationships</h2>
          </div>
          <div className="process">
            {network.capabilities.map((c, i) => (
              <div className="step" key={c.title}>
                <div className="step-no">0{i + 1}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <p className="eyebrow">Expand Your Reach</p>
            <h2>Trade with WITYZ, wherever you are</h2>
            <p>
              Whether you are sourcing for a new market or looking for buyers abroad, our network is ready to help.
            </p>
            <div className="actions">
              <Link to="/contact" className="btn btn-gold">Connect With Us</Link>
              <Link to="/commodities" className="btn btn-outline-light">View Commodities</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}