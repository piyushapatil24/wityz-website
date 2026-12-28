import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CommodityIcon from './CommodityIcon.jsx';
import { verticals, img, imgSmall } from '../content.js';

const names = verticals.flatMap((v) => v.products.filter((p) => !/^Other/.test(p)).map((name) => ({ name, id: v.id })));

// 8 commodities ki photos: ek-ek karke khud khulti hain, mouse le jaane par wahi khulti hai
export default function Showcase() {
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || hold || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setAt((at + 1) % verticals.length), 3600);
    return () => clearTimeout(t);
  }, [seen, hold, at]);

  const row = (copy) => (
    <ul key={copy} aria-hidden={copy > 0}>
      {names.map((n) => (
        <li key={n.name}>
          <Link to={'/commodities#' + n.id} tabIndex={copy ? -1 : undefined}><CommodityIcon name={n.name} />{n.name}</Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <div className="container">
        <div className="showcase" ref={box} onPointerLeave={() => setHold(false)} onBlur={() => setHold(false)}>
          {verticals.map((v, i) => (
            <Link
              key={v.id} to={'/commodities#' + v.id} className={i === at ? 'panel open' : 'panel'}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setAt(i); setHold(true); } }}
              onFocus={() => { setAt(i); setHold(true); }}
            >
              <img src={imgSmall(v.id)} srcSet={`${imgSmall(v.id)} 800w, ${img(v.id)} 1600w`} sizes="(max-width: 900px) 80vw, 700px" alt="" loading="lazy" />
              <span className="panel-side" aria-hidden="true">{v.title}</span>
              <span className="panel-text">
                <b>{v.title}</b>
                <span>{v.text}</span>
                <small>{v.products.join(' · ')}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="names" aria-label="All products">
        <div className="names-track">{[0, 1].map(row)}</div>
      </div>
    </>
  );
}
