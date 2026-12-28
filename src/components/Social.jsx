import { social } from '../content.js';

const icons = {
  LinkedIn: <path fill="currentColor" stroke="none" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.55h.06c.53-.95 1.83-1.95 3.76-1.95 4 0 4.75 2.5 4.75 5.8V21h-4v-5.2c0-1.25-.03-2.85-1.8-2.85-1.8 0-2.07 1.35-2.07 2.75V21h-4V9.75Z" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></>,
  Facebook: <path fill="currentColor" stroke="none" d="M13.5 21.5v-8.2h2.8l.45-3.3H13.5V7.9c0-.95.27-1.6 1.65-1.6h1.75V3.35A23 23 0 0 0 14.35 3.2c-2.53 0-4.25 1.55-4.25 4.38V10H7.25v3.3h2.85v8.2h3.4Z" />,
  X: <path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  WhatsApp: <><path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></>,
};

// Jiska link content.js mein khaali hai, woh sirf aapke computer par dikhta hai, live site par nahi
export default function Social() {
  const list = Object.entries(social).filter(([, url]) => url || import.meta.env.DEV);
  if (!list.length) return null;
  return (
    <ul className="social">
      {list.map(([name, url]) => (
        <li key={name}>
          <a href={url || undefined} target="_blank" rel="noopener noreferrer" aria-label={name} title={url ? name : name + ': link abhi baaki hai'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
