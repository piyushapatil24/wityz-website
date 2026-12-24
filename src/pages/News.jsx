import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import NewsCard from '../components/NewsCard.jsx';
import { newsCats, timeAgo, useNews } from '../news.js';
import { img } from '../content.js';

const STEP = 11; // 1 badi + 10 chhoti news

export default function News() {
  const { status, items, updated } = useNews();
  const [cat, setCat] = useState('all');
  const [show, setShow] = useState(STEP);

  const list = cat === 'all' ? items : items.filter((n) => n.cat === cat);
  const tabs = Object.keys(newsCats).filter((c) => items.some((n) => n.cat === c));
  const choose = (c) => { setCat(c); setShow(STEP); };

  return (
    <>
      <PageHeader
        eyebrow="Market Updates"
        title="Commodity News"
        text="The latest headlines on energy, metals, agriculture, construction materials and global trade."
        image={img('bulk')}
      />
      <section className="section alt news-page">
        <div className="container">
          {status === 'loading' && <p className="muted">Loading the latest news…</p>}
          {status !== 'loading' && !items.length && (
            <p className="muted">News is not available right now. Please check back soon.</p>
          )}
          {items.length > 0 && (
            <>
              <div className="news-bar">
                <div className="news-tabs">
                  <button aria-pressed={cat === 'all'} onClick={() => choose('all')}>All</button>
                  {tabs.map((c) => (
                    <button key={c} aria-pressed={cat === c} onClick={() => choose(c)}>{newsCats[c]}</button>
                  ))}
                </div>
                <p className="news-live"><i /> Updated {timeAgo(updated).toLowerCase()}</p>
              </div>
              <div className="news-grid">
                {list.slice(0, show).map((n, i) => (
                  <NewsCard item={n} variant={i === 0 ? 'big' : 'card'} key={n.link} />
                ))}
              </div>
              {list.length > show && (
                <div className="center-actions">
                  <button className="btn btn-navy" onClick={() => setShow(show + STEP)}>Load More</button>
                </div>
              )}
              <p className="news-note">
                Headlines belong to their publishers and open on the publisher&apos;s website. They are shown for
                general information only and are not trading advice or the views of WITYZ Global Commodities.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
