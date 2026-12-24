import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { verticals } from '../content.js';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/commodities', label: 'Our Commodities', dropdown: true },
  { to: '/products', label: 'Products' },
  { to: '/global-network', label: 'Global Network' },
  { to: '/sourcing-supply', label: 'Sourcing & Supply' },
  {
    to: '/partners', label: 'Partners',
    menu: [{ to: '/partners', label: 'Partner With Us' }, { to: '/connect', label: 'Connect a Company' }],
  },
  {
    to: '/market-prices', label: 'Markets',
    menu: [{ to: '/market-prices', label: 'Market Prices' }, { to: '/news', label: 'News' }],
  },
];

const Chevron = () => (
  <svg className="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Page badle toh mobile menu band ho jaye
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="WITYZ Global Commodities — Home">
          {/* Gold logo icon */}
          <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
            <defs>
              <linearGradient id="wityzGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f8e2a0" />
                <stop offset="0.55" stopColor="#d6ad55" />
                <stop offset="1" stopColor="#a8792a" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#wityzGold)" />
            <path d="M1 19c13-9 33-10 46-3l1 4c-15-6-34-5-47 4z" fill="#0b1f3a" />
            <path d="M1 30c13-8 32-9 46-3v4c-15-6-33-5-46 3z" fill="#0b1f3a" />
          </svg>
          <span className="logo">
            <span className="logo-main">WITYZ</span>
            <span className="logo-sub">GLOBAL COMMODITIES</span>
          </span>
        </Link>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map((l) =>
            l.dropdown ? (
              // Our Commodities — hover karne par 8 verticals ka menu
              <div className="nav-drop" key={l.to}>
                <NavLink to={l.to}>
                  {l.label} <Chevron />
                </NavLink>
                <div className="drop-menu">
                  {verticals.map((v) => (
                    <Link key={v.id} to={'/commodities#' + v.id}>{v.title}</Link>
                  ))}
                </div>
              </div>
            ) : l.menu ? (
              // Chhota menu: Partners aur Markets
              <div className="nav-drop" key={l.to}>
                <Link to={l.to} className={l.menu.some((m) => m.to === pathname) ? 'active' : ''}>
                  {l.label} <Chevron />
                </Link>
                <div className="drop-menu keep">
                  {l.menu.map((m) => <Link key={m.to} to={m.to}>{m.label}</Link>)}
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>
                {l.label}
              </NavLink>
            )
          )}

          {/* Language (abhi sirf English) */}
          <span className="lang" title="English">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
            </svg>
            EN <Chevron />
          </span>

          <Link to="/contact" className="btn btn-gold nav-cta">
            Contact Us <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
