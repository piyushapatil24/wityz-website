import { useEffect, useRef, useState } from 'react';

// Page ke hisson par seedha jaane ki patti. Upar chipki rehti hai aur batati hai abhi kahan ho
export default function PageTabs({ tabs }) {
  const [on, setOn] = useState(tabs[0][0]);
  const bar = useRef(null);

  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const line = bar.current.getBoundingClientRect().bottom + 40;
      const now = tabs.findLast(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= line);
      setOn((now ?? tabs[0])[0]);
    };
    const ask = () => { frame ||= requestAnimationFrame(look); };
    addEventListener('scroll', ask, { passive: true });
    return () => { removeEventListener('scroll', ask); cancelAnimationFrame(frame); };
  }, [tabs]);

  // Chuna hua button patti ke beech mein lao (page ko mat hilao)
  useEffect(() => {
    const row = bar.current.firstElementChild;
    const a = row.querySelector('[aria-current]');
    row.scrollTo({ left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
  }, [on]);

  return (
    <nav className="ptabs" ref={bar} aria-label="On this page">
      <div className="container">
        {tabs.map(([id, label]) => <a key={id} href={'#' + id} aria-current={id === on ? 'true' : undefined}>{label}</a>)}
      </div>
    </nav>
  );
}
