// Shared section heading (eyebrow, title, intro). Safe to use in client components.
export function SectionHead({ eyebrow, title, intro, light }) {
  return (
    <div className={`section-head ${light ? 'section-head--light' : ''}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
