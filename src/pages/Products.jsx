import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { verticals, productInfo, img } from '../content.js';

export default function Products() {
  // Kaunsa filter chuna hai: 'all' ya kisi vertical ka id
  const [filter, setFilter] = useState('all');

  // Saare verticals ke products ki ek lambi list banao
  const allProducts = verticals.flatMap((v) =>
    v.products.map((p) => ({ name: p, vertical: v }))
  );

  // Filter lagao
  const shown =
    filter === 'all' ? allProducts : allProducts.filter((p) => p.vertical.id === filter);

  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Our Product Portfolio"
        text="Explore the commodities we source and supply across our eight business verticals."
        image={img('metals')}
      />

      <section className="section">
        <div className="container">
          {/* Filter buttons */}
          <div className="filters">
            <button
              className={filter === 'all' ? 'filter active' : 'filter'}
              onClick={() => setFilter('all')}
            >
              All Products <span>{allProducts.length}</span>
            </button>
            {verticals.map((v) => (
              <button
                key={v.id}
                className={filter === v.id ? 'filter active' : 'filter'}
                onClick={() => setFilter(v.id)}
              >
                {v.title} <span>{v.products.length}</span>
              </button>
            ))}
          </div>

          {/* Product cards */}
          <div className="product-grid">
            {shown.map((p) => (
              <div className="product-card" key={p.name}>
                <Link to={'/commodities#' + p.vertical.id} className="product-cat">
                  {String(p.vertical.no).padStart(2, '0')} · {p.vertical.title}
                </Link>
                <h3>{p.name}</h3>
                <p className="muted">{productInfo[p.name] || p.vertical.text}</p>
                <Link to="/contact" className="product-link">Enquire &rarr;</Link>
              </div>
            ))}
          </div>

          <p className="center muted products-note">
            Specifications, origins and pricing are provided on request.
            Contact our trading desk with your exact requirement.
          </p>
        </div>
      </section>
    </>
  );
}