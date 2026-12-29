import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import ProductCards from '../components/ProductCards.jsx';
import { verticals, img } from '../content.js';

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
          <ProductCards list={shown} />

          <p className="center muted products-note">
            Specifications, origins and pricing are provided on request.
            Contact our trading desk with your exact requirement.
          </p>
        </div>
      </section>
    </>
  );
}