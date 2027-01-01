import LivePhoto from './LivePhoto.jsx';
import { process } from '../content.js';

// Har kadam ki photo, process ke order mein: [photo, kaunsa hissa dikhe]
const PHOTOS = [['metals', '50% 50%'], ['agriculture', '60% 60%'], ['bulk', '45% 60%'], ['hero', '70% 50%']];

// Supply chain ke 4 kadam, photo ke saath. Phone par ungli se side mein chalte hain
export default function Journey() {
  return (
    <ol className="journey">
      {process.map((s, i) => (
        <li key={s.title}>
          <LivePhoto name={PHOTOS[i][0]} at={PHOTOS[i][1]} sizes="(max-width: 640px) 80vw, 340px" />
          <div>
            <b>{i + 1}</b>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
