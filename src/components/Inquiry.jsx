// Page ke end wala box: neeche raat ki chamakti Earth
export default function Inquiry({ label, title, text, children }) {
  return (
    <section className="inq">
      <div className="container inq-text">
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions">{children}</div>
      </div>
      <img
        className="inq-earth" src="/images/earth.webp" srcSet="/images/earth-sm.webp 1300w, /images/earth.webp 2400w" sizes="(max-width: 760px) 200vw, 100vw"
        width="2400" height="820" alt="" loading="lazy"
      />
    </section>
  );
}
