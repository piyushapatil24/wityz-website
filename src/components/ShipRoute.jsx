// Supply chain ke steps ke upar chalta hua cargo ship (sirf sajawat)
const BOXES = [
  [22, 14, '#c9a24b'], [35, 14, '#e8edf5'], [48, 14, '#5b8fd0'], [61, 14, '#c9a24b'], [74, 14, '#e8edf5'],
  [22, 6, '#5b8fd0'], [35, 6, '#c9a24b'], [48, 6, '#e8edf5'], [61, 6, '#5b8fd0'],
];

export default function ShipRoute() {
  return (
    <div className="ship-route" aria-hidden="true">
      <div className="ship-run">
        <svg viewBox="0 0 110 40" width="110" height="40">
          <path d="M6 22V5h10v17z" fill="#fff" />
          <path d="M8 8h6M8 12h6" stroke="#0b1f3a" strokeWidth="2" />
          {BOXES.map(([x, y, c]) => <rect key={x + '-' + y} x={x} y={y} width="12" height="7" rx="0.8" fill={c} />)}
          <path d="M2 22h106l-9 16H9z" fill="#c9a24b" />
          <path d="M5 29h99" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
