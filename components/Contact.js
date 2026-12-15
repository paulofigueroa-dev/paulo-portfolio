import Icon from './Icon';
import { profile } from '@/lib/data';

function ContactLink({ href, icon, label, value, external }) {
  return (
    <li>
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        <span className="contact__icon"><Icon name={icon} /></span>
        <span><small>{label}</small>{value}</span>
        <Icon name="arrowUpRight" size={18} className="contact__arrow" />
      </a>
    </li>
  );
}

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__copy" data-reveal>
          <p className="eyebrow">Let&apos;s Work Together</p>
          <h2 className="contact__title">
            Have a Shopify Project <em>in Mind?</em>
          </h2>
          <p className="contact__lead">
            Whether you need a custom Shopify section, a complete storefront, a high-converting landing page,
            or help improving your existing store, let&apos;s make it happen.
          </p>
        </div>

        <div className="contact__card" data-reveal style={{ '--d': '120ms' }}>
          <p className="contact__card-title">Reach me directly</p>
          <ul className="contact__links">
            <ContactLink href={`mailto:${profile.email}`} icon="mail" label="Email" value={profile.email} />
            {profile.phone && (
              <>
                <ContactLink
                  href={`https://wa.me/${profile.phone}`}
                  icon="whatsapp"
                  label="WhatsApp"
                  value={profile.phoneDisplay}
                  external
                />
                <ContactLink
                  href={`viber://chat?number=%2B${profile.phone}`}
                  icon="viber"
                  label="Viber"
                  value={profile.phoneDisplay}
                />
              </>
            )}
            {profile.linkedin && (
              <ContactLink
                href={profile.linkedin}
                icon="linkedin"
                label="LinkedIn"
                value={profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, '').replace(/\/$/, '')}
                external
              />
            )}
          </ul>
          <p className="contact__note">
            <i className="dot dot--live" /> Available for new projects, usually replying within 1–2 business days.
          </p>
        </div>
      </div>
    </section>
  );
}
