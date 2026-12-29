import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { verticals, img } from '../content.js';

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
          <img src={img('logo-white')} width="800" height="263" alt="" />
        </Link>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <i /><i /><i />
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {links.map((l) =>
            l.dropdown ? (
              // Our Commodities — hover karne par 8 verticals ka menu
              <div className="nav-drop" key={l.to}>
                <NavLink to={l.to}>
                  {l.label} <Chevron />
                </NavLink>
                <div className="drop-menu">
                  {verticals.map((v) => (
                    <Link key={v.id} to={'/commodities/' + v.id}>{v.title}</Link>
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
