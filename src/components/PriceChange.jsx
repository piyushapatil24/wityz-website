import { change } from '../prices.js';

export default function PriceChange({ item }) {
  const c = change(item);
  const flat = Math.abs(c) < 0.05;
  const dir = flat ? 'flat' : c > 0 ? 'up' : 'down';
  return (
    <span className={'chg ' + dir}>
      <span aria-hidden="true">{{ flat: '•', up: '▲', down: '▼' }[dir]}</span> {flat ? '' : c > 0 ? '+' : '−'}{Math.abs(c).toFixed(1)}%
    </span>
  );
}
