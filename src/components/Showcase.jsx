import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import { quoteLink } from '../prices.js';
import { verticals, img, imgSmall } from '../content.js';

const N = verticals.length;
const STAY = 3400;

// 8 business verticals: 3D mein ghoomte hue cards. Khud ghoomte hain, ungli/mouse se bhi ghuma sakte hain
export default function Showcase() {
  const [at, setAt] = useState(0);
  const [near, setNear] = useState(false);
  const [hold, setHold] = useState(false);
  const box = useRef(null);
  const drag = useRef({ x: null, moved: false });
  const turn = (by) => setAt((n) => (n + by + N) % N);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.25 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || hold) return;
    const t = setTimeout(() => setAt((at + 1) % N), STAY);
    return () => clearTimeout(t);
  }, [near, hold, at]);

  const start = (e) => { drag.current = { x: e.clientX, moved: false }; };
  const move = (e) => {
    const d = drag.current;
    if (d.x === null || Math.abs(e.clientX - d.x) < 45) return;
    turn(e.clientX < d.x ? 1 : -1);
    drag.current = { x: null, moved: true };
  };
  const stop = () => { drag.current.x = null; };

  return (
    <section className="orbit" ref={box}>
      <div className="container orbit-head">
        <div>
          <p className="eyebrow">What We Trade</p>
          <h2>Our Business Verticals</h2>
        </div>
        <div className="orbit-arrows">
          <button aria-label="Previous vertical" onClick={() => turn(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button aria-label="Next vertical" onClick={() => turn(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <div
        className="orbit-stage"
        onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => { stop(); setHold(false); }}
      >
        {verticals.map((v, i) => {
          const d = ((i - at + N + 3) % N) - 3; // beech wale card se kitna door: -3 ... 4
          const far = Math.abs(d);
          return (
            <Link
              key={v.id} to={'/commodities#' + v.id} draggable="false"
              className={'orbit-card' + (d === 0 ? ' on' : far > 2 ? ' away' : d > 0 ? ' right' : '')}
              style={{ '--d': d, '--far': far, zIndex: 9 - far }}
              tabIndex={far > 2 ? -1 : undefined} aria-hidden={far > 2}
              onClick={(e) => { if (drag.current.moved || d !== 0) e.preventDefault(); if (!drag.current.moved && d !== 0) setAt(i); drag.current.moved = false; }}
            >
              <img src={imgSmall(v.id)} srcSet={`${imgSmall(v.id)} 800w, ${img(v.id)} 1600w`} sizes="(max-width: 900px) 420px, 700px" alt="" loading="lazy" draggable="false" />
              <b>{v.title}</b>
            </Link>
          );
        })}
      </div>
      <div className="container orbit-info">
        {verticals.map((v, i) => (
          <div key={v.id} className={i === at ? 'on' : ''}>
            <p>{v.text}</p>
            <ul>
              {v.products.map((p) => (
                <li key={p}><Link to={quoteLink(p)} aria-label={'Get a quote for ' + p}><CommodityIcon name={p} />{p}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
