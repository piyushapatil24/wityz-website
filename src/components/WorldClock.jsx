import { useEffect, useState } from 'react';

// Duniya ke bade business sheheron ka abhi ka asli time. Sheher badalna ho toh yahan badlo.
const CITIES = [
  ['New York', 'America/New_York'], ['London', 'Europe/London'], ['Dubai', 'Asia/Dubai'],
  ['Mumbai', 'Asia/Kolkata'], ['Singapore', 'Asia/Singapore'], ['Shanghai', 'Asia/Shanghai'],
];
const formats = CITIES.map(([, timeZone]) => new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }));

const Sun = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.500" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></svg>;
const Moon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" /></svg>;

export default function WorldClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const list = CITIES.map(([city], i) => {
    const p = Object.fromEntries(formats[i].formatToParts(now).map((x) => [x.type, x.value]));
    const day = p.hour >= 6 && p.hour < 18;
    return (
      <li key={city} className={city === 'Dubai' ? 'hq' : ''}>
        {day ? <Sun /> : <Moon />}
        <span>{city}</span>
        <b>{p.hour}<i>:</i>{p.minute}</b>
        <small>{city === 'Dubai' ? 'HQ' : p.weekday}</small>
      </li>
    );
  });
  // Doosri copy sirf phone par, jahan yeh line chalti rehti hai
  return (
    <div className="clock" role="group" aria-label="Current time in world business cities">
      <div className="clock-track"><ul>{list}</ul><ul aria-hidden="true">{list}</ul></div>
    </div>
  );
}
