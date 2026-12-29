import { Link } from 'react-router-dom';

// Galat link khulne par yeh page dikhega
export default function NotFound() {
  return (
    <section className="coming">
      <div className="container">
        <p className="eyebrow dark">404</p>
        <h2>Page not found</h2>
        <p className="muted">The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn btn-navy">Back to Home</Link>
      </div>
    </section>
  );
}
