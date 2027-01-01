import { useEffect, useState } from 'react';

const WORDS = [['Welcome', 'en'], ['أهلاً وسهلاً', 'ar'], ['स्वागत है', 'hi'], ['欢迎', 'zh'], ['Bienvenue', 'fr'], ['Bienvenidos', 'es'], ['Добро пожаловать', 'ru'], ['Karibu', 'sw'], ['Bem-vindo', 'pt']];

// Alag-alag bhashaon mein "Welcome", har 2 second mein badalta hai
export default function Greeting() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setAt((n) => (n + 1) % WORDS.length), 2000);
    return () => clearInterval(t);
  }, []);
  const [word, lang] = WORDS[at];
  return (
    <div className="greet">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" /></svg>
      <span className="greet-word" aria-hidden="true"><em key={word} lang={lang} dir="auto">{word}</em></span>
      <span>International Commodity Trading</span>
    </div>
  );
}
