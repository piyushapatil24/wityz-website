import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/commodities', label: 'Our Commodities' },
  { to: '/products', label: 'Products' },
  { to: '/global-network', label: 'Global Network' },
  { to: '/sourcing-supply', label: 'Sourcing & Supply' },
  { to: '/partners', label: 'Partners' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Page badle toh mobile menu band ho jaye
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="logo" aria-label="WITYZ Global Commodities — Home">
          <span className="logo-main">WITYZ</span>
          <span className="logo-sub">GLOBAL COMMODITIES</span>
        </Link>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-gold">Contact Us</Link>
        </nav>
      </div>
    </header>
  );
}