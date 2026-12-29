// Har commodity ka apna icon (24x24 line drawing)
const art = {
  oil: <><path d="M12 3c3.6 4.4 6 7.4 6 10.6A6 6 0 0 1 12 20a6 6 0 0 1-6-6.4C6 10.4 8.4 7.4 12 3z" /><path d="M9 14a3 3 0 0 0 3 3" /></>,
  gas: <><path d="M12 3c.6 3.4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.6 2.2-4.8.3 1.5.9 2.3 1.7 2.8C10.2 8.8 10.6 5.6 12 3z" /></>,
  coal: <><path d="M4 18l1.5-5L10 11l4 2.5 1 4.5-2 2H6z" /><path d="M10 11l1-4.5L15.5 5 19 8l1 5-2 4.5-3 .5" /><path d="M14 13.5L19 8M10 11l-1 5" /></>,
  ore: <><path d="M3 19l5.5-9 3 4L15 7l6 12z" /><path d="M8.5 10l.5 5 2.5-1M15 7l.5 6 3 1.5" /></>,
  coil: <><ellipse cx="8" cy="12" rx="4" ry="7" /><ellipse cx="8" cy="12" rx="1.4" ry="2.6" /><path d="M8 5h8c2.2 0 4 3.1 4 7s-1.8 7-4 7H8" /><path d="M12.5 5.2c1.8.8 3 3.5 3 6.8s-1.2 6-3 6.8" /></>,
  bars: <><path d="M8.5 11l1.2-5h4.6l1.2 5z" /><path d="M3 19l1.2-5h5.1l1.2 5zM13.5 19l1.2-5h5.1l1.2 5z" /></>,
  sack: <><path d="M8 7c-2.5 2.5-4 5.5-4 8.5C4 18.5 5.5 20 8 20h8c2.5 0 4-1.5 4-4.5 0-3-1.5-6-4-8.5z" /><path d="M8 7L6.5 4h11L16 7" /><path d="M12 17v-5M12 14c-2 0-3-1-3-2.8 2 0 3 1 3 2.8zM12 13c0-1.6 1-2.6 3-2.6 0 1.7-1 2.6-3 2.6z" /></>,
  grain: <><path d="M12 21V9" /><path d="M12 9c-1.6-1.6-1.6-4 0-6 1.6 2 1.6 4.4 0 6zM12 13.5c-2.6 0-4.3-1.5-4.5-4.2 2.7.1 4.4 1.6 4.5 4.2zM12 13.5c2.6 0 4.3-1.5 4.5-4.2-2.7.1-4.4 1.6-4.5 4.2zM12 18.5c-2.6 0-4.3-1.5-4.5-4.2 2.7.1 4.4 1.6 4.5 4.2zM12 18.5c2.6 0 4.3-1.5 4.5-4.2-2.7.1-4.4 1.6-4.5 4.2z" /></>,
  cubes: <><path d="M12 4l4 2v4.5l-4 2-4-2V6z" /><path d="M8 6l4 2 4-2M12 8v4.5" /><path d="M8 11.5l-4 2V18l4 2 4-2v-4.5M4 13.5l4 2 4-2M8 15.5V20M16 11.5l4 2V18l-4 2-4-2M12 13.5l4 2 4-2M16 15.5V20" /></>,
  beans: <><path d="M4 18C4 10 10 4 19 4c1.5 0 1.5 2 .8 3.5C17 14 12 19.5 6 20c-1.3 0-2-.7-2-2z" /><circle cx="8.5" cy="15.5" r="1.7" /><circle cx="12" cy="11.8" r="1.7" /><circle cx="15.8" cy="8.2" r="1.7" /></>,
};

const rules = [
  [/Crude/, 'oil'], [/Gas|LNG|LPG/, 'gas'], [/Coal/, 'coal'], [/Iron|Raw Materials/, 'ore'], [/Gold|Silver/, 'bars'],
  [/Copper|Alumin|Zinc|Nickel|Steel/, 'coil'], [/Wheat|Corn|Rice|Grain|Agri/, 'grain'], [/Sugar|Cement/, 'cubes'], [/Soybeans/, 'beans'], [/Oil|Petro|Bitumen/, 'oil'],
];

export default function CommodityIcon({ name }) {
  const kind = rules.find(([r]) => r.test(name))?.[1] ?? 'sack';
  return (
    <span className={'cicon k-' + kind} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{art[kind]}</svg>
    </span>
  );
}
