import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { site, verticals, contact, img } from '../content.js';

export default function Contact() {
  // Form ki halat: 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = useState('idle');
  // Market Prices ke "Get a Quote" se aaye toh commodity pehle se chuni hogi
  const [params] = useSearchParams();
  const asked = params.get('commodity');
  const commodity = verticals.some((v) => v.products.includes(asked)) ? asked : '';

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    // Spam bot ne chhupa hua box bhara ho toh ignore karo
    if (data.botcheck) return;

    // --- Option A: Web3Forms key nahi hai -> email app kholo ---
    if (!contact.web3formsKey) {
      const subject = `Business Inquiry: ${data.commodity} — ${data.company || data.name}`;
      const body =
        `Name: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\n` +
        `Phone: ${data.phone}\nCountry: ${data.country}\nInquiry type: ${data.type}\n` +
        `Commodity: ${data.commodity}\nQuantity: ${data.quantity}\n\n${data.message}`;
      window.location.href =
        `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    // --- Option B: Web3Forms se seedha email bhejo ---
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: contact.web3formsKey,
          subject: `New Business Inquiry — ${data.commodity}`,
          from_name: 'WITYZ Website',
        }),
      });
      const result = await res.json();
      if (!result.success) throw new Error();
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Business Inquiry"
        text="Whether you are looking to buy, supply or partner with us — share your requirement and our trading desk will respond promptly."
        image={img('hero')}
      />

      <section className="section">
        <div className="container contact-grid">
          {/* ===== FORM ===== */}
          <form className="inquiry-form" onSubmit={handleSubmit}>
            <h2>Send an Inquiry</h2>
            <p className="muted">Fields marked * are required.</p>

            {/* Spam se bachne ke liye chhupa hua box */}
            <input type="checkbox" name="botcheck" className="hidden-field" tabIndex="-1" autoComplete="off" />

            <div className="form-row">
              <label>
                Full Name *
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                Company Name
                <input name="company" autoComplete="organization" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Email *
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Phone / WhatsApp
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Country *
                <input name="country" required autoComplete="country-name" />
              </label>
              <label>
                Inquiry Type *
                <select name="type" required defaultValue="">
                  <option value="" disabled>Select…</option>
                  {contact.inquiryTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                Commodity *
                <select name="commodity" required defaultValue={commodity}>
                  <option value="" disabled>Select…</option>
                  {verticals.map((v) => (
                    <optgroup key={v.id} label={v.title}>
                      {v.products.map((p) => <option key={p}>{p}</option>)}
                    </optgroup>
                  ))}
                  <option>Other</option>
                </select>
              </label>
              <label>
                Quantity
                <input name="quantity" placeholder="e.g. 50,000 MT / month" />
              </label>
            </div>

            <label>
              Message *
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Specification, delivery port, timeline, payment terms…"
              />
            </label>

            <button className="btn btn-gold" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Submit Inquiry'}
            </button>

            {status === 'sent' && (
              <p className="form-ok">✓ Thank you! Your inquiry has been sent. Our team will contact you shortly.</p>
            )}
            {status === 'error' && (
              <p className="form-err">Something went wrong. Please email us directly at {site.email}.</p>
            )}
          </form>

          {/* ===== CONTACT DETAILS ===== */}
          <aside className="contact-card">
            <p className="eyebrow">Get in Touch</p>
            <h3>{site.name}</h3>

            <div className="contact-item">
              <span className="contact-label">Email</span>
              <a href={'mailto:' + site.email}>{site.email}</a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Head Office</span>
              <span>{site.address}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Business Hours</span>
              <span>{contact.hours}</span>
            </div>

            <p className="contact-note">
              For faster processing, please include the product specification, quantity,
              destination port and preferred delivery schedule.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}