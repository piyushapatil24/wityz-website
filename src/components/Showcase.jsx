import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import { quoteLink } from '../prices.js';
import { verticals, img, imgSmall } from '../content.js';

const STAY = 6000; // index.css ke .vert-tab ::after se milta hai

// 8 business verticals: badi photo khud badalti hai, neeche ki chhoti photo par click karke bhi chun sakte hain
export default function Showcase() {
  const [{ at, was }, setAt] = useState({ at: 0, was: null });
  const [seen, setSeen] = useState(false);
  const [near, setNear] = useState(false);
  const [hold, setHold] = useState(false);
  const [picked, setPicked] = useState(false); // khud chuna toh apne aap badalna band
  const box = useRef(null);
  const tabs = useRef(null);
  const next = (at + 1) % verticals.length;
  const auto = near && !hold && !picked;
  const open = (i) => setAt((s) => (s.at === i ? s : { at: i, was: s.at }));

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.25 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setAt({ at: next, was: at }), STAY);
    return () => clearTimeout(t);
  }, [auto, at, next]);

  // Phone par chuni hui chhoti photo saamne rahe
  useEffect(() => {
    const row = tabs.current;
    const tab = row.children[at];
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [at]);

  return (
    <section className={'verts' + (seen ? ' seen' : '') + (auto ? ' auto' : '')} ref={box}>
      <div className="verts-photos" aria-hidden="true">
        {verticals.map((v, i) => (i === at || i === was || (seen && i === next)) && (
          <div key={v.id} className={i === at ? 'on' : i === was ? 'was' : ''} style={{ backgroundImage: `url('${imgSmall(v.id)}')` }}>
            <img src={img(v.id)} alt="" loading="lazy" />
          </div>
        ))}
      </div>
      <div className="container">
        <div className="verts-head">
          <p className="eyebrow">What We Trade</p>
          <h2>Our Business Verticals</h2>
        </div>
        <div className="verts-stage">
          {verticals.map((v, i) => (
            <div key={v.id} className={i === at ? 'vert on' : 'vert'}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <ul>
                {v.products.map((p) => (
                  <li key={p}><Link to={quoteLink(p)} aria-label={'Get a quote for ' + p}><CommodityIcon name={p} />{p}</Link></li>
                ))}
              </ul>
              <Link to={'/commodities#' + v.id} className="btn btn-gold">Explore {v.title}</Link>
            </div>
          ))}
        </div>
        <div
          className="verts-tabs" ref={tabs}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}
        >
          {verticals.map((v, i) => (
            <button key={v.id} className="vert-tab" aria-pressed={i === at} onClick={() => { open(i); setPicked(true); }}>
              <img src={imgSmall(v.id)} alt="" loading="lazy" />
              <span>{v.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
