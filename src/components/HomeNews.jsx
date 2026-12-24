import { Link } from 'react-router-dom';
import NewsCard from './NewsCard.jsx';
import { pickMixed, timeAgo, useNews } from '../news.js';

// Homepage ka news section: 1 badi news + 4 chhoti
export default function HomeNews() {
  const { items, updated } = useNews();
  if (!items.length) return null; // news na mile toh section chhup jata hai
  const [top, ...rest] = pickMixed(items, 5);

  return (
    <section className="section alt">
      <div className="container">
        <div className="news-head">
          <div>
            <p className="eyebrow dark">Market Updates</p>
            <h2>Latest Commodity News</h2>
            <p className="news-live"><i /> Updated {timeAgo(updated).toLowerCase()}</p>
          </div>
          <Link to="/news" className="btn btn-navy">View All News</Link>
        </div>
        <div className="news-home">
          <NewsCard item={top} variant="big" />
          <div className="news-rows">
            {rest.map((n) => <NewsCard item={n} variant="row" key={n.link} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
