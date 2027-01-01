import { Link } from 'react-router-dom';
import { faq } from '../content.js';

// Product page apne sawaal deta hai, warna content.js wale
export default function Faq({ list = faq, title = 'Before you get in touch', to = '/contact' }) {
  return (
    <section className="section faq">
      <div className="container">
        <div className="faq-head">
          <p className="eyebrow dark">Questions</p>
          <h2>{title}</h2>
          <p className="muted">Short answers to what buyers and suppliers usually need to know first.</p>
          <Link to={to} className="btn btn-navy">Ask Us Directly</Link>
        </div>
        <div className="faq-list">
          {list.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
