'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { projects, projectFilters } from '@/lib/data';
import ProjectPreview from './ProjectPreview';
import { SectionHead } from './SectionHead';

function ProjectCard({ p, featured, index }) {
  return (
    <article className={`project ${featured ? 'project--featured' : ''}`} style={{ '--d': `${index * 70}ms` }}>
      <div className="project__media">
        {p.image ? (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="project__shot" tabIndex={-1} aria-hidden="true">
            <span className="project__shot-bar"><i /><i /><i /><b>{p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</b></span>
            <span className="project__shot-img">
              <Image src={p.image} alt="" fill sizes="(max-width: 960px) 100vw, 600px" />
            </span>
          </a>
        ) : (
          <ProjectPreview variant={p.preview} tone={p.tone} />
        )}
      </div>
      <div className="project__body">
        <div className="project__meta">
          <span className="mono">{String(index + 1).padStart(2, '0')}</span>
          <span>{p.category}</span>
          <span className="sep" aria-hidden="true">/</span>
          <span>{p.industry}</span>
        </div>
        <h3 className="project__title">{p.title}</h3>
        <p className="project__desc">{p.desc}</p>

        <dl className="project__details">
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
          {p.contributions?.length > 0 && (
            <div>
              <dt>Contributions</dt>
              <dd>
                <ul>{p.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
              </dd>
            </div>
          )}
        </dl>

        <ul className="project__tech" aria-label="Store platform and apps">
          {p.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>

        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="project__link">
            Visit live store <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(projectFilters[0]);

  const list = useMemo(
    () => (filter === projectFilters[0] ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const c = { [projectFilters[0]]: projects.length };
    projects.forEach((p) => { c[p.category] = (c[p.category] || 0) + 1; });
    return c;
  }, []);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="work-head">
          <SectionHead
            eyebrow="Selected Projects"
            title={<>Work that ships, <em>quietly</em> and confidently.</>}
            intro="Live Shopify stores I have worked on, from UK pet and lifestyle brands to US fine jewelry and skincare. Click any store to see it live."
          />
          <div className="filters" role="toolbar" aria-label="Filter projects by category" data-reveal>
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                disabled={!counts[f]}
              >
                {f}
                <span className="filter__count">{counts[f] || 0}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} {list.length === 1 ? 'project' : 'projects'} in {filter}
        </p>

        <div className="projects" key={filter}>
          {list.map((p, i) => (
            <ProjectCard
              key={p.title}
              p={p}
              index={i}
              // First card is featured; the last card also spans full width if it would otherwise sit alone
              featured={(i === 0 && list.length > 1) || (i === list.length - 1 && i > 0 && (list.length - 1) % 2 === 1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
