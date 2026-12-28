import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site, home, verticals, regions, img, imgSmall } from '../content.js';

// Ginti content.js se khud aati hai
const FACTS = [
  [verticals.length, 'Business verticals'],
  [verticals.flatMap((v) => v.products).length, 'Products'],
  [regions.length, 'Trade regions'],
];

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
  return (
    <section className="habout">
      <div className="habout-photo">
        <img src={img('about')} srcSet={`${imgSmall('about')} 800w, ${img('about')} 1600w`} sizes="(max-width: 900px) 100vw, 58vw" alt="Office desk overlooking the Dubai skyline" loading="lazy" />
      </div>
      <div className="container">
        <div className="habout-text">
          <p className="eyebrow dark">About {site.short}</p>
          <h2>{home.aboutTitle}</h2>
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
