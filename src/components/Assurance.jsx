import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { sourcing, img, imgSmall } from '../content.js';

// Ship ki photo par checking: [naam, left %, top %]
const SPOTS = [['Origin', 9, 13], ['Quality', 30, 39], ['Quantity', 47, 64], ['Shipping papers', 50, 19]];

// Quality checks ki list, saath mein ship ki photo jis par ek-ek check hota jaata hai
export default function Assurance() {
  const box = useRef(null);
  const [seen, setSeen] = useState(false);
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(0);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { setOn(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.25 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || calm) return;
    const last = SPOTS.length + 1;
    const t = setTimeout(() => setStep(step === last ? 0 : step + 1), step === last ? 3200 : 1000);
    return () => clearTimeout(t);
  }, [on, calm, step]);
  const done = calm ? SPOTS.length : step;

  return (
    <section className={seen ? 'section assure seen' : 'section assure'} ref={box}>
      <div className="container">
        <div className="assure-grid">
          <div className="assure-text">
            <p className="eyebrow dark">Quality &amp; Compliance</p>
            <h2>Checked and documented at every step</h2>
            <ul>
              {sourcing.quality.map((q, i) => (
                <li key={q} style={{ '--i': i }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" /><path d="M7 12.500l3.500 3.500L17.500 8.500" pathLength="1" /></svg>
                  {q}
                </li>
              ))}
            </ul>
            <Link to="/sourcing-supply" className="btn btn-navy">See How We Supply</Link>
          </div>
          <div className="scan" aria-hidden="true">
            <img src={img('bulk')} srcSet={`${imgSmall('bulk')} 800w, ${img('bulk')} 1600w`} sizes="(max-width: 900px) 130vw, 860px" alt="" loading="lazy" />
            {!calm && <span className={step ? 'scan-beam go' : 'scan-beam'} style={{ '--x': Math.min(step / (SPOTS.length + 1), 1) }} />}
            {SPOTS.map(([name, left, top], i) => (
              <span key={name} className={i < done ? 'scan-spot ok' : 'scan-spot'} style={{ left: left + '%', top: top + '%' }}>
                <svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500" pathLength="1" /></svg>{name}
              </span>
            ))}
          </div>
        </div>
        <div className="terms">
          <h3>Delivery terms</h3>
          <dl>{sourcing.shippingTerms.map((t) => <div key={t.code}><dt>{t.code}</dt><dd>{t.name}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
