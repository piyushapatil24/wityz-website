import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { partners, img } from '../content.js';

// Buyer aur Supplier — dono cards ek hi design se banenge
function PartnerCard({ data, dark }) {
  return (
    <div className={dark ? 'partner-card dark' : 'partner-card'}>
      <p className="eyebrow">{dark ? 'Supply With Us' : 'Buy From Us'}</p>
      <h2>{data.title}</h2>
      <p className="partner-text">{data.text}</p>
      <ul className="check-list">
        {data.benefits.map((b) => <li key={b}>{b}</li>)}
      </ul>
      <Link to="/contact" className={dark ? 'btn btn-gold' : 'btn btn-navy'}>
        {data.cta}
      </Link>
    </div>
  );
}

export default function Partners() {
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Grow With WITYZ"
        text="We build long-term partnerships with buyers and suppliers who value reliability, transparency and mutual growth."
        image={img('construction')}
      />

      {/* 1. Buyers & Suppliers */}
      <section className="section">
        <div className="container partner-grid">
          <PartnerCard data={partners.buyers} />
          <PartnerCard data={partners.suppliers} dark />
        </div>
      </section>

      {/* 2. Industries */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Who We Work With</p>
            <h2>Industries We Serve</h2>
          </div>
          <div className="industry-grid">
            {partners.industries.map((ind, i) => (
              <div className="industry" key={ind}>
                <span className="pillar-no">{String(i + 1).padStart(2, '0')}</span>
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How to partner */}
      <section className="section navy">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How to Partner</p>
            <h2>Three Simple Steps</h2>
          </div>
          <div className="process three">
            {partners.steps.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="step-no">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <p className="eyebrow">Let&rsquo;s Work Together</p>
            <h2>Ready to partner with WITYZ?</h2>
            <p>Tell us about your company and what you buy or supply — our team will reach out.</p>
            <div className="actions">
              <Link to="/contact" className="btn btn-gold">Contact Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}