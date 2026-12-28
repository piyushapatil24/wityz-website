import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { newsCats, pickMixed, timeAgo, useNews } from '../news.js';

const STAY = 6000; // index.css ke .desk-tabs ::after se milta hai

// Homepage ka news section: badi headline khud badalti hai, saath mein upar chalti hui news ki line
export default function HomeNews() {
  const { items } = useNews();
  const [at, setAt] = useState(0);
  const [near, setNear] = useState(false);
  const [hold, setHold] = useState(false);
  const box = useRef(null);
  const mixed = pickMixed(items, 16);
  const lead = mixed.slice(0, 4);
  const feed = mixed.slice(4);
  const ready = lead.length > 0;
  const auto = near && !hold && lead.length > 1;

  useEffect(() => {
    if (!ready) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, [ready]);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setAt((at + 1) % lead.length), STAY);
    return () => clearTimeout(t);
  }, [auto, at, lead.length]);

  if (!ready) return null; // news na mile toh section chhup jata hai
  const top = lead[at];

  return (
    <section className="section alt">
      <div className="container">
        <div className="news-head">
          <div>
            <p className="eyebrow dark">Market Updates</p>
            <h2>Latest Commodity News</h2>
          </div>
          <Link to="/news" className="btn btn-navy">View All News</Link>
        </div>
        <div className={auto ? 'desk auto' : 'desk'} ref={box}>
          <div className="desk-lead" onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}>
            <a href={top.link} target="_blank" rel="noopener noreferrer" key={top.link}>
              <span className="desk-title" aria-label={top.title}>
                {top.title.split(' ').map((w, i) => <span className="word" key={i} aria-hidden="true"><span style={{ '--i': i }}>{w}</span> </span>)}
              </span>
              <span className="desk-meta">{top.source}, {timeAgo(top.date)} <span aria-hidden="true">↗</span></span>
            </a>
            <div className="desk-tabs">
              {lead.map((n, i) => (
                <button key={n.link} aria-pressed={i === at} onClick={() => setAt(i)}>{newsCats[n.cat]}</button>
              ))}
            </div>
          </div>
          {feed.length > 3 && (
            <div className="desk-feed">
              <div className="desk-run" style={{ '--time': feed.length * 5 + 's' }}>
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy > 0}>
                    {feed.map((n) => (
                      <li key={n.link}>
                        <a href={n.link} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}>
                          <small><b>{newsCats[n.cat]}</b>{timeAgo(n.date)}</small>
                          <span>{n.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
