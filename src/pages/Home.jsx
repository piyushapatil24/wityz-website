import { Link } from 'react-router-dom';
import WorldMap from '../components/WorldMap.jsx';
import PriceStrip from '../components/PriceStrip.jsx';
import CommodityBelt from '../components/CommodityBelt.jsx';
import ShipRoute from '../components/ShipRoute.jsx';
import Assurance from '../components/Assurance.jsx';
import Industries from '../components/Industries.jsx';
import Faq from '../components/Faq.jsx';
import HomeAbout from '../components/HomeAbout.jsx';
import Showcase from '../components/Showcase.jsx';
import HomePrices from '../components/HomePrices.jsx';
import HomeNews from '../components/HomeNews.jsx';
import Inquiry from '../components/Inquiry.jsx';
import { site, home, pillars, process } from '../content.js';

export default function Home() {
  return (
    <>
      {/* 1. HERO: heading aur world map */}
      <section className="first">
        <div className="container">
          <WorldMap>
            <h1>{home.heroTitle} <span>{home.heroHighlight}</span></h1>
            <p>{home.heroText}</p>
            <div className="actions">
              <Link to="/commodities" className="btn btn-gold">Explore Commodities</Link>
              <Link to="/contact" className="btn btn-outline-light">Business Inquiry</Link>
            </div>
          </WorldMap>
        </div>
        <div className="horizon">
          <img src="/images/horizon.webp" srcSet="/images/horizon-sm.webp 1300w, /images/horizon.webp 2400w" sizes="(max-width: 760px) 220vw, 100vw" width="2400" height="640" alt="" />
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
      {/* CHALTI HUI COMMODITIES */}
      <CommodityBelt />

      {/* 3. COMPANY PROFILE */}
      <HomeAbout />

      {/* 4. 8 BUSINESS VERTICALS */}
      <section className="section alt trade">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow dark">What We Trade</p>
            <h2>Our Business Verticals</h2>
            <p className="muted">
              Eight specialised divisions supplying the essential commodities that power industry,
              feed populations and build infrastructure worldwide.
            </p>
          </div>

        </div>
        <Showcase />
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
          <ShipRoute />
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

      {/* QUALITY, DOCUMENTS, DELIVERY TERMS */}
      <Assurance />

      {/* INDUSTRIES */}
      <Industries />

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

      {/* SAWAAL-JAWAAB */}
      <Faq />

      {/* 8. BUSINESS INQUIRY */}
      <Inquiry
        label="Business Inquiry"
        title="Looking to buy or supply commodities?"
        text="Share your requirement — product, quantity, destination — and our trading desk will respond promptly."
      >
        <Link to="/contact" className="btn btn-gold">Send an Inquiry</Link>
        <a href={'mailto:' + site.email} className="btn btn-outline-light">{site.email}</a>
      </Inquiry>
    </>
  );
}