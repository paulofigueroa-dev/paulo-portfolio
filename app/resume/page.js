import Icon from '@/components/Icon';
import PrintButton from '@/components/PrintButton';
import { profile, resume, stack, projects } from '@/lib/data';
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
            {[
              profile.location.replace(' · ', ' (') + (profile.location.includes(' · ') ? ')' : ''),
              profile.phoneDisplay,
              profile.email,
              profile.linkedin && profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
            ]
              .filter(Boolean)
              .join(' | ')}
          </p>
        </header>

        <section className="resume__section">
          <h2>Professional Summary</h2>
          <p>{resume.summary}</p>
        </section>

        <section className="resume__section">
          <h2>Skills</h2>
          {stack.map((g) => (
            <p className="resume__skill" key={g.category}>
              <strong>{g.category}:</strong> {g.items.join(', ')}
            </p>
          ))}
        </section>

        <section className="resume__section">
          <h2>Shopify Projects</h2>
          {projects.map((p) => (
            <div className="resume__item" key={p.title}>
              <h3>{p.title}</h3>
              <p className="resume__meta">
                {[p.role, p.industry.replace(' · ', ', '), p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')].join(' | ')}
              </p>
              <ul>
                <li>{p.desc}</li>
                {p.contributions?.map((c) => <li key={c}>{c}</li>)}
                <li>Tools: {p.tech.join(', ')}</li>
              </ul>
            </div>
          ))}
        </section>

        <section className={`resume__section${resume.experience.length ? '' : ' resume__section--empty'}`}>
          <h2>Work Experience</h2>
          {resume.experience.length ? (
            resume.experience.map((job) => (
              <div className="resume__item" key={`${job.role}-${job.company}-${job.start}`}>
                <h3>{job.role}</h3>
                <p className="resume__meta">
                  {[job.company, job.type, `${job.start} – ${job.end}`].filter(Boolean).join(' | ')}
                </p>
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
              <h3>{e.degree}</h3>
              <p className="resume__meta">{[e.school, e.dates].filter(Boolean).join(' | ')}</p>
              {e.note && <ul><li>{e.note}</li></ul>}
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
