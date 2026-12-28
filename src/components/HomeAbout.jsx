import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site, home, verticals, regions, img, imgSmall } from '../content.js';

// Ginti content.js se khud aati hai
const FACTS = [
  [verticals.length, 'Business verticals'],
  [verticals.flatMap((v) => v.products).length, 'Products'],
  [regions.length, 'Trade regions'],
];

const SLIDES = [['about', 'Based in Dubai'], ['hero', 'Shipping worldwide'], ['metals', 'Eight commodity verticals']];

// Badalti hui photos
function Slides() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setAt((n) => (n + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="habout-photo">
      {SLIDES.map(([name, text], i) => (
        <div key={name} className={i === at ? 'slide on' : i === (at + SLIDES.length - 1) % SLIDES.length ? 'slide was' : 'slide'} aria-hidden={i !== at}>
          <img src={img(name)} srcSet={`${imgSmall(name)} 800w, ${img(name)} 1600w`} sizes="(max-width: 900px) 100vw, 75vw" alt={i ? '' : 'Office desk overlooking the Dubai skyline'} loading="lazy" />
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}

// Screen par aate hi 0 se number tak ginta hai
function Count({ to }) {
  const [n, setN] = useState(to);
  const el = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, Math.max(0, now - start) / 1500);
        setN(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <dd ref={el}>{n}</dd>;
}

export default function HomeAbout() {
  const box = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <section className={seen ? 'habout seen' : 'habout'} ref={box}>
      <Slides />
      <div className="container">
        <div className="habout-text">
          <p className="eyebrow dark">About {site.short}</p>
          <h2 aria-label={home.aboutTitle}>{home.aboutTitle.split(' ').map((w, i) => <span className="word" key={i} aria-hidden="true"><span style={{ '--i': i }}>{w}</span> </span>)}</h2>
          {home.aboutText.map((t) => <p className="muted" key={t}>{t}</p>)}
          <Link to="/about" className="btn btn-navy">Company Profile</Link>
        </div>
        <dl className="habout-facts">
          {FACTS.map(([n, label]) => <div key={label}><dt>{label}</dt><Count to={n} /></div>)}
        </dl>
      </div>
    </section>
  );
}
