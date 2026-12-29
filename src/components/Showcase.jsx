import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import Live from './Live.jsx';
import { verticals, img, imgSmall } from '../content.js';
import { slug } from '../products.js';

const N = verticals.length;
const EACH = 3.4; // har card itne second mein beech se guzarta hai

// 8 business verticals: 3D mein NON-STOP ghoomte cards. Ungli/mouse se bhi ghuma sakte hain
export default function Showcase() {
  const [at, setAt] = useState(0);
  const box = useRef(null);
  const cards = useRef([]);
  const go = useRef({ pos: 0, aim: null, x: null, moved: 0, slow: false, focus: false });

  useEffect(() => {
    const me = go.current;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, near = false, last = 0, shown = 0;

    const place = () => {
      cards.current.forEach((el, i) => {
        if (!el) return; // page badalte waqt
        const d = ((((i - me.pos + N / 2) % N) + N) % N) - N / 2; // beech se kitna door
        const far = Math.abs(d);
        const s = el.style;
        s.transform = calm
          ? `translateX(calc(${d.toFixed(3)} * var(--gap))) scale(${(1 - far * 0.12).toFixed(3)})`
          : `translateX(calc(${d.toFixed(3)} * var(--gap))) translateZ(${(-far * 170).toFixed(1)}px) rotateY(${(-d * 30).toFixed(2)}deg)`;
        s.opacity = Math.max(0, Math.min(1, 3 - far)).toFixed(2);
        s.visibility = far > 2.95 ? 'hidden' : 'visible';
        s.zIndex = 20 - Math.round(far * 4);
        s.setProperty('--far', far.toFixed(3));
      });
      const now = ((Math.round(me.pos) % N) + N) % N;
      if (now !== shown) { shown = now; setAt(now); }
    };
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (me.aim !== null) {
        me.pos += (me.aim - me.pos) * Math.min(1, dt * 7);
        if (Math.abs(me.aim - me.pos) < 0.01) me.aim = null;
      } else if (me.x === null && !me.focus) {
        // Beech mein thoda dheema, par kabhi rukta nahi
        me.pos += (dt / EACH) * (1 - 0.55 * Math.cos(me.pos * 2 * Math.PI)) * 1.18 * (me.slow ? 0.35 : calm ? 0.7 : 1);
      }
      place();
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (near) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    place();
    io.observe(box.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  const turn = (by) => { const me = go.current; me.aim = Math.round(me.aim ?? me.pos) + by; };
  const start = (e) => { Object.assign(go.current, { x: e.clientX, moved: 0, aim: null }); };
  const move = (e) => {
    const me = go.current;
    if (me.x === null) return;
    const by = e.clientX - me.x;
    me.x = e.clientX;
    me.moved += Math.abs(by);
    me.pos -= by / (innerWidth < 900 ? 200 : 300);
  };
  const stop = () => { go.current.x = null; };

  return (
    <section className="orbit" ref={box}>
      <Live />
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
        onPointerEnter={(e) => { go.current.slow = e.pointerType === 'mouse'; }} onPointerLeave={() => { stop(); go.current.slow = false; }}
        onFocus={(e) => { if (e.target.matches(':focus-visible')) { go.current.focus = true; go.current.aim = null; } }} onBlur={() => { go.current.focus = false; }}
      >
        {verticals.map((v, i) => (
          <Link
            key={v.id} ref={(el) => { cards.current[i] = el; }} to={'/commodities/' + v.id} draggable="false"
            className={i === at ? 'orbit-card on' : 'orbit-card'}
            onClick={(e) => { if (go.current.moved > 12) e.preventDefault(); }}
          >
            <img src={imgSmall(v.id)} srcSet={`${imgSmall(v.id)} 800w, ${img(v.id)} 1600w`} sizes="(max-width: 900px) 420px, 700px" alt="" loading="lazy" draggable="false" />
            <b>{v.title}</b>
          </Link>
        ))}
      </div>
      <div className="container orbit-info">
        {verticals.map((v, i) => (
          <div key={v.id} className={i === at ? 'on' : ''}>
            <p>{v.text}</p>
            <ul>
              {v.products.map((p) => (
                <li key={p}><Link to={'/products/' + slug(p)}><CommodityIcon name={p} />{p}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
