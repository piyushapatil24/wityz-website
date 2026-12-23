// Har page ke upar wala banner (About, Commodities, Contact...)
export default function PageHeader({ eyebrow, title, text, image }) {
  return (
    <section className="page-header" style={image ? { backgroundImage: `url('${image}')` } : undefined}>
      <div className="page-header-overlay" />
      <div className="container page-header-content">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}