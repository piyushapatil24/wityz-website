import { newsCats, newsImg, timeAgo } from '../news.js';

// variant: 'big' (photo ke upar text), 'row' (chhoti photo side mein), 'card' (sirf text)
export default function NewsCard({ item, variant = 'card' }) {
  return (
    <a className={'news-' + variant} href={item.link} target="_blank" rel="noopener noreferrer">
      {variant !== 'card' && <span className="news-img" style={{ backgroundImage: newsImg(item.cat) }} />}
      <span className="news-body">
        <span className="news-cat">{newsCats[item.cat]}</span>
        <span className="news-title">{item.title}</span>
        <span className="news-meta">
          {item.source} · {timeAgo(item.date)} <span aria-hidden="true">↗</span>
        </span>
      </span>
    </a>
  );
}
