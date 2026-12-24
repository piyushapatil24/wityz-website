import { contact, site } from './content.js';

// Form ka data bhejta hai. rows = [['Company', 'ABC'], ...]
// 'sent' = seedha email chala gayi, 'mail' = visitor ka email app khola
export async function sendForm(subject, rows, replyTo) {
  const filled = rows.filter(([, v]) => v);

  // Web3Forms key nahi hai -> email app kholo
  if (!contact.web3formsKey) {
    const body = filled.map(([k, v]) => `${k}: ${v}`).join('\n');
    window.location.href =
      `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return 'mail';
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...Object.fromEntries(filled),
      access_key: contact.web3formsKey,
      subject,
      from_name: 'WITYZ Website',
      replyto: replyTo,
    }),
  });
  const result = await res.json();
  if (!result.success) throw new Error(result.message);
  return 'sent';
}
