import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';

// Jo pages abhi nahi bane, unke liye temporary page
function ComingSoon() {
  return (
    <section className="coming">
      <div className="container">
        <h2>Coming soon</h2>
        <p className="muted">This page is being prepared.</p>
        <Link to="/" className="btn btn-navy">Back to Home</Link>
      </div>
    </section>
  );
}

export default function App() {
  const { pathname } = useLocation();

  // Naya page khule toh upar se shuru ho
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}