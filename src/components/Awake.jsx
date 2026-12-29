import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Animation sirf us hisse mein chalti hai jo screen ke paas hai (phone smooth rahe, battery bache).
// Baaki sections par "asleep" class lagti hai, CSS unhe rok deta hai.
export default function Awake() {
  const { pathname } = useLocation();
  useEffect(() => {
    const main = document.querySelector('main');
    const io = new IntersectionObserver((list) => {
      list.forEach((e) => e.target.classList.toggle('asleep', !e.isIntersecting));
    }, { rootMargin: '80px' });
    const seen = new Set();
    const watch = () => main.querySelectorAll('section').forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    watch();
    const mo = new MutationObserver(watch); // baad mein aane wale sections (jaise prices)
    mo.observe(main, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}
