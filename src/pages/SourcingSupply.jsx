import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { sourcing, img } from '../content.js';

export default function SourcingSupply() {
  return (
    <>
      <PageHeader
        eyebrow="Sourcing & Supply"
        title="From Origin to Destination"
        text="An integrated international supply chain — sourcing, quality, finance and logistics managed end-to-end."
        image={img('bulk')}
      />

      {/* 1. Intro */}
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow dark">Global Sourcing</p>
            <h2>The right commodity, from the right source</h2>
            {sourcing.intro.map((t, i) => (
              <p className="muted" key={i}>{t}</p>
            ))}
          </div>
          <div className="split-img" style={{ backgroundImage: `url('${img('energy')}')` }} />
        </div>
      </section>

      {/* 2. 6-step timeline */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">How We Work</p>
            <h2>Our Supply Chain Process</h2>
          </div>

          <ol className="timeline">
            {sourcing.steps.map((s, i) => (
              <li className="timeline-item" key={s.title}>
                <span className="timeline-no">{String(i + 1).padStart(2, '0')}</span>
                <div className="timeline-body">
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Shipping & Payment terms */}
      <section className="section">
        <div className="container terms-grid">
          <div>
            <p className="eyebrow dark">Shipping Terms</p>
            <h2>Flexible Incoterms</h2>
            <div className="incoterms">
              {sourcing.shippingTerms.map((t) => (
                <div className="incoterm" key={t.code}>
                  <strong>{t.code}</strong>
                  <span>{t.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow dark">Payment Terms</p>
            <h2>Secure Trade Finance</h2>
            <ul className="product-list single">
              {sourcing.paymentTerms.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Quality & Compliance */}
      <section className="section navy">
        <div className="container split">
          <div>
            <p className="eyebrow">Quality &amp; Compliance</p>
            <h2>Trust in every shipment</h2>
            <p className="muted">
              Quality assurance and compliance are built into every stage of our supply chain.
            </p>
          </div>
          <ul className="check-list">
            {sourcing.quality.map((q) => <li key={q}>{q}</li>)}
          </ul>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <p className="eyebrow">Start Sourcing</p>
            <h2>Have a requirement? Let&rsquo;s source it.</h2>
            <p>Share your product, specification, quantity and destination port — we&rsquo;ll get back with an offer.</p>
            <div className="actions">
              <Link to="/contact" className="btn btn-gold">Request a Quote</Link>
              <Link to="/products" className="btn btn-outline-light">View Products</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}