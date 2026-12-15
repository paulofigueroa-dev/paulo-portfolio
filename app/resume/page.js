import Icon from '@/components/Icon';
import PrintButton from '@/components/PrintButton';
import { profile, resume, stack } from '@/lib/data';
import { findResume } from '@/lib/photo';

export const metadata = {
  title: 'Resume',
  description: `Resume of ${profile.name}, Shopify Developer based in the Philippines.`,
  alternates: { canonical: '/resume' },
};

function Coming({ children }) {
  return (
    <p className="resume__coming">
      <i className="dot dot--live" /> {children}
    </p>
  );
}

export default function ResumePage() {
  const pdf = findResume();
  return (
    <main id="main" className="resume-page">
      <div className="container resume__bar">
        <a href="/" className="resume__back">← Back to portfolio</a>
        <div className="resume__actions">
          {pdf && (
            <a href={pdf} className="btn btn--ghost btn--sm" download="Paulo-Figueroa-Resume.pdf">
              Download PDF
            </a>
          )}
          <PrintButton />
        </div>
      </div>

      <article className="container resume">
        <header className="resume__head">
          <h1>{profile.name}</h1>
          <p className="resume__title">Shopify Developer</p>
          <p className="resume__contact">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{profile.phoneDisplay}</span>
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
          </p>
        </header>

        <section className="resume__section">
          <h2>Summary</h2>
          <p>{resume.summary}</p>
        </section>

        <section className="resume__section">
          <h2>Skills</h2>
          <dl className="resume__skills">
            {stack.map((g) => (
              <div key={g.category}>
                <dt>{g.category}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume__section">
          <h2>Experience</h2>
          {resume.experience.length ? (
            resume.experience.map((job) => (
              <div className="resume__item" key={`${job.role}-${job.company}-${job.start}`}>
                <div className="resume__item-head">
                  <h3>
                    {job.role}
                    <span> · {job.company}{job.type ? ` (${job.type})` : ''}</span>
                  </h3>
                  <p className="resume__dates">{job.start} – {job.end}</p>
                </div>
                {job.points?.length > 0 && (
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                )}
              </div>
            ))
          ) : (
            <Coming>Work history is being updated. Check back soon.</Coming>
          )}
        </section>

        <section className="resume__section">
          <h2>Education</h2>
          {resume.education.map((e) => (
            <div className="resume__item" key={e.degree}>
              <div className="resume__item-head">
                <h3>{e.degree}<span> · {e.school}</span></h3>
                <p className="resume__dates">{e.dates}</p>
              </div>
              {e.note && <p className="resume__note">{e.note}</p>}
            </div>
          ))}
        </section>

        {resume.certifications.length > 0 && (
          <section className="resume__section">
            <h2>Certifications</h2>
            <ul>{resume.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
        )}

        <footer className="resume__foot">
          <a href="/#contact" className="btn btn--primary btn--sm">
            Start a Project <Icon name="arrow" size={16} />
          </a>
        </footer>
      </article>
    </main>
  );
}
