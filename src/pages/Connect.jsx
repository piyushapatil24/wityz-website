import { useRef, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { connect, img, site, verticals } from '../content.js';
import { sendForm } from '../sendForm.js';

const icons = {
  Sea: <path d="M3 14l1.5 5h15l1.5-5zM6 14V9h12v5M9 9V5h6v4M2 21.5c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" />,
  Air: <path d="M10.5 13.5L3 11.5l1.5-1.5 7.5.5 4.5-4.5c1-1 2.8-1.5 3.5-.8s.2 2.5-.8 3.5L14.7 13l.5 7.5-1.5 1.5-2-7.5-3 3 .3 2.2-1 1-1.5-3-3-1.5 1-1 2.2.3z" />,
  Road: <path d="M2 6h12v11H2zM14 10h4l4 4v3h-8M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15.5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />,
  Rail: <path d="M6 4h12a1.5 1.5 0 0 1 1.5 1.5V15a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V5.5A1.5 1.5 0 0 1 6 4zM4.5 11h15M12 4v7M8 14h.01M16 14h.01M8 17l-3 4M16 17l3 4M6.5 19.5h11" />,
  'Not sure': <path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />,
};

const steps = ['Your Company', 'Who to Connect', 'Transport', 'Review'];

// Review aur email mein yahi list jaati hai: [form ka naam, dikhne wala naam, step]
const fields = [
  ['company', 'Company', 0], ['business', 'Business type', 0], ['country', 'Country', 0], ['city', 'City', 0],
  ['license', 'Trade licence no.', 0], ['website', 'Website', 0], ['person', 'Contact person', 0],
  ['position', 'Position', 0], ['email', 'Email', 0], ['phone', 'Phone / WhatsApp', 0],
  ['target', 'Wants to connect with', 1], ['targetCompany', 'Company they have in mind', 1], ['commodity', 'Commodity', 1],
  ['quantity', 'Quantity', 1], ['frequency', 'How often', 1],
  ['mode', 'Transport', 2], ['from', 'From', 2], ['to', 'To', 2], ['cargo', 'Cargo type', 2],
  ['incoterm', 'Delivery terms', 2], ['ready', 'Expected date', 2],
];

// Card jaisa radio button
function Choice({ name, value, text, icon, checked }) {
  return (
    <label className="choice">
      <input type="radio" name={name} value={value} required defaultChecked={checked} />
      {icon && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
      )}
      <b>{value}</b>
      {text && <small>{text}</small>}
    </label>
  );
}

