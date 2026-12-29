import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import CommodityIcon from '../components/CommodityIcon.jsx';
import LivePhoto from '../components/LivePhoto.jsx';
import Inquiry from '../components/Inquiry.jsx';
import { verticals, img } from '../content.js';
import { slug } from '../products.js';

export default function Commodities() {
  const { hash } = useLocation();

  // URL mein #coal jaisa kuch ho toh us section par scroll karo
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <PageHeader
        eyebrow="Our Commodities"
        title="Eight Business Verticals"
        text="A diversified portfolio of essential commodities — sourced from trusted producers and delivered to industrial buyers worldwide."
        image={img('bulk')}
      />

      {/* Quick navigation — 8 buttons */}
      <section className="cat-nav-wrap">
        <div className="container cat-nav">
          {verticals.map((v) => (
            <a key={v.id} href={'#' + v.id}>
              <span>{String(v.no).padStart(2, '0')}</span> {v.title}
            </a>
          ))}
        </div>
      </section>

      {/* Har vertical ka detail section */}
      {verticals.map((v, i) => (
        <section
          key={v.id}
          id={v.id}
          className={i % 2 === 1 ? 'section alt commodity' : 'section commodity'}
        >
          <div className={i % 2 === 1 ? 'container commodity-grid reverse' : 'container commodity-grid'}>
            <LivePhoto name={v.id} className="commodity-img">
              <span className="vcard-no">{String(v.no).padStart(2, '0')}</span>
            </LivePhoto>

            <div>
              <p className="eyebrow dark">{v.tagline}</p>
              <h2>{v.title}</h2>
              <p className="muted">{v.text}</p>

              <h3 className="list-title">Products we supply</h3>
              <ul className="plinks">
                {v.products.map((p) => <li key={p}><Link to={'/products/' + slug(p)}><CommodityIcon name={p} />{p}</Link></li>)}
              </ul>

              <Link to={'/commodities/' + v.id} className="btn btn-navy">Explore {v.title}</Link>
            </div>
          </div>
        </section>
      ))}

      {/* Last mein CTA */}
      <Inquiry
        label={<>Can&rsquo;t find what you need?</>}
        title="We source on request"
        text="Tell us the commodity, specification, quantity and destination — our team will find the right source for you."
      >
        <Link to="/contact" className="btn btn-gold">Send an Inquiry</Link>
      </Inquiry>
    </>
  );
}