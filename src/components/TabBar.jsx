import { NavLink } from 'react-router-dom';

// Phone par neeche fixed menu (app jaisa). Laptop par CSS isse chhupa deta hai
const TABS = [
  ['/', 'Home', 'M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z'],
  ['/products', 'Products', 'M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7zM4.8 7.9 12 12l7.2-4.1M12 12v8.3'],
  ['/contact', 'Inquiry', 'M4 5.5h16v11h-9L6.5 20v-3.5H4zM8 9.5h8M8 12.7h5'],
  ['/market-prices', 'Prices', 'M4 19.5h16M5 15l4.5-5 3.5 3 6-7M15 6h4v4'],
  ['/news', 'News', 'M4 5h12.5v14H6a2 2 0 0 1-2-2zM16.5 9H20v8a2 2 0 0 1-2 2h-1.5M7 8.8h6.500M7 12h6.500M7 15.200h4'],
];

export default function TabBar() {
  return (
    <nav className="tabbar" aria-label="Quick menu">
      {TABS.map(([to, label, d]) => (
        <NavLink key={to} to={to} end={to === '/'}>
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
