import { navLinks, profile } from '@/lib/data';
import Year from './Year';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__name">Paulo Figueroa</p>
            <p className="footer__title">{profile.title}</p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="footer__social">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
          </div>
        </div>
        <div className="footer__bottom">
          <p>© <Year /> Paulo Figueroa. All rights reserved.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
