import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scroll karne par jo hissa screen par aata hai, woh animate hota hai
const FROM = {
  up: { opacity: 0, translate: '0 56px' },
  left: { opacity: 0, translate: '-70px 0' },
  right: { opacity: 0, translate: '70px 0' },
  photo: { opacity: 0.3, clipPath: 'inset(0 100% 0 0)' },
  earth: { opacity: 0.1, translate: '0 130px' },
  grow: { opacity: 0, scale: '0.94', translate: '0 40px' },
};
const ONE_BY_ONE = '.pillar, .step, .journey li, .grades li, .indus li, .terms dl > div, .faq-list > *, .product-card, .hub-card, .region-card, .vm-card, .value, .timeline-item, .industry, .incoterm, .contact-item, .vgrid > *, .psteps li, .ptypes li, .news-grid > *, .partner-grid > *';
const RULES = [
  ['.inq-earth', 'earth'],
  ['.split-img, .commodity-img, .habout-photo, .pinfo-photo', 'photo'],
  ['.board, .desk, .ptable, .scan, .pprice', 'grow'],
  ['.split > *:not(.split-img):first-child', 'left'],
  ['.split > *:not(.split-img)', 'right'],
  [ONE_BY_ONE, 'up'],
  ['.section-head, .news-head, .assure-text, .faq-head, .habout-facts, .inq-text, .connect-band .container > *, .contact-card, .inquiry-form, .center-actions, .check-list, .product-list, .policy > section, .footer-grid > *', 'up'],
];
const ALL = RULES.map(([q]) => q).join(', ');

export default function Reveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; // phone "kam animation" bole toh sirf fade
    const root = document.getElementById('root');
    const waiting = new Map();
    const done = new WeakSet();

    const io = new IntersectionObserver((list) => {
      for (const e of list) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        waiting.get(e.target)?.play();
        waiting.delete(e.target);
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -9% 0px' });

    const scan = () => {
      for (const el of root.querySelectorAll(ALL)) {
        if (done.has(el)) continue;
        done.add(el);
        // Jo pehle se screen par hai use mat chhedo
        if (el.getBoundingClientRect().top < innerHeight || el.parentElement.closest(ALL)) continue;
        const kind = RULES.find(([q]) => el.matches(q))[1];
        const place = el.matches(ONE_BY_ONE) ? [...el.parentElement.children].indexOf(el) % 4 : 0;
        const to = kind === 'photo' ? { opacity: 1, clipPath: 'inset(0 -20px -20px 0)' } : {};
        const run = el.animate(calm ? [{ opacity: 0 }, {}] : [FROM[kind], to], {
          duration: { earth: 1500, photo: 1100 }[kind] ?? 800, delay: place * 110, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards',
        });
        run.pause();
        waiting.set(el, run);
        io.observe(el);
      }
    };

    scan();
    // Prices aur news thodi der baad load hote hain
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); waiting.forEach((a) => a.cancel()); };
  }, [pathname]);

  return null;
}
