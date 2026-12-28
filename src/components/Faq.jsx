import { Link } from 'react-router-dom';
import { faq } from '../content.js';

export default function Faq() {
  return (
    <section className="section faq">
      <div className="container">
        <div className="faq-head">
          <p className="eyebrow dark">Questions</p>
          <h2>Before you get in touch</h2>
          <p className="muted">Short answers to what buyers and suppliers usually need to know first.</p>
          <Link to="/contact" className="btn btn-navy">Ask Us Directly</Link>
        </div>
        <div className="faq-list">
          {faq.map((f, i) => (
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
