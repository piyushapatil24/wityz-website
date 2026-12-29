import Live from './Live.jsx';
import CommodityBelt from './CommodityBelt.jsx';

// Har page ke upar wala banner (About, Commodities, Contact...)
export default function PageHeader({ eyebrow, title, text, image }) {
  return (
    <>
    <section className="page-header">
      {image && <div className="page-header-photo" style={{ backgroundImage: `url('${image}')` }} />}
      <div className="page-header-overlay" />
      <Live />
      <div className="container page-header-content">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
    <CommodityBelt />
    </>
  );
}