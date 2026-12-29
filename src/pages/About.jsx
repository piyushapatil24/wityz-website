import { Link } from 'react-router-dom';
import LivePhoto from '../components/LivePhoto.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { about, pillars, img } from '../content.js';

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Company Profile"
        text={about.intro}
        image={img('about')}
      />

      {/* 1. Company profile */}
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow dark">Who We Are</p>
            <h2>A Dubai-based global trading house</h2>
            {about.profile.map((t, i) => (
              <p className="muted" key={i}>{t}</p>
            ))}
          </div>
          <LivePhoto name="hero" of="bulk" className="split-img" />
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="section alt">
        <div className="container vm-grid">
          <div className="vm-card">
            <p className="eyebrow dark">Our Vision</p>
            <p className="vm-text">{about.vision}</p>
          </div>
          <div className="vm-card">
            <p className="eyebrow dark">Our Mission</p>
            <p className="vm-text">{about.mission}</p>
          </div>
        </div>
      </section>

      {/* 3. Core values */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Our Values</p>
            <h2>What We Stand For</h2>
          </div>
          <div className="values-grid">
            {about.values.map((v, i) => (
              <div className="value" key={v.title}>
                <span className="pillar-no">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Dubai */}
      <section className="section navy">
        <div className="container split">
          <div>
            <p className="eyebrow">Headquartered in Dubai</p>
            <h2>Why Dubai?</h2>
            <p className="muted">
              Dubai is one of the world&rsquo;s most connected trade hubs — the ideal base for a global commodities business.
            </p>
          </div>
          <ul className="check-list">
            {about.whyDubai.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
      </section>

      {/* 5. Strengths + CTA */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">Why WITYZ</p>
            <h2>Our Strengths</h2>
          </div>
          <div className="values-grid">
            {pillars.map((p) => (
              <div className="value" key={p.title}>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="center-actions">
            <Link to="/contact" className="btn btn-navy">Partner With Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}