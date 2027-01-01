import { useState } from 'react';

// Phone par band/khulne wala hissa, bade screen par hamesha khula
export default function Fold({ title, open = false, children }) {
  const [wide] = useState(() => matchMedia('(min-width: 641px)').matches);
  return (
    <details className="fold" open={wide || open}>
      <summary><h3>{title}</h3></summary>
      <div>{children}</div>
    </details>
  );
}
