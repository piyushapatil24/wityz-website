import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import TradingView from '../components/TradingView.jsx';
import CommodityIcon from '../components/CommodityIcon.jsx';
import PriceChange from '../components/PriceChange.jsx';
import { latest, money, monthName, onRequest, priceCats, quoteLink, usePrices } from '../prices.js';
import { img } from '../content.js';

const liveChart = {
  symbols: [
    ['Brent Crude', 'TVC:UKOIL|1D'], ['Natural Gas', 'CAPITALCOM:NATURALGAS|1D'], ['Gold', 'TVC:GOLD|1D'],
    ['Copper', 'CAPITALCOM:COPPER|1D'], ['Aluminium', 'PEPPERSTONE:ALUMINIUM|1D'], ['Wheat', 'PEPPERSTONE:WHEAT|1D'],
    ['Sugar', 'PEPPERSTONE:SUGAR|1D'],
  ],
  chartOnly: false, width: '100%', height: '100%', locale: 'en', colorTheme: 'light', autosize: true,
  showVolume: false, showMA: false, hideDateRanges: false, hideMarketStatus: false, hideSymbolLogo: true,
  scalePosition: 'right', scaleMode: 'Normal', fontFamily: 'Roboto, sans-serif', fontSize: '12',
  noTimeScale: false, valuesTracking: '1', changeMode: 'price-and-percent', chartType: 'area',
  lineColor: '#a8792a', topColor: 'rgba(201, 162, 75, 0.25)', bottomColor: 'rgba(201, 162, 75, 0)', lineWidth: 2,
  dateRanges: ['1d|1', '1m|30', '3m|60', '12m|1D', '60m|1W'],
};

export default function MarketPrices() {
  const { status, items, month } = usePrices();
  const [cat, setCat] = useState('all');
  const groups = Object.keys(priceCats).filter((c) => cat === 'all' || c === cat);

  return (
    <>
      <PageHeader
        eyebrow="Markets"
        title="Commodity Market Prices"
        text="Follow international benchmark prices for the commodities we trade, then ask our desk for a firm offer."
        image={img('energy')}
      />

      <section className="section">
        <div className="container">
          <h2>Live Market Chart</h2>
          <TradingView widget="symbol-overview" config={liveChart} height={460} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Monthly Benchmark Prices</h2>
          {status === 'loading' && <p className="muted">Loading prices…</p>}
          {status === 'error' && <p className="muted">Prices are not available right now. Please check back soon.</p>}
          {items.length > 0 && (
            <>
              <p className="muted price-sub">
                {monthName(month, 'long')} average in US dollars, compared with the month before.
              </p>
              <div className="news-tabs price-tabs">
                <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
                {Object.entries(priceCats).map(([c, label]) => (
                  <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{label}</button>
                ))}
              </div>
              <table className="ptable">
                <thead>
                  <tr><th>Commodity</th><th>Price</th><th>Change</th><th className="wide">12-month range</th><th><span className="sr">Inquiry</span></th></tr>
                </thead>
                {groups.map((c) => (
                  <tbody key={c}>
                    <tr className="ptable-cat"><th colSpan="5" scope="rowgroup">{priceCats[c]}</th></tr>
                    {items.filter((i) => i.cat === c).map((i) => {
                      const vals = i.history.slice(-12).map((h) => h[1]);
                      return (
                        <tr key={i.name}>
                          <td className="ptable-name"><CommodityIcon name={i.name} />{i.name}</td>
                          <td className="ptable-num"><b>{money(latest(i)[1])}</b> <small>per {i.unit}</small></td>
                          <td><PriceChange item={i} /></td>
                          <td className="wide">{money(Math.min(...vals))} to {money(Math.max(...vals))}</td>
                          <td className="ptable-cta"><Link to={quoteLink(i.product)} aria-label={'Get a quote for ' + i.name}>Get a Quote</Link></td>
                        </tr>
                      );
                    })}
                  </tbody>
                ))}
              </table>
            </>
          )}
          <h3 className="req-title">Price on Request</h3>
          <div className="req">
            {onRequest.map((p) => <Link key={p} to={quoteLink(p)}>{p} <span aria-hidden="true">→</span></Link>)}
          </div>
          <p className="price-note">
            All prices on this page are international market benchmarks shown for reference. They are not offers or
            selling prices of WITYZ Global Commodities, and live prices may be delayed. Monthly data: World Bank Commodity
            Price Data (The Pink Sheet), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>;
            sugar converted from kilograms to tonnes.
          </p>
        </div>
      </section>
    </>
  );
}
