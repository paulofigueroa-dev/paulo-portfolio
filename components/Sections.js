import Icon from './Icon';
import { stats, services, stack, process, strengths } from '@/lib/data';

export function SectionHead({ eyebrow, title, intro, light }) {
  return (
    <div className={`section-head ${light ? 'section-head--light' : ''}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function Stats() {
  return (
    <section className="stats" aria-label="Professional highlights">
      <div className="container stats__grid">
        {stats.map((s, i) => (
          <div className="stat" key={s.label} data-reveal style={{ '--d': `${i * 80}ms` }}>
            <p className="stat__value">{s.value}</p>
            <p className="stat__label">{s.label}</p>
            <p className="stat__note">{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead
          eyebrow="Services"
          title={<>Development services built for <em>growing</em> Shopify brands.</>}
          intro="From a single custom section to a complete storefront, I handle the technical side of e-commerce so your store looks right, runs fast, and supports your business goals."
        />
        <div className="services">
          {services.map((s, i) => (
            <article className="service" key={s.title} data-reveal style={{ '--d': `${(i % 4) * 70}ms` }}>
              <div className="service__top">
                <span className="service__icon"><Icon name={s.icon} size={22} /></span>
                <span className="service__num mono">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__desc">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="section section--tight" id="stack">
      <div className="container">
        <SectionHead
          eyebrow="Technologies & Tools"
          title={<>The stack behind the <em>storefronts</em>.</>}
          intro="Tools I use daily to build, extend, measure and optimize Shopify stores — plus the full-stack foundation underneath."
        />
        <div className="stack">
          {stack.map((group, gi) => (
            <div className="stack__row" key={group.category} data-reveal style={{ '--d': `${gi * 60}ms` }}>
              <div className="stack__label">
                <span className="mono">{String(gi + 1).padStart(2, '0')}</span>
                <h3>{group.category}</h3>
              </div>
              <ul className="stack__items">
                {group.items.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section section--light" id="about">
      <div className="container about">
        <div className="about__left" data-reveal>
          <p className="eyebrow">About Me</p>
          <h2 className="about__statement">
            A developer who understands that great e-commerce is <em>more than good design.</em>
          </h2>
          <div className="about__card">
            <div className="about__avatar" aria-hidden="true">PF</div>
            <div>
              <p className="about__name">Paulo Figueroa</p>
              <p className="about__role">Shopify Developer · Philippines · Remote</p>
            </div>
          </div>
        </div>

        <div className="about__right" data-reveal style={{ '--d': '120ms' }}>
          <p>
            I&apos;m Paulo, a Shopify Developer from the Philippines with over a year of experience
            building, customizing, and optimizing e-commerce websites for international clients.
          </p>
          <p>
            My work combines technical development and practical business thinking. I enjoy transforming
            designs into functional Shopify experiences, solving complex storefront challenges, and building
            solutions that make e-commerce operations more efficient.
          </p>
          <p>
            Beyond Shopify, my full-stack development background allows me to work across frontend, backend,
            databases, and third-party integrations.
          </p>
          <p className="about__goal">
            My goal is simple: build reliable, scalable, and high-performing digital experiences that help
            businesses grow.
          </p>

          <dl className="about__facts">
            <div><dt>Focus</dt><dd>Shopify &amp; Liquid development</dd></div>
            <div><dt>Approach</dt><dd>Clean, maintainable, business-driven code</dd></div>
            <div><dt>Works with</dt><dd>Brands, agencies &amp; startups worldwide</dd></div>
            <div><dt>Background</dt><dd>Full-stack: Angular, PHP, MySQL, APIs</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section section--light section--flush-top" id="process">
      <div className="container">
        <SectionHead
          light
          eyebrow="My Work Process"
          title={<>A clear process, from <em>brief</em> to launch.</>}
        />
        <ol className="process">
          {process.map((p, i) => (
            <li className="process__step" key={p.title} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <span className="process__num mono">0{i + 1}</span>
              <span className="process__line" aria-hidden="true" />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="section" id="why">
      <div className="container">
        <SectionHead
          eyebrow="Why Work With Me"
          title={<>Reliable development, <em>without</em> the guesswork.</>}
        />
        <div className="why">
          {strengths.map((s, i) => (
            <article className="why__item" key={s.title} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <span className="why__icon"><Icon name={s.icon} size={20} /></span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
