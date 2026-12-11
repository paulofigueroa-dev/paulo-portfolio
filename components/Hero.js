import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Icon from './Icon';
import { profile, heroTools } from '@/lib/data';

// Drop a photo into /public with one of these names and it shows up automatically.
const PHOTO_CANDIDATES = ['paulo.jpg', 'paulo.jpeg', 'paulo.png', 'paulo.webp'];

// Finds the portrait at build time. Falls back to the "PF" monogram if no file exists,
// so a missing or misnamed photo never shows as a broken image.
function findPhoto() {
  const publicDir = path.join(process.cwd(), 'public');
  const names = profile.photo ? [profile.photo.replace(/^\//, ''), ...PHOTO_CANDIDATES] : PHOTO_CANDIDATES;
  const found = names.find((name) => fs.existsSync(path.join(publicDir, name)));
  return found ? `/${found}` : null;
}

function Portrait() {
  const photo = findPhoto();
  return (
    <div className={`hero__photo${photo ? ' hero__photo--img' : ''}`}>
      {photo ? (
        <Image
          src={photo}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          sizes="(max-width: 960px) 300px, 460px"
        />
      ) : (
        <span className="hero__monogram" aria-hidden="true">PF</span>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill" data-reveal>
            <i className="dot dot--live" /> Available for new projects
          </p>

          <h1 className="hero__name" data-reveal style={{ '--d': '80ms' }}>
            {profile.name}
          </h1>

          <p className="hero__tagline" data-reveal style={{ '--d': '140ms' }}>
            Look good. Load fast. <em>Sell more.</em>
          </p>

          <p className="hero__lead" data-reveal style={{ '--d': '200ms' }}>
            Shopify Developer from the Philippines. I turn designs and ideas into fast, custom
            Shopify stores, built with clean Liquid code and focused on conversions.
          </p>

          <div className="hero__ctas" data-reveal style={{ '--d': '260ms' }}>
            <a href="#contact" className="btn btn--primary">
              Start a Project <Icon name="arrow" size={18} />
            </a>
            <a href="#work" className="btn btn--ghost">
              Explore My Work
            </a>
          </div>
        </div>

        <div className="hero__visual" data-reveal style={{ '--d': '160ms' }}>
          <Portrait />
        </div>
      </div>

      <div className="container hero__tools" data-reveal style={{ '--d': '320ms' }}>
        <p className="hero__tools-label">Tools I work with</p>
        <ul>
          {heroTools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
