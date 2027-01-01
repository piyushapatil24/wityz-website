import { useState } from 'react';
import { Link } from 'react-router-dom';
import PriceChart from './PriceChart.jsx';
import PriceChange from './PriceChange.jsx';
import TradingView from './TradingView.jsx';
import { latest, live, money, monthName, quoteLink, ratesFor } from '../prices.js';

const AED = 3.6725; // 1 US dollar = 3.6725 dirham (fixed rate)
const pct = (a, b) => { const c = ((b - a) / a) * 100; return (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c).toFixed(1) + '%'; };
const whole = (v) => Math.round(v).toLocaleString('en-US');

// Commodity ke page ka poora rate section: live rate, graph, mahine ke rate aur calculator
export default function ProductPrices({ name, items }) {
  const { list, own } = ratesFor(name, items);
  const [at, setAt] = useState(0);
  const [qty, setQty] = useState(100);
  const item = list[at] ?? list[0];
  if (!item) return null;

  const rows = item.history;
  const now = latest(item)[1];
  const vals = rows.map((r) => r[1]);
  const facts = [
    ['Last month', money(rows.at(-2)[1])],
    ['One year ago', money(rows[0][1])],
    ['Change in a year', pct(rows[0][1], now)],
    ['12-month high', money(Math.max(...vals))],
    ['12-month low', money(Math.min(...vals))],
    ['12-month average', money(vals.reduce((a, b) => a + b) / vals.length)],
  ];
  const tv = live[name];

  return (
    <section className="section" id="rate">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow dark">Market Rate</p>
          <h2>{own ? `${name} rate today` : `Rates that move ${name}`}</h2>
          <p className="muted">
            {own ? 'International benchmark in US dollars. ' : `We do not have one public benchmark for ${name}, so the price is on request. These related market rates influence it. `}
            Not a WITYZ selling price.
          </p>
        </div>

        {tv && (
          <div className="plive">
            {tv.map(([symbol, unit]) => (
              <div key={symbol}>
                <p><i aria-hidden="true" />Live market, {unit}</p>
                <TradingView widget="single-quote" height={76} config={{ symbol, width: '100%', colorTheme: 'light', isTransparent: true, locale: 'en' }} />
              </div>
            ))}
          </div>
        )}

        <div className="prate">
          <div className="board-main pprice">
            {list.length > 1 && (
              <div className="pprice-tabs">
                {list.map((i, n) => <button key={i.name} aria-pressed={i === item} onClick={() => setAt(n)}>{i.name}</button>)}
              </div>
            )}
            <div className="board-now">
              <h3>{item.name}</h3>
              <p className="board-price">{money(now)} <small>per {item.unit}</small></p>
              <p className="board-chg"><PriceChange item={item} /> vs last month, {monthName(latest(item)[0], 'long')} average</p>
            </div>
            <PriceChart item={item} key={item.name} />
          </div>
          <div className="prate-side">
            <dl className="pquick">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {own ? (
              <div className="pcalc">
                <h3>Value calculator</h3>
                <label>Quantity ({item.unit})
                  <input type="number" min="0" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
                </label>
                <p><b>${whole(qty * now)}</b><span>AED {whole(qty * now * AED)}</span></p>
                <small>{item.name} at the {monthName(latest(item)[0], 'long')} average. For reference only.</small>
                <Link to={quoteLink(name)} className="btn btn-gold">Get a Firm Price</Link>
              </div>
            ) : (
              <div className="pcalc">
                <h3>{name}: price on request</h3>
                <p>The price depends on grade, quantity, packing and destination. Send us these details and our desk will quote you.</p>
                <Link to={quoteLink(name)} className="btn btn-gold">Get a Firm Price</Link>
              </div>
            )}
          </div>
        </div>

        <div className="pmonths" role="region" aria-label="Monthly rates" tabIndex={0}>
          <table>
            <thead><tr><th scope="col">Month</th>{rows.slice(1).map(([m]) => <th scope="col" key={m}>{monthName(m)}</th>)}</tr></thead>
            <tbody>
              <tr><th scope="row">Rate</th>{rows.slice(1).map(([m, v]) => <td key={m}>{money(v)}</td>)}</tr>
              <tr><th scope="row">Change</th>{rows.slice(1).map(([m, v], i) => <td key={m} className={v >= rows[i][1] ? 'up' : 'down'}>{pct(rows[i][1], v)}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p className="pnote">
          Monthly rates: World Bank Commodity Price Data, CC BY 4.0, US dollars per {item.unit}.{tv && ' Live rates: TradingView, may be delayed.'} <Link to="/market-prices">See all market prices</Link>
        </p>
      </div>
    </section>
  );
}
