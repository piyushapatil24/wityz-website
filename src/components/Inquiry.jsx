import Earth from './Earth.jsx';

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
      <Earth className="inq-earth" />
    </section>
  );
}
