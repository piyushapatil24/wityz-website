import Live from './Live.jsx';
import { img, imgSmall } from '../content.js';

// Photo jo hamesha dheere-dheere chalti hai, upar commodity ke particles
export default function LivePhoto({ name, of = name, at, className = '', sizes = '(max-width: 900px) 100vw, 640px', children }) {
  return (
    <div className={'live-photo ' + className}>
      <img src={img(name)} srcSet={`${imgSmall(name)} 800w, ${img(name)} 1600w`} sizes={sizes} alt="" style={at && { objectPosition: at }} />
      <Live of={of} />
      {children}
    </div>
  );
}
