import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verticals } from '../content.js';
import { latest, money, monthName, quoteLink, ratesFor, usePrices } from '../prices.js';

// Homepage ka chhota form: commodity chuno, market rate dekho, phir poora form khulta hai
export default function QuickQuote() {
  const go = useNavigate();
  const { items } = usePrices();
  const [name, setName] = useState('Crude Oil');
  const { own, list } = ratesFor(name, items);
  const top = list[0];

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    go(quoteLink(name, f.get('quantity'), f.get('to')));
  };

  return (
    <form className="qq" onSubmit={send}>
      <label>Commodity
        <select value={name} onChange={(e) => setName(e.target.value)}>
          {verticals.map((v) => <optgroup key={v.id} label={v.title}>{v.products.map((p) => <option key={p}>{p}</option>)}</optgroup>)}
        </select>
      </label>
      <label>Quantity<input name="quantity" placeholder="e.g. 5,000 tonnes" autoComplete="off" /></label>
      <label>Destination<input name="to" placeholder="Port or city" autoComplete="off" /></label>
      <button className="btn btn-gold">Get a Quote</button>
      {top && (
        <p aria-live="polite">
          {own ? 'Market benchmark' : `${name}: price on request. Related benchmark`}, {top.name}: <b>{money(latest(top)[1])}</b> per {top.unit}, {monthName(latest(top)[0], 'long')} average
        </p>
      )}
    </form>
  );
}
