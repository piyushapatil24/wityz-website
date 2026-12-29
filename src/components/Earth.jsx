import { useEffect, useRef, useState } from 'react';
import { spin } from '../globe.js';

// Non-stop ghoomti Earth. full = poora gola; warna neeche se nikalti hui Earth.
// Jo phone 3D na chala paye wahan purani Earth photo dikhti hai.
export default function Earth({ className = '', full = false }) {
  const box = useRef(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    if (flat) return;
    return spin(box.current, { full, fail: () => setFlat(true) });
  }, [flat, full]);

  return (
    <div className={`earth ${full ? 'earth-full' : ''} ${className}`} ref={box} aria-hidden="true">
      {flat && <img src="/images/earth.webp" srcSet="/images/earth-sm.webp 1300w, /images/earth.webp 2400w" sizes="100vw" alt="" />}
    </div>
  );
}
