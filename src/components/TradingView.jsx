import { useEffect, useRef } from 'react';

// TradingView ka free widget. Unka naam/link hatana allowed nahi hai.
export default function TradingView({ widget, config, height, link = 'https://www.tradingview.com/' }) {
  const box = useRef(null);
  const json = JSON.stringify(config);

  useEffect(() => {
    const el = box.current;
    const load = () => {
      const s = document.createElement('script');
      s.src = `https://s3.tradingview.com/external-embedding/embed-widget-${widget}.js`;
      s.async = true;
      s.textContent = json;
      const inner = document.createElement('div');
      inner.className = 'tradingview-widget-container__widget';
      el.replaceChildren(inner, s);
    };
    // Screen ke paas aane par hi load ho, taaki website fast khule
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { seen.disconnect(); load(); }
    }, { rootMargin: '300px' });
    seen.observe(el);
    return () => { seen.disconnect(); el.replaceChildren(); };
  }, [widget, json]);

  return (
    <div className="tv">
      {/* Height bahar wale box par: TradingView andar wale ki height badal deta hai */}
      <div style={{ height }}>
        <div className="tradingview-widget-container" ref={box} style={{ height: '100%' }} />
      </div>
      <a className="tv-credit" href={link} rel="noopener noreferrer nofollow" target="_blank">Live prices by TradingView</a>
    </div>
  );
}
