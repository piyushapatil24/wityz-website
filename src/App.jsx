import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Commodities from './pages/Commodities.jsx';
import Products from './pages/Products.jsx';
import GlobalNetwork from './pages/GlobalNetwork.jsx';
import SourcingSupply from './pages/SourcingSupply.jsx';
import Partners from './pages/Partners.jsx';
import MarketPrices from './pages/MarketPrices.jsx';
import Connect from './pages/Connect.jsx';
import News from './pages/News.jsx';
import Contact from './pages/Contact.jsx';

// Galat link khulne par yeh page dikhega
function NotFound() {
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

// Har page ka browser tab title (Google SEO ke liye bhi zaroori)
const titles = {
  '/': 'WITYZ Global Commodities | International Commodity Trading, Dubai',
  '/about': 'About Us | WITYZ Global Commodities',
  '/commodities': 'Our Commodities | WITYZ Global Commodities',
  '/products': 'Products | WITYZ Global Commodities',
  '/global-network': 'Global Network | WITYZ Global Commodities',
  '/sourcing-supply': 'Sourcing & Supply | WITYZ Global Commodities',
  '/partners': 'Partners | WITYZ Global Commodities',
  '/connect': 'Connect a Company | WITYZ Global Commodities',
  '/market-prices': 'Commodity Market Prices | WITYZ Global Commodities',
  '/news': 'Commodity News | WITYZ Global Commodities',
  '/contact': 'Contact Us | WITYZ Global Commodities',
};

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Tab ka title badlo
    document.title = titles[pathname] || 'Page Not Found | WITYZ Global Commodities';
    // Naya page upar se shuru ho (#coal jaisa link ho toh wahin rehne do)
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/commodities" element={<Commodities />} />
          <Route path="/products" element={<Products />} />
          <Route path="/global-network" element={<GlobalNetwork />} />
          <Route path="/sourcing-supply" element={<SourcingSupply />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/market-prices" element={<MarketPrices />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}