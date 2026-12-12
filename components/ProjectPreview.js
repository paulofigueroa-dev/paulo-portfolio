/*
 * Abstract, recreated UI previews. These are generic illustrations of the
 * type of work — intentionally free of any client branding or content.
 */

const L = ({ w = 60, h, className = '' }) => (
  <i className={`pv-line ${className}`} style={{ width: `${w}%`, height: h }} />
);

function Store() {
  return (
    <div className="pv pv-store">
      <div className="pv-nav"><b /><span><L w={100} /><L w={100} /><L w={100} /></span><b className="pv-cart" /></div>
      <div className="pv-hero">
        <div className="pv-hero__text">
          <L w={80} h={10} className="strong" />
          <L w={60} h={10} className="strong" />
          <L w={70} />
          <span className="pv-btn" />
        </div>
        <div className="pv-hero__img" />
      </div>
      <div className="pv-grid4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}><div className="pv-img" /><L w={70} /><L w={35} /></div>
        ))}
      </div>
    </div>
  );
}

function Storefront() {
  return (
    <div className="pv pv-pdp">
      <div className="pv-pdp__gallery">
        <div className="pv-img pv-img--lg" />
        <div className="pv-thumbs"><div className="pv-img" /><div className="pv-img" /><div className="pv-img" /></div>
      </div>
      <div className="pv-pdp__info">
        <L w={85} h={10} className="strong" />
        <div className="pv-stars">★★★★★</div>
        <L w={40} h={8} />
        <div className="pv-option is-on"><i /> <L w={55} /></div>
        <div className="pv-option"><i /> <L w={45} /></div>
        <span className="pv-btn pv-btn--full" />
        <L w={90} /><L w={75} />
      </div>
    </div>
  );
}

function Theme() {
  return (
    <div className="pv pv-editor">
      <aside className="pv-editor__side">
        <L w={60} className="strong" />
        {['Header', 'Image banner', 'Featured collection', 'Rich text', 'Footer'].map((s, i) => (
          <div key={s} className={`pv-editor__item ${i === 2 ? 'is-on' : ''}`}><i /> <span>{s}</span></div>
        ))}
        <div className="pv-editor__add">+ Add section</div>
      </aside>
      <div className="pv-editor__canvas">
        <div className="pv-block pv-block--banner" />
        <div className="pv-block pv-block--sel">
          <div className="pv-grid3"><div className="pv-img" /><div className="pv-img" /><div className="pv-img" /></div>
        </div>
        <div className="pv-block"><L w={50} /><L w={70} /></div>
      </div>
    </div>
  );
}

function Landing() {
  return (
    <div className="pv pv-landing">
      <div className="pv-landing__hero">
        <L w={30} h={6} className="pill" />
        <L w={75} h={14} className="strong" />
        <L w={55} h={14} className="strong" />
        <L w={50} />
        <span className="pv-btn" />
      </div>
      <div className="pv-landing__product"><div className="pv-orb" /></div>
      <div className="pv-grid3 pv-landing__feats">
        {[0, 1, 2].map((i) => <div key={i}><b /><L w={70} /><L w={50} /></div>)}
      </div>
    </div>
  );
}

function B2B() {
  return (
    <div className="pv pv-b2b">
      <div className="pv-b2b__table">
        <div className="pv-b2b__head"><L w={30} /><L w={15} /><L w={15} /><L w={15} /></div>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="pv-b2b__row">
            <span className="pv-b2b__sku"><b /><L w={70} /></span>
            <L w={50} />
            <span className="pv-qty">− <i /> +</span>
            <L w={45} className="strong" />
          </div>
        ))}
      </div>
      <aside className="pv-b2b__sum">
        <L w={60} className="strong" />
        <L w={90} /><L w={80} /><L w={85} />
        <hr />
        <L w={70} h={10} className="strong" />
        <span className="pv-btn pv-btn--full" />
      </aside>
    </div>
  );
}

function Optimization() {
  return (
    <div className="pv pv-opt">
      <div className="pv-opt__rings">
        {[0.92, 0.85, 0.97, 0.88].map((p, i) => (
          <svg key={i} viewBox="0 0 36 36" className="pv-ring">
            <circle cx="18" cy="18" r="15" className="pv-ring__bg" />
            <circle cx="18" cy="18" r="15" className="pv-ring__fg" strokeDasharray={`${p * 94.2} 94.2`} />
          </svg>
        ))}
      </div>
      <div className="pv-opt__panel">
        <div className="pv-opt__chart">
          <svg viewBox="0 0 200 60" preserveAspectRatio="none">
            <path d="M0 50 C30 48 40 38 70 36 S120 22 150 18 S185 10 200 8" className="pv-chart__line" />
            <path d="M0 50 C30 48 40 38 70 36 S120 22 150 18 S185 10 200 8 V60 H0Z" className="pv-chart__area" />
          </svg>
        </div>
        <div className="pv-opt__list">
          {[0, 1, 2].map((i) => (
            <div key={i}><i className="ok" /><L w={65} /></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Sections() {
  return (
    <div className="pv pv-sections">
      <div className="pv-sec">
        <span className="pv-tag">compare-table.liquid</span>
        <div className="pv-compare">{[0, 1, 2].map((i) => <div key={i}><L w={60} /><i /><i /><i /></div>)}</div>
      </div>
      <div className="pv-sec">
        <span className="pv-tag">bundle-builder.liquid</span>
        <div className="pv-grid3">{[0, 1, 2].map((i) => <div key={i} className="pv-img pv-img--sq" />)}</div>
        <span className="pv-btn pv-btn--full" />
      </div>
      <div className="pv-sec">
        <span className="pv-tag">faq-accordion.liquid</span>
        {[0, 1, 2].map((i) => <div key={i} className="pv-acc"><L w={70} /><b>{i === 0 ? '−' : '+'}</b></div>)}
      </div>
      <div className="pv-sec">
        <span className="pv-tag">image-slider.liquid</span>
        <div className="pv-img pv-img--wide" />
        <div className="pv-dots"><i className="on" /><i /><i /></div>
      </div>
    </div>
  );
}

function WebApp() {
  return (
    <div className="pv pv-app">
      <aside className="pv-app__side">
        <b />
        {[0, 1, 2, 3, 4].map((i) => <L key={i} w={i === 1 ? 80 : 65} className={i === 1 ? 'strong' : ''} />)}
      </aside>
      <div className="pv-app__main">
        <div className="pv-app__cards">
          {[0, 1, 2].map((i) => <div key={i}><L w={45} /><L w={60} h={12} className="strong" /></div>)}
        </div>
        <div className="pv-app__chart">
          {[40, 65, 50, 80, 60, 90, 72, 85].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
        </div>
        <div className="pv-app__table">
          {[0, 1, 2].map((i) => <div key={i}><L w={25} /><L w={35} /><span className="pv-status" /></div>)}
        </div>
      </div>
    </div>
  );
}

const variants = {
  store: Store,
  storefront: Storefront,
  theme: Theme,
  landing: Landing,
  b2b: B2B,
  optimization: Optimization,
  sections: Sections,
  webapp: WebApp,
};

export default function ProjectPreview({ variant, tone }) {
  const V = variants[variant] || Store;
  return (
    <div className={`browser tone-${tone}`} role="img" aria-label="Abstract illustration of the project interface">
      <div className="browser__bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="browser__url">confidential-project</span>
      </div>
      <div className="browser__view">
        <V />
      </div>
    </div>
  );
}
