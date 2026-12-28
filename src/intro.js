// Homepage khulte hi: website ke upar logo 2 second dikhta hai, phir apne aap ud kar header mein
// jaata hai aur text ek-ek karke aata hai. Overlay index.html mein hai (#intro).
export function playIntro() {
  const root = document.documentElement;
  const box = document.getElementById('intro');
  if (!root.classList.contains('intro') || !box || box.dataset.on) return;
  box.dataset.on = '1';
  const logo = box.querySelector('img');

  const end = () => { box.remove(); root.classList.remove('intro', 'intro-fly'); root.classList.add('intro-done'); };
  setTimeout(() => {
    const to = document.querySelector('.brand img')?.getBoundingClientRect();
    const from = logo.getBoundingClientRect();
    root.classList.replace('intro', 'intro-fly'); // ab text ke animations shuru
    if (!to?.width || !from.width) return end();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) logo.animate(
      { transform: ['none', `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`] },
      { duration: 850, easing: 'cubic-bezier(0.6, 0, 0.2, 1)', fill: 'forwards' },
    );
    setTimeout(end, 860);
  }, Math.max(500, (window.introStart ?? 0) + 2000 - performance.now()));
}
