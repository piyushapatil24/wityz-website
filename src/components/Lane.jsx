// Truck, train aur plane: hamesha chalte rehte hain (sirf sajawat)
export default function Lane() {
  return (
    <div className="lane" aria-hidden="true">
      <div className="lane-run plane"><svg viewBox="0 0 64 28" width="74" height="32"><path d="M4 4h6l7 8h30c8 0 13 3 13 5s-5 4-13 4H16C9 21 6 15 4 4z" fill="#0b1f3a" /><path d="M34 16 20 27h7l17-11z" fill="#c9a24b" /><path d="M46 14h6" stroke="#fff" strokeWidth="2" /></svg></div>
      <div className="lane-run truck"><svg viewBox="0 0 92 36" width="92" height="36"><rect y="3" width="60" height="24" rx="2" fill="#c9a24b" /><path d="M12 3v24M24 3v24M36 3v24M48 3v24" stroke="#a9813a" /><path d="M63 9h14l11 10v8H63z" fill="#0b1f3a" /><path d="M75 12v7h9z" fill="#cfe0f5" /><g fill="#0b1f3a" stroke="#fff" strokeWidth="2.500"><circle cx="13" cy="29" r="5" /><circle cx="26" cy="29" r="5" /><circle cx="76" cy="29" r="5" /></g></svg></div>
      <div className="lane-run train"><svg viewBox="0 0 176 32" width="176" height="32">{[0, 42, 84].map((x) => <g key={x}><rect x={x} y="7" width="38" height="17" rx="2" fill={x === 42 ? '#c9a24b' : '#5b8fd0'} /><path d={`M${x + 38} 22h4`} stroke="#0b1f3a" strokeWidth="2" /><circle cx={x + 9} cy="27" r="4" fill="#0b1f3a" /><circle cx={x + 29} cy="27" r="4" fill="#0b1f3a" /></g>)}<path d="M126 4h28c10 0 18 9 20 20h-48z" fill="#0b1f3a" /><path d="M152 8c7 1 11 5 14 9h-14z" fill="#cfe0f5" /><circle cx="137" cy="27" r="4" fill="#c9a24b" /><circle cx="161" cy="27" r="4" fill="#c9a24b" /></svg></div>
    </div>
  );
}