function Select({ name, options, ...rest }) {
  return (
    <select name={name} defaultValue="" {...rest}>
      <option value="" disabled={rest.required}>Select…</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}

export default function Connect() {
  const form = useRef(null);
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mail | error
  const [copied, setCopied] = useState(false);

  const go = (n) => {
    setStep(n);
    setStatus('idle');
    setCopied(false);
    form.current.scrollIntoView({ block: 'start' });
    form.current.querySelectorAll('fieldset')[n].focus({ preventScroll: true });
  };

  const rows = () => [...fields.map(([k, label]) => [label, data[k]?.trim()]), ['Notes', data.notes?.trim()]];

  async function submit(e) {
    e.preventDefault();
    if (data.botcheck) return;
    // Is step ke zaroori box khaali hain toh wahin roko
    const bad = form.current.querySelectorAll('fieldset')[step].querySelector(':invalid');
    if (bad) { bad.reportValidity(); return; }
    if (step < steps.length - 1) { go(step + 1); return; }

    setStatus('sending');
    try {
      setStatus(await sendForm(`Company Connection Request: ${data.company} (${data.commodity})`, rows(), data.email));
    } catch {
      setStatus('error');
    }
  }

  const copy = () => navigator.clipboard
    .writeText(rows().filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n'))
    .then(() => setCopied(true), () => {});

  const page = (n) => ({ className: 'cstep', hidden: step !== n, tabIndex: -1, 'aria-label': `Step ${n + 1}: ${steps[n]}` });

  return (
    <>
      <PageHeader
        eyebrow="Connect a Company"
        title="Find Your Next Trade Partner"
        text="Tell us about your company, who you want to reach and how the goods should move. Our desk reviews your application and works to make the right introduction."
        image={img('bulk')}
      />

      <section className="section">
        <div className="container contact-grid">
          {status === 'sent' ? (
            <div className="inquiry-form" role="status">
              <h2>Application received</h2>
              <p>
                Thank you, {data.person}. We have received the application for {data.company} and will reply
                to {data.email}.
              </p>
            </div>
          ) : (
            <form
              className="inquiry-form connect-form" ref={form} onSubmit={submit} noValidate
              onChange={() => setData(Object.fromEntries(new FormData(form.current)))}
            >
              <ol className="cprogress">
                {steps.map((s, i) => (
                  <li key={s} className={i < step ? 'done' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}>
                    <span>{i < step ? '✓' : i + 1}</span>{s}
                  </li>
                ))}
              </ol>

              <input type="checkbox" name="botcheck" className="hidden-field" tabIndex="-1" autoComplete="off" />

              {/* 1. COMPANY */}
              <fieldset {...page(0)}>
                <h2>Your Company</h2>
                <p className="muted">Fields marked * are required.</p>
                <div className="form-row">
                  <label>Company Name *<input name="company" required autoComplete="organization" /></label>
                  <label>Business Type *<Select name="business" options={connect.businessTypes} required /></label>
                </div>
                <div className="form-row">
                  <label>Country *<input name="country" required autoComplete="country-name" /></label>
                  <label>City<input name="city" autoComplete="address-level2" /></label>
                </div>
                <div className="form-row">
                  <label>Trade Licence / Registration No.<input name="license" autoComplete="off" /></label>
                  <label>Website<input name="website" placeholder="www.example.com" autoComplete="url" /></label>
                </div>
                <div className="form-row">
                  <label>Contact Person *<input name="person" required autoComplete="name" /></label>
                  <label>Position<input name="position" autoComplete="organization-title" /></label>
                </div>
                <div className="form-row">
                  <label>Work Email *<input name="email" type="email" required autoComplete="email" /></label>
                  <label>Phone / WhatsApp *<input name="phone" type="tel" required placeholder="With country code" autoComplete="tel" /></label>
                </div>
              </fieldset>

              {/* 2. KIS SE CONNECT HONA HAI */}
              <fieldset {...page(1)}>
                <h2>Who do you want to connect with?</h2>
                <div className="choices" role="radiogroup" aria-label="Connect with">
                  {connect.targets.map((t) => <Choice key={t.title} name="target" value={t.title} text={t.text} />)}
                </div>
                <label>
                  Do you have a company in mind?
                  <input name="targetCompany" placeholder="Company name and country, if you know it" />
                </label>
                <div className="form-row">
                  <label>
                    Commodity *
                    <select name="commodity" required defaultValue="">
                      <option value="" disabled>Select…</option>
                      {verticals.map((v) => (
                        <optgroup key={v.id} label={v.title}>
                          {v.products.map((p) => <option key={p}>{p}</option>)}
                        </optgroup>
                      ))}
                      <option>Other</option>
                    </select>
                  </label>
                  <label>Quantity *<input name="quantity" required placeholder="e.g. 5,000 tonnes" /></label>
                </div>
                <label>How often?<Select name="frequency" options={connect.frequency} /></label>
              </fieldset>

              {/* 3. TRANSPORT */}
              <fieldset {...page(2)}>
                <h2>How should the goods move?</h2>
                <div className="choices modes" role="radiogroup" aria-label="Transport">
                  {connect.modes.map((m) => <Choice key={m.title} name="mode" value={m.title} text={m.text} icon={icons[m.title]} />)}
                </div>
                <div className="form-row">
                  <label>From *<input name="from" required placeholder="City or port, country" /></label>
                  <label>To *<input name="to" required placeholder="City or port, country" /></label>
                </div>
                <div className="form-row">
                  <label>Cargo Type<Select name="cargo" options={connect.cargo} /></label>
                  <label>Delivery Terms (Incoterms)<Select name="incoterm" options={connect.incoterms} /></label>
                </div>
                <label>Expected Shipping Date<input name="ready" type="date" /></label>
              </fieldset>

              {/* 4. REVIEW */}
              <fieldset {...page(3)}>
                <h2>Check your application</h2>
                {steps.slice(0, 3).map((s, n) => (
                  <div className="creview" key={s}>
                    <div className="creview-head"><h3>{s}</h3><button type="button" onClick={() => go(n)} aria-label={'Edit ' + s}>Edit</button></div>
                    <dl>
                      {fields.filter(([k, , at]) => at === n && data[k]?.trim()).map(([k, label]) => (
                        <div key={k}><dt>{label}</dt><dd>{data[k]}</dd></div>
                      ))}
                    </dl>
                  </div>
                ))}
                <label>
                  Anything else we should know?
                  <textarea name="notes" rows="4" placeholder="Specification, payment terms, certificates…" />
                </label>
                <label className="cagree">
                  <input type="checkbox" name="agree" required />
                  <span>
                    These details are correct. WITYZ may contact me and share this requirement with suitable
                    companies to make an introduction, as explained in the{' '}
                    <a href={import.meta.env.BASE_URL + 'privacy-policy'} target="_blank" rel="noopener">Privacy Policy</a>. *
                  </span>
                </label>
              </fieldset>

              <div className="cnav">
                {step > 0 && <button type="button" className="btn btn-line" onClick={() => go(step - 1)}>Back</button>}
                <button className="btn btn-gold" disabled={status === 'sending'}>
                  {step < 3 ? 'Continue' : status === 'sending' ? 'Sending…' : 'Submit Application'}
                </button>
              </div>

              <div role="status">
                {status === 'mail' && (
                  <div className="cmail">
                    <p><b>One more step:</b> your email app should now be open. Press Send there to submit your application.</p>
                    <p>Nothing opened? Copy the details and email them to {site.email}.</p>
                    <button type="button" className="btn btn-line" onClick={copy}>{copied ? 'Copied' : 'Copy Details'}</button>
                  </div>
                )}
                {status === 'error' && (
                  <p className="form-err">Your application was not sent. Please try again, or email us at {site.email}.</p>
                )}
              </div>
            </form>
          )}

          <aside className="contact-card">
            <p className="eyebrow">How It Works</p>
            <h3>From application to introduction</h3>
            <ol className="chow">
              {connect.how.map((h) => <li key={h.title}><b>{h.title}</b><span>{h.text}</span></li>)}
            </ol>
            <p className="contact-note">
              Submitting an application does not create a contract. Every introduction depends on our review and on
              the other company agreeing to it.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
