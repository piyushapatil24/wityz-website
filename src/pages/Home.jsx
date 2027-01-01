import { Link } from 'react-router-dom';
import WorldMap from '../components/WorldMap.jsx';
import PriceStrip from '../components/PriceStrip.jsx';
import CommodityBelt from '../components/CommodityBelt.jsx';
import Journey from '../components/Journey.jsx';
import QuickQuote from '../components/QuickQuote.jsx';
import ShipRoute from '../components/ShipRoute.jsx';
import Assurance from '../components/Assurance.jsx';
import Industries from '../components/Industries.jsx';
import Faq from '../components/Faq.jsx';
import HomeAbout from '../components/HomeAbout.jsx';
import Showcase from '../components/Showcase.jsx';
import HomePrices from '../components/HomePrices.jsx';
import HomeNews from '../components/HomeNews.jsx';
import Earth from '../components/Earth.jsx';
import Lane from '../components/Lane.jsx';
import Greeting from '../components/Greeting.jsx';
import WorldClock from '../components/WorldClock.jsx';
import Live from '../components/Live.jsx';
import Inquiry from '../components/Inquiry.jsx';
import { site, home, pillars, verticals, regions } from '../content.js';

// Hero ke numbers: content.js ki list se khud gine jaate hain
const FACTS = [
  [verticals.length, 'Business verticals'], [new Set(verticals.flatMap((v) => v.products)).size, 'Commodities'],
  [regions.length, 'World regions'], [4, 'Ways to ship'],
];

export default function Home() {
  return (
    <>
      {/* 1. HERO: heading aur world map */}
      <section className="first">
        <Live />
        <WorldClock />
        <div className="container">
          <WorldMap>
            <Greeting />
            <h1>{home.heroTitle} <span>{home.heroHighlight}</span></h1>
            <p>{home.heroText}</p>
            <div className="actions">
              <Link to="/commodities" className="btn btn-gold">Explore Commodities</Link>
              <Link to="/contact" className="btn btn-outline-light">Business Inquiry</Link>
            </div>
            <ul className="facts">{FACTS.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}</ul>
          </WorldMap>
        </div>
        <Earth className="horizon" />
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
      <CommodityBelt reel />

      {/* 3. COMPANY PROFILE */}
      <HomeAbout />

      {/* 4. 8 BUSINESS VERTICALS */}
      <Showcase />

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
          <Journey />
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
        <Lane />
      </section>

      {/* SAWAAL-JAWAAB */}
      <Faq />

      {/* 8. BUSINESS INQUIRY */}
      <Inquiry
        label="Business Inquiry"
        title="Looking to buy or supply commodities?"
        text="Choose the product, quantity and destination. You can add your details on the next page."
      >
        <QuickQuote />
        <p className="qq-mail">Or write to <a href={'mailto:' + site.email}>{site.email}</a></p>
      </Inquiry>
    </>
  );
}