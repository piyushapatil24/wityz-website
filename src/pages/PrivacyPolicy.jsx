import PageHeader from '../components/PageHeader.jsx';
import { privacy, site } from '../content.js';

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        text="What we do with the details you share with us through this website."
      />
      <section className="section">
        <div className="container policy">
          <p className="muted">Last updated: {privacy.updated}</p>
          {privacy.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              {s.text?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          <section>
            <h2>Contact us</h2>
            <p>
              For any question or request about your details, email{' '}
              <a href={'mailto:' + site.email}>{site.email}</a>.<br />
              {site.name}, {site.address}
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
